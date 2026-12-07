# Comparison with the previous designer

**Sources:**
- `prototypes/CRITIQUE.md`
- `prototypes/shared/review.js` (scores, critique and recommendation)
- `prototypes/critique.html`
- `prototypes/dashboard.html`

These were opened only after the independent sections of this audit were written.

**Disclosure (repeated from the executive summary):** the "previous designer" and this auditor are the same AI agent in the same session. The previous critique was already in context while this audit was carried out. Procedural steps reduced its influence:
- a new rubric of 15 criteria versus 12
- a stricter scale with explicit anchors
- scores drafted from fresh renders before re-opening the data

That does not make the audit independent. Treat the disagreements below as the stronger signal: they are where fresh evidence overrode the earlier view.

## Scores side by side

The previous rubric had 12 criteria scored 1–10. This audit uses the brief's 15 criteria with explicit anchors (8 = exceptional). Only overlapping criteria are compared directly.

| Concept | Previous average | This audit's average | Δ | Previous visual excellence | This audit's visual excellence |
|---|---|---|---|---|---|
| Baseem A · Design Doc | 8.0 (96/120) | 4.9 | −3.1 | 7 | 5 |
| Baseem B · Field Notes | 7.4 (89/120) | 4.9 | −2.5 | 8 | 5 |
| Baseem C · System Atlas | 7.4 (89/120) | 4.5 | −2.9 | 8 | 5 |
| Cyclebyte A · Catalogue | 7.5 (90/120) | 5.3 | −2.2 | 8 | 6 |
| Cyclebyte B · Capability | 7.8 (93/120) | 4.7 | −3.1 | 7 | 5 |
| Cyclebyte C · The Cycle | 7.7 (92/120) | 5.2 | −2.5 | 9 | 6 |
| **Mean** | **7.6** | **4.9** | **−2.7** | | |

## Where we agree

- **The Design Doc's content** (decisions with alternatives, what went wrong, AI notes) is its strongest asset and is valuable to engineering managers.
- **Field Notes is the most personal concept**, and the Logreader decoder is real engineering worth keeping.
- **The Capability Statement's best role** is as a supporting procurement asset, not a homepage.
- **The Cycle's headline** is the strongest positioning line in the set, and the Elevé page proves a method on one product.
- **The Catalogue is the safest and least distinctive.**
- **Honesty requirements** (AI labels, contribution "to be confirmed", no invented clients) were correctly applied.
- **Mobile weaknesses** of Field Notes and the Atlas were correctly identified.

## Where we disagree

