import type { Metadata } from "next";
import Link from "next/link";
import { DiscoveryCallSection, SiteFooter, StandardHeader } from "../site-components";
import { insights } from "./insights";

const description =
  "Plain answers to the questions owners ask before they spend money on a website or a CRM: traffic, enquiries, proof, cost and how a project runs.";

export const metadata: Metadata = {
  title: "Insights: Websites, CRM and Revenue | CRM Solutions",
  description,
  alternates: { canonical: "/insights" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    siteName: "CRM Solutions",
    url: "https://www.crmsolutions.app/insights",
    title: "Insights: websites, CRM and revenue",
    description,
  },
};

export default function InsightsPage() {
  return (
    <main id="top" className="ind-page">
      <StandardHeader />
      <section className="ind-hero section-shell">
        <p className="eyebrow">Insights</p>
        <h1>Questions owners ask before they spend<span>.</span></h1>
        <p className="ind-lede">{description}</p>
      </section>
      <section className="ind-section section-shell">
        <div className="ind-guides">
          {insights.map((item) => (
            <Link key={item.slug} href={`/insights/${item.slug}`} className="ind-guide">
              <h2>{item.question}</h2>
              <p>{item.summary}</p>
              <span className="text-link">Read the answer <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
      </section>
      <DiscoveryCallSection />
      <SiteFooter />
    </main>
  );
}
