# Executive Summary — Baseem & Cyclebyte, Phase 1 (round 2)

**2026-12-07** · Research, strategy and creative exploration only. **No code, no stack, no final branding.**

---

## What was done

- **107 real websites verified** (120 attempted; 37 new in this round on top of 70 from round 1), each crawled at desktop and mobile sizes with screenshots, fonts, colours, page weight and load time recorded ([data/crawl-results.json](data/crawl-results.json), [screenshots/](screenshots/)). Sites that blocked automated access are listed as not verified.
- Brand-relationship, audience, competitive, content and technical research for **two brands**; 5–6 creative directions per site and 5 paired ecosystem concepts, each scored and challenged.
- Evidence is labelled **[Finding]** (sourced or measured) and kept separate from **[Opinion]** throughout.

## Key findings

| # | Finding | Source |
|---|---|---|
| 1 | Hiring readers decide fast: résumé screens average ~7.4 s; the first ~10 s decide whether a page visitor stays | [round-1 F1–F2](archive/round-1/audience-research.md#1-what-the-evidence-actually-says) |
| 2 | Hiring is shifting from "can you write code" to "can you verify and steer AI output"; 46% of developers distrust AI accuracy | round-1 F6–F7 |
| 3 | B2B buyers do most research before contacting a supplier, share material inside buying groups, and 84% use AI to summarise vendor content | [cyclebyte/audience-research.md](cyclebyte/audience-research.md#1-evidence) |
| 4 | Universities and institutions commonly ask for security (HECVAT) and accessibility (VPAT/ACR) documentation | same |
| 5 | Store "Data Not Collected" labels are unreliable (97% conflicted with the app's own policy in one large study) — privacy claims need to be verifiable | same, C8 |
| 6 | Real founder/company pairs mostly use **separate domains with strong cross-links** (dhh.dk ↔ 37signals, simonwillison.net ↔ datasette.io, mitchellh.com ↔ ghostty.org, vanschneider.com ↔ semplice.com) | [design-references.md](shared/design-references.md#for-the-ecosystem) |
| 7 | Development-firm sites were the heaviest group (~3.2 MB median); founder sites the lightest (~139 KB) | [technical-research.md §1](shared/technical-research.md#1-measured-baseline-from-the-crawl) |
| 8 | Cross-document View Transitions are same-origin only — no animated hand-off between the two domains | [technical-research.md §3](shared/technical-research.md#3-browser-capabilities-that-shape-the-design) |

## Strategy

- **Keep two sites, as endorsed siblings** — asymmetric: Baseem.dev deep (engineering thinking), Cyclebyte.dev clear (offer, products, facts). One content source; one catalogue ID per project (`CB-NNN`) shared by both ([brand-strategy.md](shared/brand-strategy.md)).
- **Scope the philosophy**: "Cyclebyte Apps are free…", with the product label as a checkable artefact and "client work is paid, scoped and contracted" alongside.
- **AI**: "AI tools generate code; engineers are accountable for software" — shown through an AI note in every case study and a Cyclebyte AI policy.

## Rankings (weighted, max 42.5)

| Baseem.dev | | Cyclebyte.dev | | Ecosystem | |
|---|---|---|---|---|---|
| **B1 The Design Doc** | 37.5 | **C1 The Catalogue** | 37 | **P1 Author & Imprint** | 38 |
| B2 Field Notes | 35.5 | C4 Capability Statement | 34.5 | P4 Workshop & Logbook | 31.5 |
| B4 System Atlas | 33 | C2 The Cycle | 33 | P2 Practice & Principal | 31 |
| B5 The Index | 32.5 | C3 Open Workshop | 30.5 | P5 Strangers | 29 |
| B3 The Logbook | 30.5 | C5 Product Shelf | 27.5 | P3 One System, Two Lenses | 28.5 |
| B6 Signal Path | 26 | | | | |

## Recommendation

**Author & Imprint**: Baseem.dev as *The Design Doc* in Field Notes typography; Cyclebyte.dev as *The Catalogue* with the Cycle as its process page and a public Company Facts page; shared IDs, mono typeface, product label and signal colour. Full reasoning and counter-arguments: [recommended-direction.md](recommended-direction.md).

## Issues to resolve before Phase 2

1. **Experience**: the brief says ~10 years; your profile says 8. Recruiters cross-check.
2. **Employment vs. company**: decide what happens to Cyclebyte if you're employed; check moonlighting and IP clauses in any offer.
3. **Procurement facts**: publish registrations, identifiers and insurance only if they exist.
4. **Domains**: baseem.dev and cyclebyte.dev are registered but have no A records — nothing is live yet.
5. **Screenshots in the repo**: 214 screenshots of third-party sites are committed for research. Fine in a private repo; remove or move them before making it public.
6. **Mockup**: the existing mockup reflects round 1 (single-site Cycle) and needs revising after you choose.
