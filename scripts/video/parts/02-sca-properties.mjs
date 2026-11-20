// Parts plan for video 02 (docs/videos/02-sca-properties-whatsapp.md):
// four portrait WhatsApp Status clips, Claire narrating. The video sells CRM
// Solutions (a website with a built-in CRM); SCA Properties is the proof.
// Built by scripts/video/build-status-parts.mjs. One scene per voice line,
// in the order of scripts/video/lines/02-sca-properties.mjs.
//
// Honesty rules from the script: the night is a "picture it" scene; the search
// and chat screens are generic mock-ups (no Google or WhatsApp branding); the
// portal is the labelled demo; Claire says only "soon" about her voice.

import { pathToFileURL } from "node:url";
import path from "node:path";

export const name = "02-sca-properties";

const SCA = "C:/Users/ignat/Local Sites/sca-properties/nextjs-claude";
const url = (p) => pathToFileURL(path.resolve(p)).href;
const FONT = url(`${SCA}/node_modules/@fontsource-variable/montserrat/files/montserrat-latin-wght-normal.woff2`);
const HERO = url(`${SCA}/public/place/hero-holiday-complex.jpg`);
const POOL = `${SCA}/public/place/holiday-complex-pool.jpg`;
const SCA_LOGO = url(`${SCA}/public/brand/logo.png`);
const CRM_LOGO = url("public/brand/crm-solutions-logo-reversed.svg");

// SCA Properties' own brand hue (globals.css: --brand-h 239 / 62%, accent 354 / 94%).
export const baseCss = `
@font-face { font-family: M; src: url("${FONT}") format("woff2"); font-weight: 100 900; }
:root {
  --ink: hsl(239 62% 12%); --brand: hsl(239 62% 38%); --brand-deep: hsl(239 62% 20%);
  --tint: hsl(239 62% 96%); --accent: hsl(354 94% 58%); --white: hsl(0 0% 100%);
}
* { box-sizing: border-box; margin: 0; }
html, body { width: 1080px; height: 1920px; overflow: hidden; font-family: M, sans-serif; }
.cap { position: absolute; left: 44px; right: 44px; top: 1290px; display: flex; justify-content: center; }
.cap span { background: hsl(239 62% 12% / .86); color: var(--white); font-weight: 800; font-size: 62px;
  line-height: 1.16; letter-spacing: -.01em; padding: 30px 44px; border-radius: 26px; text-align: center;
  box-shadow: 0 18px 50px hsl(239 62% 6% / .35); }
.cap span b { color: hsl(354 94% 72%); font-weight: 800; }
.tag { position: absolute; top: 1200px; right: 60px; background: hsl(0 0% 100% / .92); color: var(--ink);
  font-weight: 800; font-size: 34px; padding: 12px 24px; border-radius: 999px; letter-spacing: .04em; }
.demo { position: absolute; top: 1200px; left: 60px; background: var(--accent); color: var(--white);
  font-weight: 800; font-size: 32px; padding: 12px 24px; border-radius: 999px; letter-spacing: .06em; }
.card { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 0 90px; }
.dark { background: radial-gradient(120% 80% at 50% 30%, hsl(239 50% 16%), hsl(239 60% 5%)); color: var(--white); }
`;

// Caption + part tag, drawn over every scene.
export function overlay(scene, part) {
  return `${scene.caption ? `<div class="cap"><span>${scene.caption}</span></div>` : ""}
    ${scene.noTag ? "" : `<div class="tag">${part.tag}</div>`}
    ${scene.demo ? `<div class="demo">DEMO DATA</div>` : ""}`;
}