| Topic | Previous view | This audit's view | Evidence |
|---|---|---|---|
| Overall quality | Scores of 89–96/120 imply "good to very good" | "Competent but ordinary" (4.5–5.3) | Side-by-side with references ([20](screenshots/annotated/20-compare-baseem-vs-references.jpg), [21](screenshots/annotated/21-compare-cyclebyte-vs-references.jpg)) |
| Visual excellence of The Cycle | 9 ("world-class" on the brief's scale) | 6 | Faded phases, upside-down labels, generic process ring, product tiles with dial icons |
| Visual excellence of Field Notes | 8 | 5 | Code-drawn "hand" sketches, empty spreads, collisions |
| Credibility of the Capability Statement | 9 | 5 | 7 of 10 vendor items not available ([11](screenshots/annotated/11-cyclebyte-b-vendor-checklist.jpg)) |
| Storytelling of the Capability Statement | Storytelling 5 (and 10 for performance, which lifted its total) | Storytelling 3 | A list, not a story |
| Credibility of the System Atlas | 9 | 5 | The timeline implies a six-year gap ([04](screenshots/annotated/04-baseem-c-atlas.jpg)) |
| Brand differentiation | 7–9 | Brand identity 4–6 | No ownable marks; the shared glyph and monospace labels blur the two brands |
| Recommendation (Baseem) | Design Doc as base plus Atlas as a figure | Retire both as concepts; keep the case-study writing and the isometric idea; new direction "Built by Baseem" | Combining two visually weak systems does not produce a strong one |
| Recommendation (Cyclebyte) | The Cycle as homepage plus the Capability Statement as company page | Retire both as concepts; new direction "Quiet Software"; the Cycle becomes a Services section; the capability statement becomes a PDF | The Cycle hides products; the checklist undermines trust |
| Ecosystem | Practice & Principal scored best for buyers; CB numbers shared | Drop all three pairings as visual systems; remove CB numbers from the interface | [brand-ecosystem-review.md](brand-ecosystem-review.md) |

## Where the previous designer overestimated

1. **Visual excellence and memorability across the board,** by 2–3 points. Conceptual originality was scored as if it were visual quality.
2. **Credibility of documents that display their gaps.** The previous critique treated visible "not available" states as honesty points. To a buyer they are trust costs.
3. **Interaction value.** The A4 toggle, the scroll ring, the split-flap board and the revision diff were scored as strengths. Each is a programming demonstration with little visitor benefit, and several hurt legibility.
4. **Feasibility as a quality criterion.** Including feasibility (and performance) in the total lifted easy, plain concepts, such as the Capability Statement at 93/120.

## Where the previous designer underestimated

1. **The value of the live products as visual assets.** The critique never compared the prototypes with the live Matchroom, Conspectus and Elevé sites, which look better.
2. **The power of the Logreader story.** The previous critique treated it as one project among six. It is the most human and visual story available, and should headline the personal site.
3. **The product-label idea and the products' shared philosophy** (offline, no account, deletion with proof). Treated as a compliance feature rather than a potential brand.

## Weaknesses that were missed

| Missed weakness | Evidence |
|---|---|
| The Atlas implies a 2019–2025 career gap | [04](screenshots/annotated/04-baseem-c-atlas.jpg) |
| Capability Statement wordmark collides with the subtitle | [10](screenshots/annotated/10-cyclebyte-b-masthead-collision.jpg) |
| "PP-01" wraps at the hyphen | [12](screenshots/annotated/12-cyclebyte-b-project-wrap.jpg) |
| Ring labels upside-down | [13](screenshots/annotated/13-cyclebyte-c-ring.jpg) |
| Inactive phases at 25% opacity; 51 contrast failures | [14](screenshots/annotated/14-cyclebyte-c-faded-phases.jpg), `_axe-report.json` |
| Exploded isometric clips 2 of 7 plates | [06](screenshots/annotated/06-baseem-c-explode-clipped.jpg) |
| Field Notes label collision and clipped card | [03](screenshots/annotated/03-baseem-b-spread2-defects.jpg) |
| Split-flap board unreadable while animating; letter-by-letter accessible text; 6 critical ARIA errors | [16](screenshots/annotated/16-workshop-flap-garble.jpg) |
| Provisioning chart draws 24–53 s shorter than 4.9 s (misleading) | [baseem-a project page](screenshots/pages/baseem-a-project--desktop-full.jpg) |
| Theme toggles and Atlas nodes have no visible focus | `_interaction-report.json` |
| Empty "Client work" plate and "Not published" company facts on first visits | [08](screenshots/annotated/08-cyclebyte-a-company-facts.jpg), [09](screenshots/annotated/09-cyclebyte-a-empty-client-plate.jpg) |
| A repeated page skeleton across all concepts | [22](screenshots/annotated/22-ai-pattern-repeated-bridge-rows.jpg) |
| No photograph of Baseem anywhere | All captures |

## Creative opportunities that were missed

- A person-first site with a portrait.
- Products as the hero, and playable.
- Per-product art worlds.
- A Cyclebyte brand idea taken from the products' shared philosophy.
- A redrawn mark.
- Radical minimalism as a credible fallback.

See [missed-opportunities.md](missed-opportunities.md).

## Do the original recommendations remain justified?

**No.**

- **Baseem: "Design Doc plus Atlas figure."** This combines the highest-credibility writing with the most original drawing, and both are visually ordinary. The Atlas also carries the gap problem.
- **Cyclebyte: "The Cycle plus Capability Statement page."** This combines the most memorable headline with the most credible document. The products stay hidden and the gaps stay listed.

Both recommendations optimise totals inflated by feasibility and honesty points rather than the emotional standard set in the brief.

## Changes to this audit's conclusions after reading the previous critique

**None to the scores.**

One addition: the previous critique's point that Field Notes' **decoder and sketches could become a project-page format** for Logreader and Pelorus is sound. It is reflected in "Built by Baseem" as the Logreader chapter, with the decoder rebuilt as a harbour-chart visual. That idea appears in both documents and is not a change of score.
