import type { Metadata } from "next";
import Link from "next/link";
import { faqSchema, JsonLd } from "@/lib/json-ld";
import { Preview, SideNav } from "../for-debt-counsellors/sales-parts";
import { DiscoveryCallSection, SiteFooter, StandardHeader } from "../site-components";

// Sales page for aesthetic clinics: sells AestheticBiz. No prices (Discovery Call), no promised
// results, nothing medical. Answering phones and calling back are extras, and the CRM and report
// are built for the clinic, not shown on the demo.
const DEMO = "https://www.aestheticbiz.site";
const description =
  "AestheticBiz: a website for aesthetic clinics with online booking, a voice assistant, a skincare shop, loyalty points, reviews and a built-in CRM.";

export const metadata: Metadata = {
  title: "Websites for Aesthetic Clinics | CRM Solutions",
  description,
  alternates: { canonical: "/for-aesthetic-clinics" },
  openGraph: {
    type: "article",
    locale: "en_ZA",
    siteName: "CRM Solutions",
    url: "https://www.crmsolutions.app/for-aesthetic-clinics",
    title: "The aesthetic clinic website that books while you are closed",
    description,
  },
  robots: { index: true, follow: true },
};

const NAV = [
  { id: "problems", label: "Where clinics lose patients" },
  { id: "features", label: "Features" },
  { id: "pages", label: "Pages" },
  { id: "included", label: "What's included" },
  { id: "extras", label: "Extras" },
  { id: "questions", label: "Questions" },
];

const PROBLEMS = [
  ["After hours", "She decides at 11:40 p.m. Your front desk went home. If nobody answers, she books with the clinic that does."],
  ["Doubt", "She wants to know what it involves, how long it takes and what the downtime is. If your website does not say, she asks someone else."],
  ["One visit only", "She loved the result, but nothing invites her back. The second visit goes to whoever remembers her."],
] as const;

const FEATURES = [
  ["Adel, the voice assistant", "Answers out loud, day and night. She explains treatments in plain words and leaves anything medical to your clinician."],
  ["Online booking", "Patients book a consultation on your own page, under your own name."],
  ["A page for every treatment", "What it involves, how long it takes and the downtime, written so Google and AI assistants can quote it."],
  ["A skin survey", "Two minutes of easy questions. A visitor who is not ready to book becomes someone you can follow up."],
  ["A skincare shop", "Patients order the products your team recommends, even at midnight."],
  ["Gift cards", "Your patients send their friends to you."],
  ["Loyalty points", "Earned on visits and purchases, in your clinic's name, so patients have a reason to return."],
  ["Reviews you approve", "Written or on video. Nothing goes live until you say yes."],
] as const;

const PAGES = [
  ["m-home", "Home", "/", 4800],
  ["m-book", "Book a consultation", "/book", 3600],
  ["m-treatment", "Treatment page", "/treatments", 5200],
  ["m-survey", "Skin survey", "/skin-survey", 2392],
  ["m-shop", "Skincare shop", "/shop", 4800],
  ["m-rewards", "Loyalty points", "/rewards", 4400],
] as const;

const INCLUDED = [
  ["Website", ["Home, treatment pages, booking and reviews", "Skin survey, shop, gift cards and points", "Built around your logo and colours"]],
  ["Adel", ["A live voice assistant on your website", "Answers questions and books consultations", "Leaves medical questions to your clinician"]],
  ["CRM", ["Every enquiry, booking and patient in one place", "Follow-ups so nobody is forgotten", "You decide who on your team sees what"]],
  ["Reports", ["An email every Monday and Thursday at 09:00", "How many people visited and what they read", "Where they came from"]],
] as const;

const FAQ = [
  { q: "How much does it cost?", a: "It depends on your clinic and which parts you need. We agree the full price and dates in writing on the Discovery Call, before you pay anything." },
  { q: "Does the voice assistant give medical advice?", a: "No. She explains how treatments work in general terms and books a consultation. Anything medical is left to your clinician." },
  { q: "The demo is an American clinic. Can you build mine for South Africa?", a: "Yes. The demo is a made-up medical spa in New York with sample names and reviews. Yours carries your own clinic, treatments, Rand prices and South African privacy rules." },
  { q: "My professional body has advertising rules. What then?", a: "You check and approve every word and every review before it goes live. Any part that does not fit your rules is left out." },
  { q: "Do you promise more bookings?", a: "No. Nobody can honestly promise that. We promise the agreed work, tested and finished as written down." },
  { q: "Do I keep my domain and patient data?", a: "Yes. Your domain, email and patient records stay yours." },
];

