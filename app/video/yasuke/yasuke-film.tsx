"use client";

import { AGENT, CHAPTERS, TOUR, TOUR_INSTRUCTION } from "@/lib/video/yasuke-tour";
import screens from "@/public/video/yasuke/screens.json";
import { Card, CtaCard, Mic, Screen, TourFilm } from "../tour-film";

/**
 * Video 05 scenes: Sandy walks through Yasuke Safety (script: lib/video/yasuke-tour.ts).
 * Screens come from Yasuke's localhost with the training mine (scripts/video/capture-yasuke-screens.mjs);
 * contact numbers and emails on the office screens are blurred.
 */

/** Silent sign-off at the end of parts 1-3: most people see only one part. */
function Footer() {
  return <p className="vf-foot">CRM Solutions · crmsolutions.app/call · 076 180 9799</p>;
}

/** A phone home screen with the installed Yasuke app among the everyday apps. */
function HomeScreen() {
  const apps = ["Phone", "Messages", "Camera", "WhatsApp", "Email", "Maps", "Photos", "Calendar"];
  return (
    <div className="vf-phone" aria-hidden="true">
      <p className="vf-phone__time">06:58</p>
      <div className="vf-phone__grid">
        {apps.map((a) => (
          <span key={a} className="vf-app"><i />{a}</span>
        ))}
        <span className="vf-app vf-app--yasuke">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/video/yasuke/icon.png" alt="" />
          Yasuke
        </span>
      </div>
    </div>
  );
}

export function YasukeFilm() {
  const shot = (id: string, part: number, name: keyof typeof screens, label: string, priv = false) => (
    <Screen id={id} part={part} chapters={CHAPTERS} src={`/video/yasuke/${name}.jpg`} size={screens[name]} label={label} private={priv} />
  );
  return (
    <TourFilm agent={AGENT} script={TOUR} instruction={TOUR_INSTRUCTION}>
      {/* Part 1 */}
      <Card id="y1-open" part={1}>
        <p className="vf-kicker">Yasuke Safety · Tete, Mozambique</p>
        <h1 className="vf-big">Your supplier&rsquo;s app is on his phone. Is yours?</h1>
        <p className="vf-site">yasukesafety.co.za</p>
      </Card>
      {shot("y1-home", 1, "home", "yasukesafety.co.za")}
      {shot("y1-install", 1, "install", "Install the app")}
      <Card id="y1-icon" part={1} dark>
        <HomeScreen />
      </Card>
      {shot("y1-offline", 1, "offline", "One bar of signal")}
      {shot("y1-moatize", 1, "moatize", "Found on Google: Moatize")}
      {shot("y1-score", 1, "siteinfo", "Site Info")}
      <Card id="y1-next" part={1} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">40 new workers start Thursday.</h2>
        <Footer />
      </Card>

      {/* Part 2 */}
      <Card id="y2-open" part={2}>
        <p className="vf-clock">Mon 07:00</p>
        <h2 className="vf-big">40 new workers. 3 days. One quote.</h2>
      </Card>
      {shot("y2-kits", 2, "kits", "PPE kits by job role")}
      {shot("y2-kit", 2, "kit", "Plant operator × 40")}
      {shot("y2-basket", 2, "basket", "Request a quote")}
      {shot("y2-upload", 2, "upload", "Attach the RFQ")}
      <Card id="y2-sandy" part={2} dark>
        <Mic />
        <p className="vf-kicker">Sandy, on yasukesafety.co.za</p>
        <ul className="vf-ticks">
          <li>Answers out loud, day or night</li>
          <li>Portuguese or English</li>
          <li>Writes the quote request with him</li>
          <li>Reads it back before it goes</li>
        </ul>
      </Card>
      <Card id="y2-next" part={2} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">What happens after he presses send.</h2>
        <Footer />
      </Card>

      {/* Part 3 */}
      <Card id="y3-open" part={3}>
        <h2 className="vf-big">Every mine gets its own private office.</h2>
        <p className="vf-lede">Shown on Yasuke&rsquo;s training mine. No real mine is named.</p>
      </Card>
      {shot("y3-door", 3, "door", "Mine portal")}
      {shot("y3-dashboard", 3, "dashboard", "My requests")}
      {shot("y3-approved", 3, "approved", "Approved items")}
      {shot("y3-quote", 3, "quote", "Quote in meticais")}
      {shot("y3-sign", 3, "sign", "Signed at the gate")}
      {shot("y3-invoice", 3, "invoice", "Tax invoice, issued by itself", true)}
      <Card id="y3-next" part={3} dark>
        <p className="vf-kicker">Tomorrow</p>
        <h2 className="vf-big">How a good delivery becomes the best salesperson.</h2>
        <Footer />
      </Card>

      {/* Part 4 */}
      <Card id="y4-open" part={4}>
        <p className="vf-kicker">Built in</p>
        <h2 className="vf-big">The Reputation Manager.</h2>
        <p className="vf-lede">Good work should sell itself.</p>
      </Card>
      {shot("y4-rate5", 4, "rate5", "How did we do?")}
      {shot("y4-public", 4, "public", "On the website")}
      {shot("y4-thanks2", 4, "thanks2", "Two stars: never public")}
      {shot("y4-admin", 4, "admin", "Yasuke's office screen")}
      <Card id="y4-what" part={4} dark>
        <p className="vf-kicker">A website with a built-in CRM</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>An app on the buyer&rsquo;s phone</li>
          <li>Quotes in minutes, by kit, list or voice</li>
          <li>A private office for every customer</li>
          <li>A reputation that builds itself</li>
        </ul>
      </Card>
      <CtaCard id="y4-cta" />
    </TourFilm>
  );
}
