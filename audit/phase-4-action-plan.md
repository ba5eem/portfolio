# Phase 4 action plan

**Status:** for review. **Do not start until you have approved the audit.** Items are ordered by expected impact within each group. Each item says what to do and how to judge it done.

## 0. Decisions needed from you first

These block design quality more than any design task does.

| # | Decision | Why it matters |
|---|---|---|
| D1 | **Confirm professional dates and roles** (the about-8-years history) | Without them Baseem.dev cannot show experience, and every layout either hides it or draws a gap |
| D2 | **Approve a portrait session** (or provide 3–5 natural-light photos) | The recommended Baseem direction depends on it |
| D3 | **Choose: commission a logo designer, or approve a self-redraw** of the Cyclebyte mark | Brand recognition depends on it |
| D4 | **Verify each app's privacy and offline claims** (network inspection per app; confirm no analytics) | "Quiet Software" is only possible if true |
| D5 | **Confirm the Logreader contribution** in your own words | It is the lead story of the personal site |
| D6 | **Approve or reject the two new directions** ("Built by Baseem", "Quiet Software") or the minimal fallback | |
| D7 | **Decide the budget level:** (a) photography + mark only; (b) plus one illustrator for 3 figures; (c) plus 3D or product art for apps | Sets the realistic quality ceiling |

## 1. Critical changes

Without these, neither site can reach the standard.

1. **Design the two first screens before anything else.** Produce three variations of each hero (Baseem: portrait + line + two actions; Cyclebyte: "Quiet software" + app objects + two actions) at 1440 and 390. Judge each against samwho / rauno / Linear / Things captures side by side. Proceed only when one variation holds up in that comparison.
2. **Remove the paperwork metaphors:** no RFD numbers, §-numbering, drawing-sheet borders, capability-statement formatting, "Rev." tags, CB chips, status pills or monospace metadata in the interface. Done when a visitor sees no IDs or labels in the first two screens.
3. **Remove visible disclaimers from production pages.** Unconfirmed facts are omitted, not marked. Keep the honesty log in the repository, not on the page. Done when no page shows "placeholder", "to confirm", "not published", "in preparation" or "verification pending".
4. **Make the products the heroes.** For every flagship, the largest image on its section is the real product at high fidelity (live UI captures at 2× or 3×, art-directed). Done when no flagship is represented by a glyph.
5. **Delete the career timeline** until confirmed history exists. Done when nothing on Baseem.dev implies a gap.
6. **Separate the brands visually.** No shared typeface, colour, glyph or label system. Share data and endorsement lines only. Done when the two homepages, seen side by side without wordmarks, are not mistaken for siblings.
7. **Fix the accessibility basics carried from the prototypes into any reused component:**
   - visible focus on every control
   - no text below 4.5:1 contrast at rest (the Cycle's faded phases)
   - no letter-by-letter accessible names (split-flap)
   - reduced-motion stills for every animation

## 2. High-impact improvements

1. **Build the Logreader chapter interactive** (harbour chart, sentence decodes, ship arrives, label appears), reusing `ais.js`. Synthetic data labelled once in the caption. Provide a reduced-motion still and a tap-to-decode version on phones.
2. **Build the Conspectus lifecycle sequence** at product-UI quality: create → stream → expire → resources vanish → receipt (labelled "illustrative format"). Scroll-driven on desktop, tap-through on phones.
3. **Matchroom: a playable moment.** Embed one position from the web build (if licence and technical constraints allow) or use a lit board render with a prominent "Play on the web" link.
4. **Redraw the Cyclebyte mark** (eight ticks, one lit) with optical correction, solid and outline versions, a favicon and an app-icon size. Add one load animation where the lit tick advances.
5. **Choose and test the Cyclebyte colour:** three candidate warm colours on a soft neutral, plus a dark mode. Test contrast and emotional response ("calm, trustworthy, warm") with 3–5 people.
6. **Rewrite the Cyclebyte services copy in plain language** with three named offers and a starting step: "paid, fixed-length discovery". Move jargon to case studies.
7. **Produce the capability statement as a one-page PDF** listing only existing facts.
8. **Redesign the product label** as a friendly verified checklist shown on each app page, only after D4.
9. **Rewrite the Baseem headline and sub-line** with confirmed facts (role, years, stack, availability, US citizen, UTC+8) and a single résumé PDF.

## 3. Creative experiments

Prototype these quickly and keep only what earns its place.

1. **Per-app art worlds** (Panic or Teenage Engineering principle): Matchroom on walnut, Nouri on linen, Elevé on paper, Conspectus over a field map. Test with photographed props or 3D renders.
2. **Hand-signed Baseem wordmark.**
3. **Local-time line** ("It's 9:14 pm in Cebu").
4. **One commissioned illustration style** for the three architecture figures.
5. **Opt-in real ship** near Cebu on the Logreader chapter, only if a suitably licensed public feed exists.
6. **"One Page, Perfectly" fallback** for Baseem: build it in a day as a benchmark. If the full direction can't beat it, ship the fallback.

## 4. Optional refinements

1. A colophon page on baseem.dev ("how this site was built": performance budget, accessibility, AI use).
2. A changelog page on cyclebyte.dev, a lightweight successor to the Open Workshop logbook.
3. Self-hosted, subset fonts (prototype font payloads were 85–310 KB).
4. Distinct page transitions per brand (cross-fade for Baseem; the mark's tick for Cyclebyte).
5. Open Graph images per page, designed with the hero imagery.

## 5. Elements that must be preserved

1. The single shared project data record.
2. The case-study structure and existing writing (decisions with rejected options, what went wrong, AI notes, open questions).
3. Per-project AI transparency.
4. `prototypes/shared/ais.js`, the tested AIS decoder and encoder.
5. The product-label concept.
6. The honesty rules: nothing fabricated, contributions confirmed, privacy claims verified. Expressed through precision and omission.
7. The Cyclebyte mark concept, for redrawing.
8. The Elevé and Matchroom product-page compositions.
9. Phase 1 research and Phase 2 prototypes stay untouched as an archive.

## Suggested order

1. **Decisions D1–D7.**
2. **Hero variations (Critical 1)**, reviewed with you.
3. **Baseem.dev:** home, then three chapters, then deep-dives. The job search is the urgent goal.
4. **Cyclebyte.dev:** home and app pages, then services, then the PDF.
5. **Evidence review:** a real-browser audit against the references and accessibility checks, judged by a human or by a fresh session with no Phase 2 or 3 context.
