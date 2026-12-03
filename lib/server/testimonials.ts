import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { isAdminRequest } from "@/lib/admin-auth";
import { getAppEnv, type AppEnv } from "@/lib/runtime-env";
import { projects, testimonialQuestions, type Testimonial } from "@/lib/testimonial-form";

// Client testimonials. Saved as "pending" and shown only after Ignatius approves
// them in /admin/testimonials. Email addresses are never sent to public pages.
type Row = {
  id: string; name: string; email: string; company: string; town: string; project: string;
  rating: number; headline: string; answers: string; status: string; created_at: string;
};

const TAG = "testimonials";
const STATUSES = new Set(["pending", "approved", "rejected"]);
const clean = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const json = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
const esc = (v: string) =>
  v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function toPublic(r: Row): Testimonial {
  return {
    id: r.id, name: r.name, company: r.company, town: r.town, project: r.project,
    rating: Number(r.rating), headline: r.headline, answers: JSON.parse(r.answers),
  };
}

const readApproved = unstable_cache(
  async () => {
    const { DB } = getAppEnv();
    if (!DB) throw new Error("no database");
    const { results } = await DB.prepare(
      "SELECT * FROM testimonials WHERE status = 'approved' ORDER BY created_at DESC LIMIT 100",
    ).all<Row>();
    return results.map(toPublic);
  },
  ["testimonials-approved"],
  { tags: [TAG], revalidate: 600 },
);

export async function approvedTestimonials(): Promise<Testimonial[]> {
  if (!getAppEnv().DB) return [];
  try {
    return await readApproved();
  } catch (error) {
    console.error("testimonials could not be read", error);
    return [];
  }
}

async function humanCheck(token: string, ip: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    return Boolean(((await r.json()) as { success?: boolean }).success);
  } catch {
    return false;
  }
}

export async function handleTestimonialSubmission(request: Request, env: AppEnv) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return json({ error: "Check the form and try again." }, 400);
  if (clean(body.website, 200)) return json({ ok: true }, 201); // honeypot

  const name = clean(body.name, 120);
  const email = clean(body.email, 160).toLowerCase();
  const headline = clean(body.headline, 140);
  const rating = Number(body.rating);
  const project = projects.find((p) => p.slug === body.project)?.slug ?? "";
  const answers = testimonialQuestions
    .map((q) => ({ question: q.label as string, answer: clean(body[q.id], 1500) }))
    .filter((a) => a.answer);

  if (name.length < 2 || !validEmail(email)) return json({ error: "Please add your name and a valid email." }, 400);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return json({ error: "Please choose a star rating." }, 400);
  if (!headline || answers.length < testimonialQuestions.length)
    return json({ error: "Please add a headline and answer all three questions." }, 400);
  if (body.consent !== "yes") return json({ error: "Please tick the box so we may publish your words." }, 400);

  const ip = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for");
  if (!(await humanCheck(clean(body["cf-turnstile-response"], 2048), ip)))
    return json({ error: "The security check failed. Refresh and try again." }, 403);
  if (!env.DB) return json({ error: "We could not save that right now. Please WhatsApp 076 180 9799." }, 503);

  const now = new Date().toISOString();
  try {
    await env.DB.prepare(
      `INSERT INTO testimonials
        (id, name, email, company, town, project, rating, headline, answers, status, consent_at, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?)`,
    )
      .bind(crypto.randomUUID(), name, email, clean(body.company, 160), clean(body.town, 120), project,
        rating, headline, JSON.stringify(answers), now, now)
      .run();
  } catch (error) {
    console.error("testimonial insert failed", error);
    return json({ error: "We could not save that. Please WhatsApp 076 180 9799." }, 500);
  }

  if (env.RESEND_API_KEY) {
    try {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "CRM Solutions <contact@crmsolutions.app>",
          to: [env.ADMIN_EMAIL || "ignatius@crmsolutions.app"],
          reply_to: email,
          subject: `New testimonial to check: ${name}, ${rating}/5`,
          html: `<h2>${esc(headline)}</h2><p>${esc(name)} · ${rating}/5</p>${answers
            .map((a) => `<p><b>${esc(a.question)}</b><br>${esc(a.answer)}</p>`)
            .join("")}<p><a href="https://www.crmsolutions.app/admin/testimonials">Approve or reject it</a></p>`,
        }),
      });
      if (!r.ok) console.error("testimonial email refused", r.status);
    } catch (error) {
      console.error("testimonial email failed", error); // already saved
    }
  }
  return json({ ok: true }, 201);
}

export async function handleAdminTestimonials(request: Request, env: AppEnv) {
  if (!(await isAdminRequest(request))) return json({ error: "Unauthorized." }, 401);
  if (!env.DB) return json({ error: "Database is not configured." }, 503);

  if (request.method === "GET") {
    try {
      const { results } = await env.DB.prepare(
        "SELECT * FROM testimonials ORDER BY created_at DESC LIMIT 300",
      ).all<Row>();
      return json({
        items: results.map((r) => ({ ...toPublic(r), email: r.email, status: r.status, createdAt: r.created_at })),
      });
    } catch {
      return json({ error: "Run supabase/migration-testimonials.sql in Supabase first." }, 500);
    }
  }

  const body = (await request.json().catch(() => ({}))) as { id?: string; status?: string };
  if (!body.id || !body.status || !STATUSES.has(body.status)) return json({ error: "Invalid request." }, 400);
  await env.DB.prepare("UPDATE testimonials SET status = ? WHERE id = ?").bind(body.status, body.id).run();
  revalidateTag(TAG, { expire: 0 });
  revalidatePath("/", "layout");
  return json({ ok: true });
}
