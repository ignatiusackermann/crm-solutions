"use client";

import { AGENT, CHAPTERS, TOUR, TOUR_INSTRUCTION } from "@/lib/video/cabana-tour";
import screens from "@/public/video/cabana/screens.json";
import { Card, CtaCard, Mic, Screen, TourFilm } from "../tour-film";

/**
 * Video 06 scenes: Cheryl walks through Cabana Mio (script: lib/video/cabana-tour.ts).
 * Screens come from Cabana Mio's localhost (scripts/video/capture-cabana-screens.mjs). The guest, his
 * booking and his review are invented; office contact details are blurred.
 */

/** Silent sign-off at the end of parts 1-3: most people see only one part. */
function Footer() {
  return <p className="vf-foot">CRM Solutions · crmsolutions.app/call · 076 180 9799</p>;
}

export function CabanaFilm() {
  const shot = (id: string, part: number, name: keyof typeof screens, label: string, priv = false) => (
    <Screen id={id} part={part} chapters={CHAPTERS} src={`/video/cabana/${name}.jpg`} size={screens[name]} label={label} private={priv} />
  );
  return (
    <TourFilm agent={AGENT} script={TOUR} instruction={TOUR_INSTRUCTION}>
      {/* Part 1 */}
      <Card id="c1-open" part={1}>
        <p className="vf-kicker">Cabana Mio · Amanzimtoti</p>
        <h1 className="vf-big">Twelve friends. One race weekend. Where do they book?</h1>
        <p className="vf-site">cabanamio.co.za</p>
      </Card>
      {shot("c1-home", 1, "home", "cabanamio.co.za")}
      {shot("c1-july", 1, "july", "A page for the race")}
      {shot("c1-events", 1, "events", "What's on near Durban")}
      {shot("c1-prices", 1, "prices", "Per chalet, not per person")}
      {shot("c1-todo", 1, "todo", "Things to do")}
      <Card id="c1-next" part={1} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">Two chalets, booked without a phone call.</h2>
        <Footer />
      </Card>

      {/* Part 2 */}
      <Card id="c2-open" part={2}>
        <h2 className="vf-big">Two chalets. Booked direct. No commission.</h2>
      </Card>
      <Card id="c2-cheryl" part={2} dark>
        <Mic />
        <p className="vf-kicker">Cheryl, on cabanamio.co.za</p>
        <h2 className="vf-big">&ldquo;Two chalets, 2 to 4 July?&rdquo;</h2>
      </Card>
      {shot("c2-free", 2, "free", "Checked live")}
      <Card id="c2-readback" part={2} dark>
        <Mic />
        <p className="vf-kicker">Before she books, Cheryl reads back</p>
        <ul className="vf-ticks">
          <li>The dates and the chalets</li>
          <li>The total and the deposit</li>
          <li>His email, letter by letter</li>
          <li>Then waits for his yes</li>
        </ul>
      </Card>
      {shot("c2-details", 2, "details", "Your details")}
      {shot("c2-held", 2, "held", "Your chalets are held")}
      <Card id="c2-direct" part={2} dark>
        <p className="vf-kicker">Booked direct</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>No booking site in the middle</li>
          <li>No commission</li>
          <li>The guest is Cabana Mio&rsquo;s</li>
        </ul>
      </Card>
      <Card id="c2-next" part={2} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">What Cally sees on Monday morning.</h2>
        <Footer />
      </Card>

      {/* Part 3 */}
      <Card id="c3-open" part={3}>
        <h2 className="vf-big">Monday morning. One office screen.</h2>
        <p className="vf-lede">Shown with sample bookings. Contact details blurred.</p>
      </Card>
      {shot("c3-office", 3, "office", "Web bookings", true)}
      <Card id="c3-lapse" part={3} dark>
        <p className="vf-kicker">Deposits</p>
        <ul className="vf-ticks">
          <li>Deposit in: one click confirms it</li>
          <li>No deposit: the hold lapses by itself</li>
          <li>No chalet sits empty, waiting</li>
        </ul>
      </Card>
      {shot("c3-blocks", 3, "blocks", "Closed dates")}
      {shot("c3-seasons", 3, "seasons", "Rates & seasons")}
      {shot("c3-events", 3, "eventsadmin", "Events")}
      <Card id="c3-next" part={3} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">How one happy guest sells the next weekend.</h2>
        <Footer />
      </Card>

      {/* Part 4 */}
      <Card id="c4-open" part={4}>
        <p className="vf-kicker">Built in</p>
        <h2 className="vf-big">Reviews that sell the next stay.</h2>
      </Card>
      {shot("c4-reviews", 4, "reviews", "On the home page")}
      {shot("c4-write", 4, "write", "Write a review")}
      {shot("c4-approve", 4, "approve", "Cally reads it first", true)}
      {shot("c4-google", 4, "google", "Share it on Google")}
      <Card id="c4-what" part={4} dark>
        <p className="vf-kicker">A website with a built-in CRM</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>Found on Google: 54 pages</li>
          <li>Booked direct, even out loud</li>
          <li>One office screen</li>
          <li>Reviews that sell the next stay</li>
        </ul>
      </Card>
      <CtaCard id="c4-cta" />
    </TourFilm>
  );
}
