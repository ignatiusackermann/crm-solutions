import "server-only";
import { formatDay, formatSeconds, type Report, type Row } from "@/lib/server/stats";

/**
 * The stats email, every Monday and Thursday at 09:00 (as CPE and Cabana Mio). Email-safe HTML:
 * inline styles and hex, the documented exception to the colour engine, because email programmes
 * ignore CSS variables. The values are globals.css block 1: --midnight, --blue, --copper, --line etc.
 * Status colours: #1e6a50 up (--success), #c62828 down.
 */
const NAVY = "#071726", TEAL = "#123b74", CORAL = "#c75c36", MIST = "#f5f2ea", LINE = "#dce3e8", MUTED = "#526172", COPY = "#13283c";
const SITE = "https://www.crmsolutions.app";
const FONT = "font-family:'Segoe UI',Helvetica,Arial,sans-serif";
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

function change(now: number, before: number, label: string): string {
  if (!before) return ""; // nothing counted then: no comparison
  const pct = Math.round(((now - before) / before) * 100);
  return pct === 0 ? `same as ${label}` : `${pct > 0 ? "+" : "-"}${Math.abs(pct)}% on ${label}`;
}

const DAY_WORDS: Record<number, string> = { 3: "three", 4: "four", 7: "seven" };

/** A coloured tile; a note starting with + or - is coloured green or red. */
const figure = (label: string, value: string, note = "", accent = false) => {
  const edge = accent ? CORAL : TEAL, wash = accent ? "#f5ddd4" : "#e7ecf3";
  const noteColour = note.startsWith("+") ? "#1e6a50" : note.startsWith("-") ? "#c62828" : MUTED;
  const arrow = note.startsWith("+") ? "▲ " : note.startsWith("-") ? "▼ " : "";
  return `<td width="33%" valign="top" style="padding:4px"><div style="background:${wash};border-top:4px solid ${edge};border-radius:6px;padding:12px 12px 14px">
<div style="${FONT};font-size:11px;letter-spacing:1px;text-transform:uppercase;color:${MUTED}">${esc(label)}</div>
<div style="font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:28px;color:${accent ? CORAL : NAVY};padding-top:4px">${esc(value)}</div>
${note ? `<div style="${FONT};font-size:12px;font-weight:700;color:${noteColour};padding-top:2px">${arrow}${esc(note.replace(/^[+-]/, ""))}</div>` : ""}</div></td>`;
};

/** A bar drawn with table cells, so it shows in every email programme. */
const bar = (share: number, colour: string) => {
  const w = Math.max(2, Math.round((share || 0) * 100));
  if (!share) colour = "#e7ecf3";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td width="${w}%" style="background:${colour};height:8px;font-size:0;line-height:0">&nbsp;</td><td style="background:#e7ecf3;height:8px;font-size:0;line-height:0">&nbsp;</td></tr></table>`;
};

function table(title: string, rows: Row[], head: string, extraHead?: string, max = 8, colour = TEAL): string {
  if (!rows.length) return "";
  const peak = Math.max(...rows.map(r => r.count));
  const cell = `padding:7px 10px;border-bottom:1px solid ${LINE};${FONT};font-size:14px`;
  const body = rows.slice(0, max).map((r, i) =>
    `<tr style="background:${i % 2 ? MIST : "#ffffff"}"><td style="${cell};color:${COPY}">${esc(r.label)}<div style="padding-top:5px">${bar(r.count / peak, colour)}</div></td>`
    + `<td align="right" style="${cell};color:${COPY}">${r.count}</td>`
    + (extraHead ? `<td align="right" style="${cell};color:${MUTED};white-space:nowrap">${esc(r.extra ?? "")}</td>` : "") + `</tr>`).join("");
  const th = `padding:6px 10px;${FONT};font-size:11px;text-transform:uppercase;letter-spacing:1px;color:${MUTED}`;
  return `<p style="margin:26px 0 8px;${FONT};font-size:15px;color:${NAVY}"><strong>${esc(title)}</strong></p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
<tr><td style="${th}">${esc(head)}</td><td align="right" style="${th}">Count</td>${extraHead ? `<td align="right" style="${th}">${esc(extraHead)}</td>` : ""}</tr>
${body}</table>`;
}

