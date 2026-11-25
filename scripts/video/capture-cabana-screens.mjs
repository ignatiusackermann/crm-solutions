// Captures the Cabana Mio screens Cheryl walks through in video 06 (one-take tour, /video/cabana).
// Phone-width screenshots (540 px wide at 2x) saved to public/video/cabana/.
//
// Runs against Cabana Mio's LOCAL copy (launch config "cabana-4420"). Localhost has no Supabase or
// Resend keys, so every booking and review lands in nextjs/.data/cabana-mio.json and no email is sent.
// Availability is still checked live against NightsBridge (read-only). Back the data file up first
// and copy it back after:
//   cp "../Cabana Mio/nextjs/.data/cabana-mio.json" <scratch>/cabana-mio.backup.json
//   node scripts/video/capture-cabana-screens.mjs [only-these-ids]
//   cp <scratch>/cabana-mio.backup.json "../Cabana Mio/nextjs/.data/cabana-mio.json"
// The steps run in order and some change the data (the club books, a guest reviews), so run the whole
// list after a fresh copy; [only-these-ids] is for the read-only screens.

import { spawn } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const SITE = "http://localhost:4420";
const OUT = path.resolve("public/video/cabana");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const PORT = 9338;
const W = 540, H = 960, SCALE = 2;
const only = process.argv.slice(2).find((a) => !a.startsWith("--"))?.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Office password from the site's own local env file (never printed).
const ADMIN_KEY = readFileSync("C:/Users/ignat/Local Sites/Cabana Mio/nextjs/.env.local", "utf8").match(/^ADMIN_KEY=(.*)$/m)?.[1]?.trim() ?? "";

// Dev badge and the cookie banner.
const HIDE = `nextjs-portal,.consent{display:none!important}`;

const MASK = `(() => {
  const email = /[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+/, phone = /\\+?\\d[\\d\\s()-]{8,}\\d/;
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode; if ((email.test(n.nodeValue) || phone.test(n.nodeValue)) && n.parentElement) n.parentElement.style.filter = 'blur(6px)'; }
})()`;

const UNFIX = `(() => {
  document.querySelectorAll('body *').forEach((el) => {
    const p = getComputedStyle(el).position;
    if (p !== 'fixed' && p !== 'sticky') return;
    const r = el.getBoundingClientRect();
    if (r.top < 160 && r.height < 300 && r.width > innerWidth * 0.8) { el.style.position = 'relative'; el.style.top = 'auto'; }
    else el.style.display = 'none';
  });
})()`;

const setValue = (sel, v) => `(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return 'missing ' + ${JSON.stringify(sel)};
  const d = Object.getOwnPropertyDescriptor(el.__proto__, 'value'); d.set.call(el, ${JSON.stringify(v)}); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); return 'ok'; })()`;
const clickSel = (sel, wait = 1200) => `(async () => { const b = document.querySelector(${JSON.stringify(sel)}); if (!b) return 'missing ' + ${JSON.stringify(sel)}; b.click(); await new Promise(r => setTimeout(r, ${wait})); return 'ok'; })()`;
const waitVisible = (sel, ms = 20000) => `(async () => { for (let t = 0; t < ${ms}; t += 250) { const e = document.querySelector(${JSON.stringify(sel)}); if (e && !e.hidden && e.offsetHeight) return 'ok'; await new Promise(r => setTimeout(r, 250)); } return 'timeout ' + ${JSON.stringify(sel)}; })()`;
const officeIn = `(() => { sessionStorage.setItem('cm-admin', ${JSON.stringify(ADMIN_KEY)}); setTimeout(() => location.reload(), 100); return 'ok'; })()`;
const demoBooking = (inD, outD, chalets, name) => `(async () => { const r = await fetch('/api/book/', { method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ checkIn: '${inD}', checkOut: '${outD}', chalets: ${chalets}, name: '${name}', email: 'demo@example.com', phone: '082 000 0000', notes: 'DEMO DATA', consent: true, addons: [] }) });
  const j = await r.json(); return j.ok ? 'ok' : 'book ' + JSON.stringify(j); })()`;
const tab = (name) => clickSel(`[data-tab=${name}]`, 1800);

