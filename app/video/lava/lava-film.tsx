"use client";

import { AGENT, CHAPTERS, TOUR, TOUR_INSTRUCTION } from "@/lib/video/lava-tour";
import screens from "@/public/video/lava/screens.json";
import { Card, CtaCard, Mic, Screen, TourFilm } from "../tour-film";

/**
 * Video 04 scenes: Janet walks through Lava-SA (script: lib/video/lava-tour.ts).
 * Office screens come from the real store with names, emails, phones and rand amounts blurred
 * before capture (scripts/video/capture-lava-screens.mjs); they carry the "details blurred" note.
 */
export function LavaFilm() {
  const shot = (id: string, part: number, name: keyof typeof screens, label: string, priv = false) => (
    <Screen id={id} part={part} chapters={CHAPTERS} src={`/video/lava/${name}.jpg`} size={screens[name]} label={label} private={priv} />
  );
  return (
    <TourFilm agent={AGENT} script={TOUR} instruction={TOUR_INSTRUCTION}>
      <Card id="l1-open" part={1}>
        <p className="vf-kicker">A true-to-life story</p>
        <h1 className="vf-big">Back from the hunt, Sunday night.</h1>
        <p className="vf-lede">One hunter, one phone, and a website that sells while the shop is closed.</p>
        <p className="vf-site">lava-sa.com</p>
      </Card>
      {shot("l1-home", 1, "home", "Sun 21:40")}
      {shot("l1-hunter", 1, "hunter", "Sun 21:44")}
      {shot("l1-v300", 1, "v300", "Sun 21:49")}
      {shot("l1-lavatv", 1, "lavatv", "Sun 21:55")}

      <Card id="l2-open" part={2}>
        <p className="vf-clock">Sun 22:10</p>
        <h2 className="vf-big">He asks me. Then he buys.</h2>
      </Card>
      <Card id="l2-janet" part={2} dark>
        <Mic />
        <p className="vf-kicker">Janet, on lava-sa.com</p>
        <ul className="vf-ticks">
          <li>Answers out loud, day or night</li>
          <li>Asks his name, so the shop can follow up</li>
          <li>Puts the sealer in his cart for him</li>
          <li>Reminds him about bags and rolls</li>
        </ul>
      </Card>
      {shot("l2-checkout", 2, "cart", "Sun 22:16 · checkout")}
      <Card id="l2-close" part={2} dark>
        <p className="vf-clock">Sun 22:19 · shop closed</p>
        <ul className="vf-ticks">
          <li>Order placed and paid</li>
          <li>Confirmation emailed to him</li>
          <li>Anneke told by email</li>
        </ul>
      </Card>

      <Card id="l3-open" part={3}>
        <p className="vf-clock">Mon 08:00</p>
        <h2 className="vf-big">Monday morning at the office.</h2>
        <p className="vf-lede">One screen. Every order, customer and conversation.</p>
      </Card>
      {shot("l3-office", 3, "office", "Dashboard", true)}
      {shot("l3-orders", 3, "orders", "Orders", true)}
      {shot("l3-chats", 3, "chats", "Janet's conversations", true)}
      {shot("l3-customers", 3, "customers", "Customers", true)}

      <Card id="l4-open" part={4}>
        <h2 className="vf-big">The sale is only the start.</h2>
      </Card>
      {shot("l4-account", 4, "account", "Member account")}
      {shot("l4-rewards", 4, "rewards", "Lava Points")}
      <Card id="l4-what" part={4} dark>
        <p className="vf-kicker">A website with a built-in CRM</p>
        <ul className="vf-ticks vf-ticks--big">
          <li>Wins the customer, even at night</li>
          <li>A voice that answers and sells</li>
          <li>Orders, customers and chats on one screen</li>
          <li>Emails the customer for you</li>
          <li>Brings them back with points</li>
        </ul>
      </Card>
      <CtaCard id="l4-cta" />
    </TourFilm>
  );
}
