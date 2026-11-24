// Prepares Yasuke Safety's LOCAL portal data for filming video 05 (never its live Supabase:
// localhost has no Supabase keys and uses the JSON files in nextjs/.data).
//
//   node scripts/video/yasuke-demo-data.mjs setup     backs .data up to BACKUP_DIR, then stages the film's orders
//   node scripts/video/yasuke-demo-data.mjs restore   puts the backup back
//
// Staged for the film, all on the training mine "Mina Demo de Carvão" (no real mine is named):
//   YS-R-0013  dispatched to the wash plant, waiting for Pedro (stores) to sign
//   YS-R-0014  delivered and signed by João (SHE officer), not yet rated (the 2-star path)
// Earlier test ratings on the AWG training account are removed, so Yolanda's name never shows.

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const DATA = "C:/Users/ignat/Local Sites/yasuke-safety/nextjs/.data";
const BACKUP = process.env.BACKUP_DIR;
if (!BACKUP) throw new Error("Set BACKUP_DIR (a scratch folder outside the project)");
const mode = process.argv[2];

if (mode === "restore") {
  if (!existsSync(path.join(BACKUP, "portal-requests.json"))) throw new Error("No backup found in BACKUP_DIR");
  rmSync(DATA, { recursive: true, force: true });
  cpSync(BACKUP, DATA, { recursive: true });
  console.log("Restored Yasuke .data from backup");
  process.exit(0);
}
if (mode !== "setup") throw new Error("Use setup or restore");

if (!existsSync(path.join(BACKUP, "portal-requests.json"))) {
  mkdirSync(BACKUP, { recursive: true });
  cpSync(DATA, BACKUP, { recursive: true });
  console.log("Backed up .data to", BACKUP);
}
// Always start from the backup, so setup can be run again.
const reqs = JSON.parse(readFileSync(path.join(BACKUP, "portal-requests.json"), "utf8"));
const outbox = JSON.parse(readFileSync(path.join(BACKUP, "outbox.json"), "utf8"));
const counters = JSON.parse(readFileSync(path.join(BACKUP, "counters.json"), "utf8"));

const clone = (o) => JSON.parse(JSON.stringify(o));
const byRef = (ref) => reqs.find((r) => r.ref === ref);
const days = (n) => new Date(Date.now() + n * 86_400_000).toISOString();

for (const r of reqs) delete r.rating;
// The open quote the film shows must still be valid (an expired one says so on screen).
const open = byRef("YS-R-0002");
if (open?.quote) open.quote.validUntil = days(14).slice(0, 10);

// A plant-operator style order for the wash plant, dispatched this morning.
const a = clone(byRef("YS-R-0009"));
Object.assign(a, { ref: "YS-R-0013", accountId: "demo-mina", contactId: "c-pedro", siteId: "lavaria", poRef: "PO-MDC-2041", createdAt: days(-3) });
a.acceptance = { ...a.acceptance, contactId: "c-ana", poNumber: "PO-MDC-2041", acceptedAt: days(-2) };
a.delivery = { ...a.delivery, dispatchedAt: days(0), driver: "Armando", vehicle: "AET 214 MC" };
delete a.delivery.received;
delete a.invoice;
delete a.receipt;
a.status = "dispatched";

// Delivered last week, signed by João, waiting for its rating.
const b = clone(byRef("YS-R-0011"));
Object.assign(b, { ref: "YS-R-0014", accountId: "demo-mina", contactId: "c-joao", siteId: "oficina", poRef: "PO-MDC-2033", createdAt: days(-12) });
b.acceptance = { ...b.acceptance, contactId: "c-ana", poNumber: "PO-MDC-2033", acceptedAt: days(-10) };
b.delivery = { ...b.delivery, dispatchedAt: days(-8), driver: "Armando", vehicle: "AET 214 MC" };
b.delivery.received = { ...b.delivery.received, at: days(-7), by: "João Demo", contactId: "c-joao" };

reqs.push(a, b);
for (const k of Object.keys(counters)) if (k.startsWith("YS-R")) counters[k] = Math.max(counters[k], 14);

writeFileSync(path.join(DATA, "portal-requests.json"), JSON.stringify(reqs, null, 2));
writeFileSync(path.join(DATA, "outbox.json"), JSON.stringify(outbox, null, 2));
writeFileSync(path.join(DATA, "counters.json"), JSON.stringify(counters, null, 2));
console.log("Staged YS-R-0013 (dispatched) and YS-R-0014 (delivered, unrated); test ratings cleared");
