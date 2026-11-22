/**
 * Pearl's script for video 03 (Coastal Preferred Escapes), recorded in ONE take on /video/cpe.
 *
 * One Gemini Live session reads every line, so her voice cannot change between parts.
 * Each line names the scene the page moves to as she starts it (`section`, a `tour-<id>`
 * element) and how far down that screen to glide while she speaks (`pan`, 0 = top, 1 = bottom).
 * A line with `chapter` starts a new WhatsApp Status part: the recording is cut just before it.
 *
 * Aim: each chapter about 50 seconds, so every part fits a 60-second Status.
 */

/** `caption` is the on-screen text when it should differ from what she says (numbers, web addresses). */
export type TourLine = { section: string; words: string; caption?: string; pan?: number; chapter?: number };

export const PEARL = {
  /** Pearl on coastalpreferredescapes.co.za: PEARL_MODEL in CPE's api/voice/token route, no voiceName (the Live default you picked). */
  model: "gemini-3.8-live",
};

export const TOUR_INSTRUCTION = `You are Pearl, the membership assistant on the Coastal Preferred Escapes website. You are recording the narration for a short video, in one take.
When the user sends a line, read it aloud EXACTLY as written, word for word: add nothing, leave nothing out, no greeting, no comment, no question.
Speak warmly and brightly, like a friendly South African woman telling a short true-to-life story. Speak at a calm, natural pace. Keep the same voice, pitch and energy for every line.`;

export const CHAPTERS = [
  { n: 1, title: "Nine o'clock on a Sunday night" },
  { n: 2, title: "She applies. Nothing gets lost." },
  { n: 3, title: "Monday morning at the office" },
  { n: 4, title: "What this does for your business" },
];

export const TOUR: TourLine[] = [
  // Part 1: the website wins her
  { chapter: 1, section: "c1-open", words: "Hi, I'm Pearl. I'm the voice on the Coastal Preferred Escapes website. Let me show you what happens when a family finds us at nine o'clock on a Sunday night." },
  { section: "c1-home", pan: 0, words: "A mom in Johannesburg has just put the kids to bed. She searches for a family beach holiday, and lands here." },
  { section: "c1-home", pan: 0.35, words: "In a few seconds she knows the deal: five family holidays at the coast, for one fixed monthly payment." },
  { section: "c1-packages", pan: 0.55, words: "She opens the packages. Three of them, priced in plain rand, so she sees straight away what fits her budget." },
  { section: "c1-calendar", pan: 0.4, words: "Then the calendar. She taps a colour, and it shows her exactly which Fridays her package can book." },
  { section: "c1-calendar", pan: 0.75, words: "No phone call, and no waiting for Monday. The website answers her while she's still keen." },

  // Part 2: she applies, the CRM catches it
  { chapter: 2, section: "c2-open", words: "At twenty past nine, she decides.", caption: "At 21:20, she decides." },
  { section: "c2-apply", pan: 0.25, words: "She picks the Preferred Escape package, and the page shows her what it costs, what's included, and what isn't." },
  { section: "c2-apply", pan: 0.85, words: "Then just her name, email and phone number. That's all it asks." },
  { section: "c2-reference", pan: 0, words: "The moment she applies, the CRM gives her a payment reference, with the bank details to go with it." },
  { section: "c2-reference", pan: 0.5, words: "She can pay tonight, and she knows exactly what happens next." },
  { section: "c2-close", words: "Nobody at the office was awake. And not one detail was lost." },

  // Part 3: the office and the member area
  { chapter: 3, section: "c3-open", words: "On Monday morning, the office opens one screen." },
  { section: "c3-office", pan: 0, words: "Every new application, enquiry and lead is counted at the top. Nothing sits in somebody's inbox." },
  { section: "c3-office", pan: 0.9, words: "Her application is first on the list, marked new, with her package, her reference and her first holiday week." },
  { section: "c3-chats", pan: 0.35, words: "My conversations are here too, word for word, so the team knows exactly what each family asked me." },
  { section: "c3-member", pan: 0, words: "Once she's a member, she gets her own area: her package, her holiday weeks, and her payments." },
  { section: "c3-member", pan: 0.6, words: "She can book a week, move it, or say who's coming, without phoning the office at all." },

  // Part 4: what it means for the viewer
  { chapter: 4, section: "c4-open", words: "So, what would this do for your business?" },
  { section: "c4-what", words: "A website with a built-in CRM wins the client at night, books the sale, and looks after them afterwards." },
  { section: "c4-pearl", words: "And a voice like mine answers your customers out loud, day or night, and hands the hard questions to your team." },
  { section: "c4-cta", words: "CRM Solutions built all of this for Coastal Preferred Escapes. Picture your business going into twenty twenty-seven like this.",
    caption: "CRM Solutions built all of this for Coastal Preferred Escapes. Picture your business going into 2027 like this." },
  { section: "c4-cta", words: "Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on oh seven six, one eight oh, nine seven nine nine.",
    caption: "Book a Discovery Call at crmsolutions.app/call, or WhatsApp Ignatius on 076 180 9799." },
];
