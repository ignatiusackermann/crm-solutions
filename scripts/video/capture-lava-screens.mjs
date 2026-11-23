// Captures the Lava-SA screens Janet walks through in video 04 (one-take tour, /video/lava).
// Tall phone-width screenshots (540 px wide at 2x) saved to public/video/lava/.
//
// Runs against Lava-SA's LOCAL copy (launch config "lava-sa-3310"). That copy reads the REAL
// Supabase store, so nothing here writes anything: the cart lives in the browser only, the
// checkout is never submitted, and every office screen has customer names, emails and phone
// numbers blurred in the page BEFORE the screenshot is taken (see MASK).
//
//   node scripts/video/capture-lava-screens.mjs [only-this-id] [--raw]
//   --raw: office screens WITHOUT the blur, written to the scratchpad dir given in RAW_DIR, for checking the mask only.

import { spawn } from "node:child_process";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import os from "node:os";

const SITE = "http://localhost:3310";
const ENV = "C:/Users/ignat/Local Sites/lava-sa/nextjs/.env.local";
const OUT = path.resolve("public/video/lava");
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const PORT = 9336;
const W = 540, H = 960, SCALE = 2;
const args = process.argv.slice(2);
const raw = args.includes("--raw");
const only = args.find((a) => !a.startsWith("--"));
const RAW_DIR = process.env.RAW_DIR;
if (raw && !RAW_DIR) throw new Error("--raw needs RAW_DIR (a scratch folder, never the project)");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const env = (k) => (readFileSync(ENV, "utf8").match(new RegExp(`^${k}=(.+)$`, "m"))?.[1] ?? "").trim().replace(/^['"]|['"]$/g, "");

// Off screen everywhere: dev badge, cookie banner, floating buttons.
const HIDE = `nextjs-portal{display:none!important} [class*=cookie-consent],[class*=CookieConsent],[aria-label*=cookie i],[aria-labelledby*=cookie i]{display:none!important}
  [class*=whatsapp-float],[class*=wa-float],[aria-label*=WhatsApp i][class*=fixed]{display:none!important}`;

// Signs in to the local admin (credentials from Lava-SA's .env.local, never printed).
const signIn = `(async () => { await fetch('/api/admin/login', { method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ username: ${JSON.stringify(env("ADMIN_USERNAME"))}, password: ${JSON.stringify(env("ADMIN_PASSWORD"))} }) }); })()`;

// Blurs personal details on office screens: emails and phone numbers in any text, and any cell,
// link or heading that holds a person's name (columns/fields labelled customer, name, contact, caller, visitor).
const MASK = `(() => {
  const email = /[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+/g, phone = /(\\+?27|0)[\\d\\s()-]{8,}\\d/g;
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const hits = [];
  while (walk.nextNode()) { const n = walk.currentNode; if (email.test(n.nodeValue) || phone.test(n.nodeValue)) hits.push(n); email.lastIndex = 0; phone.lastIndex = 0; }
  hits.forEach((n) => { const el = n.parentElement; if (el) el.style.filter = 'blur(6px)'; });
  // Table columns whose header names a person.
  document.querySelectorAll('table').forEach((t) => {
    const heads = [...t.querySelectorAll('thead th, tr:first-child th')].map((th) => th.textContent.trim().toLowerCase());
    heads.forEach((h, i) => { if (/customer|name|contact|caller|visitor|email|phone|address|client/.test(h))
      t.querySelectorAll('tbody tr').forEach((tr) => { const td = tr.children[i]; if (td) td.style.filter = 'blur(6px)'; }); });
  });
  document.querySelectorAll('[data-pii],[class*=customer-name],[class*=customerName],[class*=contact-name]').forEach((el) => (el.style.filter = 'blur(6px)'));
  // Lava-SA's own figures stay private too: every rand amount on an office screen is blurred.
  const money = /R\\s?\\d[\\d\\s,.]*/;
  const w2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w2.nextNode()) { const n = w2.currentNode; if (money.test(n.nodeValue) && n.parentElement) n.parentElement.style.filter = 'blur(7px)'; }
})()`;

// Tall screenshots draw fixed/sticky bars in the middle of the page: the header goes back to the
// top of the page, and floating buttons (Janet, WhatsApp, pay bar) are hidden.
const UNFIX = `(() => {
  document.querySelectorAll('body *').forEach((el) => {
    const p = getComputedStyle(el).position;
    if (p !== 'fixed' && p !== 'sticky') return;
    const r = el.getBoundingClientRect();
    if (r.top < 160 && r.height < 300 && r.width > innerWidth * 0.8) { el.style.position = 'relative'; el.style.top = 'auto'; }
    else el.style.display = 'none';
  });
})()`;

// Checkout filled with a made-up customer (typed only, never submitted).
const FILL = `(async () => {
  const set = (el, v) => { const d = Object.getOwnPropertyDescriptor(el.__proto__, 'value'); d.set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); };
  // The fields have no names: match on the label printed just above each one.
  const labelOf = (i) => (i.labels?.[0]?.textContent || i.parentElement?.querySelector('label')?.textContent || i.parentElement?.parentElement?.querySelector('label')?.textContent || '');
  const byLabel = (re) => [...document.querySelectorAll('input:not([name=website])')].find((i) => re.test(labelOf(i)));
  const f = { first: [/first/i, 'Johan'], last: [/last|surname/i, 'Botha'], email: [/e-?mail/i, 'johan@example.com'], phone: [/phone|cell/i, '082 000 0000'] };
  Object.values(f).forEach(([re, v]) => { const i = byLabel(re); if (i) set(i, v); });
  await new Promise(r => setTimeout(r, 500));
})()`;

const SCREENS = [
  { id: "home", url: `${SITE}/`, maxH: 2600 },
  { id: "hunter", url: `${SITE}/applications/hunter-game`, maxH: 2600 },
  { id: "v300", url: `${SITE}/v300-premium-x`, maxH: 3000 },
  // YouTube players draw blank in tall screenshots: show each video's own thumbnail (what a visitor sees) instead.
  { id: "lavatv", url: `${SITE}/lava-tv`, maxH: 2400, post: `(async () => {
    const imgs = [...document.querySelectorAll('iframe[src*="youtube"]')].map((f) => {
      const id = f.src.match(/embed\\/([\\w-]+)/)?.[1]; if (!id) return null;
      const box = document.createElement('div'); box.style.cssText = 'position:absolute;inset:0;background:#000 center/cover no-repeat;display:grid;place-items:center';
      const img = new Image(); img.src = 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; box.style.backgroundImage = 'url(' + img.src + ')';
      box.innerHTML = '<svg width="68" height="48" viewBox="0 0 68 48"><path d="M66.5 7.7A8.5 8.5 0 0 0 60.5 1.7C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4A8.5 8.5 0 0 0 1.5 7.7C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="red"/><path d="M45 24 27 14v20" fill="#fff"/></svg>';
      f.replaceWith(box); return new Promise((r) => { img.onload = img.onerror = r; });
    });
    await Promise.all(imgs.filter(Boolean)); await new Promise(r => setTimeout(r, 500)); })()` },
  { id: "cart", url: `${SITE}/v300-premium-x`, then: `${SITE}/cart`, maxH: 2000, fill: true,
    // Fill the cart from the product page's own button (browser storage only), then open the cart.
    pre: `(async () => { const b = [...document.querySelectorAll('button')].find((x) => /add to cart/i.test(x.textContent)); b?.click(); await new Promise(r => setTimeout(r, 1200)); })()` },
  { id: "rewards", url: `${SITE}/rewards`, maxH: 2400 },
  { id: "account", url: `${SITE}/manuals/v300-series`, maxH: 1800 },
  { id: "office", url: `${SITE}/admin`, admin: true, maxH: 2600 },
  { id: "orders", url: `${SITE}/admin/orders`, admin: true, maxH: 2000 },
  { id: "chats", url: `${SITE}/admin/janet-chats`, admin: true, maxH: 2400 },
  { id: "customers", url: `${SITE}/admin/customers`, admin: true, maxH: 2000 },
];

mkdirSync(OUT, { recursive: true });
const profile = path.join(os.tmpdir(), `lava-shots-${Date.now()}`);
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
const evaluate = async (expression) => (await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true })).result?.value;
const go = async (url) => {
  const loaded = new Promise((r) => listeners.push((m) => m.method === "Page.loadEventFired" && r()));
  await send("Page.navigate", { url });
  await Promise.race([loaded, sleep(45000)]);
  await sleep(3000);
};

