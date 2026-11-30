"use client";

import { AGENT, CHAPTERS, TOUR, TOUR_INSTRUCTION } from "@/lib/video/drb-tour";
import screens from "@/public/video/drb/screens.json";
import { Card, CtaCard, Mic, Screen, TourFilm } from "../tour-film";

/**
 * Video 08 scenes: Sandy shows what a CRM Solutions website does for a debt counselling practice
 * (script: lib/video/drb-tour.ts). Screens are DebtReliefBiz's own previews of its demo practice
 * "Clearview"; the report is SCA Properties on sample data.
 */

function Footer() {
  return <p className="vf-foot">CRM Solutions · crmsolutions.app/call · 076 180 9799</p>;
}

type Name = keyof typeof screens;

export function DrbFilm() {
  const shot = (id: string, part: number, name: Name, label: string, note?: string) => (
    <Screen id={id} part={part} chapters={CHAPTERS} src={`/video/drb/${name}.${screens[name].ext}`} size={screens[name]} label={label} note={note}
      wide={name.startsWith("crm-") || name === "how-it-works" || name === "stories"} />
  );
  return (
    <TourFilm agent={AGENT} script={TOUR} instruction={TOUR_INSTRUCTION}>
      {/* Part 1 */}
      <Card id="d1-open" part={1} dark>
        <p className="vf-kicker">For debt counselling practices</p>
        <h1 className="vf-big">What if every caller got an answer tonight?</h1>
      </Card>
      {shot("d1-home", 1, "m-home", "Sandy answers, 24/7/365")}
      {shot("d1-qualify", 1, "m-qualify", "Could debt review help?")}
      <Card id="d1-upgrade" part={1} dark>
        <Mic />
        <p className="vf-kicker">Upgrades</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>Answers your practice&rsquo;s phone when every agent is busy</li>
          <li>Calls clients back for outstanding documents</li>
        </ul>
      </Card>
      <Card id="d1-time" part={1}>
        <h2 className="vf-big">Fewer missed calls. Fewer chases. More time.</h2>
      </Card>
      <Card id="d1-next" part={1} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">How people in debt find your practice.</h2>
        <Footer />
      </Card>

      {/* Part 2 */}
      <Card id="d2-open" part={2} dark>
        <p className="vf-kicker">Google and AI</p>
        <h2 className="vf-big">Someone in debt is asking ChatGPT right now.</h2>
      </Card>
      {shot("d2-how", 2, "how-it-works", "The questions they really ask")}
      {shot("d2-home", 2, "m-home", "Built for Google and AI")}
      {shot("d2-portal", 2, "m-member-emma", "Their portal: the debt-free date")}
      <Card id="d2-next" part={2} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">Knowing exactly what your website does for you.</h2>
        <Footer />
      </Card>

      {/* Part 3 */}
      <Card id="d3-open" part={3} dark>
        <p className="vf-kicker">Your website, reported</p>
        <h2 className="vf-big">How many leads did your website bring in this week?</h2>
      </Card>
      {shot("d3-report", 3, "report", "Monday and Thursday, 09:00", "Sample data")}
      {shot("d3-leads", 3, "crm-leads", "Your built-in CRM")}
      {shot("d3-pipeline", 3, "crm-pipeline", "Pipeline and follow-ups")}
      {shot("d3-lead", 3, "crm-lead", "Sandy's summary on the file")}
      {shot("d3-dashboard", 3, "crm-dashboard", "One screen, every Monday")}
      <Card id="d3-next" part={3} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">Why your clients&rsquo; words count more than yours.</h2>
        <Footer />
      </Card>

      {/* Part 4 */}
      <Card id="d4-open" part={4} dark>
        <p className="vf-kicker">The Reputation Engine</p>
        <h2 className="vf-big">People in debt trust people who got out of it.</h2>
      </Card>
      {shot("d4-stories", 4, "stories", "Client stories, approved by you")}
      <Card id="d4-one" part={4} dark>
        <p className="vf-kicker">One system, built for your practice</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>An AI employee that never goes home</li>
          <li>Found on Google and AI</li>
          <li>CRM, pipeline and reports built in</li>
          <li>A reputation that builds itself</li>
        </ul>
      </Card>
      <CtaCard id="d4-cta" />
    </TourFilm>
  );
}