export default function ForAestheticClinicsPage() {
  return (
    <main className="drb-page" id="top">
      <JsonLd data={faqSchema(FAQ)} />
      <StandardHeader />

      <section className="drb-hero section-shell">
        <div className="drb-hero-copy">
          <p className="eyebrow">For aesthetic clinics and medical spas</p>
          <h1>The clinic website that books while you are closed.</h1>
          <p className="drb-hero-intro">
            AestheticBiz is a website built for aesthetic clinics. <strong>Adel</strong>, its voice
            assistant, answers patients day and night and books their consultations. It sells your
            skincare and rewards loyal patients, all under your clinic&apos;s name.
          </p>
          <ul className="hero-points">
            <li>A live demo you can use today</li>
            <li>Your brand, built from your logo</li>
            <li>One system, not tools stitched together</li>
          </ul>
          <div className="hero-actions drb-hero-actions">
            <Link className="button button-copper" href="/book-discovery-call">
              Book a Discovery Call <span aria-hidden="true">→</span>
            </Link>
            <a className="text-link" href={DEMO} target="_blank" rel="noreferrer">
              Try the live demo <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="drb-frame-section section-shell">
        <div className="drb-frame">
          <div className="drb-frame-bar"><i /><i /><i /><span className="drb-frame-url">aestheticbiz.site</span></div>
          <a href={DEMO} target="_blank" rel="noreferrer" aria-label="AestheticBiz home page: open the live demo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="aes-frame-img" src="/portfolio/aestheticbiz-desktop.jpg" alt="The AestheticBiz demo home page" />
          </a>
        </div>
        <p className="drb-note">A demo clinic, with sample names and reviews.</p>
      </section>

      <section className="drb-film-section section-shell">
        <p className="eyebrow">Watch: three minutes</p>
        <h2>What your clinic’s website could do.</h2>
        <video
          className="drb-film"
          controls
          playsInline
          preload="none"
          poster="/video/films/aesthetic-clinics.jpg"
          width={540}
          height={960}
          aria-label="Adel shows what an aesthetic clinic’s website could do. Captions are on screen."
        >
          <source src="/video/films/aesthetic-clinics.mp4" type="video/mp4" />
        </video>
      </section>

      <div className="drb-body section-shell">
        <aside><SideNav items={NAV} title="AestheticBiz" /></aside>
        <div className="drb-sections">
          <section id="problems">
            <div className="vrc-heading"><h2>Where clinics lose patients</h2></div>
            <div className="drb-card-grid" data-reveal>
              {PROBLEMS.map(([title, body]) => (
                <article key={title} className="drb-card"><h3>{title}</h3><p>{body}</p></article>
              ))}
            </div>
          </section>

          <section id="features">
            <div className="vrc-heading vrc-heading-split">
              <h2>Features</h2>
              <p>Everything that takes a patient from a late-night question to a second visit.</p>
            </div>
            <div className="drb-card-grid" data-reveal>
              {FEATURES.map(([title, body]) => (
                <article key={title} className="drb-card"><h3>{title}</h3><p>{body}</p></article>
              ))}
            </div>
          </section>

          <section id="pages">
            <div className="vrc-heading vrc-heading-split">
              <h2>Pages</h2>
              <p>Phone screens from the demo. Hover to scroll, click to open the live page. The demo is a made-up clinic in New York.</p>
            </div>
            <div className="drb-shot-grid" data-reveal>
              {PAGES.map(([key, label, path, height]) => (
                <figure key={key}>
                  <Preview src={`/previews/aestheticbiz/${key}.webp`} label={label} href={DEMO + path} width={780} height={height} slow={2} />
                  <figcaption>{label}</figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section id="included">
            <div className="vrc-heading vrc-heading-split">
              <h2>What&apos;s included</h2>
              <p>The CRM and the reports are built for your clinic. They are not on the public demo.</p>
            </div>
            <div className="drb-card-grid" data-reveal>
              {INCLUDED.map(([title, items]) => (
                <article key={title} className="drb-card">
                  <h3>{title}</h3>
                  <ul className="drb-ticks">{items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              ))}
            </div>
          </section>

          <section id="extras">
            <div className="vrc-heading"><h2>Extras you can add</h2></div>
            <div className="drb-card-grid" data-reveal>
              <article className="drb-card"><h3>Adel answers missed calls</h3><p>When your front desk is busy or closed, she can be added to answer your clinic&apos;s phone.</p></article>
              <article className="drb-card"><h3>Adel calls patients back</h3><p>She can be added to return calls. Callers are always told they are speaking to an AI assistant.</p></article>
            </div>
          </section>

          <section id="questions" className="vrc-faq">
            <div><p className="eyebrow">Before you ask</p><h2>Questions clinic owners ask.</h2></div>
            <div className="vrc-faq-list">
              {FAQ.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}<span aria-hidden="true">+</span></summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>
      </div>

      <DiscoveryCallSection
        eyebrow="A straight conversation"
        title="Who answers your patients at 11:40 p.m.?"
        body="Book a 60-minute Discovery Call with Ignatius. We will look at how patients find your clinic and where they are being lost."
      />
      <SiteFooter />
    </main>
  );
}
