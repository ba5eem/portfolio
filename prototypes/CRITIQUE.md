# Phase 2 — Critique and recommendation

Generated from `shared/review.js`; the interactive version is `critique.html`. Scores are one reviewer's judgement after reviewing renders, not user research.

## Scores (1–10)

| Concept | Visual excellence | Originality | Memorability | Credibility | Audience relevance | Navigation | Mobile | Accessibility | Performance | Brand differentiation | Storytelling | Feasibility | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Baseem · The Design Doc | 7 | 7 | 7 | 9 | 9 | 8 | 8 | 8 | 9 | 7 | 8 | 9 | **96** |
| Baseem · Field Notes | 8 | 8 | 9 | 7 | 7 | 6 | 6 | 6 | 8 | 9 | 9 | 6 | **89** |
| Baseem · System Atlas | 8 | 9 | 8 | 9 | 8 | 7 | 5 | 6 | 8 | 8 | 7 | 6 | **89** |
| Cyclebyte · The Catalogue | 8 | 6 | 7 | 8 | 8 | 8 | 8 | 8 | 8 | 7 | 6 | 8 | **90** |
| Cyclebyte · Capability Statement | 7 | 6 | 7 | 9 | 7 | 8 | 8 | 9 | 10 | 8 | 5 | 9 | **93** |
| Cyclebyte · The Cycle | 9 | 8 | 9 | 7 | 8 | 7 | 7 | 6 | 7 | 8 | 9 | 7 | **92** |

| Pairing | Relationship clarity | Separation | Recruiter path | Buyer path | Maintenance | Total |
|---|---|---|---|---|---|---|
| Author & Imprint (Design Doc + Catalogue) | 9 | 6 | 9 | 7 | 9 | **40** |
| Workshop & Logbook (Field Notes + Open Workshop) | 8 | 9 | 7 | 7 | 6 | **37** |
| Practice & Principal (System Atlas + The Cycle) | 8 | 8 | 8 | 9 | 7 | **40** |

## Baseem · The Design Doc — 96/120

_A person written up as a living design document._

**What works**

- The revision scrubber turns 'experience' into a diff you can drag; it is the most honest way the set shows growth without inventing dates.
- Reads like an engineer thinks: goals, non-goals, decisions with the rejected option beside them.
- Lightest page in the set; plain HTML with progressive enhancement.

**What blocks it**

- Visually the quietest concept; at a glance it can pass for a well-set blog.
- The type pairing (Newsreader + mono) is tasteful but familiar in developer portfolios.
- Margin notes vanish below 1100 px and become tap-to-open footnotes, which few people will tap.

**What would make it award-worthy:** Make the revision history the hero: a full-bleed, typographic diff that animates through the years on load, with each project appendix as its own beautifully set document.

**Fixed after the render review**

- Margin notes were placed against the viewport, not the column, adding 336 px of sideways scroll at 1440 px. Fixed (the asides were closing their paragraphs).

## Baseem · Field Notes — 89/120

_An engineering notebook you turn page by page._

**What works**

- The most personal concept: curiosity and judgement come through in the sketches and the margin.
- The live AIS decoder on the Logreader page is real: a gpsd test sentence decodes field by field, bit by bit.
- Sketches draw themselves; the spreads feel made by hand without images.

**What blocks it**

- Horizontal page-turning is delightful once and slower than scrolling every time after.
- Handwriting (Caveat) and green grid paper risk reading as whimsical to a hiring manager in a hurry.
- Below 820 px it falls back to a plain vertical stack and loses most of its charm.

**What would make it award-worthy:** Commission or draw real sketches for each project, keep handwriting to annotations only, and make page turns physical (curl, shadow) with a fast index for people in a hurry.

**Fixed after the render review**

- Removed the unverified '$25 computer' claim from the Logreader spread.

## Baseem · System Atlas — 89/120

_Every project drawn as one engineering sheet._

**What works**

- One drawing shows breadth, depth and lineage at once: Logreader → aisToAR → Pelorus is visible, not claimed.
- The title block is a résumé header that recruiters scan instantly (status, US citizen, UTC+8, contact).
- The exploded isometric Matchroom sheet explains an architecture faster than a paragraph.

**What blocks it**

