"use client";

import { AGENT, CHAPTERS, TOUR, TOUR_INSTRUCTION } from "@/lib/video/scaza-tour";
import screens from "@/public/video/scaza/screens.json";
import { Card, CtaCard, Mic, Screen, TourFilm } from "../tour-film";

/**
 * Video 07 scenes (v2): Sandy shows what a CRM Solutions website does for YOUR business, using
 * South Coast Advisory's sites (script: lib/video/scaza-tour.ts). Office, report and app screens are
 * SCA Properties on sample data, marked "Sample data" on screen.
 */

function Footer() {
  return <p className="vf-foot">CRM Solutions · crmsolutions.app/call · 076 180 9799</p>;
}

/** A part opener over SCA-ZA's own moving hero video, so each part starts on a living picture. */
function HeroCard({ id, part, kicker, title }: { id: string; part: number; kicker: string; title: string }) {
  return (
    <section id={`tour-${id}`} data-scene className="vf-scene vf-hero">
      <video className="vf-hero__video" src="/video/scaza/hero.mp4" autoPlay muted loop playsInline poster="/video/scaza/home.jpg" />
      <span className="vf-part vf-part--card">Part {part} of 4</span>
      <div className="vf-hero__body">
        <p className="vf-kicker">{kicker}</p>
        <h2 className="vf-big">{title}</h2>
      </div>
    </section>
  );
}

/** A phone home screen with the installed website among the everyday apps. */
function HomeScreen() {
  const apps = ["Phone", "Messages", "Camera", "WhatsApp", "Email", "Maps", "Photos", "Calendar"];
  return (
    <div className="vf-phone" aria-hidden="true">
      <p className="vf-phone__time">08:15</p>
      <div className="vf-phone__grid">
        {apps.map((a) => (
          <span key={a} className="vf-app"><i />{a}</span>
        ))}
        <span className="vf-app vf-app--yasuke">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/video/scaza/icon.png" alt="" />
          SCA
        </span>
      </div>
    </div>
  );
}

export function ScazaFilm() {
  const shot = (id: string, part: number, name: keyof typeof screens, label: string, note?: string) => (
    <Screen id={id} part={part} chapters={CHAPTERS} src={`/video/scaza/${name}.jpg`} size={screens[name]} label={label} note={note} />
  );
  return (
    <TourFilm agent={AGENT} script={TOUR} instruction={TOUR_INSTRUCTION}>
      {/* Part 1: your business never closes */}
      <HeroCard id="v1-open" part={1} kicker="A website that works for you" title="What if your website answered every call?" />
      {shot("v1-sandy", 1, "sandy", "Ask Sandy, on sca-za.co.za")}
      <Card id="v1-any" part={1} dark>
        <Mic />
        <ul className="vf-ticks vf-ticks--big">
          <li>24 hours a day</li>
          <li>7 days a week</li>
          <li>365 days a year</li>
          <li>Out loud, in plain words</li>
        </ul>
      </Card>
      {shot("v1-book", 1, "book", "Clients book themselves in")}
      <Card id="v1-upgrade" part={1} dark>
        <p className="vf-kicker">Upgrade</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>Answers your phone</li>
          <li>Calls clients back for outstanding documents</li>
        </ul>
      </Card>
      <Card id="v1-time" part={1}>
        <h2 className="vf-big">Fewer calls. Fewer chases. More time.</h2>
      </Card>
      <Card id="v1-next" part={1} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">How new clients find you.</h2>
        <Footer />
      </Card>

      {/* Part 2: found where people ask */}
      <HeroCard id="v2-open" part={2} kicker="Google and AI" title="Your next client is asking ChatGPT right now." />
      {shot("v2-services", 2, "services", "A page for every service")}
      {shot("v2-faq", 2, "faq", "Answers AI assistants quote")}
      {shot("v2-tax", 2, "tax", "Built for Google too")}
      <Card id="v2-phone" part={2} dark>
        <HomeScreen />
      </Card>
      <Card id="v2-next" part={2} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">Knowing exactly what your website does for you.</h2>
        <Footer />
      </Card>

      {/* Part 3: never in the dark */}
      <HeroCard id="v3-open" part={3} kicker="Your website, reported" title="How many people visited your website this week?" />
      {shot("v3-email", 3, "email", "Monday and Thursday, 09:00", "Sample data")}
      {shot("v3-enquiries", 3, "enquiries", "Your built-in CRM", "Sample data")}
      {shot("v3-stats", 3, "stats", "One screen, every Monday", "Sample data")}
      <Card id="v3-next" part={3} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">Why your clients&rsquo; words count more than yours.</h2>
        <Footer />
      </Card>

      {/* Part 4: your reputation, working for you */}
      <HeroCard id="v4-open" part={4} kicker="The Reputation Engine" title="People believe your clients, not your adverts." />
      {shot("v4-review", 4, "review", "How did we do?")}
      {shot("v4-video", 4, "video", "Or a 90-second video")}
      <Card id="v4-what" part={4} dark>
        <p className="vf-kicker">Your website, built by CRM Solutions</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>A voice that never sleeps</li>
          <li>Found on Google and AI</li>
          <li>One screen for your whole business</li>
          <li>A reputation that builds itself</li>
        </ul>
      </Card>
      <CtaCard id="v4-cta" />
    </TourFilm>
  );
}
