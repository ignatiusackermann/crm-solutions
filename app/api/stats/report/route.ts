import { createHash, timingSafeEqual } from "node:crypto";
import { getAdminUser } from "@/lib/admin-auth";
import { buildReport, pruneOld, saDay } from "@/lib/server/stats";
import { statsEmail } from "@/lib/server/stats-email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * The stats email, Mondays and Thursdays at 09:00 SA time (07:00 UTC, see vercel.json). Monday
 * covers Thursday to Sunday (4 days), Thursday covers Monday to Wednesday (3 days), so every day
 * is in exactly one email.
 *
 * GET: Vercel Cron, which sends "Authorization: Bearer CRON_SECRET". Without it: 404.
 * POST: the "Email me this report now" button on /admin/traffic (signed-in office only).
 * Recipients: STATS_REPORT_TO (comma-separated), else ADMIN_EMAIL.
 */
const hash = (v: string) => createHash("sha256").update(v).digest();

async function sendReport() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return Response.json({ ok: false, error: "Email is not set up here (RESEND_API_KEY)." }, { status: 503 });
  try {
    const yesterday = saDay(new Date(Date.now() - 864e5));
    const monday = new Date(`${saDay(new Date())}T12:00:00+02:00`).getUTCDay() === 1;
    const report = await buildReport(monday ? 4 : 3, yesterday);
    const email = statsEmail(report);
    const to = (process.env.STATS_REPORT_TO || process.env.ADMIN_EMAIL || "ignatius@crmsolutions.app")
      .split(",").map((x) => x.trim()).filter(Boolean);
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.CONTACT_FROM_EMAIL || "CRM Solutions <contact@crmsolutions.app>", to, ...email }),
    });
    if (!r.ok) throw new Error(`email refused ${r.status}`);
    await pruneOld().catch((err) => console.error("stats prune:", String(err).slice(0, 200)));
    return Response.json({ ok: true, visitors: report.visitors, from: report.from, to: report.to });
  } catch (err) {
    console.error("stats report:", String(err).slice(0, 200));
    return Response.json({ ok: false, error: "The report could not be sent." }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  const got = request.headers.get("authorization") ?? "";
  if (!secret || !timingSafeEqual(hash(got), hash(`Bearer ${secret}`))) return Response.json({ ok: false }, { status: 404 });
  return sendReport();
}

export async function POST() {
  if (!(await getAdminUser())) return Response.json({ ok: false, error: "Please sign in." }, { status: 401 });
  return sendReport();
}
