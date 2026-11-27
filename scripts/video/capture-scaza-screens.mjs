// Captures the South Coast Advisory (SCA-ZA) screens Sandy walks through in video 07 (/video/scaza).
// Phone-width screenshots (540 px wide at 2x) saved to public/video/scaza/.
//
// Runs against SCA-ZA's LOCAL copy (launch config "sca-za-3410"). Localhost has no .env.local, so no
// database, email or voice keys: forms are filled for the picture but NEVER submitted, and nothing can
// reach SCA's live Supabase or Neil's inbox. One screen ("sandy") is read from the LIVE site, read-only,
// because Sandy's button only appears where her key is set.
//
//   node scripts/video/capture-scaza-screens.mjs [id,id,...]

import { spawn } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const SITE = "http://localhost:3410";
const LIVE = "https://www.sca-za.co.za";
// SCA Properties (same company) for the office screens and the installable app. Started WITHOUT its live keys
// (launch config "sca-properties-video") on sample data from scap-demo-data.mjs; demo office login from its seed file.
const SCAP = "http://localhost:3231";
const SCAP_LOGIN = `(async () => {
  const set = (el, v) => { const d = Object.getOwnPropertyDescriptor(el.__proto__, 'value'); d.set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); };
  set(document.querySelector('#portal-email'), 'office@sca-demo.test'); set(document.querySelector('#portal-password'), 'demo-office-2026');
  document.querySelector('form.lead-form button[type=submit], form button[type=submit]').click();
  await new Promise(r => setTimeout(r, 4000)); return location.pathname.startsWith('/portal/login') ? 'login failed' : 'ok'; })()`;
const OUT = path.resolve("public/video/scaza");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const PORT = 9338;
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

const SCREENS = [
  // Part 1: found first, on Google and AI assistants
  { id: "home", url: `${SITE}/`, maxH: 2600 },
  { id: "tax", url: `${SITE}/services/tax`, maxH: 2600 },
  { id: "xero", url: `${SITE}/xero`, maxH: 2600 },
  { id: "faq", url: `${SITE}/faq`, maxH: 2400, act: [`(async () => { const d = document.querySelector('details'); if (d) d.open = true; return 'ok'; })()`] },
  { id: "glossary", url: `${SITE}/glossary`, maxH: 2400 },
  { id: "deadlines", url: `${SITE}/resources/sars-deadlines`, maxH: 2600 },

  // Part 2: Sandy answers out loud (her button is only live where her key is set)
  { id: "sandy", url: `${LIVE}/`, viewport: true, act: [`(async () => { for (let i = 0; i < 20; i++) { const b = document.querySelector("[aria-label^='Ask Sandy'], .sandy-launch"); if (b) { b.click(); await new Promise(r => setTimeout(r, 1500)); return 'ok'; } await new Promise(r => setTimeout(r, 500)); } return 'missing'; })()`] },

  // Part 3: every visitor becomes a lead
  { id: "library", url: `${SITE}/resources/library`, maxH: 2600 },
  { id: "guide", url: `${SITE}/resources/library/sars-cipc-deadline-calendar`, maxH: 1900, from: "form", fromOffset: 420,
    act: [byPlaceholder("/^name/i", "Thandi Mkhize"), byPlaceholder("/^email/i", "thandi@example.co.za"), byPlaceholder("/business or work/i", "Owner, building supplies, Amanzimtoti")] },
  { id: "book", url: `${SITE}/book`, maxH: 2200, from: "[aria-label*='times free']", fromOffset: 260,
    act: [`(async () => { const d = [...document.querySelectorAll("button[aria-label*='times free']")][1] ?? document.querySelector("button[aria-label*='times free']"); if (!d) return 'no free date'; d.click(); await new Promise(r => setTimeout(r, 900));
      const t = [...document.querySelectorAll('button')].find((b) => /^[0-9]{2}:[0-9]{2}$/.test(b.getAttribute('aria-label') || '')); if (!t) return 'no time'; t.click(); await new Promise(r => setTimeout(r, 900)); return 'ok'; })()`,
      byPlaceholder("/name/i", "Thandi Mkhize"), byPlaceholder("/phone/i", "082 000 0000"), byPlaceholder("/^email/i", "thandi@example.co.za"), byPlaceholder("/pressure/i", "SARS sent a letter about my VAT. I need help before the deadline.")] },
  { id: "booked", url: null, maxH: 1700, from: "textarea", fromOffset: 640 },

  // Part 4: the Reputation Manager (written or video reviews, approved before publishing)
  { id: "review", url: `${SITE}/review`, maxH: 2600, from: "#review-rating", fromOffset: 380,
    act: [clickSel("button[aria-label='5 stars']"), byPlaceholder("/headline/i", "Ten years, and SARS has never caught us out")] },
  { id: "video", url: `${SITE}/review`, maxH: 2200, from: "#video-subject", fromOffset: 420,
    act: [clickText("/video/i")] },
  { id: "siteinfo", url: `${SITE}/site-info`, maxH: 2600 },
  { id: "services", url: `${SITE}/services`, maxH: 2600 },

  // The office screen, reports and the installable app: SCA Properties, sample data

  { id: "scap-login", url: `${SCAP}/portal/login`, maxH: 1400, act: [SCAP_LOGIN] },
  { id: "stats", url: `${SCAP}/portal/stats`, maxH: 3200 },
  { id: "email", url: `${SCAP}/api/stats/report?preview=1`, maxH: 3000 },
  { id: "enquiries", url: `${SCAP}/portal/enquiries`, maxH: 2400 },
];

mkdirSync(OUT, { recursive: true });
const profile = path.join(os.tmpdir(), `scaza-shots-${Date.now()}`);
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

