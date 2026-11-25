/**
 * Sandy's script for video 05 (Yasuke Safety), recorded in ONE take on /video/yasuke.
 * Plan and reasoning: docs/videos/05-yasuke-safety-whatsapp.md. Four parts, one feature each:
 * the app on his phone, the quote, the mine's private office, the Reputation Manager.
 *
 * Every claim was checked against the site on 25 Nov 2026 (screens: scripts/video/capture-yasuke-screens.mjs,
 * filmed on Yasuke's localhost with the training mine "Mina Demo de Carvão"; no real mine is named).
 * Not claimed: Google reviews (no Google profile link on file), WhatsApp alerts (not connected yet).
 */

import type { TourAgent, TourChapter, TourLine } from "./tour-types";

/** Sandy on yasukesafety.co.za: SANDY_MODEL default (api/sandy/token) and voice Aoede (Sandy.tsx). */
export const AGENT: TourAgent = { id: "yasuke", name: "Sandy", model: "gemini-3.1-flash-live-preview", voice: "Aoede" };

export const TOUR_INSTRUCTION = `You are Sandy, the friendly voice assistant on the Yasuke Safety website. Yasuke Safety supplies safety equipment to the mines of Tete, Mozambique. You are recording the narration for a short video, in one take.
When the user sends a line, read it aloud EXACTLY as written, word for word: add nothing, leave nothing out, no greeting, no comment, no question.
Speak warmly and confidently, at a calm, natural pace, like a capable woman who knows mining customers well. Keep the same voice, pitch and energy for every line.
PRONUNCIATION: the company name is written "ya-SOO-keh". Say it in three syllables with the stress on the middle one, SOO, every single time. It is never "YAH-soo-kay", "ya-sook" or "ya-SOO-kay".`;

export const CHAPTERS: TourChapter[] = [
  { n: 1, title: "It lives on his phone" },
  { n: 2, title: "Forty men start Thursday" },
  { n: 3, title: "A private office for every mine" },
  { n: 4, title: "The Reputation Manager" },
];

const LINES: TourLine[] = [
  // Part 1: the installable app, and found on Google
  { chapter: 1, section: "y1-open", words: "Hi, I'm Sandy, the voice of Yasuke Safety, the P P E supplier to the mines of Tete.", caption: "Hi, I'm Sandy, the voice of Yasuke Safety, the PPE supplier to the mines of Tete." },
  { section: "y1-home", pan: 0.15, words: "When a mine needs boots by Thursday, where does the storeman look? On his phone." },
  { section: "y1-install", words: "Yasuke's website installs like an app. One tap. No app store, and no fee." },
  { section: "y1-icon", words: "From then on, the Yasuke logo is on his home screen, every time he unlocks his phone. Not the competition's." },
  { section: "y1-offline", pan: 0.1, words: "At the pit, on one bar of signal, the pages he's opened still load." },
  { section: "y1-moatize", pan: 0.35, words: "And before he installs anything, Google finds Yasuke: a page for every mining area, in Portuguese and English." },
  { section: "y1-score", pan: 0.05, words: "Two hundred and eighty-two pages in all.", caption: "282 pages in all." },
  { section: "y1-next", words: "Tomorrow: forty new workers start." },

  // Part 2: the quote request
  { chapter: 2, section: "y2-open", words: "Forty new haul-truck operators start on Thursday." },
  { section: "y2-kits", pan: 0.2, words: "Pedro in stores opens the Yasuke app, and taps PPE kits by job role." },
  { section: "y2-kit", pan: 0.12, words: "Plant operator. He types forty, and the whole kit goes into one quote: boots, two boiler suits each, vests, ear muffs and glasses." },
  { section: "y2-basket", pan: 0.2, words: "Two hundred and forty items, counted for him, with room for more." },
  { section: "y2-upload", pan: 0.3, words: "Procurement already has a spreadsheet? Attach it, or a photo of the list, just as it is." },
  { section: "y2-sandy", words: "Or he simply asks me, out loud, in Portuguese or English, and I write the request with him." },
  { section: "y2-next", words: "He gets a reference number straight away. Tomorrow: what happens after he presses send." },

  // Part 3: the mine's private office
  { chapter: 3, section: "y3-open", words: "Every mine Yasuke supplies gets its own private office on the website." },
  { section: "y3-door", pan: 0.15, words: "No password to forget. A one-time code to his phone, and he's in." },
  { section: "y3-dashboard", pan: 0.25, words: "Every request his mine has made, tracked from quote to payment." },
  { section: "y3-approved", pan: 0.2, words: "And the items already approved for his mine come first." },
  { section: "y3-quote", pan: 0.45, words: "The quote comes back in meticais. Procurement accepts it with their order number." },
  { section: "y3-sign", pan: 0.15, words: "At the gate, Pedro checks the boxes and signs on his phone. If something is missing, he says so, right there." },
  { section: "y3-invoice", pan: 0.2, words: "A complete delivery issues the tax invoice by itself. Every paper the mine needs, in one place." },
  { section: "y3-next", words: "Tomorrow: how one good delivery becomes Yasuke's best salesperson." },

  // Part 4: the Reputation Manager, and the call to action
  { chapter: 4, section: "y4-open", words: "This is Yasuke's Reputation Manager." },
  { section: "y4-rate5", pan: 0.1, words: "The moment Pedro signs, the website asks one question: how did we do? Five stars, and a line about the delivery." },
  { section: "y4-public", pan: 0.05, words: "He says yes, you may quote me. Yasuke approves it, and it goes on the website, as proof for the next mine." },
  { section: "y4-thanks2", pan: 0.25, words: "Two stars? That never goes public." },
  { section: "y4-admin", pan: 0.35, words: "It's a private alert to Yasuke, at the top of the office screen: call today." },
  { section: "y4-what", words: "That's a website with a built-in CRM, built by CRM Solutions for Yasuke Safety." },
  { section: "y4-cta", words: "Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on zero seven six, one eight zero, nine seven, double nine.",
    caption: "Book a Discovery Call at crmsolutions.app/call, or WhatsApp Ignatius on 076 180 9799." },
];

/** She reads the company name as "ya-SOO-keh" (as Sandy's own instructions on the site spell it); captions keep "Yasuke". */
export const TOUR: TourLine[] = LINES.map((l) =>
  l.words.includes("Yasuke") ? { ...l, words: l.words.replaceAll("Yasuke", "ya-SOO-keh"), caption: l.caption ?? l.words } : l,
);