const phoneSearch = (query, results) => `
  <div class="card dark" style="justify-content:flex-start;padding-top:330px">
    <div style="width:880px;background:var(--white);border-radius:60px;padding:34px 46px;display:flex;align-items:center;gap:26px;box-shadow:0 30px 80px hsl(0 0% 0% / .5)">
      <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="hsl(239 20% 45%)" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
      <span style="font-size:42px;font-weight:600;color:var(--ink);text-align:left;white-space:nowrap">${query}<span style="color:var(--accent)">|</span></span>
    </div>
    ${results ? `<div style="width:880px;margin-top:46px;display:flex;flex-direction:column;gap:30px;text-align:left">
      ${[0, 1, 2].map((i) => `<div style="background:hsl(0 0% 100% / ${i === 0 ? ".97" : ".14"});border-radius:30px;padding:34px 40px">
        ${i === 0
          ? `<div style="font-size:30px;color:hsl(239 20% 45%);font-weight:600">sca-properties.co.za</div>
             <div style="font-size:44px;color:var(--brand);font-weight:800;margin-top:8px">Managing agents, KZN South Coast | SCA Properties</div>
             <div style="font-size:31px;color:hsl(239 15% 35%);margin-top:12px;line-height:1.35">Holiday complexes and sectional title schemes from Durban to Margate.</div>`
          : `<div style="height:26px;width:40%;background:hsl(0 0% 100% / .25);border-radius:13px"></div>
             <div style="height:34px;width:85%;background:hsl(0 0% 100% / .3);border-radius:17px;margin-top:18px"></div>
             <div style="height:26px;width:70%;background:hsl(0 0% 100% / .2);border-radius:13px;margin-top:16px"></div>`}
      </div>`).join("")}
    </div>` : ""}
  </div>`;

// Designed stills, by kind.
export function card(c) {
  switch (c.kind) {
    case "clock":
      return `<div class="card dark"><div style="font-size:300px;font-weight:300;letter-spacing:-.04em;margin-top:-330px">22:10</div>
        <div style="font-size:54px;font-weight:600;opacity:.7;margin-top:10px">Tuesday</div></div>`;
    case "search":
      return phoneSearch("managing agent South Coast", false);
    case "results":
      return phoneSearch("managing agent South Coast", true);
    case "next":
      return `<div class="card dark"><div style="font-size:40px;font-weight:700;letter-spacing:.2em;color:hsl(354 94% 72%);margin-top:-300px">NEXT</div>
        <div style="font-size:120px;font-weight:800;line-height:1.05;margin-top:30px">${c.title}</div>
        <div style="font-size:64px;font-weight:600;opacity:.75;margin-top:40px">${c.sub} &rarr;</div></div>`;
    case "line":
      return `<div class="card dark"><div style="font-size:96px;font-weight:800;line-height:1.12;margin-top:-260px">${c.text}</div></div>`;
    case "share":
      return `<div class="card" style="background:var(--tint);justify-content:flex-start;padding-top:250px">
        <div style="width:900px;display:flex;align-items:center;gap:28px;padding-bottom:36px;border-bottom:3px solid hsl(239 40% 86%)">
          <div style="width:110px;height:110px;border-radius:50%;background:var(--brand);color:var(--white);font-size:52px;font-weight:800;display:flex;align-items:center;justify-content:center">T</div>
          <div style="text-align:left"><div style="font-size:52px;font-weight:800;color:var(--ink)">Trustees</div>
          <div style="font-size:34px;color:hsl(239 15% 40%)">Seaview holiday complex</div></div></div>
        <div style="align-self:flex-end;margin:70px 0 0;width:760px;background:var(--white);border-radius:36px 36px 8px 36px;overflow:hidden;text-align:left;box-shadow:0 20px 50px hsl(239 40% 30% / .18)">
          <div style="height:380px;background:url('${HERO}') center/cover"></div>
          <div style="padding:30px 36px"><div style="font-size:40px;font-weight:800;color:var(--ink)">Managing agents, KZN South Coast | SCA Properties</div>
          <div style="font-size:32px;color:hsl(239 15% 40%);margin-top:10px">sca-properties.co.za</div>
          <div style="font-size:38px;color:var(--ink);margin-top:26px;line-height:1.35">Have a look at this before our next meeting.</div>
          <div style="font-size:28px;color:hsl(239 15% 50%);text-align:right;margin-top:10px">22:52 ✓✓</div></div></div></div>`;
    case "end-site":
      return `<div class="card" style="background:var(--white)">
        <img src="${SCA_LOGO}" style="width:560px;margin-top:-260px">
        <div style="font-size:84px;font-weight:800;color:var(--ink);line-height:1.1;margin-top:90px">See it working<br>for yourself</div>
        <div style="font-size:66px;font-weight:800;color:var(--white);background:var(--brand);padding:30px 50px;border-radius:24px;margin-top:70px">www.sca-properties.co.za</div>
        <div style="font-size:52px;font-weight:600;color:hsl(239 20% 35%);line-height:1.3;margin-top:80px">Website and built-in CRM<br>by CRM Solutions</div></div>`;
    case "end-crm":
      // CRM Solutions' own colours (from its logo), not SCA's.
      return `<div class="card" style="background:#071A2B;color:#F8F4EC">
        <img src="${CRM_LOGO}" style="width:760px;margin-top:-200px">
        <div style="font-size:50px;font-weight:600;opacity:.85;margin-top:70px">Websites with a built-in CRM</div>
        <div style="font-size:84px;font-weight:800;margin-top:90px">Book a Discovery Call</div>
        <div style="font-size:80px;font-weight:800;color:#E67C58;margin-top:40px;letter-spacing:-.01em;white-space:nowrap">crmsolutions.app/call</div>
        <div style="font-size:50px;font-weight:600;margin-top:90px;opacity:.9">Ignatius Ackermann</div>
        <div style="font-size:56px;font-weight:700;margin-top:16px">076 180 9799 <span style="opacity:.7;font-weight:600">(WhatsApp)</span></div></div>`;
  }
  throw new Error(`Unknown card ${c.kind}`);
}

