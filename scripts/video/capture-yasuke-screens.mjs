// Captures the Yasuke Safety screens Sandy walks through in video 05 (one-take tour, /video/yasuke).
// Phone-width screenshots (540 px wide at 2x) saved to public/video/yasuke/.
//
// Runs against Yasuke's LOCAL copy (launch config "yasuke-nextjs", port 3006). Localhost has no
// Supabase keys, so every write lands in nextjs/.data (JSON files), never the live database, and no
// email key, so notifications only reach the local outbox. Stage the data first and restore it after:
//   BACKUP_DIR=<scratch> node scripts/video/yasuke-demo-data.mjs setup
//   node scripts/video/capture-yasuke-screens.mjs [only-this-id]
//   BACKUP_DIR=<scratch> node scripts/video/yasuke-demo-data.mjs restore
// The steps run in order and some change the data (Pedro signs, then rates), so run the whole list
// after a fresh setup; [only-this-id] is for the read-only screens.

import { spawn } from "node:child_process";
import { copyFileSync, mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const SITE = "http://localhost:3006";
const OUT = path.resolve("public/video/yasuke");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const PORT = 9337;
const W = 540, H = 960, SCALE = 2;
// Optional comma list of screen ids. Put a screen that signs in (e.g. dashboard) first when the others need the session.
const only = process.argv.slice(2).find((a) => !a.startsWith("--"))?.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const HIDE = `nextjs-portal{display:none!important}`;

// Signs in through the site's own one-time-code routes (on localhost the code comes back in the reply).
const signIn = (phone, scope = "portal") => `(async () => {
  const s = await (await fetch('/api/portal/otp/start', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ phone: ${JSON.stringify(phone)}, scope: ${JSON.stringify(scope)} }) })).json();
  if (!s.demoCode) return 'no code: ' + JSON.stringify(s);
  const v = await fetch('/api/portal/otp/verify', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ phone: ${JSON.stringify(phone)}, code: s.demoCode, scope: ${JSON.stringify(scope)} }) });
  return v.ok ? 'ok' : 'verify failed ' + v.status; })()`;

// Phone numbers and email addresses blurred on office screens (demo contacts, but Yasuke's own numbers show too).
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
  const d = Object.getOwnPropertyDescriptor(el.__proto__, 'value'); d.set.call(el, ${JSON.stringify(v)}); el.dispatchEvent(new Event('input', { bubbles: true })); return 'ok'; })()`;
const clickText = (re, tag = "button") => `(async () => { const b = [...document.querySelectorAll(${JSON.stringify(tag)})].find((x) => ${re}.test(x.textContent)); if (!b) return 'missing'; b.click(); await new Promise(r => setTimeout(r, 1500)); return 'ok'; })()`;
const clickSel = (sel) => `(async () => { const b = document.querySelector(${JSON.stringify(sel)}); if (!b) return 'missing ' + ${JSON.stringify(sel)}; b.click(); await new Promise(r => setTimeout(r, 1200)); return 'ok'; })()`;

// Each screen: url, optional `act` (scripts run before the shot, in order), `from` (CSS selector the
// shot starts at, 80 px above it), `maxH`, `mask`, `sign` (draw a signature on the pad first).
const SCREENS = [
  // Part 1: the app on his phone, found on Google
  { id: "home", url: `${SITE}/en`, maxH: 2600 },
  { id: "install", url: `${SITE}/en`, viewport: true, act: [`(async () => { localStorage.removeItem('ys-pwa-install-shown'); window.dispatchEvent(new Event('ys-install-open')); await new Promise(r => setTimeout(r, 1500)); })()`] },
  { id: "offline", url: `${SITE}/en/offline`, maxH: 1400 },
  { id: "moatize", url: `${SITE}/en/where-we-supply/moatize`, maxH: 2400 },
  { id: "siteinfo", url: `${SITE}/en/site-info`, maxH: 2600 },

  // Part 2: forty men start Thursday
  { id: "kits", url: `${SITE}/en/ppe-kits`, maxH: 2400 },
  { id: "kit", url: `${SITE}/en/ppe-kits/plant-operator`, maxH: 2600, act: [setValue("input[type=number]", "40"), clickSel("[data-add-to-quote]")], from: "input[type=number]", fromOffset: 520 },
  { id: "basket", url: `${SITE}/en/quote`, maxH: 3000 },
  { id: "upload", url: `${SITE}/en/quote`, maxH: 1800, from: "input[type=file]", fromOffset: 700,
    act: [setValue("#q-company", "Mina Demo de Carvão, Lda"), setValue("#q-name", "Pedro Demo"), setValue("#q-phone", "+258 84 000 0003")] },
  { id: "demo", url: `${SITE}/en/demo`, maxH: 1800 },

  // Part 3: a private office for every mine (Pedro, stores, on the training mine)
  { id: "door", url: `${SITE}/en/portal/login`, maxH: 2200 },
  { id: "dashboard", url: `${SITE}/en/portal`, signIn: "+258 84 000 0003", maxH: 2600 },
  { id: "approved", url: `${SITE}/en/portal/approved`, maxH: 2400 },
  { id: "team", url: `${SITE}/en/portal/team`, maxH: 2000, mask: true },
  { id: "quote", url: `${SITE}/en/portal/requests/YS-R-0002`, maxH: 3000 },
  { id: "proforma", url: `${SITE}/en/portal/requests/YS-R-0007/proforma`, maxH: 2600, mask: true },
  { id: "dnote", url: `${SITE}/en/portal/requests/YS-R-0013/delivery-note`, maxH: 2600, mask: true },
  { id: "sign", url: `${SITE}/en/portal/requests/YS-R-0013`, maxH: 1700, from: "canvas", fromOffset: 640, sign: true,
    act: [`(() => { const i = [...document.querySelectorAll('input')].find((x) => x.autocomplete === 'name'); if (!i) return 'missing name';
      const d = Object.getOwnPropertyDescriptor(i.__proto__, 'value'); d.set.call(i, 'Pedro Demo'); i.dispatchEvent(new Event('input', { bubbles: true })); return 'ok'; })()`] },
  { id: "signed", url: null, maxH: 2400, act: [clickText("/confirm|confirmar/i"), `new Promise(r => setTimeout(() => { location.reload(); r('ok'); }, 800))`], reload: true },
  { id: "invoice", url: `${SITE}/en/portal/requests/YS-R-0013/invoice`, maxH: 2600, mask: true },

  // Part 4: the Reputation Manager
  { id: "rate5", url: `${SITE}/en/portal/requests/YS-R-0013`, maxH: 1700, from: "#rate-comment", fromOffset: 520, act: [
    clickSel("button[aria-label='5 stars']"),
    setValue("#rate-comment", "Delivered to the wash plant a day early. Every size right, and the driver waited while we counted."),
    `(() => { const c = [...document.querySelectorAll('input[type=checkbox]')].find((x) => /may publish/i.test(x.parentElement?.textContent || '')); if (!c) return 'missing'; c.click(); return 'ok'; })()`,
  ] },
  { id: "thanks5", url: null, maxH: 1400, from: "h2, strong", fromOffset: 300, act: [clickText("/send rating/i")], fromText: /thank you/i },
  { id: "rate2", url: `${SITE}/en/portal/requests/YS-R-0014`, signIn: "+258 84 000 0002", maxH: 1700, from: "#rate-comment", fromOffset: 520, act: [
    clickSel("button[aria-label='2 stars']"),
    setValue("#rate-comment", "Two boxes of gloves were missing and nobody called us back."),
  ] },
  { id: "thanks2", url: null, maxH: 1400, act: [clickText("/send rating/i")], fromText: /director will contact/i },
  { id: "outbox", url: `${SITE}/en/admin/outbox`, signIn: "+27 76 180 9799", signInScope: "admin", maxH: 2400, mask: true },
  { id: "admin", url: `${SITE}/en/admin`, maxH: 2400, from: "#reputation", fromOffset: 60, mask: true },
  { id: "approve", url: `${SITE}/en/admin`, maxH: 2400, from: "#reputation", fromOffset: 60, mask: true,
    act: [`(async () => { const r = await fetch('/api/admin/requests/YS-R-0013/rating', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ state: 'approved' }) }); await new Promise(r2 => setTimeout(r2, 500)); location.reload(); return r.ok ? 'ok' : 'approve failed ' + r.status; })()`], reload: true },
  { id: "public", url: `${SITE}/en`, maxH: 1400, from: "#what-mines-say", fromOffset: 20 },
];

mkdirSync(OUT, { recursive: true });
const profile = path.join(os.tmpdir(), `yasuke-shots-${Date.now()}`);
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
await go(`${SITE}/en`);

const manifestPath = path.join(OUT, "screens.json");
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
for (const s of SCREENS) {
  if (only && !only.includes(s.id)) continue;
  if (s.signIn) console.log(`  sign-in ${s.signIn}: ${await evaluate(signIn(s.signIn, s.signInScope))}`);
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
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 88, captureBeyondViewport: true, clip: { x: 0, y, width: W, height: h, scale: 1 } });
  writeFileSync(path.join(OUT, `${s.id}.jpg`), Buffer.from(shot.data, "base64"));
  manifest[s.id] = { w: W, h };
  console.log(`  ✓ ${s.id}.jpg (${W}×${h}, from y=${y})`);
}
ws.close();
edge.kill();
await sleep(500);
try { rmSync(profile, { recursive: true, force: true }); } catch {}
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

// The app icon, for the home-screen scene.
copyFileSync("C:/Users/ignat/Local Sites/yasuke-safety/nextjs/public/icons/icon-192.png", path.join(OUT, "icon.png"));
