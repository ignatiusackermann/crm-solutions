/**
 * Cheryl's script for video 06 (Cabana Mio), recorded in ONE take on /video/cabana.
 * Four parts, one feature each: the guest plans the weekend, books direct out loud, Cally's office,
 * the review engine. Story: twelve friends from Johannesburg for the Durban July weekend.
 *
 * Every claim was checked against the site on 25 Nov 2026 (screens: scripts/video/capture-cabana-screens.mjs,
 * filmed on Cabana Mio's localhost; bookings and reviews went to the local data file, which was restored).
 * Why the Durban July and not the Comrades: NightsBridge shows 0 of 7 free for the Comrades weekend.
 * The 2027 Durban July date is "to be confirmed" on the site, so the script says "weekend", not a date.
 * Not claimed: automatic sync to NightsBridge (Cally enters web bookings there by hand).
 */

import type { TourAgent, TourChapter, TourLine } from "./tour-types";

/** Cheryl on cabanamio.co.za: CHERYL_MODEL in api/voice/token; no voice set there, so the Live default. */
export const AGENT: TourAgent = { id: "cabana", name: "Cheryl", model: "gemini-3.8-live" };

export const TOUR_INSTRUCTION = `You are Cheryl, the friendly booking assistant on the Cabana Mio website. Cabana Mio is seven self-catering beach chalets in Amanzimtoti, on the KwaZulu-Natal South Coast. You are recording the narration for a short video, in one take.
When the user sends a line, read it aloud EXACTLY as written, word for word: add nothing, leave nothing out, no greeting, no comment, no question.
Speak warmly and brightly, at a calm, natural pace, like a South African woman who loves the coast and knows her guests. Keep the same voice, pitch and energy for every line.
PRONUNCIATION: "Cabana Mio" is ka-BAH-na MEE-oh. "Amanzimtoti" is a-man-zim-TOH-tee.`;

export const CHAPTERS: TourChapter[] = [
  { n: 1, title: "Planning the weekend" },
  { n: 2, title: "Booked direct, out loud" },
  { n: 3, title: "Cally's office" },
  { n: 4, title: "Reviews that sell the next stay" },
];

export const TOUR: TourLine[] = [
  // Part 1: the group plans the weekend
  { chapter: 1, section: "c1-open", words: "Hi, I'm Cheryl, the booking assistant at Cabana Mio: seven beach chalets in Amanzimtoti, a hundred steps from the Indian Ocean." },
  { section: "c1-home", words: "Twelve friends in Johannesburg want the Durban July weekend. They search on their phones, at night." },
  { section: "c1-july", pan: 0.15, words: "Cabana Mio has a page for the race: how far it is, how long the drive takes, and which days to arrive." },
  { section: "c1-events", pan: 0.3, words: "Every big weekend near Durban is on the website's calendar: the races, the rugby, the concerts." },
  { section: "c1-prices", pan: 0.1, words: "And the prices are right there: per chalet, not per person, the same rates as everywhere else." },
  { section: "c1-todo", pan: 0.2, words: "Things to do, guides and events: fifty-four pages in all, built for Google to find.", caption: "Things to do, guides and events: 54 pages in all, built for Google to find." },
  { section: "c1-next", words: "Tomorrow: they book two chalets, without picking up the phone." },

  // Part 2: booked direct, out loud
  { chapter: 2, section: "c2-open", words: "Friday night, the group's organiser taps Talk to Cheryl." },
  { section: "c2-cheryl", words: "He asks me, out loud: two chalets, the second to the fourth of July?", caption: "He asks me, out loud: two chalets, 2 to 4 July?" },
  { section: "c2-free", pan: 0.1, words: "I check, live, against Cabana Mio's booking diary. Seven of seven free, three thousand rand a chalet for the weekend.",
    caption: "I check, live, against Cabana Mio's booking diary. 7 of 7 free, R3,000 a chalet for the weekend." },
  { section: "c2-readback", words: "Before anything is booked, I read back the dates, the total and the deposit, and spell his email back to him, letter by letter." },
  { section: "c2-details", pan: 0.3, words: "Or he fills it in himself: his name, his phone, and a note for the office." },
  { section: "c2-held", pan: 0.15, words: "The chalets are held. A booking reference, and the deposit details, right there on his screen." },
  { section: "c2-direct", words: "No booking site in the middle, and no commission. The guest, and the money, come straight to Cabana Mio." },
  { section: "c2-next", words: "Tomorrow: what Cally sees on Monday morning." },

  // Part 3: Cally's office
  { chapter: 3, section: "c3-open", words: "Monday morning, Cally opens the office screen." },
  { section: "c3-office", pan: 0.3, words: "Every booking from the website, and from me, in one list: the dates, the chalets, and the deposit due." },
  { section: "c3-lapse", words: "When the deposit lands, one click confirms it. If it doesn't, the hold lapses by itself, so no chalet sits empty, waiting." },
  { section: "c3-blocks", pan: 0.2, words: "Closing a chalet for maintenance takes seconds." },
  { section: "c3-seasons", pan: 0.3, words: "The rates are hers to change, and the website, the calendar and I all change with them." },
  { section: "c3-events", pan: 0.2, words: "She adds a new event, and it's on the calendar for the next guest who searches." },
  { section: "c3-next", words: "Tomorrow: how one happy guest sells the next weekend." },

  // Part 4: the review engine, and the call to action
  { chapter: 4, section: "c4-open", words: "After the weekend, the website asks for a review." },
  { section: "c4-reviews", pan: 0.1, words: "On the home page: four point two stars from eighty-three Google reviews, and what guests actually said.",
    caption: "On the home page: 4.2 stars from 83 Google reviews, and what guests actually said." },
  { section: "c4-write", pan: 0.2, words: "The organiser writes his own: five stars, and a few lines about the weekend." },
  { section: "c4-approve", pan: 0.2, words: "Nothing goes up until Cally has read it. Publish, or hide." },
  { section: "c4-google", pan: 0.1, words: "And a happy guest is invited to post it on Google too, where the next group is looking." },
  { section: "c4-what", words: "That's a website with a built-in CRM, built by CRM Solutions for Cabana Mio." },
  { section: "c4-cta", words: "Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on zero seven six, one eight zero, nine seven, double nine.",
    caption: "Book a Discovery Call at crmsolutions.app/call, or WhatsApp Ignatius on 076 180 9799." },
];
