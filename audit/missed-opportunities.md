# Missed opportunities and new directions

The six concepts explored *formats* (document, notebook, drawing, catalogue, statement, cycle). They did not explore *imagery, character or experience*. This document describes what an independent studio would likely do instead, specified in enough detail for another designer to prototype.

## Unexplored territory

| Area | What was missed |
|---|---|
| Visual storytelling | No photography of Baseem, of the Logreader hardware, of Honolulu harbour, of Cebu, or of anyone using the apps. |
| Personal identity | Baseem's real texture is unused: an American engineer in Cebu, ship radios, the sea, backgammon, a family man who builds tools for real people. |
| Company identity | No logo, no colour system, no point of view. The shared philosophy of the products (offline, no account, deletion with proof) is unnamed. |
| Interactive project demos | The software can run in a browser (Matchroom web, the AIS decoder, Elevé), yet no page lets a visitor *use* it. |
| Original graphics | One generic glyph. No per-product art worlds. |
| Creative typography | No custom wordmark; no type treatment that could be recognised without the name. |
| Digital exhibition | The exhibition shell itself is functional chrome. |
| Engineering visualisation | Data shown as tables and bit grids rather than as the world it describes: ships, maps, an event's life. |
| Emotional storytelling | Logreader's "I wanted a phone to put a label on each ship you could see" is the single most moving line in the work, and it sits in body copy. |
| Cinematic experience | No full-bleed sequences, no scroll-told story with imagery. |
| Minimalism | Nothing tried the radical-restraint route (Things, paco.me), which is also the cheapest route to visible craft. |
| Unexpected interaction | Nothing responds to the visitor personally (local time in Cebu, a live sky, a ship that passes). |

---

## Baseem.dev — "Built by Baseem" (recommended)

**One-line idea:** *The engineer, and the things he made, shown working.* A person-first editorial site in which each flagship is a full-bleed chapter whose hero is the real software running, with the engineering depth one click below.

### The first screen (5 seconds)

- **Left:** an art-directed portrait. Natural light, Cebu setting, about 50% of the viewport height. One photographer session; no stock imagery.
- **Right:**
  - Headline, set large in one display face with character: *"I build complete systems — from ship radios to the App Store."* (Wording to refine; it must stay factual.)
  - Sub-line: *"Full-stack engineer · JavaScript, TypeScript, Node.js, React, PostgreSQL, Swift · open to full-time roles · US citizen in Cebu (UTC+8)."*
  - Two buttons: **Email me** and **Résumé (PDF)**.
- **Bottom edge:** a quiet strip of three product frames peeking up (Conspectus map, Matchroom board, Logreader chart), inviting a scroll.
- **Nothing else:** no metadata table, no IDs.

### The chapters (15–60 seconds)

Each chapter fills the viewport. Background colour is drawn from the product's own UI.

1. **Logreader → Pelorus. "Can a phone see a ship's radio?"**
   - Full-bleed dark chart of Honolulu harbour, drawn in fine linework.
   - A radio sentence types in. Its fields light up one by one, reusing the existing `ais.js`.
   - A ship glides to its position and gets a label, echoing the AR idea.
   - Caption: "Synthetic position for illustration · real decoding."
   - One line: *"2018, Honolulu: a Raspberry Pi Zero W, a USB radio receiver and an iPhone."* Use only verified facts; the earlier "$25 computer" claim was removed because it was unverified.
   - Epilogue: *"Seven years later the decoder became the engine of Pelorus, a maritime game."* Show the Pelorus icon only.
   - Link: *Read how it worked →*
2. **Conspectus. "Infrastructure that destroys itself, with proof."**
   - The live map UI at full width.
   - Scroll-driven sequence: event created → four resources appear → devices stream dots → window ends → resources disappear one by one with a soft tick → a receipt slides out, labelled "illustrative format".
   - One measured fact, sourced: *"Typical provisioning 1.5–3.7 s on a $16 server."*
   - An AI line: *"Built with an AI coding agent under a written specification; every decision recorded."*
   - Link to the deep-dive.
3. **Matchroom. "A hundred opponents, no internet."**
   - A playable position from the web build, or a beautifully lit board render with a large **Play** button linking to matchroom.cyclebyte.dev.
   - Opponent portraits from the app as texture.
   - One engineering sentence: *"Rules in pure TypeScript with explicit dice, so any game can be replayed exactly in a test."*

### Below the chapters

- **"Other things I've made":** Elevé and Nouri, as large thumbnails with one line each.
- **"How I work":** reuse the Phase 2 writing: constraints first, measure before tuning, AI agents under specification, owning the result. Set as 3–4 short paragraphs with one pull quote.
- **Experience:** confirmed roles and years, as a compact list. Hide the section until confirmed; never show an empty timeline.
- **Close:** the open questions from Baseem A ("How far can one engineer and a set of AI agents go while keeping every claim verifiable?") as the sign-off. Then email and résumé, and *"I also run Cyclebyte, a small software company →"*.

### Deep-dive pages

Reuse Baseem A's case-study structure (context, constraints, decisions with the rejected option, what went wrong, verification, AI note, status), with these changes:
- Rejected options set as quiet grey alternatives, not red strikethroughs.
- One large hero visual per page.
- Figures redrawn at the quality of the product UI.

### Visual system

