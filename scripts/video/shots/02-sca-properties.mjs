// Shot list for video 02 (docs/videos/02-sca-properties-whatsapp.md), portrait only.
// Recorded on the local build (sca-properties/nextjs-claude, port 3230).
// Nothing is ever submitted: forms are typed into with sample data, the
// thank-you page is opened directly, and no booking is made.
// The portal is signed into with the seeded DEMO trustee (lib/portal/seed.ts),
// whose scheme is labelled "Demo Scheme (example data)".

export const name = "02-sca-properties";
const SITE = "http://localhost:3230";

// Off screen in every shot: the Next.js dev badge, the spam-check box (it shows
// an error on localhost), the install card and Claire's button, which each
// appear only in their own shot below.
export const css = `nextjs-portal{display:none!important} .turnstile{display:none!important} .pwa-card,.claire-launch{visibility:hidden!important}`;

const setSelect = (s, selector, pick) =>
  s.evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return;
    const opt = [...el.options].find(o => o.value && ${pick ? `/${pick}/i.test(o.textContent)` : "true"});
    if (!opt) return;
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(el, opt.value);
    el.dispatchEvent(new Event('change', { bubbles: true }));
  })()`);

export const shots = [
  // Part 2
  {
    id: "p2-hero",
    url: `${SITE}/`,
    run: async (s) => { await s.hold(5); },
  },
  {
    id: "p2-hero-line",
    url: `${SITE}/`,
    run: async (s) => {
      await s.hold(1.5);
      await s.scrollToElement(".hero__inner p", 1.5, 260);
      await s.hold(6);
    },
  },
  {
    id: "p2-guides",
    url: `${SITE}/guides`,
    run: async (s) => {
      await s.hold(1.5);
      await s.scrollToElement("h2", 2.5, 120);
      await s.scrollTo(0.45, 6);
      await s.hold(1.5);
    },
  },
  {
    id: "p2-health-check",
    url: `${SITE}/health-check`,
    run: async (s) => {
      await s.scrollToElement(".hc", 1.5, 90);
      await s.hold(0.8);
      // Answer the first topic, one row at a time, then move to step 2.
      const rows = await s.evaluate("document.querySelectorAll('.hc .check__row').length");
      for (let i = 0; i < rows; i++) {
        await s.evaluate(`document.querySelectorAll('.hc .check__row')[${i}].querySelectorAll('input')[${i === 2 ? 2 : 0}]?.click()`);
        await s.hold(0.45);
      }
      await s.evaluate(`[...document.querySelectorAll('.hc button.btn-primary')].pop()?.click()`);
      await s.hold(0.4);
      await s.scrollToElement(".hc", 0.8, 90);
      await s.hold(2.5);
    },
  },
  {
    id: "p2-proposal",
    url: `${SITE}/request-proposal`,
    run: async (s) => {
      await s.scrollToElement("#request-proposal-name", 1.2, 200);
      await s.type("#request-proposal-name", "Lindiwe Naidoo");
      await setSelect(s, "#request-proposal-role", "trustee");
      await s.type("#request-proposal-email", "lindiwe@example.com");
      await s.type("#request-proposal-scheme", "Seaview holiday complex, Scottburgh");
      await s.hold(1);
      // The real thank-you page, as the form opens it (sample name and reference).
      await s.evaluate(`sessionStorage.setItem('sca:last-request', JSON.stringify({ first: 'Lindiwe', ref: 'SCA-P-7K3Q' }))`);
      await s.goto(`${SITE}/thank-you/proposal`);
      await s.hold(5);
    },
  },
  // Part 3
  {
    id: "p3-book",
    url: `${SITE}/book`,
    run: async (s) => {
      await s.scrollToElement(".booking", 1.2, 90);
      await s.hold(0.6);
      await s.click(".booking__kinds button:nth-child(2)");
      await s.hold(0.8);
      await setSelect(s, "#bk-town", "scottburgh");
      await s.hold(1.2);
      await s.scrollToElement(".booking__days", 1.2, 140);
      await s.evaluate("document.querySelector('.booking__days button:not([disabled])')?.click()");
      await s.hold(1);
      await s.evaluate("document.querySelector('.booking__times button')?.click()");
      await s.hold(3.5);
    },
  },
  {
    id: "p3-portal",
    url: `${SITE}/portal/login`,
    run: async (s) => {
      // Sign in off camera (no frames are captured until the first hold).
      await s.evaluate(`document.querySelector('#portal-email').value = 'trustee@sca-demo.test'; document.querySelector('#portal-password').value = 'demo-trustee-2026';`);
      await s.click("form button[type=submit]");
      await new Promise((r) => setTimeout(r, 4000));
      await s.goto(`${SITE}/portal`);
      await s.hold(2);
      await s.scrollTo(0.38, 6);
      await s.hold(1.5);
    },
  },
  {
    id: "p3-office",
    url: `${SITE}/portal/login`,
    run: async (s) => {
      // The office side of the CRM, signed in as the seeded DEMO office user, off camera.
      await s.evaluate(`document.querySelector('#portal-email').value = 'office@sca-demo.test'; document.querySelector('#portal-password').value = 'demo-office-2026';`);
      await s.click("form button[type=submit]");
      await new Promise((r) => setTimeout(r, 4000));
      await s.goto(`${SITE}/portal/admin`);
      // Only the labelled demo booking on screen: drop any local test booking with a real address.
      await s.evaluate(`document.querySelectorAll('table.data tbody tr').forEach(tr => { if (!/sca-demo\.test/.test(tr.textContent)) tr.remove(); })`);
      // Open on the Money section (the live diary has no demo bookings to show).
      await s.evaluate(`(() => { const h = [...document.querySelectorAll('h2')].find(e => e.textContent.trim() === 'Money'); if (h) scrollTo(0, h.getBoundingClientRect().top + scrollY - 150); })()`);
      await s.hold(1.5);
      await s.scrollTo(0.32, 7);
      await s.hold(1.5);
    },
  },
  {
    id: "p3-install",
    css: ".pwa-card{visibility:visible!important}",
    url: `${SITE}/guides`,
    run: async (s) => {
      await s.hold(1);
      await s.evaluate("window.dispatchEvent(new Event('sca-install-open'))");
      await s.hold(5);
    },
  },
  {
    id: "p3-claire-corner",
    css: ".claire-launch{visibility:visible!important}",
    url: `${SITE}/`,
    run: async (s) => {
      await s.scrollTo(0.25, 2);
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
