// Sample office data for filming the SCA Properties office screens (website stats + enquiries) in video 07.
// LOCAL ONLY: the SCA Properties copy is started WITHOUT its Supabase/Resend/Turnstile keys (launch config
// "sca-properties-video"), so it reads nextjs-claude/.data and never Neil's real figures or clients.
// Everything written here is made up (names end in @example.co.za) and is removed again by `restore`.
//
//   BACKUP_DIR=<scratch> node scripts/video/scap-demo-data.mjs setup
//   BACKUP_DIR=<scratch> node scripts/video/scap-demo-data.mjs restore

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { randomUUID } from "node:crypto";
import path from "node:path";

const DATA = "C:/Users/ignat/Local Sites/sca-properties/nextjs-claude/.data";
const BACKUP = process.env.BACKUP_DIR;
if (!BACKUP) throw new Error("Set BACKUP_DIR (a scratch folder outside the project)");
const mode = process.argv[2];

if (mode === "restore") {
  if (!existsSync(path.join(BACKUP, "portal.json"))) throw new Error("No backup in BACKUP_DIR");
  rmSync(DATA, { recursive: true, force: true });
  cpSync(BACKUP, DATA, { recursive: true });
  console.log("Restored SCA Properties .data");
  process.exit(0);
}
if (mode !== "setup") throw new Error("Use setup or restore");
if (!existsSync(path.join(BACKUP, "portal.json"))) { mkdirSync(BACKUP, { recursive: true }); cpSync(DATA, BACKUP, { recursive: true }); console.log("Backed up .data"); }

// A seeded random, so every run films the same picture.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const pick = (list) => { let r = rnd() * list.reduce((s, [, w]) => s + w, 0); for (const [v, w] of list) if ((r -= w) <= 0) return v; return list[0][0]; };

const PAGES = [["/", 30], ["/services", 10], ["/levy-clearance", 9], ["/switching-managing-agent", 8], ["/compliance", 6], ["/holiday-complexes", 5],
  ["/guides", 6], ["/faq", 6], ["/areas", 5], ["/request-proposal", 5], ["/contact", 5], ["/about", 4]];
const SOURCES = [["Google search", 46], ["Direct or shared link", 22], ["AI assistant (ChatGPT etc.)", 8], ["WhatsApp", 9], ["Bing search", 6], ["Facebook", 5], ["Sister sites (SCA, CPE, Cabana Mio)", 4]];
const HOST = { "Google search": "www.google.com", "Bing search": "www.bing.com", "AI assistant (ChatGPT etc.)": "chatgpt.com", WhatsApp: "l.wl.co", Facebook: "m.facebook.com", "Sister sites (SCA, CPE, Cabana Mio)": "www.sca-za.com" };
const DEVICES = [["Phone", 62], ["Computer", 31], ["Tablet", 7]];

const lines = [];
const now = Date.now();
for (let d = 42; d >= 0; d--) {
  const day = new Date(now - d * 864e5);
  const weekday = day.getDay();
  const base = (weekday === 0 || weekday === 6 ? 9 : 18) + Math.round((42 - d) * 0.25);
  const visits = Math.round(base * (0.75 + rnd() * 0.5));
  for (let v = 0; v < visits; v++) {
    const visitor = randomUUID().slice(0, 16);
    const source = pick(SOURCES), device = pick(DEVICES);
    const pages = 1 + Math.floor(rnd() * 3.2);
    let at = new Date(day); at.setHours(7 + Math.floor(rnd() * 13), Math.floor(rnd() * 60), 0, 0);
    if (at.getTime() > now) continue;
    for (let p = 0; p < pages; p++) {
      const id = randomUUID();
      lines.push(JSON.stringify({ t: "view", id, at: at.toISOString(), path: p === 0 && rnd() < 0.5 ? "/" : pick(PAGES), source, ref_host: HOST[source] ?? null, device, country: "ZA", visitor, seconds: 0 }));
      lines.push(JSON.stringify({ t: "time", id, seconds: 15 + Math.floor(rnd() * 150) }));
      at = new Date(at.getTime() + 60_000 + rnd() * 120_000);
    }
  }
}
writeFileSync(path.join(DATA, "site-events.jsonl"), lines.join("\n") + "\n");

const PEOPLE = [
  ["proposal", "Thandi Mkhize", "Trustee", "Seaview Gardens", "24"], ["clearance", "Pieter van Wyk", "Conveyancer", "Coral Bay", "1"],
  ["contact", "Ayesha Naidoo", "Owner", "Kingsburgh Heights", "1"], ["health-check", "Johan Botha", "Chairperson", "Dune Ridge", "36"],
  ["proposal", "Lindiwe Dlamini", "Trustee", "Palm Court", "18"], ["clearance", "Mark Pillay", "Conveyancer", "Warner Sands", "1"],
  ["contact", "Sipho Ndlovu", "Owner", "Illovo Shores", "1"], ["proposal", "Karen Smit", "Managing trustee", "Toti Mews", "42"],
  ["health-check", "Ravi Govender", "Trustee", "Doonside Villas", "12"], ["clearance", "Elsabe Fourie", "Conveyancer", "Seaview Gardens", "1"],
];
const leads = PEOPLE.map(([kind, name, role, scheme, units], i) => JSON.stringify({
  kind, name, email: `${name.split(" ")[0].toLowerCase()}@example.co.za`, phone: "082 000 00" + String(10 + i), role, scheme, units,
  message: kind === "proposal" ? "We'd like a proposal to take over management from next year." : kind === "clearance" ? "Levy clearance needed for a transfer." : kind === "health-check" ? "Please run the scheme health check." : "Question about the levy statement.",
  source: "Website", consent_at: new Date(now - (i * 2.3 + 0.4) * 864e5).toISOString(), extra: { reference: `SCA-DEMO-${101 + i}` },
}));
writeFileSync(path.join(DATA, "leads.jsonl"), leads.join("\n") + "\n");
console.log(`Sample data: ${lines.length / 2} page views over 6 weeks, ${leads.length} enquiries (all made up)`);
