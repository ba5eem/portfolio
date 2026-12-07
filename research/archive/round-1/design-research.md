# Design Research — Synthesis

**Phase 1 — Cyclebyte portfolio research** · 2026-12-07

This document distils patterns from the 70 verified sites in [reference-websites.md](reference-websites.md) and the measured data in [`../../data/crawl-results.json`](../../data/crawl-results.json). Labels: **[Finding]** (observed/measured or sourced) and **[Opinion]** (creative judgement).

---

## 1. Ten patterns that separate exceptional sites from good ones

### 1.1 One governing idea, executed completely
**[Finding]** The most memorable sites each commit to a single metaphor: Bruno Simon (a drivable world), Teenage Engineering (objects in a catalogue), Lynn Fisher (a versioned book), Stripe Press (books as physical objects), nullschool (the planet as interface).
**[Opinion]** Mediocre sites accumulate effects; exceptional ones subtract until one idea remains. For Cyclebyte the name itself offers a governing idea — **cycles** (iteration, lifecycle, feedback loops, clock cycles). That is examined in [creative-directions.md](creative-directions.md).

### 1.2 Interaction that *explains* outranks interaction that *decorates*
**[Finding]** Ciechanowski, samwho, Nicky Case, Distill, and The Pudding are cited for years because their interactivity teaches. Studio sites rotate hero effects every redesign.
**[Opinion]** For an audience of engineers, interactive explanation is the single highest-credibility visual device available — it can't be faked or generated wholesale.

### 1.3 Typography carries identity more cheaply than anything else
**[Finding]** Nothing (dot-matrix NType82), Teenage Engineering (te-20), Cooper Hewitt (its own typeface), Snøhetta (Dovre), Porsche (Porsche Next), Polestar (Polestar Unica) all use a proprietary face as their primary brand asset. Among individuals, Wattenberger (Parclo), Lynn Fisher (Sydonia), and Stripe Press (Cardinal Fruit / Ivar) are recognisable from type alone.
**[Finding]** The most common faces among the 70 verified sites: **Inter on 16 sites** (by far the most common), then Geist/Geist Mono (5), Helvetica variants (5), Söhne (3), Suisse (2) — the "neutral grotesk" default.
**[Opinion]** Defaulting to Inter is now an anonymity choice. A distinctive *pairing* (not necessarily a custom face) is the most cost-effective identity lever we have.

