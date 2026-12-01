// Captures the Star Aesthetic Centre screens Niki walks through in video 10 (/video/star).
// Phone-width screenshots (540 px wide at 2x) saved to public/video/star/.
//
// READ-ONLY against the LIVE site www.staraesthetic.co.za: forms are filled with a made-up client for the
// picture but NEVER submitted, nothing is booked or bought, Niki's voice is never started.
//
//   node scripts/video/capture-star-screens.mjs [id,id,...]

import { spawn } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const SITE = "https://staraesthetic.co.za";
const OUT = path.resolve("public/video/star");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const PORT = 9339;
const W = 540, H = 960, SCALE = 2;
const only = process.argv.slice(2).find((a) => !a.startsWith("--"))?.split(",");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const HIDE = `nextjs-portal{display:none!important}`;
const UNFIX = `(() => {
  document.querySelectorAll('body *').forEach((el) => {
    const p = getComputedStyle(el).position;
    if (p !== 'fixed' && p !== 'sticky') return;
    const r = el.getBoundingClientRect();
    if (r.top < 160 && r.height < 300 && r.width > innerWidth * 0.8) { el.style.position = 'relative'; el.style.top = 'auto'; }
    else el.style.display = 'none';
  });
})()`;

const clickText = (re, tag = "button") => `(async () => { const b = [...document.querySelectorAll(${JSON.stringify(tag)})].find((x) => ${re}.test(x.textContent)); if (!b) return 'missing'; b.click(); await new Promise(r => setTimeout(r, 1200)); return 'ok'; })()`;
const clickSel = (sel) => `(async () => { const b = document.querySelector(${JSON.stringify(sel)}); if (!b) return 'missing ' + ${JSON.stringify(sel)}; b.click(); await new Promise(r => setTimeout(r, 1200)); return 'ok'; })()`;
const byPlaceholder = (re, v) => `(() => { const el = [...document.querySelectorAll('input,textarea')].find((i) => ${re}.test(i.placeholder)); if (!el) return 'missing ' + ${JSON.stringify(String(re))};
  const d = Object.getOwnPropertyDescriptor(el.__proto__, 'value'); d.set.call(el, ${JSON.stringify(v)}); el.dispatchEvent(new Event('input', { bubbles: true })); return 'ok'; })()`;

// Decline non-essential cookies, and hide Netlify's "Powered by Netlify" pill in the picture only.
const DECLINE = `(async () => { const b = [...document.querySelectorAll('button')].find((x) => /^decline$/i.test(x.textContent.trim())); if (b) b.click(); await new Promise(r => setTimeout(r, 1500)); return 'ok'; })()`;
const NO_NETLIFY = `(() => { let n = 0; document.querySelectorAll('body *').forEach((e) => { const cs = getComputedStyle(e); if (cs.position !== 'fixed') return;
  const r = e.getBoundingClientRect(); if (r.bottom < innerHeight - 220 || r.height > 260) return;
  if (/niki/i.test(e.textContent) || e.querySelector('[aria-label*=Niki i], [class*=niki i]')) return; e.style.display = 'none'; n++; }); return n ? 'ok' : 'nothing hidden'; })()`;

const SCREENS = [
  // Part 1: the clinic and Dr Bangalee
  { id: "home", url: `${SITE}/`, maxH: 2400 },
  { id: "niki", url: `${SITE}/`, viewport: true, act: [DECLINE, NO_NETLIFY] },
  { id: "doctor", url: `${SITE}/dr-rajeev-bangalee`, maxH: 2400 },
  { id: "treatments", url: `${SITE}/treatments`, maxH: 2600 },
  // Part 2: found, then booked
  { id: "antiwrinkle", url: `${SITE}/treatments/botox-treatment`, maxH: 2600 },
  { id: "weightloss", url: `${SITE}/treatments/the-medi-lean-weight-loss-program`, maxH: 2400 },
  { id: "assessment", url: `${SITE}/skin-assessment`, maxH: 2200 },
  { id: "book", url: `${SITE}/book`, maxH: 2400 },
  // Part 3: shop, vouchers, rewards
  { id: "shop", url: `${SITE}/shop`, maxH: 2600 },
  { id: "vouchers", url: `${SITE}/gift-vouchers`, maxH: 2400 },
  { id: "rewards", url: `${SITE}/rewards`, maxH: 2400 },
  // Part 4: reviews
  { id: "review", url: `${SITE}/submit-review`, maxH: 2200,
    act: [`(async () => { const b = document.querySelector("button[aria-label*='5']"); if (b) b.click(); return 'ok'; })()`] },
];

mkdirSync(OUT, { recursive: true });
const profile = path.join(os.tmpdir(), `star-shots-${Date.now()}`);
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

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: SCALE, mobile: true });
await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36" });
await go(`${SITE}/`);

const manifestPath = path.join(OUT, "screens.json");
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, "utf8")) : {};
for (const s of SCREENS) {
  if (only && !only.includes(s.id)) continue;
  if (s.url) await go(s.url);
  await evaluate(`(() => { const st = document.createElement('style'); st.textContent = ${JSON.stringify(HIDE)}; document.head.appendChild(st); })()`);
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

