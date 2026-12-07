# Phase 3 — Independent creative and design audit: executive summary

**Date:** 2026-12-07 · **Audited:** Phase 2 prototypes at commit `93cc887` · **Branch:** `claude/cloud-environment-setup-v7yzmu`

## Read this first: how independent is this audit?

This audit was carried out by the same AI agent, in the same working session, that designed the Phase 2 prototypes. Its earlier critique and scores were already in its context. **It is therefore not an independent review in the sense the brief intends.**

What was done to reduce that bias:

- Every judgement here comes from fresh browser renders:
  - 129 page captures
  - 31 interaction captures
  - 18 annotated evidence images
  - 20 live reference sites
  - the 3 live product sites
- The scores in [independent-scores.md](independent-scores.md) were drafted from those renders, on a new 15-criterion rubric and a stricter scale, before the previous review data was re-opened.
- The comparison with the previous designer is kept in its own document.

Before you make a final decision, treat this audit as a strong self-critique, not a second opinion. A human creative director, or a fresh session with no Phase 2 context, should review the shortlisted direction.

## Verdict

**The six concepts are competent, honest and intellectually careful. Visually they are ordinary. None of them produces the "this is a beautifully designed experience" response the brief asks for. Do not take any of them forward as a creative direction.**

- **Average score:** 4.9 out of 10 across 15 criteria for all six concepts. The best, The Catalogue, averages 5.3; the weakest, System Atlas, 4.5.
- **Visual excellence:** no concept scores above 6. On the brief's scale, 6–7 is "competent professional work" and 8 is "exceptional".
- **The previous designer averaged 7.6 out of 10.** That overestimated the work by about 2.7 points per criterion.

## Why the work falls short

1. **No art direction.** There is no photograph of Baseem anywhere, no commissioned illustration, and no product shown at the scale it deserves. Every concept tries to express its identity through typography, monospace labels and abstract "dial" glyphs. Those glyphs are the same on every project and mean nothing to a visitor.
2. **The products are better designed than the portfolio.** The live Matchroom, Conspectus and Elevé sites ([screenshot](screenshots/references/live-matchroom-desktop.jpg)) are visually stronger than the prototypes that present them. The prototypes' best moments come exactly where a real product screenshot is shown large: the Elevé hero and the Matchroom cover.
3. **The concepts are dressed as documents.** Each one borrows the format of engineering or administrative paperwork: an RFD, a notebook, a drawing sheet, a catalogue, a capability statement, a process ring. The metaphor is clever to describe and flat to look at. It produces form-like metadata blocks, numbered sections and labels, not emotion.
4. **Honesty is designed as visible disclaimers.** The pages show "Not published", "To confirm", "In preparation", "Verification pending", "None published yet" and "(placeholder)" on first screens. A procurement officer meets seven red or grey "not available" flags ([evidence](screenshots/annotated/11-cyclebyte-b-vendor-checklist.jpg)), and a buyer meets a dashed empty box labelled "Client work: None published yet" ([evidence](screenshots/annotated/09-cyclebyte-a-empty-client-plate.jpg)). Honesty should come through precision and omission, not through advertising gaps.
5. **The System Atlas draws a career gap.** It places almost nothing between 2019 and 2025 and crowds every serious project into 2026 ([evidence](screenshots/annotated/04-baseem-c-atlas.jpg)). For a job seeker this is the most damaging image in the set, and nobody noticed it in Phase 2.
6. **Recognisable AI-generated patterns**, shared across all six "different" concepts:
   - monospace micro-labels with "·" separators everywhere
   - pill tags
   - numbered sections
   - the same three-link bridge row closing every page ([evidence](screenshots/annotated/22-ai-pattern-repeated-bridge-rows.jpg))
   - status badges
   - identical procedurally generated covers
7. **Defects the previous review missed:**
   - The Capability Statement wordmark collides with its subtitle.
   - "PP-01" wraps at the hyphen.
   - The ring labels are upside-down.
   - The exploded Matchroom drawing clips two of its seven plates.
   - Field Notes has colliding labels and a cut-off card.
   - The status board reads letter-by-letter to screen readers.
   - The Cycle has 51 contrast failures.
   - The provisioning chart draws a longer time (24–53 s) as a shorter bar than 4.9 s.

