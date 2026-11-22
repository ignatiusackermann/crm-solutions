// Captures the CPE screens Pearl walks through in video 03 (one-take tour, /video/cpe).
// Tall phone-width screenshots (540 px wide at 2x), saved to public/video/cpe/, so the
// tour page can pan each one like a screen recording while Pearl speaks.
//
// Runs against CPE's LOCAL copy (launch config "cpe-4360") with the invented sample
// families switched on first:  node scripts/video/cpe-demo-data.mjs on
// Nothing is submitted and Neil's live Supabase is never touched.
//
//   node scripts/video/capture-cpe-screens.mjs [only-this-id]

import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const SITE = "http://localhost:4360";
const ENV = "C:/Users/ignat/Local Sites/CPE - Coastal Preferred Escapes/nextjs/.env.local";
const OUT = path.resolve("public/video/cpe");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const PORT = 9335;
const W = 540, H = 960, SCALE = 2;
const only = process.argv[2];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const adminKey = () => (readFileSync(ENV, "utf8").match(/^ADMIN_KEY=(.+)$/m)?.[1] ?? "").trim().replace(/^['"]|['"]$/g, "");

// Off screen in every capture: dev badge, spam check, floating buttons, cookie/offer pop-ups.
const HIDE = `nextjs-portal{display:none!important} .fo-modal,.fo-peek{display:none!important} .cf-turnstile,.turnstile{display:none!important}
  .wa-float,[class*=whatsapp-float],[class*=wa-fab]{visibility:hidden!important}
  [aria-labelledby=consent-title],.consent{display:none!important}
  .site-header{position:relative!important;top:auto!important}`;

const signIn = `(async () => { document.querySelector('#key').value = ${JSON.stringify(adminKey())}; document.querySelector('#who').value = 'Office';
  document.querySelector('#signIn').requestSubmit(); await new Promise(r => setTimeout(r, 3500)); })()`;

// maxH: how much of the page to keep (CSS px). Each becomes <id>.jpg.
const SCREENS = [
  { id: "home", url: `${SITE}/`, maxH: 2600, hide: ".pearl-launch{visibility:hidden!important}" },
  { id: "packages", url: `${SITE}/packages/`, maxH: 3200, hide: ".pearl-launch{visibility:hidden!important}" },
  { id: "calendar", url: `${SITE}/calendar/`, maxH: 2600, hide: ".pearl-launch{visibility:hidden!important}",
    run: `(async () => { document.querySelector('.cal-band--white')?.click(); await new Promise(r => setTimeout(r, 1200)); })()` },
  { id: "apply", url: `${SITE}/checkout/?package=white`, maxH: 2400, hide: ".pearl-launch{visibility:hidden!important}",
    run: `(async () => {
      const set = (s, v) => { const el = document.querySelector(s); if (!el) return; const d = Object.getOwnPropertyDescriptor(el.__proto__, 'value'); d.set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); };
      document.querySelector('.checkout__pkg--white input, .checkout__pkg--white')?.click();
      set('#a-name', 'Lindiwe Dlamini'); set('#a-email', 'lindiwe@example.com'); set('#a-tel', '082 000 0000');
      await new Promise(r => setTimeout(r, 600)); })()` },
  { id: "reference", url: `${SITE}/checkout/pay/?ref=CPE-W60-M014`, maxH: 2000, hide: ".pearl-launch{visibility:hidden!important}" },
  { id: "office", url: `${SITE}/admin/`, maxH: 3000, run: signIn, hide: ".pearl-launch{visibility:hidden!important}" },
  { id: "chats", url: `${SITE}/admin/`, maxH: 2400, hide: ".pearl-launch{visibility:hidden!important}",
    run: `(async () => { ${signIn.slice(1, -3)}; document.querySelector('[data-tab=chats]')?.click(); await new Promise(r => setTimeout(r, 1200));
      document.querySelector('#chatList, [data-panel=chats]')?.querySelector('button, summary, .admin__item, li')?.click(); await new Promise(r => setTimeout(r, 1000)); })()` },
  { id: "member", url: `${SITE}/members/signin/?t=video-demo-member-link`, then: `${SITE}/members/`, maxH: 2800, hide: ".pearl-launch{visibility:hidden!important}" },
];

mkdirSync(OUT, { recursive: true });
const profile = path.join(os.tmpdir(), `cpe-shots-${Date.now()}`);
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
    msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
  } else if (msg.method) listeners.forEach((l) => l(msg));
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = nextId++;
  pending.set(id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;
const go = async (url) => {
  const loaded = new Promise((r) => listeners.push((m) => m.method === "Page.loadEventFired" && r()));
  await send("Page.navigate", { url });
  await Promise.race([loaded, sleep(20000)]);
  await sleep(2500);
};

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: SCALE, mobile: true });
await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36" });
await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });

const manifest = {};
for (const s of SCREENS) {
  if (only && s.id !== only) continue;
  await go(s.url);
  if (s.then) await go(s.then);
  await evaluate(`(() => { const st = document.createElement('style'); st.textContent = ${JSON.stringify(HIDE + (s.hide ?? ""))}; document.head.appendChild(st); })()`);
  if (s.run) await evaluate(s.run);
  // Scroll the whole page once so lazy images and reveal-on-scroll content are in.
  if (!s.viewport) await evaluate(`(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
    document.querySelectorAll('[data-reveal],.reveal,.fade-up').forEach(e => e.classList.add('is-visible','in-view','revealed')); scrollTo(0, 0); await new Promise(r => setTimeout(r, 800)); })()`);
  const full = await evaluate("document.documentElement.scrollHeight");
  const h = Math.min(full, s.maxH);
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 88, captureBeyondViewport: s.maxH > H, clip: { x: 0, y: 0, width: W, height: h, scale: 1 } });
  writeFileSync(path.join(OUT, `${s.id}.jpg`), Buffer.from(shot.data, "base64"));
  manifest[s.id] = { w: W, h };
  console.log(`  ✓ ${s.id}.jpg (${W}×${h})`);
}
ws.close();
edge.kill();
await sleep(500);
try { rmSync(profile, { recursive: true, force: true }); } catch {}
if (!only) writeFileSync(path.join(OUT, "screens.json"), JSON.stringify(manifest, null, 2));
