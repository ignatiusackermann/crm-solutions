# Video 06 — Cabana Mio: Cheryl's guided demo (script)

Written Thu 26 Nov 2026. Replaces the 25 Nov one-take film (`/video/cabana`): **do not post those clips.**
Ignatius: the voice was not the website's Cheryl, the July horse race is wrong for December, and the
method must be the same as Yasuke Safety's demo (https://yasuke-safety.netlify.app/en/demo).

## Method (same as Yasuke)
Cheryl, the real voice agent on cabanamio.co.za, runs a **presentation mode** started from a `/demo` page.
She navigates the site herself (`navigate_to`, `scroll_to_section`) and explains each screen. We screen-record
that, on Cabana Mio's localhost, then cut it into four WhatsApp Status parts (each under 60 s).
Same model, same settings, same voice as the website: nothing outside her own session.

Not on Cabana Mio yet (Yasuke has it: `src/app/[lang]/(site)/demo/page.tsx`, `components/sandy/PresentationStart.tsx`,
presentation block in `lib/sandy/instructions.ts`, `navigate_to` in `components/sandy/Sandy.tsx`). To build on
Cabana Mio, in a Cabana Mio session: presentation mode for Cheryl + `/demo` page (noindex) + the two tools,
and a recording hook (her audio exposed to the recorder, as `/video/*` pages do with `window.__sandyTour`).
In the recorded run she carries on without "Shall I go on?" and makes no booking (she explains the form).

## Pronunciation (from Ignatius)
- **Cabana Mio**: two words, a small pause between them: "Cabana … Mio".
- **Amanzimtoti**: two parts: "Amanzim-toti".
Put these in Cheryl's presentation instruction only. Nothing about accent or "South African woman": that
wording changed her voice in the 25 Nov recording.

## Facts checked (site + live NightsBridge, 26 Nov 2026)
- Seasons (per chalet, up to six people): **Blue** R1,400–R1,500 (May to early Oct) · **White** R1,800 ·
  **Red** R2,000 (April & Easter). Festive R2,500 at Christmas is left out of the script on purpose.
- Easter weekend 26–28 Mar 2027 is **already full** on the calendar. Easter school holidays run past it.
- **Mon 29 Mar – Mon 5 Apr 2027**: 7 of 7 free, **R13,400** for 7 nights (3 White + 4 Red), deposit 50% = R6,700.
  Six people: about R320 a person a night.
- On the site: beach horse riding (Gary, Toti and Warner beaches, since 2002, beginners welcome), Splash Water World
  (1 km, 2 min) + the Thirsty Whale, Aliwal Shoal diving off Umkomaas (about 20 min), Amanzimtoti beaches.
- **Not on the site:** a surf school. Cheryl says "surf lessons close by" without naming one, until Ignatius
  gives the school's name (then add it as an activity page first).
- **Events calendar has nothing at Easter 2027 yet** (next: Travel Indaba, May). So the script says the calendar
  shows what's on; add Easter events to the calendar before filming if you want her to name any.
- Reviews: 4.2 stars from 83 Google reviews; every review read by the office first; 4–5 stars invited to Google.

## Cheryl's script (about 4 minutes, four parts)

### Part 1 — The family getaway
1. `navigate_to "/"`
   "Hello, I'm Cheryl, the booking assistant at Cabana Mio, in Amanzim-toti. Let me show you how a family books their Easter holiday with us."
2. "Seven garden duplexes, a hundred steps from the beach. Each one sleeps six: a double and two twin rooms, a full kitchen, and your own braai."
3. `scroll_to_section` the rates ("From R1,400 a night")
   "Outside Christmas we have three seasons. Blue, in the winter months, from fourteen hundred rand a night. White, eighteen hundred. And Red, in April and over Easter, two thousand. That's per chalet, for up to six people, not per person."
4. "So: a family of six, a full week in the Easter school holidays, from the twenty-ninth of March to the fifth of April. Thirteen thousand four hundred rand for the week. About three hundred and twenty rand a person a night. That's real value for money."

### Part 2 — Something for every child, and every teenager
5. `navigate_to "/things-to-do/beach-horse-riding/"`
   "And nobody gets bored. Horse riding on Toti and Warner beaches, early in the morning, with Gary. Beginners welcome."
6. `navigate_to "/things-to-do/amanzimtoti-beaches/"`
   "The beach is through our gate, with lifeguards on the main beach. For the teenagers, there are surf lessons close by."
7. `navigate_to "/things-to-do/splash-water-world/"`
   "Splash Water World is two minutes down the road: slides and pools all day, and the Thirsty Whale next door."
8. `navigate_to "/things-to-do/aliwal-shoal/"`
   "And for the brave ones, diving at Aliwal Shoal, off Umkomaas, about twenty minutes south."
9. `navigate_to "/events/"`
   "Our events calendar shows what's on around Durban during your stay, so there's always something to look forward to."

### Part 3 — Book it online in two minutes
10. `navigate_to "/book/?in=2027-03-29&out=2027-04-05"`
    "Booking takes two minutes. Choose your dates, and the website checks live which chalets are free. For that week: seven of seven."
11. "The price is exact before you type a single detail: thirteen thousand four hundred rand, and a fifty percent deposit to secure it."
12. `scroll_to_section` "Add to your stay"
    "Tick what you'd like: horse riding, diving, day tours. The office arranges it and confirms before you arrive."
13. `scroll_to_section` "Your details"
    "Then your name, phone and email. Your chalet is held straight away, with a booking reference and the deposit details on your screen. Or just tell me, out loud, and I'll book it for you."

### Part 4 — The Reputation Manager, and the call to action
14. `navigate_to "/"` + `scroll_to_section` the reviews
    "After the holiday, the website asks for a review. This is what guests say: four point two stars, from eighty-three Google reviews."
15. `navigate_to "/reviews/write/"`
    "Guests write their own, right here. The office reads every one before it goes up, and happy guests are invited to post it on Google too, where the next family is looking."
16. "That's a website with a built-in CRM, built by CRM Solutions for Cabana Mio."
17. "Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on zero seven six, one eight zero, nine seven, double nine."

Lines 16–17 are for the recorded video only (CRM Solutions' advert), not for visitors who press Start on /demo.

## Then
1. Cabana Mio session: build the demo mode, run it on localhost, check she says every line and the pages follow her.
2. Here: screen-record the run (portrait, phone width), cut at the four part openers, captions file, Ignatius watches.
3. Neil sees it first; Status after his yes.
