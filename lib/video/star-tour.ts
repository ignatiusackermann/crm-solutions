/**
 * Niki's script for video 10 (Star Aesthetic Centre), recorded in ONE take on /video/star.
 * Approved by Ignatius 1 Dec 2026 (docs/videos/10-star-aesthetic.md). Part 1 opens on the clinic and
 * Dr Bangalee for ~20 s, then turns to "your business"; parts 2-4 follow the four-part structure.
 *
 * Screens: the LIVE site staraesthetic.co.za, captured read-only (scripts/video/capture-star-screens.mjs);
 * the Monday/Thursday report is SCA Properties on SAMPLE data (marked on screen). Star Aesthetic's first
 * report arrives Thu 3 Dec. Medical advertising: "anti-wrinkle treatment", never the brand name; no claims.
 * Not claimed: an automatic review request after a visit (not built yet).
 */

import type { TourAgent, TourChapter, TourLine } from "./tour-types";

/** Niki on staraesthetic.co.za: NIKI_MODEL + NIKI_VOICE (star-aesthetic-centre components/niki). */
export const AGENT: TourAgent = { id: "star", name: "Niki", model: "gemini-2.5-flash-native-audio-preview-12-2025", voice: "Aoede" };

// No accent or persona wording: the native-audio model changes voice when told how to sound (26 Nov lesson).
export const TOUR_INSTRUCTION = `You are Niki, the virtual assistant on the Star Aesthetic Centre website. You are recording the narration for a short video, in one take.
When the user sends a line, read it aloud EXACTLY as written, word for word: add nothing, leave nothing out, no greeting, no comment, no question.
Take your time: an unhurried pace, with a natural pause between sentences. Keep the same voice, pitch and energy for every line.`;

export const CHAPTERS: TourChapter[] = [
  { n: 1, title: "The assistant that never closes" },
  { n: 2, title: "Found, then booked" },
  { n: 3, title: "It sells while you sleep" },
  { n: 4, title: "Reviews, and your turn" },
];

export const TOUR: TourLine[] = [
  // Part 1: the clinic and Dr Bangalee, then your business
  { chapter: 1, section: "s1-open", words: "Hi, I'm Niki, the virtual assistant at Star Aesthetic Centre in Durban North." },
  { section: "s1-doctor", pan: 0.1, words: "This is Doctor Rajeev Bangalee's practice. He is a qualified GP with more than twenty years of clinical experience in South Africa and the UK, and he performs every injectable treatment himself.",
    caption: "This is Dr Rajeev Bangalee's practice. He is a qualified GP with more than 20 years of clinical experience in South Africa and the UK, and he performs every injectable treatment himself." },
  { section: "s1-treatments", pan: 0.3, words: "Anti-wrinkle treatments, dermal fillers, skin treatments like microneedling and P R P, and a medical weight-loss programme.",
    caption: "Anti-wrinkle treatments, dermal fillers, skin treatments like microneedling and PRP, and a medical weight-loss programme." },
  { section: "s1-niki", words: "Now here is the part that matters to you. While Doctor Bangalee is with a patient, I am the one answering the website.",
    caption: "Now here is the part that matters to you. While Dr Bangalee is with a patient, I am the one answering the website." },
  { section: "s1-niki", words: "Day or night, I explain the treatments, answer questions and help people book." },
  { section: "s1-you", words: "Imagine a voice like mine working for your business." },

  // Part 2: found, then booked
  { chapter: 2, section: "s2-open", words: "People don't phone first any more. They search, or they ask ChatGPT." },
  { section: "s2-page", pan: 0.3, words: "Every treatment here has its own page, written so Google and AI assistants can find it and quote it." },
  { section: "s2-assess", pan: 0.2, words: "Not sure what you need? The skin assessment asks a few questions and points you to the right treatment." },
  { section: "s2-book", pan: 0.3, words: "Then you book a consultation yourself, straight into the clinic's diary, at a time that is actually open." },
  { section: "s2-close", words: "No phone tag. No waiting for office hours." },

  // Part 3: it sells while you sleep
  { chapter: 3, section: "s3-shop", pan: 0.25, words: "The website is also a shop. Skincare products, gift vouchers for a birthday or for Christmas, paid online and delivered." },
  { section: "s3-vouchers", pan: 0.2, words: "Clients have their own member area and earn rewards, so they come back." },
  { section: "s3-report", pan: 0.15, words: "And every Monday and Thursday at nine, the clinic gets a short report: how many people visited, what they looked at, and who asked to book." },

  // Part 4: reviews, one system, the clinic's own site, then the standard CRM Solutions close
  { chapter: 4, section: "s4-review", pan: 0.2, words: "So your website collects reviews, and nothing goes live until you approve it." },
  { section: "s4-one", words: "The voice that answers, the bookings, the shop, the CRM and the reviews are one system, built for your clinic. Not tools stitched together." },
  { section: "s4-end", words: "Experience the Star Aesthetic Centre website for yourself at w w w dot star aesthetic dot c o dot z a.",
    caption: "Experience the Star Aesthetic Centre website for yourself at www.staraesthetic.co.za" },
  { section: "s4-cta", words: "That's what CRM Solutions builds. Picture your clinic going into twenty twenty-seven with all these features at your fingertips.",
    caption: "That's what CRM Solutions builds. Picture your clinic going into 2027 with all these features at your fingertips." },
  { section: "s4-cta", words: "Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on zero seven six, one eight zero, nine seven, double nine.",
    caption: "Book a Discovery Call at crmsolutions.app/call, or WhatsApp Ignatius on 076 180 9799." },
];
