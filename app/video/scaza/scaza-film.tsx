"use client";

import { AGENT, CHAPTERS, TOUR, TOUR_INSTRUCTION } from "@/lib/video/scaza-tour";
import screens from "@/public/video/scaza/screens.json";
import { Card, CtaCard, Mic, Screen, TourFilm } from "../tour-film";

/**
 * Video 07 scenes: Sandy walks through South Coast Advisory (script: lib/video/scaza-tour.ts).
 * Screens from SCA-ZA's localhost (forms filled, never submitted) plus Sandy's panel from the live site
 * (scripts/video/capture-scaza-screens.mjs).
 */

function Footer() {
  return <p className="vf-foot">CRM Solutions · crmsolutions.app/call · 076 180 9799</p>;
}

export function ScazaFilm() {
  const shot = (id: string, part: number, name: keyof typeof screens, label: string) => (
    <Screen id={id} part={part} chapters={CHAPTERS} src={`/video/scaza/${name}.jpg`} size={screens[name]} label={label} />
  );
  return (
    <TourFilm agent={AGENT} script={TOUR} instruction={TOUR_INSTRUCTION}>
      {/* Part 1 */}
      <Card id="s1-open" part={1}>
        <p className="vf-kicker">For accountants</p>
        <h1 className="vf-big">When a client searches, is your practice the one he finds?</h1>
        <p className="vf-site">sca-za.co.za</p>
      </Card>
      {shot("s1-home", 1, "home", "sca-za.co.za")}
      {shot("s1-tax", 1, "tax", "Found on Google: Tax")}
      {shot("s1-xero", 1, "xero", "Xero hub")}
      {shot("s1-faq", 1, "faq", "31 answers")}
      {shot("s1-glossary", 1, "glossary", "117 terms")}
      {shot("s1-deadlines", 1, "deadlines", "SARS deadline calendar")}
      <Card id="s1-next" part={1} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">He has a question. The office is closed.</h2>
        <Footer />
      </Card>

      {/* Part 2 */}
      <Card id="s2-open" part={2}>
        <h2 className="vf-big">A question, and the office is closed.</h2>
      </Card>
      {shot("s2-sandy", 2, "sandy", "Ask Sandy")}
      <Card id="s2-what" part={2} dark>
        <Mic />
        <p className="vf-kicker">Sandy, on sca-za.co.za</p>
        <ul className="vf-ticks">
          <li>Answers out loud, any time of day</li>
          <li>Xero, SARS deadlines, accounting terms</li>
          <li>Never gives tax advice</li>
          <li>Offers a free 20-minute consultation</li>
        </ul>
      </Card>
      {shot("s2-form", 2, "home", "Enquiry on every key page")}
      <Card id="s2-next" part={2} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">He books himself in. No phone call.</h2>
        <Footer />
      </Card>

      {/* Part 3 */}
      <Card id="s3-open" part={3}>
        <h2 className="vf-big">Every visitor becomes a lead.</h2>
      </Card>
      {shot("s3-library", 3, "library", "7 free guides")}
      {shot("s3-guide", 3, "guide", "Name and email for the PDF")}
      {shot("s3-book", 3, "book", "Book a free consultation")}
      {shot("s3-booked", 3, "booked", "Confirm: calendar invite to both")}
      <Card id="s3-next" part={3} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">How happy clients bring in the next one.</h2>
        <Footer />
      </Card>

      {/* Part 4 */}
      <Card id="s4-open" part={4}>
        <p className="vf-kicker">Built in</p>
        <h2 className="vf-big">The Reputation Manager.</h2>
      </Card>
      {shot("s4-review", 4, "review", "Write a review")}
      {shot("s4-video", 4, "video", "Or record a 90-second video")}
      <Card id="s4-what" part={4} dark>
        <p className="vf-kicker">A website with a built-in CRM</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>Found first, on Google and AI</li>
          <li>A voice that answers, day and night</li>
          <li>Guides and bookings that capture leads</li>
          <li>Reviews that win the next client</li>
        </ul>
      </Card>
      <CtaCard id="s4-cta" />
    </TourFilm>
  );
}
