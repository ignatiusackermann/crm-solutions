// Shot list for video 03 (Coastal Preferred Escapes), portrait only.
// Recorded on CPE's local copy (port 4360, launch config "cpe-4360"), whose records live in a
// git-ignored JSON file, filled with invented sample families by cpe-demo-data.mjs.
// Nothing reaches Neil's live Supabase. Nothing is submitted: the form is typed into, then the
// payment page of a sample application is opened directly.

import { readFileSync } from "node:fs";

export const name = "03-cpe";
const SITE = "http://localhost:4360";
const ENV = "C:/Users/ignat/Local Sites/CPE - Coastal Preferred Escapes/nextjs/.env.local";
// The local admin password, read here and typed in off camera (never printed).
const adminKey = () => (readFileSync(ENV, "utf8").match(/^ADMIN_KEY=(.+)$/m)?.[1] ?? "").trim().replace(/^['"]|['"]$/g, "");

// Off screen in every shot: the Next.js dev badge, the spam check, and Pearl's button
// and the WhatsApp button (they appear only in Pearl's own shot).
export const css = `nextjs-portal{display:none!important} .fo-modal,.fo-peek{display:none!important} .cf-turnstile,.turnstile{display:none!important}
  .pearl-launch,.wa-float,[class*=whatsapp-float],[class*=wa-fab]{visibility:hidden!important}`;

const adminSignIn = async (s) => {
  await s.evaluate(`(() => { document.querySelector('#key').value = ${JSON.stringify(adminKey())}; document.querySelector('#who').value = 'Office';
    document.querySelector('#signIn').requestSubmit(); })()`);
  await new Promise((r) => setTimeout(r, 3500));
};

export const shots = [
  // Part 2
  {
    id: "p2-hero",
    url: `${SITE}/`,
    run: async (s) => { await s.hold(7); },
  },
  {
    id: "p2-packages",
    url: `${SITE}/packages/`,
    run: async (s) => {
      await s.hold(1);
      await s.scrollToElement(".finder, [data-chooser], .chooser", 2, 90);
      await s.hold(1);
      await s.scrollTo(0.3, 6);
      await s.hold(1);
    },
  },
  {
    id: "p2-calendar",
    url: `${SITE}/calendar/`,
    run: async (s) => {
      await s.scrollToElement(".cal-bands", 1.5, 120);
      await s.hold(0.8);
      await s.click(".cal-band--white");
      await s.hold(1.2);
      await s.scrollToElement(".cal-list, .cal-detail", 1.5, 140);
      await s.hold(3);
    },
  },
  {
    id: "p2-apply",
    url: `${SITE}/checkout/?package=white`,
    run: async (s) => {
      await s.click(".checkout__pkg--white input, .checkout__pkg--white");
      await s.scrollToElement("#a-name", 1.2, 220);
      await s.type("#a-name", "Lindiwe Dlamini");
      await s.type("#a-email", "lindiwe@example.com");
      await s.type("#a-tel", "082 000 0000");
      await s.hold(1);
      // The page the family lands on, for a sample application already in the local file.
      await s.goto(`${SITE}/checkout/pay/?ref=CPE-W60-M014`);
      await s.hold(5);
    },
  },
  // Part 3
  {
    id: "p3-office",
    url: `${SITE}/admin/`,
    run: async (s) => {
      await adminSignIn(s);
      // Open on the tabs and the applications list (the counter tiles fill a phone screen).
      await s.evaluate("(() => { const t = document.querySelector('.admin__tabs'); if (t) scrollTo(0, t.getBoundingClientRect().top + scrollY - 140); })()");
      await s.hold(2.5);
      await s.scrollTo(await s.evaluate("scrollY + 650"), 4);
      await s.hold(1.5);
    },
  },
  {
    id: "p3-chats",
    url: `${SITE}/admin/`,
    run: async (s) => {
      await adminSignIn(s);
      await s.click("[data-tab=chats]");
      await new Promise((r) => setTimeout(r, 1200));
      await s.evaluate("document.querySelector('#chatList, [data-panel=chats]')?.querySelector('button, summary, .admin__item, li')?.click()");
      await new Promise((r) => setTimeout(r, 1000));
      await s.evaluate("window.scrollTo(0, 0)");
      await s.hold(2);
      await s.scrollTo(0.4, 4);
      await s.hold(1.5);
    },
  },
  {
    id: "p3-member",
    url: `${SITE}/members/signin/?t=video-demo-member-link`,
    run: async (s) => {
      await s.goto(`${SITE}/members/`);
      await s.hold(2);
      await s.scrollTo(0.35, 6);
      await s.hold(1.5);
    },
  },
  {
    id: "p3-campaigns",
    url: `${SITE}/comrades/`,
    run: async (s) => {
      await s.hold(3);
      await s.scrollTo(0.2, 4);
      await s.hold(1);
    },
  },
  {
    id: "p3-pearl",
    css: ".pearl-launch{visibility:visible!important}",
    url: `${SITE}/`,
    run: async (s) => {
      await s.scrollTo(0.12, 1.5);
      await s.hold(2.5);
      await s.click(".pearl-launch");
      await s.hold(4);
    },
  },
  // Part 4
  {
    id: "p4-pullback",
    url: `${SITE}/`,
    run: async (s) => {
      await s.evaluate("window.scrollTo(0, document.documentElement.scrollHeight)");
      await new Promise((r) => setTimeout(r, 1500));
      await s.scrollTo(0, 9);
      await s.hold(1.5);
    },
  },
];
