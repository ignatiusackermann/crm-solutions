// Claire's narration for video 02 (docs/videos/02-sca-properties-whatsapp.md):
// four WhatsApp Status parts. One entry per scene, in scene order.
//
// The video sells CRM SOLUTIONS: a website with a built-in CRM, and what it
// does for a business. SCA Properties is the proof, Claire the credibility.
//
// Voiced with Claire's real voice (Gemini Live, same model and settings as on
// the site; no voice set = the Live default she speaks with):
//   node scripts/video/live-voice.mjs scripts/video/lines/02-sca-properties.mjs part1

export const name = "02-sca-properties";

// Claire on sca-properties.co.za: src/app/api/voice/token/route.ts (CLAIRE_MODEL), no voiceName.
export const live = { agent: "Claire, the voice assistant on the SCA Properties website", model: "gemini-3.8-live" };

export const style = "Speak warmly and calmly, like a friendly South African woman telling a short true-to-life story";

export const part1 = [
  { id: "clock", text: "Hi, I'm Claire. I work on the SCA Properties website. Let me show you what happened at ten past ten on a Tuesday night." },
  { id: "agm", text: "A trustee of a holiday complex in Scottburgh had just left a bad AGM. Levy arrears, a leaking roof, and a managing agent nobody could reach." },
  { id: "search", text: "She searched for a new managing agent on her phone. Most websites she found were brochures: a phone number, and office hours." },
  { id: "results", text: "Picture your own website at that moment. Would it win her, or tell her to phone back at eight?" },
  { id: "next", text: "Here's what a website with a built-in CRM does instead." },
];

export const part2 = [
  { id: "hero", text: "This website was built by CRM Solutions. In one second it tells her what she needs to hear: books kept by accountants, and a report pack every month." },
  { id: "guides", text: "Plain-English guides answer her questions in the middle of the night, so she trusts the firm before anyone has spoken to her." },
  { id: "health", text: "A four-step health check shows her where her scheme stands." },
  { id: "proposal", text: "At twenty to eleven, she requests a proposal. The CRM gives her a reference number and confirms by email, before she puts the phone down." },
  { id: "next", text: "Nobody at the office was awake. And nothing was lost." },
];

export const part3 = [
  { id: "book", text: "Then she books a site inspection herself. The diary knows the travel time, so nobody is ever double-booked." },
  { id: "office", text: "In the morning, the office opens one screen: bookings, levies, payments and notices to owners, all in one place." },
  { id: "portal", text: "Every owner gets their own login: statements, notices and documents, even owners who live up-country." },
  { id: "claire", text: "And me? I answer questions out loud, day or night, and hand the hard ones to the team." },
  { id: "next", text: "So, what would this do for your business?" },
];

export const part4 = [
  { id: "decided", text: "By the time the trustees met SCA Properties, they had already read the proposal, and made up their minds." },
  { id: "explaining", text: "That's what a website with a built-in CRM does. It wins the client, books the meeting, and looks after them afterwards." },
  { id: "picture", text: "Picture your business going into 2027 like this. CRM Solutions builds all of it for you: the website, the CRM, and a voice like mine." },
  { id: "site", text: "See it working at S C A dash properties dot co dot za." },
  { id: "crm", text: "To book a Discovery Call with CRM Solutions, go to C R M solutions dot app slash call, or WhatsApp Ignatius on oh seven six, one eight oh, nine seven nine nine." },
];