## What is worth keeping

The concepts should go, but much of the substance is valuable:

- **The content:** decisions with the rejected alternative, "what went wrong", per-project AI notes and the open questions. This is unusually strong material for engineering managers and CTOs. ([baseem-review.md](baseem-review.md))
- **The working AIS decoder**, as an engine for a much better visual experience.
- **The product-label idea** for Cyclebyte apps, redesigned as a calm, friendly object rather than a compliance table.
- **The single shared project record**, which keeps both sites' facts consistent.
- **The Elevé product-page composition**: large product imagery and a plain-language lede.
- **The energy of the Capability Statement's typography**, as a reference for confidence, not as a layout.

## Recommendation

**Develop two new creative directions, one per brand. Use the current work as a content and engineering library, not as a design starting point.** Details are in [recommendations.md](recommendations.md) and [missed-opportunities.md](missed-opportunities.md).

- **Baseem.dev, "Built by Baseem"**
  - A person-first editorial site with an art-directed portrait and a voice in the first sentence.
  - Each flagship gets a full-bleed chapter whose hero is the real software running: a playable Matchroom position, a Logreader radio message turning into a ship on a chart, a Conspectus event being created and then destroyed with a receipt.
  - The engineering depth (decisions, failures, AI notes) sits one click below each chapter, written for managers.
  - Fallback if time is short: an ultra-minimal index in the manner of paco.me or emilkowal.ski, where quality comes from typesetting and micro-interaction rather than concept.
- **Cyclebyte.dev, "Quiet Software"**
  - A product-company identity built on what the products actually share. They work offline, need no account, and delete with proof. Each claim must be verified per product.
  - A professionally redrawn mark: one byte as eight ticks around a cycle, with one lit.
  - A warm, confident colour system, and each app presented as an object with its own art world, in the manner of Panic, Things or Teenage Engineering.
  - A plain services page that says what you can hire Cyclebyte to do, how an engagement works and what it costs to start. It does not list what isn't available.
- **Ecosystem**
  - Share one content record and a one-line endorsement in each direction: "Founded and run by Baseem Missaghi" and "I also run Cyclebyte, a small software company".
  - Share nothing visual. Remove the CB-numbers from both public interfaces and keep them in the data only.

## Flagships

| Site | Flagships | Supporting |
|---|---|---|
| Baseem.dev | Conspectus, Logreader (with Pelorus as its continuation), Matchroom | Elevé, Nouri |
| Cyclebyte.dev | Conspectus (organisations), Matchroom and Elevé (people) | Nouri and Pelorus as "in the workshop" |

## Next steps

See [phase-4-action-plan.md](phase-4-action-plan.md). The critical items:

1. Commission or shoot a portrait.
2. Redraw the Cyclebyte mark.
3. Verify every privacy claim before it becomes a brand promise.
4. Confirm professional dates, so experience can be stated rather than hidden.
5. Design new first screens for both sites, then judge them against the references before building anything else.

Nothing has been changed in `prototypes/` or `research/`.

## Documents

| Document | Covers |
|---|---|
| [design-audit.md](design-audit.md) | First impressions and the professional visual audit for every concept |
| [baseem-review.md](baseem-review.md) / [cyclebyte-review.md](cyclebyte-review.md) | Audience-by-audience reviews |
| [brand-ecosystem-review.md](brand-ecosystem-review.md) | The shared strategy and the CB-numbers |
| [project-presentation-review.md](project-presentation-review.md) | The six projects and the flagship selection |
| [competitive-comparison.md](competitive-comparison.md) | Comparison with 20 live reference sites |
| [independent-scores.md](independent-scores.md) | 15 criteria × 7 concepts, with evidence |
| [ai-design-patterns.md](ai-design-patterns.md) | AI-generated patterns, annotated |
| [missed-opportunities.md](missed-opportunities.md) | New directions, specified for prototyping |
| [previous-designer-comparison.md](previous-designer-comparison.md) | Agreement, disagreement and what was missed |
| [recommendations.md](recommendations.md) | Keep, change or remove, per concept |
| [phase-4-action-plan.md](phase-4-action-plan.md) | Prioritised instructions |
| [screenshots/](screenshots/) | All evidence. Reference-site captures are third-party: internal review only, do not publish. |
