import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DiscoveryCallSection, SiteFooter } from "../site-components";
import { guideForWork } from "../industries/guides";
import { portfolio, type PortfolioTone } from "./portfolio";

export type CaseStudy = {
  slug: string;
  name: string;
  category: string;
  liveUrl: string;
  liveLabel: string;
  heroTone: PortfolioTone;
  screenshot: string;
  headline: string;
  // Short description for search and share previews (70–160 characters).
  shareDescription?: string;
  intro: string;
  meta: { label: string; value: string }[];
  services: { label: string; title: string }[];
  narrativeTitle: string;
  narrative: string[];
  pillars: { title: string; body: string }[];
  powerTitle: string;
  powerIntro: string;
  power: { title: string; body: string }[];
  challengesTitle: string;
  challengesIntro: string;
  challenges: { title: string; problem: string; answer: string }[];
  decisionTitle: string;
  decisions: { label: string; title: string; body: string }[];
  layersTitle: string;
  layersIntro: string;
  layers: { title: string; body: string }[];
  proofTitle: string;
  proofPoints: string[];
  depthTitle: string;
  depthIntro: string;
  depthStats: { value: string; label: string }[];
  stewardshipTitle: string;
  stewardship: string[];
  closingTitle: string;
};

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function CaseHeader({ tone }: { tone: CaseStudy["heroTone"] }) {
  return (
    <header className={`site-header case-header case-header-${tone}`}>
      <Link className="wordmark" href="/" aria-label="CRM Solutions home">
        <img
          src="/brand/crm-solutions-logo-reversed-outlined.svg"
          alt="CRM Solutions — Business Growth Systems"
          width={350}
          height={96}
        />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/revenue-platform">Revenue Platform</Link>
        <Link href="/industries">Industries</Link>
        <Link href="/packages">Packages</Link>
        <Link href="/work">Work</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/#about">About</Link>
      </nav>
      <div className="header-actions">
        <Link
          className="header-account"
          href="/client/login"
          aria-label="Client login"
          title="Client login"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="12" cy="8" r="3.25" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path
              d="M5.5 19.2c1.7-3.1 4-4.7 6.5-4.7s4.8 1.6 6.5 4.7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </Link>
        <Link className="header-cta" href="/book-discovery-call">
          Book a Discovery Call <Arrow />
        </Link>
      </div>
      <details className="mobile-menu">
        <summary aria-label="Open navigation">Menu</summary>
        <nav aria-label="Mobile navigation">
          <Link href="/">Home</Link>
          <Link href="/packages">Packages</Link>
          <Link href="/work">Work</Link>
          <Link href="/industries">Industry guides</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/client/login">Client login</Link>
          <Link href="/book-discovery-call">Book a Discovery Call</Link>
        </nav>
      </details>
    </header>
  );
}