| Element | Direction |
|---|---|
| Type | One expressive display face (licensed, with a distinctive italic) plus one excellent text face. **No monospace in the interface** except inside code or decoded data. |
| Colour | Warm off-white and deep ink. Each chapter borrows its product's palette. One personal accent, perhaps a sea-glass green from Cebu water, to be tested. |
| Signature | A hand-signed "Baseem" wordmark, made once by hand and vectorised. |
| Motion | Slow, physical. Chapters cross-fade; the ship glides; the resources tick away. Everything has a reduced-motion still frame. |
| Mobile | Each chapter becomes a vertical story: image, then line, then interaction (decode one sentence; tap to destroy an event). The portrait leads. |

**References for principles:** samwho.dev (warmth), rauno.me (scale and confidence), ciechanow.ski (interactive as explanation), Stripe Press (art direction), Linear (product as hero).

### Fallback: "One Page, Perfectly"

If the photography or interactive budget isn't available, build an ultra-minimal site in the manner of paco.me, emilkowal.ski or rsms.me:

- One column.
- A portrait thumbnail.
- One paragraph in a real voice.
- A list of projects, each with a hover preview of the real product.
- A writing list linking to the deep-dives.

Craft lives entirely in typesetting, spacing and micro-interaction. This is achievable in days and visibly better than all six prototypes, because it removes everything they do badly.

---

## Cyclebyte.dev — "Quiet Software" (recommended)

**One-line idea:** *A small software company whose products keep only what they need, and can prove it.* Cyclebyte presents itself as a maker of calm, private, durable software: for people (free apps) and for organisations (commissioned systems).

> Every product claim must be verified per app before it is used: offline operation, no account, no tracking, deletion with proof. The positioning works only if it is true.

### Brand system

| Element | Direction |
|---|---|
| Mark | Keep the *concept* of the Phase 2 mark: one byte as eight ticks around a cycle, with one tick lit. Have it redrawn by a logo designer with real optical correction, a solid version, and an animated version where the lit tick advances once on load. This is the only Phase 2 graphic worth evolving. |
| Wordmark | Custom-adjusted letterforms. Learn from the Capability Statement's confidence, but not its expanded-black poster style. |
| Colour | One ownable, warm brand colour (for example a deep tomato or a sea teal; test several) on a soft neutral, plus a dark mode with real depth. Headspace's lesson: warmth and optimism are designed choices. |
| Type | One friendly, well-made grotesk for everything. Personality comes from scale, not from variety. |
| Imagery | Each app gets its own art world (Panic's principle): app icons rendered as physical objects, on a shared photographic set or 3D lighting setup, so the family reads as one company. Matchroom on walnut, Nouri on warm linen, Elevé on paper, Conspectus over a field map. |

### Homepage (one long page)

1. **Hero:** *"Quiet software."* Sub-line: *"Cyclebyte builds apps that work offline, need no account and keep nothing they don't need — and builds systems like that for organisations."* Then the three app objects floating, and two buttons: **Our apps** and **Work with us**. Use "we" only if accurate; otherwise *"Work with Cyclebyte."*
2. **Apps:** three large product panels (Matchroom, Elevé, Conspectus), each with its art world, one sentence, a real call to action (*Play on the web* / *Open Elevé* / *Start a research event*), and the product label redesigned as a friendly checklist ("✓ Free ✓ No ads ✓ No account ✓ Works offline"). It is shown only once a claim is verified. Nouri and Pelorus appear in a small "In the workshop" row.
3. **For organisations:** plain language and three offers:
   - research and field-data systems (Conspectus as proof)
   - mobile and web apps (Matchroom and Elevé as proof)
   - rescue and maintenance of existing software

   Then a four-step engagement strip ending in *"Start with a paid, fixed-length discovery."*
4. **The person:** a photo of Baseem and *"You work directly with the engineer who builds it."* Link to baseem.dev.
5. **Footer:** legal name, location, contact, and a link to the capability statement PDF, which lists only what exists.

### Pages

- **App pages:** follow the Catalogue's Matchroom page and the Cycle's Elevé page (large product imagery, plain lede, clear call to action, screenshot strip), with the art world as backdrop.
- **Services:** expands the three offers. The Cycle's method appears here as a calm six-step explanation with real evidence, drawn as a simple horizontal path, not a spinning ring.
- **Capability statement:** a one-page PDF, positive by convention.

### Motion and mobile

- **Motion:** the lit tick of the mark advances on load and on page transitions, the only branded motion. Product objects respond gently to the cursor.
- **Mobile:** app objects stack, and each panel is a full-screen card with the call to action in thumb reach.

**References for principles:** Things (restraint), Panic (per-product worlds), Teenage Engineering (objects as brand), Mullvad (privacy as a values statement), Headspace (warmth), 14islands (offer then work).

---

## Smaller ideas worth testing

- **Local time as a quiet touch:** "It's 9:14 pm in Cebu. I'll reply in the morning." Personal and honest about the time zone.
- **A live ship (opt-in):** on the Logreader chapter, if a public AIS feed with a suitable licence is available, show one real ship near Cebu. Otherwise keep it synthetic and labelled.
- **Exhibition-quality case-study figures:** commission one illustrator to redraw the three architecture figures (Conspectus lifecycle, Matchroom layers, Logreader pipeline) in a consistent style. This replaces the code-drawn boxes.
- **A "how this site was built" colophon** on baseem.dev. It shows judgement (performance budget, accessibility, AI use) without cluttering the main pages.
