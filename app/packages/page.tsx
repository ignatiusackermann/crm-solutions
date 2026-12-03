import type { Metadata } from "next";
import { JsonLd } from "@/lib/json-ld";
import { DiscoveryCallSection, SiteFooter, StandardHeader } from "../site-components";
import { PackageCard } from "./package-card";
import { packages } from "./packages";

const description =
  "Four website packages from CRM Solutions: debt counsellors, medical spas, car repair shops, and a general package for any established business.";
const url = "https://www.crmsolutions.app/packages";

export const metadata: Metadata = {
  title: "Website and CRM Packages | CRM Solutions",
  description,
  alternates: { canonical: "/packages" },
  openGraph: { type: "website", locale: "en_ZA", siteName: "CRM Solutions", url, title: "Website and CRM packages", description },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "CRM Solutions packages",
  itemListElement: packages.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: new URL(p.href, url).toString(),
  })),
};

export default function PackagesPage() {
  return (
    <main id="top" className="ind-page">
      <JsonLd data={schema} />
      <StandardHeader />
      <section className="ind-hero section-shell">
        <p className="eyebrow">Packages</p>
        <h1>Pick the package that fits your business<span>.</span></h1>
        <p className="ind-lede">
          Three are made for one industry. The fourth is for everyone else. Each one is set up
          with your own name, logo and domain.
        </p>
      </section>
      <section className="vrc-proof pkg-section section-shell" aria-labelledby="pkg-industry">
        <div className="vrc-heading"><h2 id="pkg-industry">Made for your industry.</h2></div>
        <div className="vrc-proof-grid">
          {packages.filter((p) => !p.general).map((p) => <PackageCard key={p.slug} item={p} />)}
        </div>
      </section>
      <section className="vrc-proof pkg-section section-shell" aria-labelledby="pkg-general">
        <div className="vrc-heading"><h2 id="pkg-general">For every other business.</h2></div>
        <div className="vrc-proof-grid">
          {packages.filter((p) => p.general).map((p) => <PackageCard key={p.slug} item={p} />)}
        </div>
      </section>
      <DiscoveryCallSection
        eyebrow="Not sure which one?"
        title="Ask Ignatius which package fits."
        body="Book a 60-minute Discovery Call. We agree the work, the price and the dates in writing before you pay anything."
      />
      <SiteFooter />
    </main>
  );
}