await send("Page.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: SCALE, mobile: true });
await send("Emulation.setUserAgentOverride", { userAgent: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36" });
await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });

// Cookie choice made up front (essential only), so the banner never covers a screen.
await go(`${SITE}/`);
await evaluate(`localStorage.setItem('lava_cookie_consent', JSON.stringify({ necessary: true, analytics: false, marketing: false, decided: true, timestamp: Date.now() }))`);
let signedIn = false;

const manifest = {};
for (const s of SCREENS) {
  if (only && s.id !== only) continue;
  if (raw && !s.admin) continue;
  if (s.admin && !signedIn) { await evaluate(signIn); signedIn = true; }
  await go(s.url);
  if (s.pre) await evaluate(s.pre);
  if (s.then) await go(s.then);
  await evaluate(`(() => { const st = document.createElement('style'); st.textContent = ${JSON.stringify(HIDE)}; document.head.appendChild(st); })()`);
  await evaluate(`(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
    scrollTo(0, 0); await new Promise(r => setTimeout(r, 900)); })()`);
  await evaluate(UNFIX);
  if (s.fill) await evaluate(FILL);
  if (s.post) await evaluate(s.post);
  if (s.admin && !raw) await evaluate(MASK);
  const full = await evaluate("document.documentElement.scrollHeight");
  const h = Math.min(full, s.maxH);
  const shot = await send("Page.captureScreenshot", { format: "jpeg", quality: 88, captureBeyondViewport: h > H, clip: { x: 0, y: 0, width: W, height: h, scale: 1 } });
  writeFileSync(path.join(raw ? RAW_DIR : OUT, `${s.id}.jpg`), Buffer.from(shot.data, "base64"));
  manifest[s.id] = { w: W, h };
  console.log(`  ✓ ${s.id}.jpg (${W}×${h})${raw ? " RAW (scratch only)" : ""}`);
}
ws.close();
edge.kill();
await sleep(500);
try { rmSync(profile, { recursive: true, force: true }); } catch {}
if (!only && !raw) writeFileSync(path.join(OUT, "screens.json"), JSON.stringify(manifest, null, 2));
