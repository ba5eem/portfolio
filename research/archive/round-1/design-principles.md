# Design Principles

**Phase 1 — Cyclebyte portfolio research** · 2026-12-07

These principles are **[Opinion]**: rules I propose for the project, derived from the findings in [audience-research.md](audience-research.md), [design-research.md](design-research.md) and [competitive-analysis.md](competitive-analysis.md). Each principle has a **test** so it can be checked in Phase 2 instead of argued about.

---

## The twelve principles

### 1. Content is never behind the experience
The name, positioning, role, availability, location/time zone, contact, and résumé are readable as plain HTML in the first paint, on any device, with JavaScript disabled.
**Test:** Load the homepage with JS off on a 390 px viewport — all 5-second and 15-second information is visible. No loader, no "Enter" button, no gate, ever.

### 2. Every effect carries information
Motion and interactivity exist only for orientation, causality, explanation, or one rare attention cue.
**Test:** For each animation, write one sentence answering "what does this tell the visitor?". If the answer is "it looks nice", cut it.

### 3. Show the thinking, not just the thing
Every project shows motivation, constraints, decisions with trade-offs, what failed, and how it was verified.
**Test:** Each case study has a Decisions section and a Verification section with at least one concrete artifact (diagram, benchmark, test strategy, incident note).

### 4. Proof over claims
No adjective without evidence. "Scalable" requires a number with context; "tested" requires a strategy; "secure" requires a threat model or a specific measure.
**Test:** Search the copy for unsupported superlatives ("passionate", "cutting-edge", "seamless", "robust", "blazing"); each surviving one links to evidence.

### 5. Never fabricate
No fake statistics, testimonials, client logos, metrics, years of experience, or capabilities. Missing evidence stays missing.
**Test:** Every number on the site can be traced to a source you could show an interviewer. Years of experience is one consistent figure across site, résumé, and LinkedIn.

### 6. Constant frame, variable cover
One strict system (grid, type, metadata, case-study anatomy) — and inside it, each project's own glyph, accent colour, and signature visualization from its domain.
**Test:** Hide project names: can you still tell projects apart? Hide the site chrome: can you still tell it's Cyclebyte?

### 7. Fast is a feature
The site is a work sample; engineers will open DevTools.
**Test:** Meet the performance budget in [technical-research.md §5](technical-research.md#5-performance-research) on a mid-range Android device over throttled 4G; Core Web Vitals "good" with wide margin.

### 8. Accessible by construction
WCAG 2.2 AA minimum; reduced motion respected (plus an on-site toggle); every visualization has a text/table equivalent; full keyboard operation.
**Test:** axe clean; keyboard-only walkthrough; VoiceOver + TalkBack walkthroughs; reduced-motion walkthrough; 200% zoom without loss.

### 9. Native behaviour is sacred
Native scroll, working back button, real URLs, selectable text, standard link behaviour (middle-click, copy link), no custom cursor replacing the system cursor.
**Test:** Every view has a shareable URL; history works; no scroll hijacking; Cmd/Ctrl-click opens new tabs.

### 10. Specific voice, human authorship
Copy is written in your voice, with sentences only you could write. No generic marketing language and no AI-generated prose.
**Test:** Read each paragraph and ask "could this appear on anyone else's site?". If yes, rewrite it with a specific detail.

### 11. Values shown, not just stated
The product philosophy (free, no ads, no subscriptions, no in-app purchases, no personal data collection) is demonstrated by the site itself: no trackers, no cookie banner, no third-party requests.
**Test:** Network tab shows zero third-party requests; no consent banner is needed; a privacy note explains exactly what (if anything) is measured.

### 12. Built to iterate
The site is versioned and cheap to extend. Adding a project is writing, not re-engineering. Ambition is tiered (Tier 1 every project; Tier 2 interactive; Tier 3 bespoke explainer for flagships only).
**Test:** A new Tier-1 project can be added in an evening by adding content files only.

---

## Visual standards

| Area | Standard |
|---|---|
| Colour | Neutral ground + ink + one signal colour with a defined meaning. Per-project accents generated from one system (e.g. OKLCH hue rotation at fixed lightness/chroma). Text contrast ≥ 4.5:1. |
| Type | Maximum three families: a voice face (serif or distinctive grotesk), a reading face, a mono for metadata/evidence. Real small caps, tabular figures in data, old-style figures in prose where the face supports it. |
| Layout | A visible, consistent grid. Asymmetry by intent. No card soup. Equal-weight plates where items are peers. |
| Imagery | Real screenshots, device captures, diagrams and data from your projects. No stock photography, no AI-generated imagery presented as your work. |
| Diagrams | One symbol library across the whole site (a legend for services, devices, stores, queues, clients). |
| Iconography | Project glyphs designed as a family; system icons minimal and consistent. |
| Motion | Durations short (≈150–400 ms for UI, longer only for explanatory sequences); easing consistent; nothing loops indefinitely without a pause control. |

---

## The banned list (from the brief), with the reason

| Banned | Why [Opinion grounded in research] |
|---|---|
| Generic SaaS layouts | Signals template; indistinguishable from AI-generated sites (audience F9) |
| Excessive gradient backgrounds | Stripe's gradient is a signature; imitations are a cliché (crawl: Stripe, Raycast, Railway) |
| Random glowing elements | Glow without meaning = decoration; attention cue must be rare and meaningful |
| Unnecessary glassmorphism | Hurts contrast and legibility; dated |
| Bento grids without purpose | Variable-size tiles imply hierarchy that isn't there |
| Meaningless animations | Fails Principle 2; harms vestibular-sensitive users |
| Fake statistics / testimonials | Fails Principle 5; one discovered fake destroys all trust |
| Generic AI marketing copy | Engineers are primed to detect and distrust it (audience F6, F9) |
| Terminal interfaces as costume | A cliché that signals "developer" instead of demonstrating it |
| Tech logos instead of evidence | Logos claim; artifacts prove (audience §5) |
| Visual clutter | Fails recruiters' 7-second scan (audience F1) |

**Additions from this research:**
| Also avoid | Why |
|---|---|
| Loaders, splash screens, "Enter" gates | Among 12 award studios crawled: 4 still on a loader after 4 s, 1 "Enter" gate (Unseen), 1 near-empty intro (Immersive Garden); fatal for recruiters |
| Smooth-scroll hijacking | Alters native behaviour; disliked by engineers; accessibility risk |
| Custom cursors replacing the system cursor | Usability and accessibility cost for decoration |
| Autoplay video weight | Wattenberger's homepage transferred ~75 MB |
| Horizontal overflow on mobile | Observed on Rauno, Porsche, Readymag, Explorables |
| The Brittany-Chiang-clone look | Recognised instantly as template |
| Cookie banners | Unnecessary if no personal data is collected — and their absence demonstrates your values |

---

## Voice & copy principles

1. **Plain, precise, first person.** "I build and run…", not "Leveraging cutting-edge…".
2. **Specific nouns and numbers** with context and source.
3. **Admit limits.** "I haven't worked at FAANG scale; the largest system I've run handled N requests/day." Honesty reads as seniority.
4. **Explain decisions as trade-offs.** "I chose X over Y because Z; the cost was W."
5. **Be explicit about AI.** Where AI tools were used, say how and how output was verified — matter-of-fact, neither boastful nor apologetic.
6. **Short on the surface, deep inside.** One-line outcomes on lists; essays in case studies.
