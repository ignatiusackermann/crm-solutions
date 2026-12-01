"use client";

import { AGENT, CHAPTERS, TOUR, TOUR_INSTRUCTION } from "@/lib/video/star-tour";
import screens from "@/public/video/star/screens.json";
import { Card, CtaCard, Mic, Screen, TourFilm } from "../tour-film";

/**
 * Video 10 scenes: Niki shows Star Aesthetic Centre, then what a website like it does for your business
 * (script: lib/video/star-tour.ts). Screens are the live site, captured read-only; the report is
 * SCA Properties on sample data.
 */

type Name = keyof typeof screens;

export function StarFilm() {
  const shot = (id: string, part: number, name: Name, label: string, note?: string) => (
    <Screen id={id} part={part} chapters={CHAPTERS} src={`/video/star/${name}.${screens[name].ext}`} size={screens[name]} label={label} note={note} />
  );
  return (
    <TourFilm agent={AGENT} script={TOUR} instruction={TOUR_INSTRUCTION}>
      {/* Part 1 */}
      {shot("s1-open", 1, "home", "staraesthetic.co.za")}
      {shot("s1-doctor", 1, "doctor", "Dr Rajeev Bangalee")}
      {shot("s1-treatments", 1, "treatments", "Treatments")}
      {shot("s1-niki", 1, "niki", "Niki answers, day or night")}
      <Card id="s1-you" part={1} dark>
        <Mic />
        <h2 className="vf-big">Imagine a voice like this working for your business.</h2>
      </Card>

      {/* Part 2 */}
      <Card id="s2-open" part={2} dark>
        <p className="vf-kicker">Google and AI</p>
        <h2 className="vf-big">People don&rsquo;t phone first any more.</h2>
      </Card>
      {shot("s2-page", 2, "antiwrinkle", "A page for every treatment")}
      {shot("s2-assess", 2, "assessment", "Skin assessment")}
      {shot("s2-book", 2, "book", "Book straight into the diary")}
      <Card id="s2-close" part={2}>
        <h2 className="vf-big">No phone tag. No waiting for office hours.</h2>
      </Card>

      {/* Part 3 */}
      {shot("s3-shop", 3, "shop", "The clinic's online shop")}
      {shot("s3-vouchers", 3, "rewards", "Member area and rewards")}
      {shot("s3-report", 3, "report", "Monday and Thursday, 09:00", "Sample data")}

      {/* Part 4 */}
      {shot("s4-review", 4, "review", "Reviews, approved by the clinic")}
      <Card id="s4-one" part={4} dark>
        <p className="vf-kicker">One system, built for your clinic</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>The voice that answers</li>
          <li>Bookings</li>
          <li>The shop</li>
          <li>The CRM</li>
          <li>Reviews you approve</li>
        </ul>
      </Card>
      <Card id="s4-end" part={4} dark>
        <p className="vf-kicker">See it live</p>
        <p className="vf-cta">www.staraesthetic.co.za</p>
        <p className="vf-lede">Proudly developed by <strong>CRM Solutions</strong></p>
      </Card>
      <CtaCard id="s4-cta" />
    </TourFilm>
  );
}
