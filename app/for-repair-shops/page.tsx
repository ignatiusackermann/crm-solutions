import type { Metadata } from "next";
import Link from "next/link";
import { faqSchema, JsonLd } from "@/lib/json-ld";
import { DiscoveryCallSection, SiteFooter, StandardHeader } from "../site-components";

// Sales page for car repair shops. No price and no promised results here:
// both are agreed on the Discovery Call (same rule as the debt counsellor page).
const description =
  "Websites for South African car repair shops: online booking, quote requests, a voice assistant that answers after hours, reviews and a built-in CRM.";

export const metadata: Metadata = {
  title: "Websites for Auto Repair Shops | CRM Solutions",
  description,
  alternates: { canonical: "/for-repair-shops" },
  openGraph: {
    type: "article",
    locale: "en_ZA",
    siteName: "CRM Solutions",
    url: "https://www.crmsolutions.app/for-repair-shops",
    title: "The repair shop website that answers while you are under a car",
    description,
  },
  robots: { index: true, follow: true },
};

const PROBLEMS = [
  {
    kicker: "Missed calls",
    title: "Your hands are full when the phone rings.",
    body: "A driver with a warning light phones the next shop if nobody answers. Your website can answer instead, and take the booking.",
  },
  {
    kicker: "Trust",
    title: "Drivers worry about being overcharged.",
    body: "Real reviews, clear service pages and photos of your workshop help a stranger trust you before they arrive.",
  },
  {
    kicker: "Repeat work",
    title: "The next service is easy to forget.",
    body: "A record of every customer lets you remind them when a service is due, so they come back to you.",
  },
] as const;

const ITEMS = [
  { title: "Online booking", body: "Drivers pick a service, a day and a time. You see it at once." },
  { title: "Quote requests", body: "The driver sends the car, the problem and photos, so you can quote without ten phone calls." },
  { title: "A voice assistant", body: "It answers questions out loud, day and night, and takes the booking or a message." },
  { title: "A page for every service", body: "Brakes, clutch, service, diagnostics: each gets its own page for Google and AI assistants to find." },
  { title: "A review engine", body: "Customers are asked for a written or video review. Nothing goes live until you approve it." },
  { title: "A built-in CRM", body: "Every enquiry, customer and car in one place, with follow-ups so nothing is forgotten." },
  { title: "Reports twice a week", body: "Every Monday and Thursday at 09:00: how many people visited and what they read." },
] as const;

const FAQ = [
  { q: "How much does a repair shop website cost?", a: "It depends on what your shop needs. We agree the full price and dates in writing on the Discovery Call, before you pay anything." },
  { q: "I am a small shop. Is this for me?", a: "Yes, if you lose work because calls are missed or drivers cannot find you. If it would not pay for itself, Ignatius will tell you." },
  { q: "Do you promise more bookings?", a: "No. Nobody can honestly promise that. We promise the agreed work, tested and finished as written down." },
  { q: "Can I keep my domain and email?", a: "Yes. Your domain, email and customer data stay yours." },
  { q: "Will it work with my workshop software?", a: "Tell us which one you use. We check what it can connect to before quoting." },
];

export default function ForRepairShopsPage() {
  return (
    <main className="vrc-page" id="top">
      <JsonLd data={faqSchema(FAQ)} />
      <StandardHeader />
      <section className="vrc-hero section-shell">
        <div className="vrc-hero-copy">
          <p className="eyebrow">For South African car repair shops</p>
          <h1>
            The website that answers while you are under a car<span>.</span>
          </h1>
          <p className="vrc-hero-intro">
            Picture the phone ringing while you are fitting a clutch. Your website answers the
            driver, books the car in and saves the details for you. You finish the job.
          </p>
          <div className="vrc-hero-actions">
            <Link className="vrc-button" href="/book-discovery-call">Book a Discovery Call</Link>
            <a className="text-link" href="#what-you-get">
              See what you get <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="vrc-hero-visual" aria-label="A missed call compared with a booked car">
          <div className="vrc-journey-card vrc-journey-first">
            <span>Without it</span>
            <strong>A missed call</strong>
            <small>The driver phones the next shop on Google.</small>
          </div>
          <div className="vrc-journey-line" aria-hidden="true"><span /></div>
          <div className="vrc-journey-card vrc-journey-second">
            <span>With it</span>
            <strong>A car booked in</strong>
            <small>Name, car, problem and time, waiting on your screen.</small>
          </div>
        </div>
      </section>

      <section className="vrc-forces">
        <div className="section-shell" data-reveal>
          <div className="vrc-heading">
            <p className="eyebrow eyebrow-light">Where repair shops lose work</p>
            <h2>Good workshops lose jobs before they see the car.</h2>
          </div>
          <div className="vrc-force-grid">
            {PROBLEMS.map((item) => (
              <article key={item.kicker} className="vrc-force-card">
                <div className="vrc-force-top"><span>{item.kicker}</span><i aria-hidden="true" /></div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="vrc-system section-shell" id="what-you-get">
        <div className="vrc-system-intro">
          <p className="eyebrow">What we build for repair shops</p>
          <h2>One website that books, quotes and follows up.</h2>
          <p>We build these features for businesses today. See the live sites we have built.</p>
          <Link className="text-link" href="/work">
            See our work <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="vrc-system-list">
          {ITEMS.map((item, index) => (
            <article key={item.title}>
              <span>0{index + 1}</span>
              <div><h3>{item.title}</h3><p>{item.body}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="vrc-faq section-shell">
        <div>
          <p className="eyebrow">Before you ask</p>
          <h2>Questions repair shop owners ask.</h2>
        </div>
        <div className="vrc-faq-list">
          {FAQ.map((item) => (
            <details key={item.q}>
              <summary>{item.q}<span aria-hidden="true">+</span></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <DiscoveryCallSection
        eyebrow="A straight conversation"
        title="How many calls did your shop miss this week?"
        body="Book a 60-minute Discovery Call with Ignatius. We will look at how drivers find you and where the work is being lost."
      />
      <SiteFooter />
    </main>
  );
}
