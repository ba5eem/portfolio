# Recommendations

**Phase 1 — Cyclebyte portfolio research** · 2026-12-07

Everything here is **[Opinion]** — my recommendation as creative director, built on the findings in the other documents. Where a recommendation rests on a specific finding, it's cited. Nothing here is a final decision: Phase 2 starts with your review.

---

## 1. Summary

1. **The open position:** almost no one makes *systems* engineering (backend, infrastructure, IoT, architecture) visible, beautiful, and verifiable. Award-winning portfolios belong to front-end/creative developers; systems engineers have plain sites. ([competitive-analysis.md §2](competitive-analysis.md#2-positioning-map))
2. **The core tension:** juries weight Design + Usability at 70% and Content at 10% ([Awwwards](https://www.awwwards.com/about-evaluation)); recruiters give you ~7–10 seconds and care about content ([Ladders](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf), [NN/g](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/)). The resolution: **make the distinctive experience *be* the evidence**, never a curtain in front of it.
3. **The ranking** ([creative-directions.md](creative-directions.md#ranking)) puts *Field Notes* first, *The Catalogue* second, *The Cycle* third. Taken alone, #1 would produce a credible but quiet site.
4. **My recommendation is a deliberate synthesis** with one governing idea — described below as **"Catalogue Raisonné"** — rather than the top-scoring single direction.
5. **Ship in cycles.** You are actively job hunting. A v1 that is excellent and live in weeks beats a masterpiece live in months. The brand name makes iteration a feature.

---

## 2. Recommended direction: "Catalogue Raisonné"

A *catalogue raisonné* is the complete, annotated catalogue of an artist's works: every work numbered, dated, described by medium and dimensions, with provenance, condition, exhibition history and scholarly notes. It is the most rigorous form of portfolio that exists in any field.

**The idea:** *Cyclebyte is the catalogue raisonné of one engineer's systems* — every work numbered, specified, annotated with the reasoning behind it, and verified.

### What it takes from each direction

| From | What we keep | What we leave behind |
|---|---|---|
| **The Catalogue (D4)** — the frame | Catalogue numbers (`CB-001`), accession plates, project glyphs, the **product label** for Cyclebyte apps (*Price: free · Ads: none · Subscriptions: none · In-app purchases: none · Personal data collected: none*), sortable index | Object photography as a requirement; product-marketing tone |
| **Field Notes (D2)** — the interior | Long-form case studies with marginal notes for decisions, rejected alternatives and caveats; editorial typography; numbered contents | Blog-like homepage |
| **The Cycle (D1)** — the signature | The engineering cycle (*Understand → Design → Build → Ship → Verify → Learn*) as the **case-study structure** and as a **lens/filter** over the catalogue ("show me Verify evidence across every work"). A compact ring is the one signature visual on the homepage, and it is functional. | The ring as the *only* navigation |
| **System Atlas (D3)** — the flagship depth | Interactive architecture drawings inside **one or two flagship** case studies (e.g. the IoT platform), drawn with a shared symbol library | The whole-site zoomable canvas |
| **Open Kitchen** — the proof layer | Public source, real performance figures, site changelog and version number, accessibility statement, colophon | — |
| **The Index (D6)** — the discipline | Speed, restraint, micro-interaction craft, perfect type details | Its anonymity |
| **Signal Path (D5)** | Nothing structural. At most, the idea of one data "signal" travelling through a single flagship diagram as an explainer. | Scroll cinema, glow, WebGL spectacle |

### Why this combination, and why one governing idea
A hybrid built by picking favourite bits is how design-by-committee happens. This one holds together because **every part is the same object at a different zoom level**: the *catalogue* (all works) → the *plate* (one work's record) → the *notes* (its reasoning, organised by the *cycle*) → the *drawing* (its system). That is the architect's drawing set and the museum's accession record applied to software ([design-research.md §2](design-research.md#2-cross-industry-lessons)).

### Experience sketch

**Homepage (5 / 15 / 60 seconds)**
```
┌──────────────────────────────────────────────────────────────────┐
│ CYCLEBYTE                         Works  Notes  About  Contact   │
│                                                                  │
│ [Name]                                       ╭─ Understand ─╮    │
│ Independent software engineer.            Learn            Design│
│ I design, build, ship and verify          │   (cycle lens)   │   │
│ complete systems — web, backend,         Verify            Build │
│ infrastructure, mobile, IoT, data viz.     ╰──── Ship ─────╯    │
│ US citizen · Cebu, PH (UTC+8) · Available                        │
│ Email · Résumé · GitHub · LinkedIn                               │
│                                                                  │
│ CATALOGUE OF WORKS                         sort: year · domain   │
│ CB-007 ◐  Project name — one-line outcome     2025–   live       │
│ CB-006 ⌁  Project name — one-line outcome     2024–   App Store  │
│ CB-005 ▦  Project name — one-line outcome     2022–24 archived   │
│ …                                                                │
│ ┌ PRODUCT LABEL — Cyclebyte apps ─────────────────────────────┐  │
│ │ Price free · Ads none · Subscriptions none · IAP none ·     │  │
│ │ Personal data collected: none                               │  │
│ └─────────────────────────────────────────────────────────────┘  │
│ Site v1.0 · 142 KB · source · changelog                          │
└──────────────────────────────────────────────────────────────────┘
```
- **5 s:** name, positioning sentence, availability, location/time zone, contact — HTML, instant.
- **15 s:** the catalogue list with outcomes and status; the cycle ring hints at how you think.
- **60 s:** click a stage or a work; land on a plate + notes + drawing.

**Work page**
1. **Plate** — glyph, `CB-00X`, name, outcome, dates, role, medium (stack in words), dimensions (scale), provenance (why it exists), condition (live/maintained/archived), product label if an app.
2. **Cycle strip** — six stage tabs; each stage section holds that stage's evidence.
3. **Notes** — essay with sidenotes: decisions, rejected alternatives, what failed.
4. **Drawing** — system diagram (static SVG for all; interactive for flagships).
5. **Verification** — tests, benchmarks with methodology, monitoring, incidents.
6. **AI note** — how AI tools were used and checked (optional, honest).
7. **Evolution** — versions over time.
8. **Artifacts** — live link, store link, source, write-ups.

### Proposed visual system (starting point for Phase 2)

**Palette — "Paper & Signal"** (contrast-checked)
| Role | Light | Dark |
|---|---|---|
| Paper (ground) | `#F4F1EA` | `#161513` |
| Ink | `#1B1A17` (15.4:1) | `#E9E4D8` (14.4:1) |
| Graphite (secondary) | `#5C574E` (6.4:1) | `#A39D90` (6.8:1) |
| Rule | `#D8D2C4` | `#34312B` |
| Signal (current stage, live status; fills/large) | `#FF6B35` (ink on signal 6.1:1) | `#FF6B35` (6.4:1) |
| Signal, text-safe | `#B5390F` (5.2:1) | — |
| Verified | `#1F7A4D` (4.7:1) | `#4CC38A` (8.2:1) |
| Per-project accents | Generated in OKLCH at fixed lightness/chroma, used only in glyphs and that project's figures |

**Typography — three families**
| Role | Free (OFL) | Commercial upgrade |
|---|---|---|
| Voice/display + reading | Newsreader (Display + Text) | Tiempos Headline + Text (Klim) |
| Plates, UI, labels | Instrument Sans or Archivo | Söhne (Klim) |
| Metadata, numbers, catalogue codes | Geist Mono or Martian Mono | Berkeley Mono |

**Motion** — orientation (view transitions between catalogue → plate), causality (the ring indicator travels when a stage changes; the list re-sorts with a shared-element move), explanation (flagship diagrams only). Native scroll. Reduced-motion + on-site toggle.

---

## 3. Challenging my own recommendation

Here is how "Catalogue Raisonné" could fail even though it looks good on paper:

| Risk | Why it might happen | Mitigation |
|---|---|---|
| **Too intellectual / too quiet for juries** | Editorial + museum aesthetics can look austere; Awwwards weights *Design* 40% and *Creativity* 20% | Invest the "wow" budget in two places only — the cycle lens interaction and one flagship interactive system drawing — and execute them at award level. Type and detail craft carry the rest. |
| **The metaphor gets precious** | "Accession", "provenance", "catalogue raisonné" are art-world words; overused they become affectation | Use the *structure*, not the vocabulary. Visible labels stay plain ("Why it exists", "Status", "Built with"). The concept name is for us, not the visitor. |
| **The cycle looks like a consulting process wheel** | Six-stage circles are a corporate slide cliché | Draw it as a precise instrument (ticks, numerals, hairlines), keep it small, make it *do* something (filter evidence), and never animate it for its own sake. If prototypes still look corporate, demote it to the case-study strip only. |
| **Content burden exposes gaps** | Every work needs evidence for six stages; some projects won't have benchmarks, incidents, or diagrams | Not every stage is mandatory for every work; empty stages are hidden, not faked. Tier the ambition (Tier 1 for all, Tier 2–3 for flagships). |
| **Writing quality is the bottleneck** | The interior is essays; weak or AI-sounding writing undermines the whole concept | Short essays, specific details, your voice. Draft from interview-style prompts (I can help structure questions, but the words must be yours). |
| **Confidential work** | Client/employer systems may not be showable | Generalise diagrams ("a regional logistics client"), get permission, or show independent work only. Never imply ownership of team work you didn't do. |
| **Slow to ship while job hunting** | A rich concept tempts perfectionism | Ship in cycles (see §4). v1 can be live in a few weeks with Tier-1 content. |
| **Mis-categorisation as "front-end/creative dev"** | Visual craft draws attention to the surface | The signature interactions are about *systems* (cycle evidence, architecture drawings), keeping attention on engineering. |

**A sceptic's alternative:** if you want minimum risk and fastest launch, ship **Field Notes (D2) with the product label from D4** as v1 and add the cycle lens later. It scored highest in the ranking and loses little. The synthesis is my recommendation because you asked for an *exceptional* experience, not a safe one, and because it can be built in increments that start out as exactly this safe version.

---

## 4. Delivery strategy: ship in cycles

| Release | Contents | Purpose |
|---|---|---|
| **v1.0 — The Catalogue** | Homepage identity block, catalogue list, plates + Tier-1 case studies for 4–6 works, résumé page, product label, colophon, Open Kitchen basics | Live and usable for applications quickly |
| **v1.1 — The Cycle** | Cycle strip in case studies; cycle lens on the homepage | Signature interaction |
| **v1.2 — The Drawing** | One flagship interactive system drawing (likely IoT or infra) | Award-grade depth where it matters |
| **v1.3+ — Notes** | Essays: e.g. "How I verify AI-assisted code", decision records | Ongoing credibility, SEO |

Each release is visible in the site's changelog. On a brand called *Cyclebyte*, the version history is part of the story.

---

## 5. What I need from you before Phase 2

These decisions are yours; they change what gets built.

1. **Direction choice** — approve the "Catalogue Raisonné" synthesis, choose a single direction from the six, or ask for a variation.
2. **Project inventory** — for each candidate project: name, years, your role, what it does, who uses it, status (live/archived), links, stack, scale numbers you can stand behind, what's confidential, and whether you have screenshots/diagrams. Then pick 4–6 for v1.
3. **Experience figure** — one number (your notes say 8 years; the brief says ~10). It must match your résumé and LinkedIn.
4. **Location & availability wording** — how much to state (e.g. "US citizen · Cebu, Philippines · UTC+8 · overlaps US mornings/evenings"), and what you're open to: full-time remote, contract, freelance clients.
5. **Cyclebyte vs. you** — is Cyclebyte the umbrella brand with your name as author, or primarily your personal name with Cyclebyte as your imprint? This changes the homepage header and domain strategy.
6. **Fonts budget** — free (OFL) only, or willing to license a commercial family (≈ a few hundred US dollars for web licences, varies by foundry)?
7. **Writing** — are you comfortable writing 4–6 short case studies in your own voice? This is the critical path.
8. **Screenshots in a public repo** — the `research/screenshots/` folder contains captures of third-party sites for reference. Fine for private research; for a public repository you may prefer to keep them out of version control.

---

## 6. Research limitations

- Award galleries (Awwwards, CSSDA, SiteInspire) blocked automated browsers; I used Awwwards' published evaluation criteria and visited many of their winners directly instead.
- GitHub API access in this session is limited to your repository; open-source projects were verified through npm registry metadata instead.
- Audience research on *developer* portfolios specifically is thin and mostly practitioner opinion; the strongest evidence is adjacent (resume eye-tracking, general web dwell time, UX portfolio surveys).
- Page weights are floor estimates; library detection is heuristic.
- Browser-support figures for scroll-driven animations and cross-document view transitions come from recent secondary sources and should be re-verified at implementation.
