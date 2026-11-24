# Video 05 — Yasuke Safety, four-part WhatsApp Status (plan)

> **25 Nov 2026:** the Reputation Manager was built on Yasuke (commit 3efb137, not pushed).
> Ignatius dropped Google (no Business Profile link), so part 4 says the approved comment goes
> on Yasuke's own website. The FINAL words are in `lib/video/yasuke-tour.ts`; the scripts below
> are the first draft. Site Info says 282 pages (not 288).

Written Tue 24 Nov 2026. Site analysed from the live site (www.yasukesafety.co.za, up 24 Nov)
and the code in `yasuke-safety/nextjs`. **Plan only — nothing filmed yet.**

## Why this one must not be a copy of video 04

Videos 02–04 told the same story: a shopper at night → asks the agent → buys → owner's office
screen → comes back. Yasuke is a different animal: **business-to-business, mines, repeat orders,
paperwork.** Its strongest features are things no shop site has. So:

- **One feature per part, one day per part.** Each part stands alone (most people see only one)
  and ends on a teaser for tomorrow.
- **Filmed at phone width**, not desktop screenshots. The whole pitch is "it lives on the
  storeman's phone", so the screen should look like a phone.
- **Built for silent viewing.** Status is watched with the sound off: big caption, first 2 s
  is the hook in text.
- Narrator: **Sandy**, in her real voice (gemini-3.1-flash-live-preview, voice Aoede, from
  `yasuke-safety` `api/sandy/token` + `Sandy.tsx`), ONE Live take for all four parts.
  Note: Aoede is also Janet's voice (video 04). It is Sandy's real voice, so it stays.

## The prime features, ranked for the video

| # | Feature | What the site really does (checked in code) | Selling power |
|---|---|---|---|
| 1 | **Mine portal: a private office per mine** | One-time code sign-in (no password). Each mine has its own delivery sites, named people with roles, approved items shown first, payment terms. Quote in meticais with validity → mine accepts with PO number → delivery note → storeman **signs on the phone at the gate** and reports missing/damaged items → full delivery **issues the invoice by itself** → receipt. Team page, mine registration naming who may order, feedback box, training mine with TEST badge. | Highest. Nobody in Tete has this; it's what turns a once-off buyer into a monthly reorder. |
| 2 | **Quotation request system** | Quote basket (− / + quantities, sizes, "Add more items", no dead ends). **PPE kits by job role** (plant operator, welding, wash plant, camp, visitor…): type a headcount, whole kit goes in. **Upload the RFQ you already have** (spreadsheet, PDF, photo). Reference number; **emailed even if the database is down**. No prices published. | High: the money action. |
| 3 | **Sandy, the voice assistant** | Speaks Portuguese and English, answers questions, **takes a quote request by voice** (and can't submit one she hasn't read back). | High, and she's the narrator, so she proves herself. |
| 4 | **PWA: installable app** | One-tap install card (Android/Chrome native, iPhone instructions), icon on the home screen, opened pages still load on a weak signal (offline page). No app store. | High marketing power, see below. |
| 5 | **Found on Google + AI** | 288 pages, PT + EN, all 100/100 on the audit; 6 area pages (Tete, Moatize, Benga…); 24-question page; llms.txt; every old link forwards. | Medium: proof, one line. |
| 6 | **Reputation Manager** | ⚠ **NOT BUILT on Yasuke.** Only a portal feedback box exists. No Google review link on file either. See "Decision" below. | Would be the best close, if built. |

Not to claim (not live): WhatsApp notifications (templates written, Meta API not connected — email
works), quote chasers, turnover report, phone push notifications.

### The PWA's marketing power (the lines for part 1)
- **A billboard on the buyer's phone.** The Yasuke logo sits beside WhatsApp; he sees it every
  time he unlocks the phone. The competitor is in an email he has to search for.
- **No app store, no developer fee, no update to approve.** Change the website and the app has changed.
- **Works at the pit:** one bar of signal and the pages he opened still load.
- Reorder is one tap from the home screen, so it's quicker than writing an email — which is
  exactly how the strategy says a mine starts using a supplier's site.

## Decision needed: the Reputation Manager

