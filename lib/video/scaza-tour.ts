/**
 * Sandy's script for video 07 (South Coast Advisory, sca-za.co.za), recorded in ONE take on /video/scaza.
 * Four parts, one feature each: found first, Sandy answers, every visitor becomes a lead, the
 * Reputation Manager. Aimed at accountants, CRM Solutions' own market.
 *
 * Claims checked 27 Nov 2026 against the site (Site Info: 8 service pages, 7 guides, 31 answers,
 * 117 glossary terms; booking with calendar invites, no double booking; written + 90-second video
 * reviews approved before publishing; Sandy explains but never gives tax advice, then offers the call).
 * Not claimed: Xero Silver (tier still unconfirmed by Neil), any client results.
 * "Xero" is written "Zero" in `words` so she says it right; captions keep "Xero".
 */

import type { TourAgent, TourChapter, TourLine } from "./tour-types";

/** Sandy on sca-za.co.za: SANDY_MODEL (sca-za api/voice/token) and the Live default voice (Sandy.tsx sets none). */
export const AGENT: TourAgent = { id: "scaza", name: "Sandy", model: "gemini-3.8-live" };

export const TOUR_INSTRUCTION = `You are Sandy, the friendly voice assistant on the website of South Coast Advisory, an accounting practice in Amanzimtoti, South Africa. You are recording the narration for a short video, in one take.
When the user sends a line, read it aloud EXACTLY as written, word for word: add nothing, leave nothing out, no greeting, no comment, no question.
Speak warmly and confidently, at a calm, natural pace, like a friendly South African woman. Keep the same voice, pitch and energy for every line.`;

export const CHAPTERS: TourChapter[] = [
  { n: 1, title: "Found first" },
  { n: 2, title: "He asks me out loud" },
  { n: 3, title: "Every visitor becomes a lead" },
  { n: 4, title: "The Reputation Manager" },
];

const LINES: TourLine[] = [
  // Part 1: found first, on Google and AI assistants
  { chapter: 1, section: "s1-open", words: "Hi, I'm Sandy, the voice of South Coast Advisory, accountants in Amanzimtoti since nineteen eighty.", caption: "Hi, I'm Sandy, the voice of South Coast Advisory, accountants in Amanzimtoti since 1980." },
  { section: "s1-home", pan: 0.1, words: "A business owner on the South Coast opens a letter from SARS. He doesn't phone a friend. He searches." },
  { section: "s1-tax", pan: 0.3, words: "Google finds a page for every service: what the practice does, how it works, and what SARS expects." },
  { section: "s1-xero", pan: 0.25, words: "A whole hub for Xero, with moving your books across in four steps." },
  { section: "s1-faq", pan: 0.2, words: "Thirty-one answers, written the way people ask, and the way AI assistants quote." },
  { section: "s1-glossary", pan: 0.3, words: "A hundred and seventeen accounting terms, in plain English." },
  { section: "s1-deadlines", pan: 0.25, words: "And the SARS deadline calendar, so he knows how much time he has." },
  { section: "s1-next", words: "Tomorrow: he has a question, and the office is closed." },

  // Part 2: Sandy answers out loud
  { chapter: 2, section: "s2-open", words: "He has a question, and the office is closed." },
  { section: "s2-sandy", words: "So he taps Ask Sandy, and asks me out loud: when is my tax return due?" },
  { section: "s2-what", words: "I explain it in plain words. Moving to Xero, SARS deadlines, what a term means. Any time of day." },
  { section: "s2-what", words: "I don't give tax advice. That's what the accountants are for. So I offer him a free twenty-minute consultation.",
    caption: "I don't give tax advice. That's what the accountants are for. So I offer him a free 20-minute consultation." },
  { section: "s2-form", pan: 0.15, words: "Or he leaves his details on the page, and the practice gets them by email, even if the database is down." },
  { section: "s2-next", words: "Tomorrow: he books himself in, without a phone call." },

  // Part 3: every visitor becomes a lead
  { chapter: 3, section: "s3-open", words: "Every visitor is a chance. This website doesn't waste one." },
  { section: "s3-library", pan: 0.3, words: "Seven free guides: VAT, payroll, Xero, and the SARS deadline calendar." },
  { section: "s3-guide", pan: 0.15, words: "To download one, he leaves his name and email. Now the practice knows who he is." },
  { section: "s3-book", pan: 0.1, words: "Or he books a free twenty-minute consultation himself. He picks a day, and a time.",
    caption: "Or he books a free 20-minute consultation himself. He picks a day, and a time." },
  { section: "s3-booked", pan: 0.3, words: "Both sides get a calendar invite, and that time can never be double-booked." },
  { section: "s3-next", words: "Tomorrow: how happy clients bring in the next one." },

  // Part 4: the Reputation Manager, and the call to action
  { chapter: 4, section: "s4-open", words: "This is South Coast Advisory's Reputation Manager." },
  { section: "s4-review", pan: 0.15, words: "Clients write a review with guided questions, so it says something real, not just five stars." },
  { section: "s4-video", pan: 0.2, words: "Or they record a ninety-second video, on their phone." },
  { section: "s4-video", pan: 0.45, words: "Nothing goes public until the practice approves it." },
  { section: "s4-what", words: "That's a website with a built-in CRM. CRM Solutions built it for South Coast Advisory." },
  { section: "s4-cta", words: "Accountants: picture your practice going into twenty twenty-seven like this.",
    caption: "Accountants: picture your practice going into 2027 like this." },
  { section: "s4-cta", words: "Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on zero seven six, one eight zero, nine seven, double nine.",
    caption: "Book a Discovery Call at crmsolutions.app/call, or WhatsApp Ignatius on 076 180 9799." },
];

/** She says "Xero" as "zero"; captions keep the brand's spelling. */
export const TOUR: TourLine[] = LINES.map((l) =>
  l.words.includes("Xero") ? { ...l, words: l.words.replaceAll("Xero", "Zero"), caption: l.caption ?? l.words } : l,
);
