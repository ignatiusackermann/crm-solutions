/**
 * Janet's script for video 04 (Lava-SA), recorded in ONE take on /video/lava.
 *
 * One Gemini Live session reads every line with Janet's own model and voice, so her voice cannot
 * change between parts. Same rules as lib/video/cpe-tour.ts: `section` = the scene, `pan` = how far
 * to glide down its screenshot, `chapter` = start of a WhatsApp Status part, `caption` = on-screen text.
 *
 * Every claim is something the live shop does (checked 24 Nov 2026): Janet speaks on lava-sa.com,
 * asks the visitor's name, adds to cart and suggests bags and rolls; PayFast checkout; order
 * status emails (paid / shipped); her chats saved in the admin; member accounts with manuals; Lava Points.
 */

import type { TourAgent, TourChapter, TourLine } from "./tour-types";

/** Janet on lava-sa.com: JANET_LIVE_MODEL (lava-sa lib/janet-live-model.ts) and voice Aoede (JanetAgent.tsx). */
export const AGENT: TourAgent = { id: "lava", name: "Janet", model: "gemini-3.1-flash-live-preview", voice: "Aoede" };

export const TOUR_INSTRUCTION = `You are Janet, the friendly voice support agent on the Lava South Africa website, which sells German vacuum sealers. You are recording the narration for a short video, in one take.
When the user sends a line, read it aloud EXACTLY as written, word for word: add nothing, leave nothing out, no greeting, no comment, no question.
Speak warmly and confidently, like a friendly South African woman telling a short true-to-life story. Speak at a calm, natural pace. Keep the same voice, pitch and energy for every line.`;

export const CHAPTERS: TourChapter[] = [
  { n: 1, title: "Back from the hunt, Sunday night" },
  { n: 2, title: "He asks me. Then he buys." },
  { n: 3, title: "Monday morning at the office" },
  { n: 4, title: "He keeps coming back" },
];

export const TOUR: TourLine[] = [
  // Part 1: the website wins him
  { chapter: 1, section: "l1-open", words: "Hi, I'm Janet. I'm the voice on the Lava South Africa website. Let me show you what happens when a hunter finds us late on a Sunday night." },
  { section: "l1-home", pan: 0, words: "He's just back from a weekend in the bushveld, with a bakkie full of venison and a freezer that won't hold it all." },
  { section: "l1-home", pan: 0.3, words: "He searches for a proper vacuum sealer, and lands here: German engineering, with a South African team behind it." },
  { section: "l1-hunter", pan: 0.35, words: "He taps Hunters and Game. The page speaks his language: venison, biltong, and meat that keeps for months." },
  { section: "l1-v300", pan: 0.3, words: "Then the machine itself. The V three hundred Premium X, priced in plain rand, with a two-year warranty.", caption: "Then the machine itself. The V.300 Premium X, priced in plain rand, with a two-year warranty." },
  { section: "l1-lavatv", pan: 0.3, words: "And Lava TV shows it working, before he spends a cent." },

  // Part 2: Janet answers, he buys
  { chapter: 2, section: "l2-open", words: "At ten past ten, he still has a question." },
  { section: "l2-janet", words: "So he taps my button and asks me out loud. I answer him straight, and I ask his name." },
  { section: "l2-janet", words: "When he's ready, I put the sealer in his cart for him, and remind him he'll need bags and rolls too." },
  { section: "l2-checkout", pan: 0.15, words: "Checkout takes a minute. Courier to his door, or collect it himself." },
  { section: "l2-checkout", pan: 0.8, words: "His name, his email, and he pays securely with PayFast." },
  { section: "l2-close", words: "Nobody at Lava was awake. The sale happened anyway." },

  // Part 3: the office
  { chapter: 3, section: "l3-open", words: "On Monday morning, Anneke opens one screen." },
  { section: "l3-office", pan: 0.25, words: "Her dashboard shows how the business is doing: orders, revenue and customers, all counted for her." },
  { section: "l3-orders", pan: 0.3, words: "His order is at the top. When she marks it paid or shipped, the website emails him for her." },
  { section: "l3-chats", pan: 0.2, words: "Every conversation I have lands here too, with the caller's name, so nobody who asked a question is forgotten." },
  { section: "l3-customers", pan: 0.3, words: "And every customer is kept, with where they are and what they've bought, ready for the next offer." },

  // Part 4: after the sale, and the call to action
  { chapter: 4, section: "l4-open", words: "And the sale is only the start." },
  { section: "l4-account", pan: 0, words: "He gets a free member account, with his orders and the operating manuals in one place." },
  { section: "l4-rewards", pan: 0.25, words: "Every purchase earns Lava Points, so his next box of bags comes from Lava, not from a shop down the road." },
  { section: "l4-what", words: "That's what a website with a built-in CRM does. It wins the customer at night, sells for you, and brings them back." },
  { section: "l4-cta", words: "CRM Solutions built all of this for Lava South Africa. Picture your business going into twenty twenty-seven like this.",
    caption: "CRM Solutions built all of this for Lava South Africa. Picture your business going into 2027 like this." },
  { section: "l4-cta", words: "Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on oh seven six, one eight oh, nine seven nine nine.",
    caption: "Book a Discovery Call at crmsolutions.app/call, or WhatsApp Ignatius on 076 180 9799." },
];
