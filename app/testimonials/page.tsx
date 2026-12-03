import type { Metadata } from "next";
import Link from "next/link";
import { TestimonialCard } from "@/components/growth/testimonial-card";
import { approvedTestimonials } from "@/lib/server/testimonials";
import { SiteFooter, StandardHeader } from "../site-components";

export async function generateMetadata(): Promise<Metadata> {
  const items = await approvedTestimonials();
  return {
    title: "Client Testimonials | CRM Solutions",
    description: "What clients say about working with CRM Solutions in Durban: the problem, what changed and how the work went, in their own words.",
    alternates: { canonical: "/testimonials" },
    // An empty page must not appear in Google.
    ...(items.length ? {} : { robots: { index: false, follow: true } }),
  };
}

export default async function TestimonialsPage() {
  const items = await approvedTestimonials();
  return (
    <main id="top" className="ind-page">
      <StandardHeader />
      <section className="ind-hero section-shell">
        <p className="eyebrow">Testimonials</p>
        <h1>What our clients say<span>.</span></h1>
        <p className="ind-lede">
          {items.length
            ? "Real clients, in their own words."
            : "The first testimonials will appear here once clients send them. We never write our own."}
        </p>
        <p><Link className="tm-cta" href="/testimonials/write">Leave a testimonial</Link></p>
      </section>
      {items.length ? (
        <section className="section-shell tm-grid tm-page-grid">
          {items.map((t) => <TestimonialCard key={t.id} item={t} />)}
        </section>
      ) : null}
      <SiteFooter />
    </main>
  );
}