### 1.4 Restraint in colour; one signal colour with a job
**[Finding]** Rauno (one acid yellow), darkroom (one red), Oxide (one hardware green), Ciechanowski (one blue band), Teenage Engineering (white objects), Polestar/BIG/Snøhetta (near-monochrome). Gradients appear mainly on SaaS sites (Stripe's is a signature others imitate; Raycast, Railway).
**[Opinion]** One accent colour that *means something* (e.g. "this is live", "this is verified", "this is the current stage") beats a palette.

### 1.5 Speed is a design property
**[Finding]** Independent developer portfolios: median ~470 KB, ~1.5 s load. Award studios: median ~10 MB, ~2.7 s, with frequent loaders. Several of the most admired individual sites are tiny: Rauno 51 KB, Lee Robinson 54 KB, Robb Owen 49 KB, samwho 121 KB, nullschool's WebGL globe 752 KB.
**[Opinion]** "Weightless" is a premium feel in itself. A WebGL-rich site under ~1 MB initial would be a technical statement.

### 1.6 Specific language beats aspirational language
**[Finding]** Tailscale: "Maybe don't put it on the public internet." Oxide: "On-prem that feels like the public cloud." Snøhetta leads with a full descriptive sentence. Antfu lists "Creator of / Core team of / Maintaining" with real project names.
**[Opinion]** Specificity is the anti-AI-slop device. A sentence only *you* could write is worth more than any visual effect.

### 1.7 Per-item identity inside a strict system
**[Finding]** BIG gives each project a pictogram. Stripe Press gives each book bespoke cover art and colour within a constant frame. The Pudding numbers each story and gives each its own palette. Teenage Engineering numbers products.
**[Opinion]** This directly answers the brief's request that each project has its own identity while staying cohesive. Pattern: **constant frame (grid, type, metadata) + variable "cover" (glyph, colour, motif)**.

### 1.8 Navigation as a map of meaning, not a menu
**[Finding]** Lynn Fisher's book TOC; Teenage Engineering's icon row; Ciechanowski's two links; nullschool's single word. Many studios hide nav behind "Menu".
**[Opinion]** The best navigation structures *tell you how the person thinks*. A conventional "Work / About / Contact" menu is fine for function; the distinctive layer can be a second, conceptual navigation (e.g., browse by engineering stage).

### 1.9 Versioning and process made visible
**[Finding]** Lynn Fisher's v.XIX; Distill's peer review; Oxide's public RFDs; Wattenberger's "this site is WIP" badge; Ink & Switch's research notes.
**[Opinion]** For a brand called *Cyclebyte*, showing iteration (versions, changelog, design evolution, failed approaches) is on-brand *and* is the strongest anti-AI signal.

### 1.10 Accessibility and the visitor's control
**[Finding]** Josh Comeau offers a sound toggle and respects reduced motion; Gwern has reader mode and dark mode controls; 11 of 21 indie portfolios had detectable reduced-motion rules vs 4 of 12 award studios.
**[Opinion]** Giving visitors control (motion, theme, density) is itself a craft signal to engineers.

---

## 2. Cross-industry lessons

| Industry | Exemplars | Transferable lesson [Opinion] | Trap |
|---|---|---|---|
| Architecture | BIG, Snøhetta, ZHA | Projects as *buildings*: plan, section, elevation, site context. Architects present the **drawing set**, not just the photo. Engineering case studies can do the same: context diagram → architecture → detail. Per-project pictograms (BIG). | Tiny type, image collages, legal gates |
| Automotive | Polestar, Porsche, Rivian, Rimac | Engineering storytelling ("how the battery is cooled") + exploded views + spec sheets. Polestar's grid discipline. | Consent walls, 6–30 MB pages, loaders |
| Industrial / consumer hardware | Teenage Engineering, Nothing, Apple | Products as *objects* with numbers, specs, materials; one typeface as brand; pacing of one idea per screen. | Cryptic nav; needs pro photography/video |
| Luxury | Hermès (blocked), Aesop (blocked) | Known for slowness-as-luxury, generous whitespace, editorial tone. | Both blocked automated visitors — luxury sites prioritise exclusivity over accessibility, the opposite of our needs |
| Museums | Cooper Hewitt, Rijksmuseum | Collection metadata as design (accession numbers, dates, materials, provenance). Cooper Hewitt open-sourced its typeface. Wall-label typography. | Institutional heaviness |
| Scientific visualization | nullschool, Windy, NASA Eyes, Our World in Data, Distill | Data as the interface; every chart sourced and reproducible; real-time data as a living element. | Dense controls, abandonment (Distill on hiatus since 2021) |
| Publishing | Stripe Press, The Pudding, Gwern | Long-form typographic craft, sidenotes, issue numbering, bespoke art direction per story. | Density for skimmers |

**[Opinion] The museum "accession record" and the architectural "drawing set" are the two most under-used metaphors in developer portfolios** and map naturally onto engineering case studies: every project gets a catalogue number, dates, materials (stack), dimensions (scale metrics), provenance (why it exists), and a drawing set (context → architecture → detail).

---

## 3. Typography observations

**[Finding]** From computed styles across 70 sites:
- **Neutral grotesks dominate tech**: Inter, Geist, Söhne, Suisse, Helvetica Now, Neue Haas Unica, Aeonik.
- **Serif display is the differentiator among individuals**: Parclo, Sydonia, Newsreader (Paco), Iowan Old Style (Lee Robinson, samwho), Cardinal Fruit / Ivar (Stripe Press), GT Sectra (Dogstudio), Saol (Unseen), Clarendon (Hello Monday).
- **Monospace as metadata, not body**: Berkeley Mono (Linear), GT America Mono (Oxide), Geist Mono, Suisse Mono, Departure Mono (Maxime Heckel), Atlas Typewriter (Pudding). PlanetScale is the outlier using mono for everything.
- **Scale extremes**: darkroom 251 px, Lusion 144 px, Stripe Press 137 px, Locomotive 115 px vs BIG 18 px, Paco 17 px, Emil 16 px. Both extremes can be excellent; the middle (32–56 px) is where generic sites cluster.

**[Opinion]** The pairing that best expresses "curious, precise, independent engineer" is **a characterful serif or a distinctive grotesk for voice + a technical mono for metadata/evidence**, with body text optimised for long reading. Specific pairings are proposed per direction in [creative-directions.md](creative-directions.md).

---

## 4. Motion observations

**[Finding]**
- WebGL was running on 20 of 70 verified sites; 10 of 12 studios.
- Lenis smooth-scroll detected on Locomotive, BIG, ZHA, Nothing, 14islands, Hello Monday.
- Barba/page transitions: Stripe Press, NASA.
- Explicit gates: Unseen ("Enter"), ZHA (disclaimer), loaders on Lusion, Igloo, Resn, Obys, Rimac.

**[Opinion] Motion taxonomy for this project** — every animation must fit one of these purposes or be cut:
1. **Orientation** — where am I, where did I come from (page transitions, shared-element morphs).
2. **Causality** — what did my action do (state changes, feedback).
3. **Explanation** — showing how a system behaves over time (packets moving, a deploy pipeline running, data flowing).
4. **Attention** — a single, rare cue that something is live or important.
Ambient decoration (floating blobs, particle fields, perpetual marquee) has no purpose and is excluded.

Smooth-scroll libraries alter native scrolling physics; many engineers find them irritating and they can conflict with assistive tech. **[Opinion] Default: native scroll.**

---

## 5. Project storytelling research

How exceptional practitioners present work beyond "screenshot + badges":

| Technique | Where seen | What it demonstrates | Applicability to your projects [Opinion] |
|---|---|---|---|
| **Interactive explainer** | Ciechanowski, samwho, Nicky Case, Josh Comeau | Deep understanding; teaching ability | Excellent for IoT data flow, backend concepts, data viz. Expensive — reserve for 1–2 flagships. |
| **Architecture visualization** | Oxide (hardware), Ink & Switch (diagrams), infra blogs | Systems thinking | Core for infra/backend/IoT work. Can be interactive (hover a node → see its responsibility, failure mode, cost). |
| **Decision records / RFDs** | Oxide's public RFDs | Reasoning, trade-offs, ability to challenge | High value, low production cost. Strongest anti-"AI generated" signal. |
| **Failed approaches** | Ink & Switch research notes, engineering blogs | Honesty, learning, verification | "What didn't work" section per case study. Engineers trust this enormously. |
| **Before/after** | Product redesigns; Lynn Fisher's version archive | Judgement, iteration | Draggable comparison for UI evolution or performance profiles. |
| **Performance benchmarks** | Engineering blogs, Distill-style figures | Rigor | Charts *with methodology*. Never a bare number. |
| **Design evolution / version history** | Lynn Fisher (v.XIX), Wattenberger (WIP badge) | Iteration — directly "Cyclebyte" | A timeline of versions per project; the site itself versioned. |
| **Product philosophy** | Panic, Teenage Engineering, Ink & Switch (local-first) | Values, independence | Your "free / no ads / no subscriptions / no IAP / no data collection" stance as a recurring **product label**. |
| **Development history / logbook** | Gwern changelogs, Distill | Sustained effort | Dated entries; commit-derived timelines. |
| **Live embedded product** | tldraw (live editor in hero), nullschool | Real, working software | Embed the actual app (or a slice) where possible — the ultimate proof. |
| **Origin story / motivation** | Craig Mod, Panic | Curiosity, why it exists | One paragraph per project: "Why this exists." |
| **Per-project identity** | Stripe Press covers, Pudding stories, BIG pictograms | Cohesive diversity | Each project gets a glyph, accent colour, and a signature visualization drawn from its own domain. |

### A recommended case-study anatomy [Opinion]

A consistent skeleton lets visitors skim *any* project in the same way while each project's "cover" differs:

1. **Plate** — project glyph, name, one-line outcome, catalogue number, dates, status (live / maintained / archived), role.
2. **Why it exists** — the motivation, in two or three sentences.
3. **Constraints** — users, budget, devices, offline, privacy, scale.
4. **The system** — architecture drawing (interactive where useful).
5. **Decisions** — 2–4 key choices: options, choice, trade-off, outcome.
6. **What went wrong** — failed approaches and what they taught.
7. **Verification** — how you know it works: tests, benchmarks, monitoring, field results.
8. **AI usage note** — where AI tools helped, where they were wrong, what was verified by hand. *(Optional per project; honest.)*
9. **Evolution** — versions over time.
10. **Artifacts** — live link, store link, source, write-ups.

The **Plate + Why + System + Verification** quartet is the 60-second path; the rest is depth.

---

## 6. What the research says to avoid

Directly observed in the crawl, and matching the brief's banned list:
- Loaders and entry gates (Lusion, Igloo, Resn, Obys, Rimac, Unseen).
- Weight without purpose (Wattenberger 75 MB of video; ZHA ~39 MB; Readymag ~29 MB).
- Horizontal overflow on phones (Rauno, Porsche, Readymag, Explorables).
- Cookie/consent walls — **we need none if we collect no data**, which is itself a statement consistent with your product philosophy.
- Glow and gradient as filler (Raycast streaks, SaaS gradients).
- Clone layouts (Brittany Chiang v4 derivatives; shadcn templates).
- Game-ification of navigation that hides information (the Bruno Simon genre, when imitated).
