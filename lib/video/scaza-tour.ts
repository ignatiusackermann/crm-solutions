/**
 * Sandy's script for video 07 (South Coast Advisory), recorded in ONE take on /video/scaza.
 * Version 2 (28 Nov 2026), in Ignatius's structure: each part is about what the website does for
 * YOUR business, so the viewer pictures his own site. Words approved by Ignatius ("Yes, film it").
 *   1 a voice that never closes (time)  2 found on Google and AI, kept on the phone
 *   3 never in the dark: reports + built-in CRM  4 the Reputation Engine, and the close
 *
 * Screens: sca-za.co.za (localhost, forms never submitted; Sandy's panel from the live site) and, for the
 * office, reports and app, its sister site SCA Properties on SAMPLE data (scap-demo-data.mjs), marked on screen.
 * Phone answering and document call-backs are said as an upgrade: not built yet.
 */

import type { TourAgent, TourChapter, TourLine } from "./tour-types";

/** Sandy on sca-za.co.za: SANDY_MODEL (sca-za api/voice/token) and the Live default voice (Sandy.tsx sets none). */
export const AGENT: TourAgent = { id: "scaza", name: "Sandy", model: "gemini-3.8-live" };

export const TOUR_INSTRUCTION = `You are Sandy, the friendly voice assistant on the website of South Coast Advisory, an accounting practice in Amanzimtoti, South Africa. You are recording the narration for a short video, in one take.
When the user sends a line, read it aloud EXACTLY as written, word for word: add nothing, leave nothing out, no greeting, no comment, no question.
Speak warmly and confidently, like a friendly South African woman talking to one business owner. Take your time: an unhurried pace, with a natural pause between sentences, so every idea lands. Keep the same voice, pitch and energy for every line.`;

export const CHAPTERS: TourChapter[] = [
  { n: 1, title: "Your business never closes" },
  { n: 2, title: "Found where people ask" },
  { n: 3, title: "Never in the dark" },
  { n: 4, title: "Your reputation, working for you" },
];

export const TOUR: TourLine[] = [
  // Part 1: a voice that never closes, and what it gives back: time
  { chapter: 1, section: "v1-open", words: "Hi, I'm Sandy, the voice of South Coast Advisory's website. And I never go home." },
  { section: "v1-sandy", words: "Twenty-four hours a day, seven days a week, every day of the year, I answer your clients' questions out loud, in plain words.",
    caption: "24 hours a day, 7 days a week, every day of the year, I answer your clients' questions out loud, in plain words." },
  { section: "v1-any", words: "While you're with a client, in a meeting, or asleep, I'm the one who answers." },
  { section: "v1-book", pan: 0.1, words: "When someone's ready, I send them to your diary, and they book themselves in." },
  { section: "v1-upgrade", words: "And I can be upgraded to answer your phone, and to call clients back for the documents they still owe you." },
  { section: "v1-time", words: "Think about what that does to your week. Fewer calls. Fewer chases. More time for the work only you can do." },
  { section: "v1-next", words: "Tomorrow: how new clients find you." },

  // Part 2: found on Google and AI, and kept on the phone
  { chapter: 2, section: "v2-open", words: "Your next client doesn't ask a friend. They ask Google, and more and more, they ask ChatGPT." },
  { section: "v2-services", pan: 0.25, words: "So every service you offer gets its own page: what you do, how it works, and the questions clients really ask." },
  { section: "v2-faq", pan: 0.2, words: "Answers written the way people search, and the way AI assistants quote, so when someone asks, your business is the answer." },
  { section: "v2-tax", pan: 0.3, words: "And no, Google isn't dead. Your website is built for both." },
  { section: "v2-phone", words: "Once they've found you, one tap puts your website on their phone's home screen, right next to WhatsApp. You're never more than a tap away." },
  { section: "v2-next", words: "Tomorrow: knowing exactly what your website is doing for you." },

  // Part 3: reports and the built-in CRM
  { chapter: 3, section: "v3-open", words: "Most business owners have no idea what their website is doing. You will." },
  { section: "v3-email", pan: 0.2, words: "Every Monday and Thursday at nine, a report lands in your inbox: how many people visited, what they read, and how long they stayed." },
  { section: "v3-enquiries", pan: 0.15, words: "And every enquiry, every booking, every client lands in one place: a CRM built into your website, not bolted on from somewhere else." },
  { section: "v3-enquiries", pan: 0.5, words: "No copying between systems. Your leads and your clients, at your fingertips." },
  { section: "v3-stats", pan: 0.12, words: "Imagine opening one screen on a Monday morning and knowing exactly where your business stands." },
  { section: "v3-next", words: "Tomorrow: why your clients' words count more than yours." },

  // Part 4: the Reputation Engine, and the close
  { chapter: 4, section: "v4-open", words: "Before anyone picks up the phone, they check what your clients say. So do Google and the AI assistants." },
  { section: "v4-review", pan: 0.1, words: "So your website has its own Reputation Engine. After the work is done, your clients are asked: how did we do?" },
  { section: "v4-video", pan: 0.3, words: "A few honest lines, or a ninety-second video on their phone. Good or bad, you hear it first, and nothing goes public until you approve it.",
    caption: "A few honest lines, or a 90-second video on their phone. Good or bad, you hear it first, and nothing goes public until you approve it." },
  { section: "v4-what", words: "A voice that never sleeps. Found on Google and AI. One screen for your whole business. And a reputation that builds itself." },
  { section: "v4-cta", words: "That's what CRM Solutions builds. Picture your business going into twenty twenty-seven like this.",
    caption: "That's what CRM Solutions builds. Picture your business going into 2027 like this." },
  { section: "v4-cta", words: "Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on zero seven six, one eight zero, nine seven, double nine.",
    caption: "Book a Discovery Call at crmsolutions.app/call, or WhatsApp Ignatius on 076 180 9799." },
];