// Each screen: url, optional `act` (scripts run in order before the shot), `from` (selector the shot starts at,
// `fromOffset` px above it) or `fromText`, `maxH`, `mask`, `viewport` (just the visible screen), `reload`.
const SCREENS = [
  // Part 1: the club plans the weekend
  { id: "home", url: `${SITE}/`, viewport: true },
  { id: "prices", url: `${SITE}/`, maxH: 1500, fromText: /^From R1,400 a night$/ },
  { id: "july", url: `${SITE}/events/durban-july-2027/`, maxH: 2000 },
  { id: "events", url: `${SITE}/events/`, maxH: 2200 },
  { id: "map", url: `${SITE}/map/`, maxH: 1800 },
  { id: "weather", url: `${SITE}/weather/`, maxH: 2000 },
  { id: "todo", url: `${SITE}/things-to-do/`, maxH: 2200 },

  // Part 2: booked direct (Sipho is invented; NightsBridge is only read)
  { id: "free", url: `${SITE}/book/?in=2027-07-02&out=2027-07-04`, maxH: 1500, from: "#stepChalets", fromOffset: 40,
    act: [waitVisible("#pick", 25000), clickSel("#more", 800)] },
  { id: "details", url: null, maxH: 1500, from: "#stepDetails", fromOffset: 40,
    act: [setValue("#fName", "Sipho Mokoena"), setValue("#fEmail", "sipho@example.com"), setValue("#fPhone", "082 000 0001"),
      setValue("#fNotes", "Twelve of us for the Durban July. Arriving Friday about 3pm."), clickSel("#fConsent", 300)] },
  { id: "held", url: null, maxH: 1700, from: "#stepDone", fromOffset: 40, act: [clickSel("#reserve", 3000), waitVisible("#stepDone")] },

  // Part 3: Cally's office (local demo data; contact details blurred)
  { id: "office", url: `${SITE}/admin/`, maxH: 940, mask: true, act: [demoBooking("2027-05-13", "2027-05-16", 1, "Naidoo family (demo)"), demoBooking("2027-07-09", "2027-07-12", 3, "Golf four, Pretoria (demo)"), officeIn], reload: true, width: 900 },
  { id: "blocks", width: 900, url: null, maxH: 1700, mask: true, act: [tab("blocks")] },
  { id: "seasons", width: 900, url: null, maxH: 2000, act: [tab("seasons")] },
  { id: "eventsadmin", width: 900, url: null, maxH: 2000, act: [tab("events")] },

  // Part 4: reviews
  { id: "reviews", url: `${SITE}/`, maxH: 1800, from: "#reviews", fromOffset: 20 },
  { id: "write", url: `${SITE}/reviews/write/`, maxH: 1800, from: "#reviewForm", fromOffset: 120, act: [
    `(() => { const r = document.querySelector('[name=rating][value="5"]'); if (!r) return 'missing rating'; r.click(); return 'ok'; })()`,
    setValue("#rvTitle", "Perfect for the Durban July"),
    setValue("#rvBody", "Two chalets side by side for twelve of us. A braai on Friday, the races on Saturday, a swim on Sunday morning, and the office had everything ready when we arrived."),
    setValue("#rvName", "Sipho"), setValue("#rvTown", "Johannesburg"), setValue("#rvEmail", "sipho@example.com"),
    clickSel("#rvPublish", 200), clickSel("#rvConsent", 200)] },
  { id: "google", url: null, maxH: 1300, from: "#rvDone", fromOffset: 120, act: [clickSel("#rvSend", 3000), waitVisible("#rvDone")] },
  { id: "approve", width: 900, url: `${SITE}/admin/`, maxH: 1800, mask: true, act: [tab("reviews")] },
];

mkdirSync(OUT, { recursive: true });
const profile = path.join(os.tmpdir(), `cabana-shots-${Date.now()}`);
const edge = spawn(EDGE, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  "--hide-scrollbars", "--no-first-run", "--disable-extensions", "about:blank"], { stdio: "ignore" });

let target;
for (let i = 0; i < 40 && !target; i++) {
  await sleep(250);
  try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) throw new Error("Edge did not start");
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let nextId = 1;
const pending = new Map();
const listeners = [];
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
  } else if (msg.method) listeners.forEach((l) => l(msg));
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = nextId++;
  pending.set(id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) return "error: " + (r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
  return r.result?.value;
};
const waitLoad = async () => {
  const loaded = new Promise((r) => listeners.push((m) => m.method === "Page.loadEventFired" && r()));
  await Promise.race([loaded, sleep(45000)]);
  await sleep(3000);
};
const go = async (url) => { const w = waitLoad(); await send("Page.navigate", { url }); await w; };

