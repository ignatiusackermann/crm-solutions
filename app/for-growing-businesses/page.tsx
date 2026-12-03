import type { Metadata } from "next";
import Link from "next/link";
import { faqSchema, JsonLd } from "@/lib/json-ld";
import { DiscoveryCallSection, SiteFooter, StandardHeader } from "../site-components";

// Sales page for the general package, BizAccelerator. No price and no promised results here:
// both are agreed on the Discovery Call (same rule as the debt counsellor page).
const description =
  "BizAccelerator: a website, booking, voice assistant, reviews and built-in CRM for established South African businesses in any industry.";

export const metadata: Metadata = {
  title: "BizAccelerator: Website and CRM Package | CRM Solutions",
  description,
  alternates: { canonical: "/for-growing-businesses" },
  openGraph: {
    type: "article",
    locale: "en_ZA",
    siteName: "CRM Solutions",
    url: "https://www.crmsolutions.app/for-growing-businesses",
    title: "One website that wins, answers and follows up",
    description,
  },
  robots: { index: true, follow: true },
};

const PROBLEMS = [
  { kicker: "Not found", title: "Customers search and see someone else.", body: "A clear page for every service helps Google and AI assistants understand what you do and where." },
  { kicker: "Slow replies", title: "Enquiries go cold while you work.", body: "Your website answers common questions, takes the booking and saves the details straight away." },
  { kicker: "No follow-up", title: "Good leads are forgotten.", body: "Every enquiry sits on one screen with its next step, so nobody slips away." },
] as const;

const ITEMS = [
  { title: "A website that explains and sells", body: "Clear pages for each service, with one simple next step." },
  { title: "Booking and quote requests", body: "Customers choose a time or ask for a price without waiting for you to phone back." },
  { title: "A voice assistant", body: "It answers questions out loud, day and night, and takes the details." },
  { title: "A built-in CRM", body: "Every enquiry and customer in one place, with follow-ups so nothing is forgotten." },
  { title: "A review engine", body: "Customers are asked for a review. Nothing goes live until you approve it." },
  { title: "Reports twice a week", body: "Every Monday and Thursday at 09:00: how many people visited and what they read." },
] as const;

const FAQ = [
  { q: "Who is BizAccelerator for?", a: "Established businesses that want more from their website and do not need an industry package." },
  { q: "How much does it cost?", a: "It depends on what you need. We agree the full price and dates in writing on the Discovery Call, before you pay anything." },
  { q: "Do you promise more leads?", a: "No. Nobody can honestly promise that. We promise the agreed work, tested and finished as written down." },
  { q: "Can I keep my domain and email?", a: "Yes. Your domain, email and customer data stay yours." },
  { q: "How is this different from an industry package?", a: "An industry package already has the pages and tools for that trade. BizAccelerator is shaped around how your business works." },
] as const;

export default function ForGrowingBusinessesPage() {
  return (
    <main className="vrc-page" id="top">
      <JsonLd data={faqSchema(FAQ)} />
      <StandardHeader />
      <section className="vrc-hero section-shell">
        <div className="vrc-hero-copy">
          <p className="eyebrow">BizAccelerator · For any established business</p>
          <h1>
            One website that wins, answers and follows up<span>.</span>
          </h1>
          <p className="vrc-hero-intro">
            Picture a customer asking about your work at 9 p.m. Your website answers, takes the
            details and puts them on your screen. You wake up to a lead, not a missed call.
          </p>
          <div className="vrc-hero-actions">
            <Link className="vrc-button" href="/book-discovery-call">Book a Discovery Call</Link>
            <a className="text-link" href="#what-you-get">
              See what you get <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="vrc-hero-visual" aria-label="A lost enquiry compared with a followed-up lead">
          <div className="vrc-journey-card vrc-journey-first">
            <span>Without it</span>
            <strong>A missed call</strong>
            <small>The customer contacts the next business on Google.</small>
          </div>
          <div className="vrc-journey-line" aria-hidden="true"><span /></div>
          <div className="vrc-journey-card vrc-journey-second">
            <span>With it</span>
            <strong>A lead on your screen</strong>
            <small>Name, question and next step, ready for you.</small>
          </div>
        </div>
      </section>

      <section className="vrc-forces">
        <div className="section-shell" data-reveal>
          <div className="vrc-heading">
            <p className="eyebrow eyebrow-light">Where businesses lose work</p>
            <h2>Good businesses lose customers before the first conversation.</h2>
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
          <p className="eyebrow">What is in the package</p>
          <h2>Website, CRM and follow-up as one system.</h2>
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
          <h2>Questions owners ask.</h2>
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
        title="How many enquiries went cold this month?"
        body="Book a 60-minute Discovery Call with Ignatius. We will look at how customers find you and where they are being lost."
      />
      <SiteFooter />
    </main>
  );
}