- Dense: label collisions appeared in the first render and needed manual placement, which will not scale as projects are added.
- On phones the atlas becomes a long vertical chart with lane labels shortened to one word.
- SVG nodes need more keyboard and screen-reader work to reach parity with the Overview lens.

**What would make it award-worthy:** Give the atlas a data-driven layout engine with collision avoidance, zoom from career to component level, and transitions from a node straight into its exploded sheet.

**Fixed after the render review**

- Axis label collision ('2021–22 compressed' over year labels): replaced by an axis break mark and a note.
- Clipped Logreader label at the top edge and dot labels overlapping: lanes re-spaced, labels placed per dot.
- Mobile lane headers ran together: short lane names.
- Mobile isometric labels were cut at the right edge: plate stack moved left.

## Cyclebyte · The Catalogue — 90/120

_Software numbered and kept, like an imprint's list._

**What works**

- Two equal doors (Services, Apps) resolve the 'agency or app studio?' question on the first screen.
- Generated covers give every product a consistent plate even before it has screenshots.
- The product label makes privacy claims checkable and marks them 'verification pending'.

**What blocks it**

- Closest to familiar product-studio sites; the cover art carries most of the originality.
- Little story: it says what exists, not why the company works this way.
- Services door has nothing to show yet ('None published'), which is honest but thin.

**What would make it award-worthy:** Turn the catalogue into a physical object: printable, numbered plates with a colophon, a running edition count and covers that evolve with each release.

## Cyclebyte · Capability Statement — 93/120

_A procurement document that is also a website._

**What works**

- The Web / A4 toggle re-flows the page into a printable sheet: genuinely useful to a buyer.
- Every figure prints its source file beneath it; gaps (no ACR, no published registrations) are stated.
- Fastest and most accessible page in the set.

**What blocks it**

- Narrow audience: reads as government contracting first and small business second.
- Swiss-red and expanded grotesk are bold but expected for the genre.
- No emotional hook; nothing here says why someone would enjoy working with Cyclebyte.

**What would make it award-worthy:** Keep it as the Company / For procurement page of whichever direction wins; it is the strongest supporting page, not a homepage.

**Fixed after the render review**

- The masthead and the contact address overflowed a 390 px phone by 34 px. Fixed with a smaller minimum size and wrapping.

## Cyclebyte · The Cycle — 92/120

_A method you can watch turn: understand → evolve._

**What works**

- The most memorable first screen: a draggable ring and 'Software doesn't end at launch.'
- Each phase is backed by a real artefact (tests, migrations, an IndexedDB failure caught in operation).
- The Elevé page proves the method on one product instead of describing it.

**What blocks it**

- A one-person company presenting a six-phase method can read as bigger than it is; the founder quote has to carry that.
- Scroll-driven rotation and six colours need careful contrast and reduced-motion handling.
- Ring interaction on touch competes with page scroll.

**What would make it award-worthy:** Make the ring the navigation for the whole site and the evidence for each phase live (CI status, uptime, release notes) once those feeds exist.

**Fixed after the render review**

- Phase pointer was off-centre on the active phase; ring mapping corrected.
- Removed staff-implying 'we' from the navigation.

## Recommendation (for review)

- **baseem.dev:** Design Doc as the base, with the System Atlas brought in as Figure 1 of §3.
- **cyclebyte.dev:** The Cycle as the homepage, with the Capability Statement as its Company / For procurement page.

1. Design Doc scored highest for Baseem (96/120) on credibility, audience fit, mobile and feasibility, which matter most for an active job search. Its weakness is visual quietness, and the Atlas, the most original Baseem drawing, fixes that inside one figure without having to work as a whole site on a phone.
2. The Cycle scored 92 and Capability Statement 93; they do different jobs. The Cycle is the most memorable company story in the set, and the Capability Statement is the most credible supporting page. Together they cover a curious visitor and a procurement reader.
3. The pair keeps the two brands far apart: a reading serif and drawings for the person, a heavy grotesk and colour for the company. The shared elements stay small: CB numbers, mono identifiers and a blue in the same family.
4. Field Notes is the most personal concept and should not be lost; its live AIS decoder and sketches can become a project-page format for Logreader and Pelorus.

_This is a recommendation for review, not a decision. Scores are judgement from rendered prototypes, not user testing._
