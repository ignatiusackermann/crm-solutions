/**
 * Sandy's script for video 08 (DebtReliefBiz), recorded in ONE take on /video/drb.
 * Ignatius's four-part structure (as video 07 v2), spoken to "your practice", borrowing the language of the
 * Vendasta webinar where it fits: an AI employee, takes tasks off your plate, CRM + pipeline + dialler built
 * in, one system rather than tools stitched together.
 *
 * Screens: DebtReliefBiz's own preview screenshots of its demo practice "Clearview" (tdrg/public/previews),
 * plus the Monday/Thursday report from SCA Properties on SAMPLE data (marked on screen).
 * Claims checked against tdrg 30 Nov 2026: Sandy Level 1 live (answers aloud 24/7, checks whether debt review
 * could help, books the call-back, upload link, CRM with her summary on every record); Levels 2 and 3 are
 * ADD-ONS (said as "can be upgraded"); member portal shows falling balances and the debt-free date;
 * testimonials are pending until approved. Not claimed: an installable app (DebtReliefBiz has none yet).
 */

import type { TourAgent, TourChapter, TourLine } from "./tour-types";

/** Sandy on debtreliefbiz.co.za: SANDY_MODEL + SANDY_VOICE (tdrg lib/sandy.ts). */
export const AGENT: TourAgent = { id: "drb", name: "Sandy", model: "gemini-3.1-flash-live-preview", voice: "Aoede" };

// No accent or persona wording: the native-audio model changes voice when told how to sound (26 Nov lesson).
export const TOUR_INSTRUCTION = `You are Sandy, the AI voice assistant on the DebtReliefBiz website for debt counselling practices. You are recording the narration for a short video, in one take.
When the user sends a line, read it aloud EXACTLY as written, word for word: add nothing, leave nothing out, no greeting, no comment, no question.
Take your time: an unhurried pace, with a natural pause between sentences. Keep the same voice, pitch and energy for every line.`;

export const CHAPTERS: TourChapter[] = [
  { n: 1, title: "Your practice never closes" },
  { n: 2, title: "Found where people ask" },
  { n: 3, title: "Never in the dark" },
  { n: 4, title: "Trust that sells for you" },
];

export const TOUR: TourLine[] = [
  // Part 1: an AI employee that never goes home, and the time it gives back
  { chapter: 1, section: "d1-open", words: "Hi, I'm Sandy, the AI employee on a debt counselling practice's website. And I never go home." },
  { section: "d1-home", pan: 0.05, words: "Twenty-four hours a day, seven days a week, every day of the year, I answer the people who need help, out loud, in plain words.",
    caption: "24 hours a day, 7 days a week, every day of the year, I answer the people who need help, out loud, in plain words." },
  { section: "d1-qualify", pan: 0.15, words: "I check whether debt review could help them, and book the call-back with your team, straight into your CRM." },
  { section: "d1-upgrade", words: "And I can be upgraded to answer your practice's phone when every agent is busy, and to call your clients back for the documents they still owe you." },
  { section: "d1-time", words: "Think about what that takes off your plate. Fewer missed calls. Fewer chases. More time for the work only your counsellors can do." },
  { section: "d1-next", words: "Tomorrow: how people in debt find your practice." },

  // Part 2: found on Google and AI; the client portal keeps them paying
  { chapter: 2, section: "d2-open", words: "Someone in debt doesn't ask a friend. They ask Google, and more and more, they ask ChatGPT." },
  { section: "d2-how", pan: 0.25, words: "So your website answers what they're really asking: will I lose my house, will I be blacklisted, how long does it take." },
  { section: "d2-home", pan: 0.5, words: "Written the way people search, and the way AI assistants quote, so when someone asks, your practice is the answer." },
  { section: "d2-home", pan: 0.8, words: "And no, Google isn't dead. Your website is built for both." },
  { section: "d2-portal", pan: 0.15, words: "Once they sign, their own portal shows the balance falling every month, and the date they'll be debt-free. That's what keeps them paying." },
  { section: "d2-next", words: "Tomorrow: knowing exactly what your website is doing for you." },

  // Part 3: reports and the CRM built in
  { chapter: 3, section: "d3-open", words: "Most practices have no idea what their website is doing. You will." },
  { section: "d3-report", pan: 0.15, words: "Every website we build now sends you a report every Monday and Thursday at nine: how many people visited, what they read, and how long they stayed." },
  { section: "d3-leads", pan: 0.2, words: "And every lead, every call-back, every client lands in one place: a CRM built into your website, not bolted on from somewhere else." },
  { section: "d3-pipeline", pan: 0.2, words: "You get the pipeline, the dialler queue and the follow-ups, all at your fingertips." },
  { section: "d3-lead", words: "And my summary of every conversation is waiting on the client's file before your agent picks up the phone." },
  { section: "d3-dashboard", words: "Imagine opening one screen on a Monday morning and knowing exactly where your practice stands." },
  { section: "d3-next", words: "Tomorrow: why your clients' words count more than yours." },

  // Part 4: reputation, one system, and the close
  { chapter: 4, section: "d4-open", words: "Before anyone trusts you with their debt, they read what your clients say. So do Google and the AI assistants." },
  { section: "d4-stories", pan: 0.2, words: "So your website has its own Reputation Engine. Your clients tell their story, and nothing goes public until you approve it." },
  { section: "d4-one", words: "The voice that answers, the CRM, the reports and the reviews are one system, built for your practice, not tools stitched together." },
  { section: "d4-cta", words: "That's what CRM Solutions builds. Picture your practice going into twenty twenty-seven like this.",
    caption: "That's what CRM Solutions builds. Picture your practice going into 2027 like this." },
  { section: "d4-cta", words: "Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on zero seven six, one eight zero, nine seven, double nine.",
    caption: "Book a Discovery Call at crmsolutions.app/call, or WhatsApp Ignatius on 076 180 9799." },
];