// Draws a short signature on the pad with real mouse strokes (the pad listens to pointer events).
async function drawSignature() {
  // Measure only after the scroll has settled (the site scrolls smoothly).
  await evaluate(`(() => { document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('canvas').scrollIntoView({ block: 'center', behavior: 'instant' }); })()`);
  await sleep(1200);
  const box = await evaluate(`(() => { const r = document.querySelector('canvas').getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }; })()`);
  const pts = [];
  for (let t = 0; t <= 1; t += 0.02) pts.push([0.12 + 0.76 * t, 0.55 + 0.22 * Math.sin(t * 14) * (1 - t * 0.5)]);
  const at = ([fx, fy]) => ({ x: box.x + box.w * fx, y: box.y + box.h * fy });
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...at(pts[0]) });
  await send("Input.dispatchMouseEvent", { type: "mousePressed", button: "left", clickCount: 1, ...at(pts[0]) });
  for (const p of pts.slice(1)) { await send("Input.dispatchMouseEvent", { type: "mouseMoved", button: "left", buttons: 1, ...at(p) }); await sleep(8); }
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", button: "left", clickCount: 1, ...at(pts[pts.length - 1]) });
  await sleep(600);
}

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: SCALE, mobile: true });
await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36" });
await go(`${SITE}/`);

const manifestPath = path.join(OUT, "screens.json");
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
for (const s of SCREENS) {
  if (only && !only.includes(s.id)) continue;
  const sw = s.width ?? W;
  await send("Emulation.setDeviceMetricsOverride", { width: sw, height: H, deviceScaleFactor: SCALE, mobile: sw <= W });
  if (s.url) await go(s.url);
  await evaluate(`(() => { const st = document.createElement('style'); st.textContent = ${JSON.stringify(HIDE)}; document.head.appendChild(st); })()`);
  if (s.sign) await drawSignature();
  for (const a of s.act ?? []) {
    const r = await evaluate(a);
    if (r && r !== "ok") console.log(`  ! ${s.id}: ${r}`);
  }
  if (s.reload) {
    await sleep(1500); await waitLoad().catch(() => {});
    await evaluate(`(() => { const st = document.createElement('style'); st.textContent = ${JSON.stringify(HIDE)}; document.head.appendChild(st); })()`);
  } else if (s.act) await sleep(1200);
  if (s.viewport) {
    const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 88 });
    writeFileSync(path.join(OUT, `${s.id}.jpg`), Buffer.from(shot.data, "base64"));
    manifest[s.id] = { w: W, h: H };
    console.log(`  ✓ ${s.id}.jpg (viewport)`);
    continue;
  }
  await evaluate(`(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 100)); }
    scrollTo(0, 0); await new Promise(r => setTimeout(r, 800)); })()`);
  if (process.env.DEBUG) console.log(await evaluate(`JSON.stringify({ de: document.documentElement.scrollHeight, b: document.body.scrollHeight,
    hov: getComputedStyle(document.documentElement).overflow, bov: getComputedStyle(document.body).overflow, bh: getComputedStyle(document.body).height,
    kids: [...document.body.children].map((c) => c.tagName + '.' + c.className.toString().slice(0, 30) + ':' + c.scrollHeight + ':' + getComputedStyle(c).overflowY) })`));
  await evaluate(UNFIX);
  if (s.mask) await evaluate(MASK);
  let y = 0;
  if (s.fromText) {
    y = await evaluate(`(() => { const re = ${s.fromText}; const el = [...document.querySelectorAll('h1,h2,h3,p,strong')].find((e) => re.test(e.textContent)); return el ? Math.max(0, el.getBoundingClientRect().top + scrollY - 360) : 0; })()`);
  } else if (s.from) {
    y = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(s.from)}); return el ? Math.max(0, el.getBoundingClientRect().top + scrollY - ${s.fromOffset ?? 80}) : 0; })()`);
  }
  const full = await evaluate("document.documentElement.scrollHeight");
  const h = Math.max(H, Math.min(full - y, s.maxH));
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 88, captureBeyondViewport: true, clip: { x: 0, y, width: sw, height: h, scale: 1 } });
  writeFileSync(path.join(OUT, `${s.id}.jpg`), Buffer.from(shot.data, "base64"));
  manifest[s.id] = { w: sw, h };
  console.log(`  ✓ ${s.id}.jpg (${W}×${h}, from y=${y})`);
}
ws.close();
edge.kill();
await sleep(500);
try { rmSync(profile, { recursive: true, force: true }); } catch {}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
