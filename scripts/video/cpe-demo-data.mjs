// Sample families for filming CPE's office screen and member area on LOCALHOST only.
// CPE's local copy keeps its records in one git-ignored file (.data/cpe.json; production uses
// Supabase), so this never touches Neil's live data. Names are invented, emails are example.com.
//
//   node scripts/video/cpe-demo-data.mjs on    (backs up cpe.json, writes the sample families)
//   node scripts/video/cpe-demo-data.mjs off   (puts the original file back)

import { readFileSync, writeFileSync, existsSync, copyFileSync, rmSync } from "node:fs";
import { createHash } from "node:crypto";

const DIR = "C:/Users/ignat/Local Sites/CPE - Coastal Preferred Escapes/nextjs/.data";
const FILE = `${DIR}/cpe.json`, BACKUP = `${DIR}/cpe.json.before-video`;
export const MEMBER_TOKEN = "video-demo-member-link";

if (process.argv[2] === "off") {
  if (existsSync(BACKUP)) { copyFileSync(BACKUP, FILE); rmSync(BACKUP); console.log("Original cpe.json restored."); }
  else console.log("No backup found: nothing to restore.");
  process.exit(0);
}
if (!existsSync(BACKUP)) copyFileSync(FILE, BACKUP);
const db = JSON.parse(readFileSync(BACKUP, "utf8"));

const at = (d, h = 9) => new Date(Date.UTC(2026, 10, d, h - 2, 14)).toISOString();   // Nov 2026, SAST
const log = (d, h, text) => ({ at: at(d, h), by: "Office", text });
const app = (ref, d, h, status, band, payment, name, first, week, source = "form", extra = {}) => ({
  ref, created_at: at(d, h), updated_at: at(d, h), status, source, band, type: "membership", payment, name,
  email: `${first.toLowerCase()}@example.com`, phone: "082 000 0000", adults: "2", children: "2", beneficiaries: null,
  week: week.iso, week_label: week.label, pensioner: false, marketing: true, message: null, member_no: null, office_notes: null, chat_id: null,
  log: [log(d, h, "Application received; payment reference issued")], ...extra,
});

db.applications = [
  app("CPE-W60-M014", 20, 21, "new", "white", "monthly", "Lindiwe Dlamini", "Lindiwe", { iso: "2027-07-02", label: "Fri 2 Jul – Fri 9 Jul 2027 (White week)" }, "pearl"),
  app("CPE-R60-M013", 19, 20, "contacted", "red", "monthly", "Pieter van Wyk", "Pieter", { iso: "2027-12-10", label: "Fri 10 Dec – Fri 17 Dec 2027 (Red week)" }),
  app("CPE-B60-M012", 18, 11, "agreement_sent", "blue", "monthly", "Ayesha Patel", "Ayesha", { iso: "2027-08-20", label: "Fri 20 Aug – Fri 27 Aug 2027 (Blue week)" }),
  app("CPE-W60-M011", 16, 19, "approved", "white", "upfront", "Thabo Mokoena", "Thabo", { iso: "2027-10-01", label: "Fri 1 Oct – Fri 8 Oct 2027 (White week)" }, "form", { member_no: "W-0011" }),
];
db.enquiries = [
  { ref: "CPE-E021", created_at: at(20, 22), updated_at: at(20, 22), status: "new", kind: "contact", name: "Karen Botha", email: "karen@example.com",
    phone: "083 000 0000", topic: "Membership", venue: null, message: "Can my parents share our week if we can't go one year?", marketing: false, office_notes: null, log: [] },
];
db.leads = [
  { ref: "CPE-LC-B-007", created_at: at(19, 6), updated_at: at(19, 6), status: "new", category: "comrades", band: "blue", name: "Sipho", surname: "Ndlovu",
    email: "sipho@example.com", city: "Johannesburg", marketing: true, page: "/comrades/", phone: null, answers: null, result: null, office_notes: null, log: [] },
  { ref: "CPE-LG-B-003", created_at: at(18, 15), updated_at: at(18, 15), status: "contacted", category: "golf", band: "blue", name: "Johan", surname: "Kruger",
    email: "johan@example.com", city: "Pretoria", marketing: true, page: "/golf/", phone: null, answers: null, result: null, office_notes: null, log: [] },
];
db.chats = [
  { id: "chat-demo-1", started_at: at(20, 21), updated_at: at(20, 21), page: "/", seen: false, office_notes: null, application_ref: "CPE-W60-M014",
    turns: [
      { role: "caller", text: "Hi Pearl, can we come in the July school holidays?", at: at(20, 21) },
      { role: "pearl", text: "Yes. July is a White week, so the Preferred Escape package at R1,225 rand a month covers it. Shall I find you a Friday?", at: at(20, 21) },
      { role: "caller", text: "Yes please, the second of July.", at: at(20, 21) },
      { role: "pearl", text: "Done. Your application is in, and your reference is CPE-W60-M014.", at: at(20, 21) },
    ] },
];
db.members = [
  { member_no: "W-0011", created_at: at(17, 10), updated_at: at(17, 10), application_ref: "CPE-W60-M011", status: "active", name: "Thabo Mokoena",
    email: "thabo@example.com", phone: "082 000 0000", band: "white", payment: "upfront", payment_ref: "CPE-W60-M011", monthly: 0, total: 69825,
    start_date: "2026-12-01", founding_no: 7, family: "Thabo, Naledi, Kea (8) and Lesedi (5)", office_notes: null, log: [log(17, 10, "Member created")] },
];
db.payments = [
  { id: "pay-demo-1", member_no: "W-0011", date: "2026-11-17", amount: 69825, method: "EFT", note: "Paid in full", recorded_by: "Office", created_at: at(17, 10) },
];
db.bookings = [
  { ref: "CPE-H-0031", created_at: at(18, 9), updated_at: at(18, 9), member_no: "W-0011", kind: "holiday", start_date: "2027-10-01", end_date: "2027-10-08",
    nights: 7, unit: null, status: "requested", nb_closed: false, nb_closed_by: null, nb_closed_at: null, reason: null, log: [] },
];
db.tokens = [{ hash: createHash("sha256").update(MEMBER_TOKEN).digest("hex"), member_no: "W-0011",
  expires_at: new Date(Date.now() + 2 * 864e5).toISOString(), used_at: null }];

writeFileSync(FILE, JSON.stringify(db, null, 1));
console.log("Sample families written to CPE's local cpe.json (backup kept).");