function CaseVisual({ study }: { study: CaseStudy }) {
  return (
    <div
      className={`project-visual project-visual-real case-hero-visual ${study.heroTone}`}
      aria-hidden="true"
    >
      <div className="project-browser project-browser-real">
        <div className="browser-bar">
          <i />
          <i />
          <i />
          <span>{study.liveUrl.replace(/^https?:\/\//, "")}</span>
        </div>
        <div className="screenshot-window">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={study.screenshot} alt="" />
        </div>
      </div>
      <span className="visual-label">Live platform</span>
    </div>
  );
}


export function caseMetadata(study: CaseStudy): Metadata {
  // LinkedIn, WhatsApp and Slack read the OpenGraph tags first and only fall
  // back to <title>. Without these a shared case study showed the site-wide
  // title ("CRM Solutions | Connected Revenue Platforms") and no description.
  const title = `${study.name} | CRM Solutions Work`;
  const description = study.shareDescription ?? study.intro;
  return {
    title,
    description,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: {
      type: "article",
      locale: "en_ZA",
      siteName: "CRM Solutions",
      url: `https://www.crmsolutions.app/work/${study.slug}`,
      title: `${study.name} — ${study.headline}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.name} — ${study.headline}`,
      description,
    },
  };
}

export function CaseStudyPage({ study }: { study: CaseStudy }) {
  const guide = guideForWork(study.slug);
  return (
    <main className={`case-page case-${study.heroTone}`} id="top">
      <CaseHeader tone={study.heroTone} />

      <section className={`case-hero case-hero-${study.heroTone}`}>
        <Breadcrumbs />
        <div className="section-shell case-hero-grid">
          <div className="case-hero-copy">
            <p className="eyebrow eyebrow-light">{study.category}</p>
            <h1>
              {study.headline}
              <span>.</span>
            </h1>
            <p>{study.intro}</p>
            <div className="hero-actions">
              <a
                className="button button-copper"
                href={study.liveUrl}
                target="_blank"
                rel="noreferrer"
              >
                {study.liveLabel} <Arrow />
              </a>
              <Link className="text-link text-link-light" href="/book-discovery-call">
                Discuss a similar build <Arrow />
              </Link>
              {guide && (
                <Link className="text-link text-link-light" href={`/industries/${guide.slug}`}>
                  The {guide.name} industry guide <Arrow />
                </Link>
              )}
            </div>
          </div>
          <CaseVisual study={study} />
        </div>
        <div className="section-shell case-meta">
          {study.meta.map((item) => (
            <div key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className={`case-services case-services-${study.heroTone}`}>
        <div className="section-shell case-services-grid">
          {study.services.map((item) => (
            <article key={item.title}>
              <span>{item.label}</span>
              <strong>{item.title}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="case-light section-shell">
        <div className="case-split">
          <h2>{study.narrativeTitle}</h2>
          <div className="case-copy-stack">
            {study.narrative.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <div className="case-pillars">
          {study.pillars.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`case-power case-depth-${study.heroTone}`}>
        <div className="section-shell">
          <div className="case-depth-intro">
            <h2>{study.powerTitle}</h2>
            <p>{study.powerIntro}</p>
          </div>
          <div className="case-power-grid">
            {study.power.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="case-light case-light-tight section-shell">
        <div className="case-split">
          <h2>{study.decisionTitle}</h2>
          <div className="case-decision-list">
            {study.decisions.map((item, index) => (
              <article key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <small>{item.label}</small>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="case-light case-light-tight section-shell" id="challenges">
        <div className="case-challenges-intro">
          <p className="eyebrow">The challenges</p>
          <h2>{study.challengesTitle}</h2>
          <p>{study.challengesIntro}</p>
        </div>
        <div className="case-challenges">
          {study.challenges.map((item, index) => (
            <article key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.problem}</p>
              <p className="case-challenge-answer">
                <strong>What we did</strong>
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-layers">
        <div className="section-shell case-split case-split-dark">
          <div>
            <h2>{study.layersTitle}</h2>
            <p>{study.layersIntro}</p>
          </div>
          <div className="case-layers-grid">
            {study.layers.map((item) => (
              <article key={item.title}>
                <i aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="case-light section-shell">
        <div className="case-split">
          <div>
            <h2>{study.proofTitle}</h2>
            <ul className="case-proof-list">
              {study.proofPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <CaseVisual study={study} />
        </div>
      </section>

      <section className={`case-depth case-depth-${study.heroTone}`}>
        <div className="section-shell">
          <div className="case-depth-intro">
            <h2>{study.depthTitle}</h2>
            <p>{study.depthIntro}</p>
          </div>
          <div className="case-depth-grid">
            {study.depthStats.map((item) => (
              <article key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="case-light section-shell">
        <div className="case-split">
          <h2>{study.stewardshipTitle}</h2>
          <ul className="case-stewardship">
            {study.stewardship.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="case-closing">
          <h2>{study.closingTitle}</h2>
          <div className="hero-actions">
            <Link className="button button-primary" href="/book-discovery-call">
              Book a Discovery Call <Arrow />
            </Link>
            <Link className="text-link" href="/contact">
              Contact Ignatius <Arrow />
            </Link>
            {guide && (
              <Link className="text-link" href={`/industries/${guide.slug}`}>
                Read the {guide.name} industry guide <Arrow />
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="case-more section-shell">
        <div>
          <p className="eyebrow">More selected work</p>
          <h2>Other platforms shaped around a buying decision.</h2>
        </div>
        <div className="case-more-links">
          {portfolio
            .filter((item) => item.slug !== study.slug)
            .map((item) => (
              <Link key={item.slug} href={`/work/${item.slug}`}>
                {item.name} <Arrow />
              </Link>
            ))}
          <Link href="/work">
            All work <Arrow />
          </Link>
        </div>
      </section>

      <DiscoveryCallSection
        eyebrow="Your commercial problem will need a different answer"
        title="Bring the same clarity to your customer journey."
        body="Book a Discovery Call to examine where attention, enquiries or follow-up are leaking—and whether a connected platform is the sensible next step."
      />
      <SiteFooter />
    </main>
  );
}
