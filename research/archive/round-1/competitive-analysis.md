# Competitive Analysis

**Phase 1 — Cyclebyte portfolio research** · 2026-12-07

"Competitors" here means the portfolios a recruiter, hiring manager, CTO or client will have seen *before* and *after* yours — the reference frame you are judged against. Labels: **[Finding]** / **[Opinion]**.

---

## 1. The six archetypes of developer portfolio

[Opinion — taxonomy built from the 70 verified sites plus the common-template ecosystem]

| Archetype | Examples | Typical audience win | Typical failure |
|---|---|---|---|
| **A. The template résumé** | Brittany Chiang v4 clones, shadcn/Tailwind starters, "Hi 👋 I'm a passionate developer" | Recruiters (scannable) | Indistinguishable; reads as generated ([F9](audience-research.md)) |
| **B. The 3D/game world** | Bruno Simon and its many descendants | Design juries, peers (wow) | Recruiters can't find information; heavy; derivative unless 3D is your job |
| **C. The minimalist design-engineer** | Rauno, Paco, Emil Kowalski, Jhey | Peers, design-led startups | Signals front-end/UI craft; under-communicates backend/infra depth; increasingly similar to each other |
| **D. The writer-engineer** | Dan Luu, Gwern, Lee Robinson, Josh Comeau, Maxime Heckel | Engineers, CTOs | Depends on a large body of writing; can look plain to juries |
| **E. The interactive explainer** | Ciechanowski, samwho, Nicky Case, Wattenberger | Everyone who reaches it | Extremely costly per piece; homepage often plain |
| **F. The studio showcase** | Lusion, Locomotive, basement, darkroom, Resn | Juries, agencies | Weight, loaders, little engineering evidence; built by teams |

---

## 2. Positioning map

Two axes matter most to your dual audience:

- **Evidence depth** (x): how much the site proves engineering capability — reasoning, systems, verification.
- **Experiential distinctiveness** (y): how memorable and art-directed the experience is.

```
 Experiential
 distinctiveness
      ▲
 high │  F. Studios          B. 3D/game         ┌─────────────────────┐
      │  (Lusion, Resn)      (Bruno Simon)      │  TARGET: Cyclebyte   │
      │                                         │  distinctive AND     │
      │                       C. Minimal         │  evidence-dense      │
      │                       design-engineer    │  (E-grade depth +    │
      │                       (Rauno)            │   systems focus)     │
      │                                         └─────────────────────┘
      │                                 E. Explainers (Ciechanowski,
      │                                    samwho) — distinctive inside
      │                                    articles, plain homepages
 low  │  A. Template résumé          D. Writer-engineer (Dan Luu, Gwern)
      └──────────────────────────────────────────────────────────────▶
          low                                              high
                              Evidence depth
```

**[Opinion] The white space:** almost nobody occupies *high distinctiveness + high evidence depth* for **systems, full-stack, and infrastructure** work. Award-winning portfolios belong overwhelmingly to front-end/creative developers (their medium is the visual layer). Backend and infrastructure engineers — whose work is invisible by nature — mostly have plain sites (archetype D) or none. **Making invisible systems visible, beautifully and truthfully, is the open position.** samwho and Oxide prove the appetite exists.

---

## 3. Head-to-head: what each archetype does better than you will by default

| Archetype | Their advantage | How Cyclebyte neutralises it [Opinion] |
|---|---|---|
| A. Template | Instantly scannable | Match their 15-second scannability on the surface layer — role, range, projects, availability as plain HTML |
| B. 3D world | Unforgettable first impression | A signature *interactive system* visualization that is equally memorable but carries information |
| C. Minimal | Craft in micro-details; tiny pages | Equal attention to micro-interaction and performance budget; extend craft into systems content |
| D. Writer | Depth of thinking | Decision records + case studies give writing-grade depth without needing 100 essays |
| E. Explainer | Interactive understanding | 1–2 flagship interactive explainers drawn from your actual projects (IoT, data viz, infra) |
| F. Studio | Visual polish, team-scale production | Don't compete on 3D spectacle; compete on *coherence, precision and speed*, which a single expert can achieve |

---

## 4. Measured comparison

**[Finding]** From [`../../data/crawl-results.json`](../../data/crawl-results.json), captured 2026-12-07 (weights are floor estimates):

| Group | n | Median weight | Median load event | Running WebGL | Detectable reduced-motion rules | Mobile overflow |
|---|---|---|---|---|---|---|
| Independent developer portfolios | 21 | ~472 KB | ~1.5 s | 4 | 11 | 1 |
| Award-winning studios | 12 | ~10.2 MB | ~2.7 s | 10 | 4 | 0 |
| Tech companies | 14 | ~1.3 MB | ~2.4 s | 5 | 10 | 0 |
| Architecture / auto / luxury / museum | 10 | ~6.6 MB | ~3.3 s | 1 | 7 | 1 |

**[Opinion] Targets for Cyclebyte**, to beat every group on its own weakness:
- Initial HTML+CSS+fonts for the homepage well under **~300 KB**; all critical content visible without JS.
- Any WebGL/visual layer **lazy, budgeted, and optional** — aim under ~1 MB total on first visit including it (nullschool proves a meaningful WebGL scene fits in ~750 KB).
- Core Web Vitals comfortably "good" (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 — [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds)); target LCP < 1.2 s on mid-range mobile.
- Full reduced-motion and keyboard support. Zero mobile overflow.
- **No cookie banner** — achievable only because the site collects no personal data, which aligns with your product philosophy.

---

## 5. Differentiation levers ranked

[Opinion]

| Lever | Differentiation | Credibility | Cost | Verdict |
|---|---|---|---|---|
| Interactive system/architecture visualizations of real projects | Very high | Very high | High | **Core** |
| Decision records & "what went wrong" in every case study | High (rare) | Very high | Low–medium (writing) | **Core** |
| Brand concept tied to *Cyclebyte* (cycles/iteration) | High | Medium | Medium | **Core**, if not gimmicky |
| Product-philosophy label on each app (free / no ads / no tracking) | High | High | Low | **Core** |
| Site-as-work-sample transparency (open source, perf budget, changelog) | Medium–high | Very high with engineers | Low | **Core** |
| Distinctive type pairing + single signal colour | Medium | Medium | Low | **Core** |
| Per-project glyph / art direction | Medium | Medium | Medium | Recommended |
| Full 3D world | High (but crowded) | Low for systems work | Very high | Avoid as primary |
| Smooth scroll, cursor followers, ambient particles | Low (ubiquitous) | Negative with engineers | Low | Avoid |
| Terminal UI | Negative (cliché) | Negative | Low | Banned by brief |

---

## 6. Risks from the competitive frame

1. **"Design engineer" mis-categorisation.** If the site is visually spectacular but systems depth is buried, you'll be filed as a front-end/creative developer and miss backend/infra/architecture roles. *Mitigation:* systems content must be the spectacle.
2. **"Too clever" penalty.** CTOs and EMs are suspicious of style over substance. *Mitigation:* every visual idea must carry information; provide a plain, fast path to everything.
3. **Ambition debt.** Explainer-grade sites (Distill — on hiatus since 2021) are hard to sustain. A site requiring Ciechanowski-level production per project will stall and look abandoned. *Mitigation:* a modular case-study system where deep interactive pieces are optional upgrades, not requirements.
4. **Recency.** A portfolio with dated content looks abandoned. *Mitigation:* a lightweight logbook/changelog that is cheap to update.
