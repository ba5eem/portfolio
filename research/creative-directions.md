# Creative Directions

**Phase 1 — Cyclebyte portfolio research** · 2026-12-07

Six fundamentally different directions. Each differs in **visual language, navigation concept, storytelling model, and visitor experience** — not just colour and type. All of them obey the non-negotiables from [audience-research.md](audience-research.md): name/role/availability/contact readable as plain HTML in the first 5 seconds, no loaders, no gates, full keyboard and reduced-motion support.

Everything in this document is **[Opinion]** (creative proposals) unless marked **[Finding]**. Palettes were contrast-checked against WCAG 2.x: ratios are given; accents that fail 4.5:1 as text come with a text-safe variant.

Typeface licensing notes: **OFL** = free (SIL Open Font License); **Commercial** = paid licence required. Every direction has a free-only fallback.

---

## Direction 1 — "The Cycle"

> *Cyclebyte, taken literally: engineering is a loop, and the site is that loop.*

**Creative rationale.** The brand name contains the idea. Engineering work is a cycle — *Understand → Design → Build → Ship → Verify → Learn → (Understand)* — and the brief's central message (the difference between generating code and engineering) is exactly that **AI accelerates one arc of the loop; judgement owns the rest**. The homepage is a precise, instrument-like ring diagram. Each stage is a lens that filters evidence across *all* projects: choose "Verify" and every project shows how it was tested, benchmarked, monitored. This shows *how you think* as navigable structure.

**Visual identity.** Precision instrument meets technical drawing. Hairline strokes, a single ring, tick marks like a clock face or a dial; numerals around the circumference. One signal colour marks "where you are in the cycle". Generous negative space. No illustration, no photography on the homepage.

**Typography.**
- Display/UI: **Söhne** (Klim, Commercial) — or free: **Instrument Sans** (OFL).
- Metadata/numerals: **Berkeley Mono** (Commercial) — or free: **Geist Mono** (OFL).
- Long-form: **Source Serif 4** (OFL) for case-study body.

**Palette.**
| Role | Light | Dark |
|---|---|---|
| Ground | `#F5F5F2` | `#0E0F0F` |
| Ink | `#121212` (17.2:1) | `#E8E6E1` (15.4:1) |
| Secondary text | `#62666A` (5.3:1) | `#9A9D9F` (7.0:1) |
| Hairline | `#DADAD5` | `#2A2C2D` |
| Signal (current stage; fills/large text) | `#FF6B35` | `#FF6B35` (6.8:1) |
| Signal, text-safe | `#B5390F` (5.4:1) | — |
| Verified | `#1F7A4D` (4.9:1) | `#4CC38A` (8.7:1) |

**Homepage composition.**
```
┌──────────────────────────────────────────────────────────────┐
│ CYCLEBYTE                              Work  Writing  About   │
│                                                              │
│  [Name]                                  · Understand ·       │
│  Independent software engineer.      Learn ·        · Design  │
│  I design, build, ship and verify   ·      ( ring )      ·    │
│  complete systems.                  Verify ·        · Build   │
│  Available for … · UTC+8 · Email        · Ship ·              │
│                                                              │
│  ── Projects (plain list, always visible) ──                 │
│  01  Project A — outcome                    2024–   live     │
│  02  Project B — outcome                    2022–   maint.   │
└──────────────────────────────────────────────────────────────┘
```
Text column on the left is complete without the ring. The ring is an SVG enhancement on the right (below on mobile).

**Navigation concept.** Two layers: a conventional top nav (Work / Writing / About / Contact) for function, and the **cycle as a conceptual navigator** — selecting a stage re-sorts the project list and surfaces stage-specific evidence ("Verify: 7 test strategies, 3 benchmarks, 2 incident write-ups"). URLs are real (`/cycle/verify`) so stages are shareable and crawlable.

