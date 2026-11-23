"use client";

import { AGENT, CHAPTERS, TOUR, TOUR_INSTRUCTION } from "@/lib/video/cpe-tour";
import screens from "@/public/video/cpe/screens.json";
import { Card, CtaCard, Mic, Screen, TourFilm } from "../tour-film";

/** Video 03 scenes: Pearl walks through Coastal Preferred Escapes (script: lib/video/cpe-tour.ts). */
export function CpeFilm() {
  const shot = (id: string, part: number, name: keyof typeof screens, label: string) => (
    <Screen id={id} part={part} chapters={CHAPTERS} src={`/video/cpe/${name}.jpg`} size={screens[name]} label={label} />
  );
  return (
    <TourFilm agent={AGENT} script={TOUR} instruction={TOUR_INSTRUCTION}>
      <Card id="c1-open" part={1}>
        <p className="vf-kicker">A true-to-life story</p>
        <h1 className="vf-big">Nine o&apos;clock on a Sunday night.</h1>
        <p className="vf-lede">One family, one phone, and a website that does the selling while the office sleeps.</p>
        <p className="vf-site">coastalpreferredescapes.co.za</p>
      </Card>
      {shot("c1-home", 1, "home", "Sun 21:04")}
      {shot("c1-packages", 1, "packages", "Sun 21:07")}
      {shot("c1-calendar", 1, "calendar", "Sun 21:11")}

      <Card id="c2-open" part={2}>
        <p className="vf-clock">Sun 21:20</p>
        <h2 className="vf-big">She applies. Nothing gets lost.</h2>
      </Card>
      {shot("c2-apply", 2, "apply", "Sun 21:20")}
      {shot("c2-reference", 2, "reference", "Sun 21:23")}
      <Card id="c2-close" part={2} dark>
        <p className="vf-clock">Sun 21:23 · office closed</p>
        <ul className="vf-ticks">
          <li>Application captured</li>
          <li><span>Payment reference issued<br /><strong>CPE-W60-M014</strong></span></li>
          <li>Next steps sent</li>
        </ul>
      </Card>

      <Card id="c3-open" part={3}>
        <p className="vf-clock">Mon 08:00</p>
        <h2 className="vf-big">Monday morning at the office.</h2>
        <p className="vf-lede">One screen. Every application, enquiry and conversation.</p>
      </Card>
      {shot("c3-office", 3, "office", "Office screen")}
      {shot("c3-chats", 3, "chats", "Pearl's conversations")}
      {shot("c3-member", 3, "member", "Member area")}

      <Card id="c4-open" part={4}>
        <h2 className="vf-big">What would this do for your business?</h2>
      </Card>
      <Card id="c4-what" part={4} dark>
        <p className="vf-kicker">A website with a built-in CRM</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>Wins the client, even at night</li>
          <li>Every enquiry gets a reference</li>
          <li>Bookings land in the diary</li>
          <li>The office sees it all on one screen</li>
          <li>Clients look after themselves in their portal</li>
        </ul>
      </Card>
      <Card id="c4-pearl" part={4}>
        <Mic />
        <h2 className="vf-big">A voice that answers, day or night.</h2>
        <p className="vf-lede">Pearl talks to every visitor out loud, takes the application, and hands the hard questions to the team.</p>
      </Card>
      <CtaCard id="c4-cta" />
    </TourFilm>
  );
}

