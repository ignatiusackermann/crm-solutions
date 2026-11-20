// Claire's narration for video 02 (docs/videos/02-sca-properties-whatsapp.md):
// four WhatsApp Status parts. One entry per scene. Each part is its own
// "format" for voiceover.mjs:
//   node scripts/video/voiceover.mjs scripts/video/lines/02-sca-properties.mjs part1
// Voice: Puck, the Gemini Live default, which is what Claire speaks with on the
// site (no voice is set in her Live config).
// Claire's live voice is parked, so part 3 uses only the "And soon, me" line.

export const name = "02-sca-properties";

export const style = "Say warmly, calmly and unhurriedly, like a kind South African woman telling a short story";

export const part1 = [
  { id: "01-clock", text: "Hi, I'm Claire. Let me tell you about a Tuesday night on the South Coast." },
  { id: "02-agm", text: "The AGM of a holiday complex in Scottburgh has just ended, badly. Levy arrears, again. A roof that has leaked for two seasons. And a managing agent nobody could reach." },
  { id: "03-search", text: "One trustee drives home and can't let it go. She opens her phone and searches for a new managing agent." },
  { id: "04-results", text: "Whatever she finds in the next two minutes decides who looks after forty families' holiday homes." },
  { id: "05-next", text: "Here's what she found." },
];

export const part2 = [
  { id: "01-hero", text: "She finds SCA Properties: managing agents for holiday complexes, from Durban to Margate." },
  { id: "02-line", text: "And in the first second she reads what her agent never offered: the books kept by an accounting practice, and a full report pack in the trustees' hands every month." },
  { id: "03-guides", text: "Plain-English guides answer what kept her awake: levy arrears, the reserve fund, Airbnb letting, and exactly how to change your managing agent." },
  { id: "04-health", text: "A four-step health check shows her where her scheme stands, tonight." },
  { id: "05-proposal", text: "At twenty to eleven, she requests a proposal. Her reference number and a confirmation are in her inbox before she puts the phone down." },
  { id: "06-next", text: "And the next morning, it gets better." },
];

export const part3 = [
  { id: "01-book", text: "She books a site inspection herself. The diary even allows for the drive from Amanzimtoti, so nobody's morning is double-booked." },
  { id: "02-portal", text: "She sees the owners' portal: statements, notices and documents in one place, for every owner, even the ones who live up-country." },
  { id: "03-install", text: "The whole site installs on her phone, like an app." },
  { id: "04-claire", text: "And soon, me: answering trustees' questions out loud, day or night." },
  { id: "05-share", text: "She forwards the link to the other trustees. That's all it takes." },
  { id: "06-next", text: "Now, the part that matters to you." },
];

export const part4 = [
  { id: "01-decided", text: "By the time the trustees sat down with SCA Properties, they had already read the proposal, and made up their minds." },
  { id: "02-explaining", text: "No cold calls. No chasing. The website did the explaining, while the team got on with managing." },
  { id: "03-picture", text: "Now picture your own business going into 2027 like this. Your best clients choosing you before you've even met." },
  { id: "04-site", text: "Have a look for yourself at S C A dash properties dot co dot za, and picture what could fit your business." },
  { id: "05-crm", text: "This site was built by CRM Solutions. To book a Discovery Call, go to C R M solutions dot app slash call, or WhatsApp Ignatius on oh seven six, one eight oh, nine seven nine nine. Thank you for watching." },
];