It does not exist on Yasuke yet, and the video can't say it does. Smart version for a B2B site
(better than a public review form, which mines won't fill in):

**Rate the delivery at the moment it's signed for.** The storeman already signs on the phone at
the gate (`ConfirmDelivery`). Add one question: *how did we do?*
- 4–5 stars → "May we quote you?" + Google review link (needs Yasuke's Google Business Profile).
  Approved comments show on the site as references from mines.
- 1–3 stars → never public; goes straight to Yasuke as an alert, so it's fixed before the mine
  calls a competitor.
- Score per mine on the admin page.

Built in a **Yasuke Safety session** (port of the SCA/Lava review engine, fitted to delivery
sign-off), verified on localhost, **one push**. If not built: part 4 becomes "Yasuke's side —
the quote desk and outbox" and drops the reputation lines.

## The four parts (≤ 59 s each, ~140 words each)

Every part ends with a silent end card: **crmsolutions.app/call · 076 180 9799**. Only part 4
says it aloud.

### Part 1 — "It lives on his phone" (PWA + found)
Hook caption (0–2 s): **Your supplier's app is on his phone. Is yours?**
1. Bom dia. I'm Sandy, the voice of Yasuke Safety, the P P E supplier in Tete, Mozambique.
2. When a mine needs boots by Thursday, where does the storeman look first?
3. Not in last year's emails. On his phone's home screen.
4. Yasuke's website installs like an app. One tap. No app store, no fee.
5. From then on, the Yasuke logo sits next to WhatsApp. Every time he unlocks his phone, he sees us, not the competition.
6. And at the pit, where the signal drops to one bar, the pages he's opened still load.
7. Before he installs it, Google finds us: two hundred and eighty-eight pages, in Portuguese and English, every one scoring a hundred out of a hundred.
8. Tomorrow: forty new workers start on Thursday. Watch how fast they're kitted out.

Shots (phone width): home hero → install card → home screen with icon → offline page → Google result / Site Info score.

### Part 2 — "Forty men start Thursday" (quote request system + Sandy)
Hook: **40 new workers. 3 days. One quote.**
1. Monday, seven in the morning. Forty new haul-truck operators start on Thursday.
2. Pedro in stores opens the Yasuke app, and taps PPE kits by job role.
3. Plant operator kit. He types forty. Boots, two boiler suits each, vests, ear muffs and glasses: the whole kit goes into one quote.
4. Ten more hard hats? Plus, plus, add. Then "Add more items", and he's right back where he was. No dead ends.
5. Procurement already has a spreadsheet? Attach it, or a photo of the list, just as it is.
6. Or he simply asks me, in Portuguese or English, and I write the request with him, then read it back before it goes.
7. He gets a reference number straight away, and Yasuke has it in seconds.
8. Tomorrow: what happens after he presses send.

Shots: kits page → plant operator kit with headcount 40 → basket −/+ → "✓ Added" + Add more items → quote page with upload → Sandy's chat open → confirmation with reference.

### Part 3 — "A private office for every mine" (mine portal)
Hook: **Every mine gets its own private office.**
1. Every mine Yasuke supplies gets its own private office on the website.
2. No password to forget. A one-time code to his phone, and he's in.
3. Inside: the mine's delivery sites, the people allowed to order, and the items already approved for this mine, shown first.
4. The quote comes back in meticais, with a date it's valid until. The buyer accepts it and adds his order number.
5. The delivery note is in the portal before the truck reaches the gate.
6. At the gate, the storeman signs on his phone. If a box is missing, he says so, right there.
7. A complete delivery issues the invoice by itself, and the receipt follows when it's paid.
8. Quote, order, delivery, invoice: every paper the mine needs, for every site, in one place.
9. Tomorrow: how a good delivery becomes Yasuke's best salesperson.

Shots (training mine "Mina Demo", TEST badge, no real mine): portal door with mine cards → code sign-in → dashboard → approved items → quote document in MZN → accept with PO → delivery note → signature pad → invoice → receipt.

### Part 4 — "The Reputation Manager" + call to action
Hook: **Good work should sell itself.**
1. This is Yasuke's Reputation Manager.
2. When the storeman signs for a delivery, the website asks one question: how did we do?
3. Five stars? He's invited, right there, to say so on Google, where the next mine is looking.
4. Two stars? That never goes public. It goes straight to Yasuke, so it's fixed before the mine phones a competitor.
5. Good work becomes proof. Problems become a phone call, not a lost contract.
6. So: an app on the buyer's phone, quotes in minutes, a private office for every mine, and a reputation that builds itself.
7. That's a website with a built-in CRM. CRM Solutions built it for Yasuke Safety.
8. Picture your business going into twenty twenty-seven like this.
9. Book a Discovery Call at C R M solutions dot app slash call, or WhatsApp Ignatius on zero seven six, one eight zero, nine seven, double nine.
   Caption: **crmsolutions.app/call · WhatsApp 076 180 9799**

Shots: signature pad → rating step → 5-star → Google invite → 1-star → private alert in admin → admin score per mine → four-feature recap card → CTA card.

## Build route (after the decision)
1. Yasuke session: Reputation Manager, localhost check, one push.
2. Here: `lib/video/yasuke-tour.ts` (this script) + `/video/yasuke` scenes at phone width +
   capture script against Yasuke **localhost** with the training mine (no writes to its live Supabase).
3. Record ONE Sandy take (`record-tour.mjs ?rec=1`), cut with `cut-tour-parts.mjs`, captions file.
4. Ignatius watches all four → post part 1, one a day.

## Open points
- **Yolanda's OK:** previous videos got the client's yes before Status. She isn't answering;
  status file says the site is a portfolio piece. The script names Yasuke, not Yolanda.
- **Google Business Profile** for Yasuke: needed for the 5-star → Google step. Unknown if it exists.