export const parts = [
  {
    id: "part1", tag: "1/4",
    scenes: [
      { card: { kind: "clock" }, caption: "22:10. A Tuesday on the South Coast." },
      { photo: `${SCA}/public/place/hero-holiday-complex.jpg`, dim: 0.28, caption: "Arrears. A leaking roof.<br>An agent nobody can reach." },
      { card: { kind: "search" }, caption: "Most websites are brochures." },
      { card: { kind: "results" }, caption: "Would yours win her tonight?" },
      { card: { kind: "next", title: "A website with a built-in CRM", sub: "Part 2" }, caption: null },
    ],
  },
  {
    id: "part2", tag: "2/4",
    scenes: [
      { clip: "02-p2-hero-line", caption: "Built by <b>CRM Solutions</b>." },
      { clip: "03-p2-guides", caption: "Questions answered at midnight." },
      { clip: "04-p2-health-check", from: 1.5, caption: "Where does my scheme stand?" },
      { clip: "05-p2-proposal", caption: "<b>22:40.</b> Enquiry captured.<br>Reference sent." },
      { card: { kind: "next", title: "Nobody was awake. Nothing was lost.", sub: "Part 3" }, caption: null },
    ],
  },
  {
    id: "part3", tag: "3/4",
    scenes: [
      { clip: "06-p3-book", caption: "Booked. No phone tag." },
      { clip: "08-p3-office", demo: true, caption: "One screen for the whole office." },
      { clip: "07-p3-portal", demo: true, caption: "Every owner. Their own login." },
      { clip: "09-p3-claire-corner", caption: "Claire answers out loud,<br>day or night." },
      { card: { kind: "next", title: "What would this do for your business?", sub: "Part 4" }, caption: null },
    ],
  },
  {
    id: "part4", tag: "4/4",
    scenes: [
      { photo: POOL, dim: 0.2, caption: "They&rsquo;d already decided." },
      { clip: "10-p4-pullback", caption: "Wins the client. Books the meeting.<br>Looks after them." },
      { card: { kind: "line", text: "Your business in 2027:<br>website, CRM<br>and a voice like Claire." }, caption: null },
      { card: { kind: "end-site" }, caption: null, zoom: 0.03 },
      { card: { kind: "end-crm" }, caption: null, zoom: 0.02, hold: 3.5, noTag: true },
    ],
  },
];
