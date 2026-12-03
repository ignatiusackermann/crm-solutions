import type { Metadata } from "next";
import Script from "next/script";
import { SiteFooter, StandardHeader } from "../../site-components";
import { TestimonialForm } from "./testimonial-form";

export const metadata: Metadata = {
  title: "Leave a Testimonial | CRM Solutions",
  description: "Clients of CRM Solutions: tell us how we did, in writing or on video. Nothing is published until Ignatius has checked it.",
  robots: { index: false, follow: true },
};

const VIDEO = `https://wa.me/27761809799?text=${encodeURIComponent("Hi Ignatius, here is my video testimonial:")}`;

export default async function WritePage({ searchParams }: { searchParams: Promise<{ project?: string }> }) {
  const { project = "" } = await searchParams;
  return (
    <main id="top" className="ind-page">
      {process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ? (
        <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />
      ) : null}
      <StandardHeader />
      <section className="ind-hero section-shell">
        <p className="tm-bigstars" aria-hidden="true">★★★★★</p>
        <h1>How did we do<span>?</span></h1>
        <p className="ind-lede">Be honest. Nothing goes live until Ignatius has checked it, and you can ask us to remove it at any time.</p>
      </section>
      <section className="section-shell tm-write">
        <TestimonialForm initialProject={project} />
        <aside className="tm-video">
          <h2>Rather say it on video?</h2>
          <ol>
            <li>Say your name and business.</li>
            <li>Say what the problem was.</li>
            <li>Say what is better now.</li>
          </ol>
          <p>Keep it under 90 seconds and send it on WhatsApp. We will ask before we publish it.</p>
          <a className="tm-cta" href={VIDEO} target="_blank" rel="noreferrer">Send a video on WhatsApp</a>
        </aside>
      </section>
      <SiteFooter />
    </main>
  );
}
