import type { Metadata } from "next";
import Link from "next/link";
import { AdminShell } from "@/components/admin/admin-shell";
import { BarList, Donut, Tile, TrendChart } from "@/components/admin/stats-charts";
import { requireAdminUser } from "@/lib/admin-auth";
import { buildReport, formatDay, formatSeconds, pageLabel, type Report } from "@/lib/server/stats";
import { statsEmail } from "@/lib/server/stats-email";
import { SendReportButton } from "./send-report-button";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Website Traffic | CRM Solutions Admin",
  robots: { index: false, follow: false },
};

const PERIODS = [3, 7, 30, 90] as const;

/** The pages that do the selling. */
const PRIMARY = [
  "/", "/work", "/packages", "/for-debt-counsellors", "/for-aesthetic-clinics", "/for-repair-shops", "/for-growing-businesses",
  "/for-accounting-practices", "/revenue-platform", "/revenue-leak-audit", "/insights", "/book-discovery-call", "/contact",
];

const pct = (now: number, before: number) => (before > 0 ? Math.round(((now - before) / before) * 100) : null);
const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
const ICONS = {
  people: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 7M22 21a7 7 0 0 0-4-6",
  eye: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  chat: "M4 4h16v12H9l-5 4Z",
  call: "M4 5h16v16H4ZM4 10h16M8 2v5M16 2v5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
  page: "M6 2h9l4 4v16H6ZM9 11h7M9 15h7",
};

export default async function AdminTrafficPage({ searchParams }: { searchParams: Promise<{ days?: string; email?: string }> }) {
  const user = await requireAdminUser("/admin/traffic");
  const q = await searchParams;
  const asked = Number(q.days);
  const days = (PERIODS as readonly number[]).includes(asked) ? asked : 7;

  let r: Report | null = null;
  try {
    r = await buildReport(days);
  } catch (error) {
    console.error("stats page:", String(error).slice(0, 200));
  }

  return (
    <AdminShell user={user} active="traffic">
      <section className="admin-intro">
        <div>
          <p className="eyebrow">Website traffic</p>
          <h1>Website stats<span>.</span></h1>
        </div>
        <p>
          {r && `${formatDay(r.from, { day: "numeric", month: "long" })} to ${formatDay(r.to, { day: "numeric", month: "long", year: "numeric" })}. `}
          Counted by the website itself, without cookies. A browser that has opened this dashboard is not counted.
        </p>
      </section>
      <nav className="stats-periods" aria-label="Period">
        {PERIODS.map((p) => (
          <Link key={p} href={`/admin/traffic?days=${p}`} className={`button ${p === days ? "button-primary" : "stats-period"}`} aria-current={p === days ? "page" : undefined}>{p} days</Link>
        ))}
      </nav>
      {r ? <Stats r={r} /> : (
        <p role="alert">The figures could not be read. If this is the first time, run supabase/migration-site-events.sql in Supabase.</p>
      )}
      <section className="stats-section">
        <h2>The report email</h2>
        <p className="stats-muted">Sent every Monday and Thursday at 09:00. Monday covers Thursday to Sunday; Thursday covers Monday to Wednesday.</p>
        {r && q.email ? (
          <iframe className="stats-email-preview" title="Report email preview" srcDoc={statsEmail(r, { dashboard: true }).html} />
        ) : (
          <p><Link href={`/admin/traffic?days=${days}&email=1`}>See what the email looks like</Link></p>
        )}
        <SendReportButton />
      </section>
    </AdminShell>
  );
}

function Stats({ r }: { r: Report }) {
  // Days before the first counted visit are left out: nothing was being counted.
  const firstSeen = r.daily.findIndex((d) => d.views > 0);
  const daily = firstSeen < 0 ? [] : r.daily.slice(firstSeen);
  const byPage = new Map(r.pages.map((p) => [p.label, p]));
  const primary = PRIMARY.map((path) => {
    const row = byPage.get(pageLabel(path));
    return { name: pageLabel(path), path, count: row?.count ?? 0, time: row?.extra ?? "-" };
  });
  const peak = Math.max(1, ...primary.map((p) => p.count));

  return (
    <>
      <div className="stat-tiles">
        <Tile tone="s1" icon={icon(ICONS.people)} label="Visitors" value={String(r.visitors)} delta={pct(r.visitors, r.previous.visitors)} />
        <Tile tone="s4" icon={icon(ICONS.eye)} label="Pages viewed" value={String(r.views)} delta={pct(r.views, r.previous.views)} />
        <Tile tone="s2" icon={icon(ICONS.chat)} label="Enquiries" value={String(r.cameTotal)} delta={pct(r.cameTotal, r.previous.came)} />
        <Tile tone="s5" icon={icon(ICONS.call)} label="Calls booked" value={String(r.bookings)} />
        <Tile tone="s3" icon={icon(ICONS.clock)} label="Average visit" value={formatSeconds(r.avgVisitSeconds)} />
        <Tile tone="s6" icon={icon(ICONS.page)} label="Time on a page" value={formatSeconds(r.avgPageSeconds)} />
      </div>
      <p className="stats-note stats-muted">
        ▲▼ compare with {r.previous.label}
        {r.previous.views > 0 ? ` (${r.previous.visitors} visitors, ${r.previous.views} pages, ${r.previous.came} enquiries)` : ", once there are earlier figures"}.
        A visitor is one person on one day. {r.pagesPerVisit ? `${r.pagesPerVisit} pages per visit.` : ""}
      </p>

      {daily.length > 0 && (
        <section className="stats-section">
          <h2>Day by day</h2>
          <TrendChart days={daily.map((d) => ({ label: formatDay(d.day, { day: "numeric", month: "short" }), visitors: d.visitors, views: d.views }))} />
        </section>
      )}

      <div className="stats-two">
        <section className="stats-section"><h2>How far visitors got</h2><BarList rows={r.steps} extraLabel="Share" tone="s4" /></section>
        <section className="stats-section"><h2>What came in</h2><BarList rows={r.came} tone="s2" /></section>
        <section className="stats-section"><h2>Where visitors came from</h2><Donut rows={r.sources} label="Where visitors came from" /></section>
        <section className="stats-section"><h2>Phone or computer</h2><Donut rows={r.devices} label="Phone or computer" /></section>
      </div>

      <section className="stats-section">
        <h2>The primary pages</h2>
        <div className="stats-table-wrap">
          <table className="stats-table">
            <thead>
              <tr>
                <th scope="col">Page</th><th scope="col" className="num">Views</th>
                <th scope="col" className="stats-col-bar"><span className="sr-only">Share</span></th>
                <th scope="col" className="num">Time on page</th><th scope="col" className="num">Google</th><th scope="col" className="num">Bing</th>
              </tr>
            </thead>
            <tbody>
              {primary.map((p) => (
                <tr key={p.path}>
                  <td><a href={p.path} target="_blank" rel="noopener">{p.name}</a></td>
                  <td className="num">{p.count}</td>
                  <td className="stats-col-bar"><span className="barlist__track"><span className="barlist__fill chart-fill--s1" style={{ width: `${(p.count / peak) * 100}%` }} /></span></td>
                  <td className="num">{p.time}</td><td className="num">-</td><td className="num">-</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="stats-note stats-muted">Google and Bing positions show here once Search Console and Bing Webmaster Tools are connected.</p>
      </section>

      <section className="stats-section"><h2>Every page people read</h2><BarList rows={r.pages} extraLabel="Time on page" tone="s1" max={20} /></section>
      <section className="stats-section"><h2>Country</h2><BarList rows={r.countries} tone="s3" max={8} /></section>
    </>
  );
}