**Motion & interaction philosophy.** Motion only expresses *rotation through the cycle*: when you change stage, the ring's indicator travels along the arc (orientation), and project rows re-order with a shared-element transition (causality). No ambient spinning. Reduced motion: instant state change.

**Project presentation.** Each case study is itself structured by the cycle — a horizontal "lifecycle strip" at the top shows six stages; each stage section contains the evidence for that stage. Visitors can jump straight to the stage they care about (EMs → Design/Ship; CTOs → Verify/Learn).

**Mobile.** The ring becomes a compact dial at the top of the screen (thumb-rotatable, but also a plain segmented control); the cycle strip in case studies becomes sticky tabs.

**References.** [Teenage Engineering](https://teenage.engineering) (instrument precision), [Oxide](https://oxide.computer) (engineering voice), [Lynn Fisher](https://lynnandtonic.com) (versioning as identity), [Ciechanowski](https://ciechanow.ski) (precise diagrams), [nullschool](https://earth.nullschool.net) (visualization as interface).

**Strengths.** Ownable — no one else can be "the cycle" for a brand called Cyclebyte. Encodes the AI-vs-engineering message structurally. Makes all projects comparable across stages. Highly memorable.

**Weaknesses.** Circular navigation is less discoverable than lists. Risk of looking like a consulting-firm "process wheel" diagram if executed without craft. Requires evidence for *every* stage of *every* project, which may expose thin spots. The concept can feel prescriptive ("engineering isn't really a neat loop").

**Complexity.** Medium–High. SVG ring + state + transitions + strong content model. Rough solo estimate: 6–9 weeks excluding writing.

**Differentiation potential.** Very high. Brand-native, concept-led, credible.

---

## Direction 2 — "Field Notes"

> *An engineering journal, edited like a fine publication.*

**Creative rationale.** The best evidence of thinking is writing. This direction is editorial and sophisticated: a typographically superb publication where each project is a long-form case study with **margin notes** (decisions, rejected alternatives, caveats), figures, and an issue-style index. It borrows from Stripe Press, Gwern, Distill and Ink & Switch. It wins experienced engineers and CTOs decisively and can win design juries through typographic excellence.

**Visual identity.** Paper, ink, rules, marginalia. Classic book proportions, a strong baseline grid, hanging punctuation, small caps, old-style figures in prose and tabular figures in data. Figures are drawn in a restrained technical-illustration style. One editorial red for annotations.

**Typography.**
- Display: **Newsreader Display** (OFL) — or commercial upgrade: **Tiempos Headline** (Klim) / **GT Sectra** (Grilli Type).
- Body: **Source Serif 4** (OFL) or **Newsreader Text** (OFL).
- Sans for UI/captions: **Inter** (OFL) set tight in small sizes only.
- Mono: **IBM Plex Mono** (OFL).

**Palette.**
| Role | Light | Dark |
|---|---|---|
| Paper | `#F4F1EA` | `#161513` |
| Ink | `#1B1A17` (15.4:1) | `#E9E4D8` |
| Graphite (secondary) | `#5C574E` (6.4:1) | `#A39D90` |
| Rule | `#D8D2C4` | `#34312B` |
| Editor's red (annotations) | `#B3261E` (5.8:1) | `#E5735F` |
| Margin blue (links/notes) | `#3D5A6C` (6.5:1) | `#8FB1C4` |

**Homepage composition.**
```
┌──────────────────────────────────────────────────────────────┐
│ CYCLEBYTE · FIELD NOTES                    No. 07 · Dec 2026 │
│ ════════════════════════════════════════════════════════════ │
│  [Name]                          │  Independent software     │
│  writes software and writes      │  engineer · US citizen ·  │
│  about how it was made.          │  Cebu (UTC+8) · Available │
│ ──────────────────────────────── │  Email · Résumé           │
│  CONTENTS                                                    │
│  I.   Project A ............ a sensor network that ... p.1   │
│  II.  Project B ............ visualizing ...         p.2     │
│  III. Notes on verifying AI-written code ..........  p.3     │
└──────────────────────────────────────────────────────────────┘
```

**Navigation concept.** A table of contents (like Lynn Fisher's) as the primary navigation, with chapters numbered; inside articles, a sticky outline and sidenotes. "Previous/next chapter" at the end of each piece.

**Motion & interaction.** Almost none. Sidenotes highlight their anchor on hover/focus; figures are interactive only where they explain (Ciechanowski-style sliders). Page transitions: a quiet cross-fade with the title as shared element.

**Project presentation.** The full case-study anatomy from [design-research.md §5](design-research.md#5-project-storytelling-research), written as an essay: motivation, constraints, system drawing, decisions with margin notes ("Why not Kafka? — see note 3"), what failed, verification, AI usage note, evolution.

**Mobile.** Sidenotes collapse into tap-to-expand inline notes; the TOC is ideal on phones. Exceptional reading experience.

**References.** [Stripe Press](https://stripe.press), [Gwern](https://gwern.net), [Distill](https://distill.pub), [Ink & Switch](https://www.inkandswitch.com), [Lynn Fisher](https://lynnandtonic.com), [Craig Mod](https://craigmod.com).

**Strengths.** Maximum credibility with engineers/CTOs. Extremely fast and accessible. Timeless. Excellent SEO. Cheap to extend.

**Weaknesses.** Recruiters may find it text-heavy (mitigated by the surface block). Less "wow" for juries unless typography and figures are world-class. Depends heavily on your writing — which must be your own voice. Risk of looking like a blog.

**Complexity.** Low–Medium. Rough solo estimate: 4–6 weeks excluding writing (writing is the real cost).

**Differentiation potential.** Medium–High. Editorial dev sites exist, but almost none use marginalia and decision notes this deliberately.

---

## Direction 3 — "System Atlas"

> *Your body of work as one explorable map of systems.*

**Creative rationale.** Your work spans IoT, backend, infrastructure, mobile, data visualization — systems that connect. The homepage is a **zoomable atlas**: at the furthest zoom, each project is a labelled "territory"; zooming in (semantic zoom, not just scaling) reveals its architecture — devices, services, queues, databases, clients — and at the closest zoom, individual decisions annotated on components. Like a city map crossed with an architectural drawing set (BIG's plan-section-detail; nullschool's data-as-interface).

**Visual identity.** Drafting vellum, graphite linework, a measured grid, cartographic labels in small caps, redline annotations. Components are drawn with a consistent symbol library (like a map legend). Feels like an engineering drawing, *not* a blueprint-blue cliché.

**Typography.**
- Labels & UI: **IBM Plex Sans Condensed** (OFL) — commercial alternative: **GT America Condensed** (Grilli Type).
- Annotations/metrics: **IBM Plex Mono** (OFL) or **GT America Mono** (Commercial).
- Long-form: **IBM Plex Serif** (OFL).

**Palette.**
| Role | Value |
|---|---|
| Vellum (ground) | `#ECEAE4` |
| Graphite (primary line/text) | `#23262A` (12.6:1) |
| Pencil (secondary) | `#5E6368` (5.0:1) |
| Grid | `#D9D6CE` |
| Redline (annotations; fills/large) | `#C8431F` — text-safe `#A8361A` (5.4:1) |
| Cobalt (links/selection) | `#2B59C3` (5.3:1) |

**Homepage composition.** A full-viewport map *beside* (desktop) or *below* (mobile) an HTML intro panel. A legend and a project list mirror everything on the map for keyboard and screen-reader users.
```
┌───────────────┬──────────────────────────────────────────────┐
│ [Name]        │   ┌─────┐        ╭──────────╮                │
│ Engineer of   │   │ IoT │───────▶│ Ingest   │──▶ (DB)         │
│ connected     │   └─────┘        ╰──────────╯     │           │
│ systems.      │      Project A                    ▼           │
│               │                          [ Dashboard ]        │
│ Projects  ▸   │  Project B ·····  Project C ·····              │
│ Legend    ▸   │                                 [−][+] ⌂      │
│ Contact       │                                               │
└───────────────┴──────────────────────────────────────────────┘
```

**Navigation concept.** Spatial: pan/zoom with mouse, trackpad, touch and keyboard (+/−, arrows, Tab through nodes). Every territory has a URL; a "list view" toggle shows the same content as a document.

**Motion & interaction.** Camera moves (zoom/pan) for orientation; data-flow animation along edges only when a node is selected (explanation). Reduced motion: instant jumps, static flows with arrows.

**Project presentation.** The project *is* its architecture. Clicking a component opens a side panel: responsibility, technology, why chosen, failure modes, metrics. A "read the full case study" link leads to a long-form page.

**Mobile.** The weak point. Pinch-zoom maps on phones conflict with page scroll. Mobile would default to the list/document view with per-project, small, non-scrolling diagrams.

**References.** [nullschool](https://earth.nullschool.net), [Windy](https://www.windy.com), [tldraw](https://tldraw.dev) (canvas UX), [BIG](https://big.dk) (drawing sets), [Oxide](https://oxide.computer), [NASA Eyes](https://science.nasa.gov/eyes/).

**Strengths.** Shows systems thinking literally — the strongest possible demonstration for backend/IoT/infra. Highly distinctive. Satisfying for engineers to explore.

**Weaknesses.** Canvas navigation is a usability and accessibility minefield. Hard on mobile. Architecture diagrams for proprietary client work may be confidential. Maps can become spaghetti. Heavy maintenance for each new project.

**Complexity.** High–Very High. Rough solo estimate: 10–14 weeks.

**Differentiation potential.** Very high, but the risk of a confusing first impression is also high.

---

## Direction 4 — "The Catalogue"

> *Every project is an object, numbered, specified and labelled — like a museum collection crossed with an industrial-design catalogue.*

**Creative rationale.** Cyclebyte is a maker brand with a strong product philosophy. Museums give every object an **accession record** (number, date, materials, dimensions, provenance); industrial designers (Teenage Engineering, Braun) give products numbers and spec plates; food has nutrition labels. This direction gives every project a **catalogue plate** (`CB-001`) and every Cyclebyte app a **product label** that states the philosophy as fact: *Price: free · Ads: none · Subscriptions: none · In-app purchases: none · Personal data collected: none*. The label is honest, verifiable, and memorable — and turns your values into a design system.

**Visual identity.** Industrial and museological. Plates with rules and fields; precise object photography or clean device renders on neutral grounds; an aluminium-grey, black, and white palette with one safety-orange signal. Each project gets a **glyph** (BIG-style pictogram) and an accent drawn from its domain.

**Typography.**
- Display & UI: **Archivo** (OFL, variable width — use expanded for plates, condensed for labels) — commercial alternative: **Neue Haas Grotesk** / **Helvetica Now**.
- Spec fields & numerals: **Martian Mono** (OFL) — commercial alternative: **Berkeley Mono**.
- Long-form: **Source Serif 4** (OFL).

**Palette.**
| Role | Value |
|---|---|
| Shell (ground) | `#EDEDEA` |
| Black (text, plates) | `#111111` (16.1:1) |
| Steel (secondary text) | `#5F6163` (5.3:1) |
| Aluminium (rules, frames; non-text) | `#B9BBBD` |
| Label white | `#FFFFFF` |
| Safety orange (fills only; black text on it 6.6:1; **never white text — 2.9:1 fails**) | `#FF6A13` |
| Orange, text-safe | `#A84300` (5.2:1) |

**Homepage composition.**
```
┌──────────────────────────────────────────────────────────────┐
│ CYCLEBYTE  — a catalogue of software by [Name]     Index ▾   │
│                                                              │
│  [Name] — independent software engineer.                     │
│  Web · Backend · Infrastructure · Mobile · IoT · Data viz    │
│  Available · UTC+8 · Email · Résumé                          │
│                                                              │
│ ┌──────────────┐ ┌──────────────┐ ┌──────────────┐           │
│ │ CB-001  ◐    │ │ CB-002  ⌁    │ │ CB-003  ▦    │           │
│ │ [object]     │ │ [object]     │ │ [object]     │           │
│ │ Name         │ │ Name         │ │ Name         │           │
│ │ 2023– · live │ │ 2021– · iOS  │ │ 2019–22 · ar.│           │
│ └──────────────┘ └──────────────┘ └──────────────┘           │
│ ┌── PRODUCT LABEL ─────────────┐                             │
│ │ Price: free  Ads: none  Data collected: none │             │
│ └──────────────────────────────┘                             │
└──────────────────────────────────────────────────────────────┘
```
(Not a bento grid: a strict museum-catalogue grid with equal plates and metadata, where the order is chronological.)

**Navigation concept.** The **index** — sortable/filterable by domain, year, status, stack — like a collection database. Each object has a permanent catalogue number and URL (`/cb-004`).

**Motion & interaction.** Objects rotate or reveal an exploded view on hover/focus (only where a 3D/device render exists); plates flip to show the spec sheet. Restrained, tactile, purposeful. Reduced motion: static images and immediate flips.

**Project presentation.** Each case study opens with the full **accession record** (number, dates, role, medium/stack, dimensions/scale, provenance/why, condition/status), then the field-notes-style story. Apps carry the product label. Infrastructure/backend projects get "objects" too: a rendered system diagram as the object.

**Mobile.** Very good: plates stack as cards; the index becomes a filterable list. Labels are naturally narrow.

**References.** [Teenage Engineering](https://teenage.engineering), [Cooper Hewitt](https://www.cooperhewitt.org), [BIG](https://big.dk), [Stripe Press](https://stripe.press), [Nothing](https://nothing.tech), [Panic](https://panic.com), [Polestar](https://www.polestar.com/us/).

**Strengths.** The product label is a genuinely new, verifiable, memorable device that *is* your philosophy. Strong per-project identity in a strict system. Equally good for recruiters (scannable index) and peers (spec depth). Fits an independent product studio.

**Weaknesses.** Backend/infra work isn't object-shaped — rendering systems as "objects" can feel forced. Quality depends on good object imagery (device renders, glyph design). Risk of drifting into product-marketing tone.

**Complexity.** Medium. Rough solo estimate: 5–7 weeks excluding writing and glyph/illustration work.

**Differentiation potential.** High.

---

## Direction 5 — "Signal Path"

> *Cinematic: follow one byte through everything you build.*

**Creative rationale.** A single continuous, scroll-driven narrative: a signal is born in an IoT sensor, travels over the network, lands in a backend, is stored, transformed, visualized on a dashboard, and arrives on a phone. Each leg of the journey is a chapter showing a real project. The metaphor connects every domain you work in into one story — the full stack as a journey.

**Visual identity.** Dark, cinematic, with one luminous signal (a point or pulse) whose glow *means* "the data". Environments are abstract — wireframe hardware, network topologies, data structures — rendered in WebGL with careful lighting. Large chapter titles.

**Typography.**
- Chapter display: **Fraunces** (OFL, variable optical size) — commercial alternative: **Saol Display**.
- UI/body: **Inter Display / Inter** (OFL).
- Data labels: **JetBrains Mono** (OFL).

**Palette.**
| Role | Value |
|---|---|
| Void | `#07080A` |
| Haze (surfaces) | `#12151A` |
| Text | `#EDEFF2` (17.4:1) |
| Muted | `#8B93A1` (6.5:1) |
| Signal amber (the data — the only glow) | `#FFB547` (11.4:1) |
| Data blue (secondary series) | `#6FA8FF` (8.3:1) |

**Homepage composition.** Intro text in HTML over a dark field; scrolling begins the journey: Chapter 1 *Sense* → 2 *Transmit* → 3 *Ingest* → 4 *Store* → 5 *Understand* (visualization) → 6 *Deliver* (mobile) → 7 *Verify*. A persistent chapter rail shows progress and lets visitors jump.

**Navigation concept.** Linear narrative + chapter rail + an "index" overlay listing all projects for direct access.

**Motion & interaction.** Scroll-scrubbed camera and signal path (explanation of data flow). Risk of scroll-jacking — must use native scroll with scroll-linked animation, never hijacked scroll.

**Project presentation.** Each chapter features one project with a short caption and a link to its full case study (which drops out of the cinematic mode into a normal page).

**Mobile.** Hard. Scroll-scrubbed WebGL on mid-range Android devices risks jank, battery drain, and heat; requires a simplified 2D or video fallback.

**References.** [Apple AirPods Pro](https://www.apple.com/airpods-pro/) (scroll pacing), [Lusion](https://lusion.co), [Active Theory](https://activetheory.net) (could not verify — blocked headless browsers), [Rimac](https://www.rimac-automobili.com), [NASA Eyes](https://science.nasa.gov/eyes/).

**Strengths.** Maximum award potential and memorability. A unifying story across very different domains.

**Weaknesses.** Linear storytelling forces visitors through your order — recruiters and EMs hate that. Heavy, fragile, expensive; scroll-linked cinema is a well-worn award trope; glow aesthetic sits close to the banned "random glowing elements". Updating it when you add a project means re-choreographing a film. Shows *visual* skill more than systems judgement.

**Complexity.** Very High. Rough solo estimate: 12–16 weeks, plus 3D asset creation.

**Differentiation potential.** Medium (genre is crowded at the top end) — very high spectacle, moderate distinctiveness.

---

## Direction 6 — "The Index"

> *Minimalist, exceptionally polished: one page, perfect type, every detail considered.*

**Creative rationale.** Restraint as confidence. A single, extraordinarily well-set page — name, one paragraph, a list of projects, writing, contact — where the craft lives in details: optical alignment, hover previews, view transitions into case studies, impeccable dark mode, perfect focus states, tiny size. Inspired by Rauno, Paco, Emil Kowalski, rsms, Lee Robinson.

**Visual identity.** White (or near-black) ground, one typeface family at 2–3 sizes, a single link colour, hairlines. Image previews appear only on hover/focus.

**Typography.**
- Everything: **Inter** with stylistic sets (OFL) — or, more distinctive, **Untitled Sans + Untitled Serif** (Klim, Commercial). Italic serif accent: **Newsreader Italic** (OFL).

**Palette.**
| Role | Light | Dark |
|---|---|---|
| Ground | `#FFFFFF` | `#0A0A0A` |
| Text | `#111111` (18.9:1) | `#EDEDED` (16.9:1) |
| Muted | `#6B6B6B` (5.3:1) | `#8F8F8F` (6.1:1) |
| Hairline | `#E6E6E6` | `#222222` |
| Link | `#0050E6` (6.4:1) | `#5C9BFF` (7.2:1) |

**Homepage composition.** A single column ~600 px wide: name, a paragraph, then sections *Building / Projects / Writing / Elsewhere* as plain lists with years. Hovering a project shows a small preview floating beside the cursor (with a keyboard-focus equivalent).

**Navigation concept.** None beyond the page itself; case studies open with a view transition and a back link.

**Motion & interaction.** Micro-interactions only: hover previews, link underlines, view transitions. Reduced motion: none.

**Project presentation.** Plain, beautifully typeset case-study pages.

**Mobile.** Excellent — the design is essentially mobile-first.

**References.** [rauno.me](https://rauno.me), [paco.me](https://paco.me), [emilkowal.ski](https://emilkowal.ski), [rsms.me](https://rsms.me), [leerob.com](https://leerob.com).

**Strengths.** Fastest to build, fastest to load, hardest to get wrong, ages well. Signals taste.

**Weaknesses.** **Lowest differentiation** — this is now a recognisable genre among design engineers. Doesn't express systems/backend/IoT breadth or the Cyclebyte brand. Unlikely to win awards. Works best when the work is already famous (rsms).

**Complexity.** Low. Rough solo estimate: 3–4 weeks.

**Differentiation potential.** Low–Medium.

---

## Cross-cutting layer (applies to any direction): "Open Kitchen"

Not a direction on its own, but a layer worth adding to whichever direction wins: the site openly exposes its own engineering — public source, a performance budget and current Lighthouse/Web Vitals figures, a changelog of the site's versions (v1, v2… à la Lynn Fisher), an architecture note for the site itself, and the accessibility statement. For engineers, this turns the site into a verifiable work sample. It is the cheapest high-credibility device available. Caveat: live metrics must be real — never hard-coded.

---

## Ranking

Scored 1–5 on the six requested criteria. Because the brief demands success with *both* juries and engineers, I also give a weighted total where **professional credibility and usability count 1.5×** (they are failure conditions for the hiring audience); the others count 1×.

| Rank | Direction | Originality | Credibility | Memorability | Usability | Visual quality | Feasibility | Raw /30 | Weighted /35 |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **2 · Field Notes** | 3 | 5 | 3 | 5 | 4 | 5 | 25 | **30.0** |
| 2 | **4 · The Catalogue** | 4 | 4 | 4 | 4 | 5 | 4 | 25 | **29.0** |
| 3 | **1 · The Cycle** | 5 | 4 | 5 | 3 | 4 | 3 | 24 | **27.5** |
| 4 | 6 · The Index | 2 | 4 | 2 | 5 | 4 | 5 | 22 | 26.5 |
| 5 | 3 · System Atlas | 4 | 5 | 4 | 2 | 4 | 2 | 21 | 24.5 |
| 6 | 5 · Signal Path | 4 | 2 | 5 | 2 | 5 | 1 | 19 | 21.0 |

**Reading the ranking honestly.** The scores reward safety: Field Notes wins because it cannot fail badly, not because it is the most exciting. The Cycle has the highest originality and memorability but loses points for usability and feasibility risk. The ranking alone would produce a good, credible site — **not the exceptional one you asked for.** That is why [recommendations.md](recommendations.md) proposes a deliberate synthesis rather than simply taking #1.

---

## Challenging each direction — how it could fail even if it looks impressive

| Direction | Most likely failure mode |
|---|---|
| The Cycle | Becomes a corporate "process wheel" — the kind of diagram on every consultancy's slide deck. If the stages don't contain *real, specific evidence*, the ring is decoration and engineers will see through it. Circular navigation may confuse first-time visitors. |
| Field Notes | Looks like a beautiful blog no one reads. If writing quality is uneven — or sounds AI-generated — it backfires harder than any other direction, because writing is the whole show. Juries may find it too quiet. |
| System Atlas | First-time visitors don't know what to do with a canvas; recruiters bounce. Diagrams of confidential client systems can't be shown. Keyboard/screen-reader parity is very hard to achieve truthfully. |
| The Catalogue | Turns into product marketing; backend/infra projects shoe-horned into "objects" feel fake; the grid could slide toward the bento cliché if plates vary in size. The product label could read as a gimmick if repeated without substance. |
| Signal Path | Scroll-cinema fatigue: visitors have seen this at every agency; the glow aesthetic edges into "random glowing elements"; janks on phones; forces a linear path on people who want to skim; emphasises visual craft over engineering judgement — the wrong signal for your goals. |
| The Index | Polished anonymity: excellent and forgettable. It doesn't say "Cyclebyte", doesn't show systems breadth, and looks like a dozen design-engineer sites. |
