"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { showsTestimonials } from "@/lib/page-bands";
import type { Testimonial } from "@/lib/testimonial-form";
import { TestimonialCard } from "./testimonial-card";

// Approved testimonials only. On a work page, that client's own words come first.
export function TestimonialBandView({ items }: { items: Testimonial[] }) {
  const path = usePathname() || "/";
  if (!showsTestimonials(path)) return null;
  const slug = path.startsWith("/work/") ? path.split("/")[2] : "";
  const write = `/testimonials/write${slug ? `?project=${slug}` : ""}`;
  const shown = [...items]
    .sort((a, b) => Number(b.project === slug) - Number(a.project === slug))
    .slice(0, 3);

  return (
    <section className="tm-band" aria-labelledby="tm-band-h">
      <div className="section-shell">
        <div className="tm-head">
          <div>
            <p className="tm-bigstars" aria-hidden="true">★★★★★</p>
            <h2 id="tm-band-h">{shown.length ? "Hear it from our clients." : "Worked with us? Say it out loud."}</h2>
          </div>
          <div>
            <p>
              {shown.length
                ? "Real clients, in their own words."
                : "Your honest words help the next business owner decide. Good or bad, we read every one."}
            </p>
            <div className="tm-actions">
              <Link className="tm-cta" href={write}>Leave a testimonial <span aria-hidden="true">→</span></Link>
              {shown.length ? <Link className="tm-link" href="/testimonials">Read them all</Link> : null}
            </div>
          </div>
        </div>
        {shown.length ? (
          <div className="tm-grid">{shown.map((t) => <TestimonialCard key={t.id} item={t} />)}</div>
        ) : null}
      </div>
    </section>
  );
}
