// Pearl's narration for video 03: four WhatsApp Status parts, one entry per scene.
// Same story and style as video 02: the video sells CRM SOLUTIONS (a website with a built-in
// CRM); Coastal Preferred Escapes is the proof, Pearl the credibility.
//
//   node scripts/video/live-voice.mjs scripts/video/lines/03-cpe.mjs part1

export const name = "03-cpe";

// Pearl on coastalpreferredescapes.co.za: src/app/api/voice/token/route.ts (PEARL_MODEL), no voiceName.
export const live = { agent: "Pearl, the membership assistant on the Coastal Preferred Escapes website", model: "gemini-3.8-live" };

export const style = "Speak warmly and brightly, like a friendly South African woman telling a short true-to-life story";

export const part1 = [
  { id: "clock", text: "Hi, I'm Pearl. I work on the Coastal Preferred Escapes website. Let me show you what happened at nine o'clock on a Sunday night." },
  { id: "promise", text: "A mom in Johannesburg had just put her kids to bed. She'd promised them the sea, and a week at the coast costs a fortune." },
  { id: "search", text: "She searched for a family holiday on her phone. Most websites she found were brochures: a phone number, and office hours." },
  { id: "results", text: "Picture your own website at that moment. Would it win her, or tell her to phone back on Monday?" },
  { id: "next", text: "Here's what a website with a built-in CRM does instead." },
];

export const part2 = [
  { id: "hero", text: "This website was built by CRM Solutions. In one second it tells her what she wants to hear: five family beach holidays, for one fixed monthly payment." },
  { id: "packages", text: "Three packages, priced in plain rand, so she can see what fits her budget." },
  { id: "calendar", text: "The calendar shows her which Fridays her package covers." },
  { id: "apply", text: "At twenty past nine, she applies. The CRM gives her a payment reference and the next steps, before she puts the phone down." },
  { id: "next", text: "Nobody at the office was awake. And nothing was lost." },
];

export const part3 = [
  { id: "office", text: "On Monday morning, the office opens one screen: every application, every enquiry and every lead, with its status." },
  { id: "chats", text: "Even my conversations are there, word for word, so the team knows exactly what the family asked." },
  { id: "member", text: "Every member gets their own area: their package, their payments, and their holiday bookings." },
  { id: "pearl", text: "And me? I answer questions out loud, day or night, and hand the hard ones to the team." },
  { id: "next", text: "So, what would this do for your business?" },
];

export const part4 = [
  { id: "decided", text: "By the time the office phoned her, she had already chosen her package, and her week." },
  { id: "explaining", text: "That's what a website with a built-in CRM does. It wins the client, books the sale, and looks after them afterwards." },
  { id: "picture", text: "Picture your business going into 2027 like this. CRM Solutions builds all of it for you: the website, the CRM, and a voice like mine." },
  { id: "site", text: "See it working at coastal preferred escapes dot co dot za." },
  { id: "crm", text: "To book a Discovery Call with CRM Solutions, go to C R M solutions dot app slash call, or WhatsApp Ignatius on oh seven six, one eight oh, nine seven nine nine." },
];