export function statsEmail(r: Report, opts: { dashboard?: boolean } = {}) {
  const period = `${formatDay(r.from)} to ${formatDay(r.to)}`;
  const n = r.cameTotal;
  const subject = `CRM Solutions website: ${r.visitors} visitor${r.visitors === 1 ? "" : "s"}, ${n} enquir${n === 1 ? "y" : "ies"} (${period})`;
  const link = `${SITE}/admin/traffic?days=30`;

  const dayPeak = Math.max(1, ...r.daily.map(d => d.views));
  const daily = r.daily.slice(Math.max(0, r.daily.findIndex(d => d.views > 0)))
    .map(d => `<tr><td width="90" style="padding:5px 10px;${FONT};font-size:14px;color:${MUTED};white-space:nowrap">${esc(formatDay(d.day))}</td><td width="55%" style="padding:5px 10px">${bar(d.views / dayPeak, TEAL)}</td><td align="right" style="padding:5px 10px;${FONT};font-size:14px;color:${COPY};white-space:nowrap">${d.visitors} visitors · ${d.views} pages</td></tr>`).join("");
  const title = DAY_WORDS[r.days] ? `The last ${DAY_WORDS[r.days]} days on crmsolutions.app` : `The last ${r.days} days on crmsolutions.app`;

  const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body style="margin:0;background:${MIST};${FONT}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:${opts.dashboard ? "0" : "24px"}">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;max-width:600px;width:100%">
<tr><td style="background:${NAVY};padding:16px 24px;color:#ffffff;${FONT};font-weight:700;letter-spacing:1px">CRM SOLUTIONS · WEBSITE STATS</td></tr>
<tr><td style="padding:24px">
<p style="margin:0 0 4px;font-family:'Segoe UI',Helvetica,Arial,sans-serif;font-size:20px;color:${NAVY}">${esc(title)}</p>
<p style="margin:0 0 18px;font-size:14px;color:${MUTED}">${esc(period)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
${figure("Visitors", String(r.visitors), change(r.visitors, r.previous.visitors, r.previous.label))}
${figure("Pages viewed", String(r.views), change(r.views, r.previous.views, r.previous.label))}
${figure("Enquiries", String(r.cameTotal), "", true)}
</tr><tr>
${figure("Average visit", formatSeconds(r.avgVisitSeconds))}
${figure("Time on a page", formatSeconds(r.avgPageSeconds))}
${figure("Calls booked", String(r.bookings))}
</tr></table>
${r.came.length ? table("What came in", r.came, "Enquiry", undefined, 8, CORAL) : `<p style="margin:26px 0 0;font-size:14px;color:${MUTED}">No enquiries in these days.</p>`}
${daily ? `<p style="margin:26px 0 8px;font-size:15px;color:${NAVY}"><strong>Day by day</strong></p><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${daily}</table>` : `<p style="margin:26px 0 0;font-size:14px;color:${MUTED}">No visits counted in these days yet.</p>`}
${table("How far visitors got", r.steps, "Step", "Share", 4)}
${table("Pages people read", r.pages, "Page", "Time on page", 10)}
${table("Where visitors came from", r.sources, "Source", undefined, 8, CORAL)}
${table("Phone or computer", r.devices, "Device", undefined, 3)}
${table("Country", r.countries, "Country", undefined, 5)}
${opts.dashboard ? "" : `<p style="margin:28px 0 0"><a href="${link}" style="display:inline-block;background:${CORAL};color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:999px;font-weight:700">See 7, 30 or 90 days on the dashboard</a></p>`}
<p style="margin:24px 0 0;font-size:12px;color:${MUTED};line-height:1.5">Counted by the website itself, without cookies. A visitor is one person on one day. The office is not counted. "Direct or shared link" means a typed address, a bookmark, or a link shared in WhatsApp or email. Sent every Monday and Thursday at 09:00 by the CRM Solutions website.</p>
</td></tr></table></td></tr></table></body></html>`;

  const text = [
    `CRM Solutions website stats, ${period}`, "",
    `Visitors: ${r.visitors} (${change(r.visitors, r.previous.visitors, r.previous.label) || "-"})`,
    `Pages viewed: ${r.views}`,
    `Enquiries: ${r.cameTotal} (Discovery Calls booked: ${r.bookings})`,
    `Average visit: ${formatSeconds(r.avgVisitSeconds)} · Time on a page: ${formatSeconds(r.avgPageSeconds)}`, "",
    "How far visitors got:", ...r.steps.map(s => `  ${s.label}: ${s.count} (${s.extra})`), "",
    "Top pages:", ...r.pages.slice(0, 8).map(p => `  ${p.label}: ${p.count} (${p.extra})`), "",
    "Where visitors came from:", ...r.sources.slice(0, 8).map(s => `  ${s.label}: ${s.count}`), "",
    `More: ${link}`,
  ].join("\n");

  return { subject, html, text };
}
