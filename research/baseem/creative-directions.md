# Baseem.dev — Creative Directions

**Phase 1 (round 2)** · 2026-12-07

Six directions for the individual engineer's site. All are **[Opinion]**: creative proposals, not findings. Each was designed against the audience needs in [audience-research.md](audience-research.md) and the gap in [competitive-analysis.md](competitive-analysis.md). Typefaces named are **candidates** (licences to be confirmed in Phase 2); nothing is final.

**Palette contrast** — WCAG 2.x ratios against each direction's background, computed for every text colour listed. All pass AA for body text (≥ 4.5:1). The orange `#FF6B35` passes only on the dark background (B6) and is otherwise reserved for fills and large text.

Round-1 directions (The Cycle, Field Notes, System Atlas, The Catalogue, Signal Path, The Index) were written for a single Cyclebyte portfolio: [archive/round-1/creative-directions.md](../archive/round-1/creative-directions.md). Here they're re-cut for the individual, and two new ones are added (B1 Design Doc, B3 Logbook).

---

## B1 — The Design Doc *(new)*

**Concept.** The portfolio *is* a design document about an engineer. The homepage follows an RFC's structure — **Context · Goals · Non-goals · Approach · Selected work · Alternatives considered · Open questions** — and each case study is a short RFC about a real system. The format engineers write when they're doing serious work becomes the visual identity.

| | |
|---|---|
| **Rationale** | Directly fills the positioning gap ("work you can inspect"). Mirrors what engineering managers and CTOs read daily. Evidence of judgement is built into the template: every project has "Alternatives considered" and "What went wrong". |
| **Emotional response** | Calm trust. "This person thinks before building, and writes it down." |
| **Visual identity** | Warm paper, ink, generous margins with **numbered margin notes**, section numbers (§1, §2), a document header block (author, status, revision date, catalogue ID). System drawings appear as numbered figures. |
| **Typography** | Voice: a text serif (e.g. **Newsreader**, Source Serif 4). Metadata: the shared mono (e.g. **Geist Mono**, Martian Mono). Headings: the serif at larger optical sizes. No display gimmicks. |
| **Palette** | Paper `#F4F1EA` · Ink `#1B1A17` (15.4:1) · Muted `#5E5A52` (6.1:1) · Signal `#B5390F` (5.2:1; links, "live" status) · Figure blue `#2B4C7E` (7.6:1; diagram lines) |
| **Homepage** | Header block: *Baseem [surname] — Software engineer · Status: available for full-time roles · US citizen · UTC+8 · Résumé · Email*. §1 Context (two sentences on who you are). §2 What I build (end-to-end scope, in words). §3 Selected work (three entries: ID, name, one-line problem → outcome, status). §4 How I work (verification, AI note, collaboration). §5 Open questions (what you want to work on next). |
| **Navigation** | Work · Writing · About · Résumé · Contact. Inside a case study: a sticky section index (§1–§8) on desktop. |
| **Motion** | Nearly none. Margin notes ease in when their anchor enters view. Figures draw their lines once, on demand. All of it off under reduced motion. |
| **Project presentation** | RFC anatomy: Summary → Context → Goals / Non-goals → Architecture (figure) → Decisions (each: options, choice, trade-off) → Verification → What went wrong → AI note → Status and evolution → Links (incl. "Product page on cyclebyte.dev"). |
| **Mobile** | Single column; margin notes become inline callouts behind a tap; the section index becomes a "Jump to §" select. |
| **References** | [Oxide RFD](https://rfd.shared.oxide.computer) (structure, metadata header); [gwern.net](https://gwern.net) (sidenotes, serif); [Stripe Press](https://press.stripe.com) (book typography) — [design-references.md](../shared/design-references.md) |
| **Strengths** | Highest credibility with technical evaluators; distinctive without spectacle; cheap per project; makes AI-era judgement visible. |
| **Weaknesses** | Risk of looking academic or dry; demands genuine writing; dense for recruiters unless the header block is very clear. |
| **Complexity** | Low–medium (typography + SVG figures). |
| **Originality** | High for a personal portfolio; the RFC structure itself is common in engineering orgs. |

---

## B2 — Field Notes

**Concept.** A naturalist's notebook for software: dated observations, sketches of systems, specimens (projects) pinned with labels. Round-1's top-ranked direction, now aimed at one person.

| | |
|---|---|
| **Rationale** | Warm, human and curious — counters the "AI-generated sameness" problem. Notes and sketches fit an engineer who learns in public. |
| **Emotional response** | Curiosity and warmth. "I'd enjoy working with this person." |
| **Visual identity** | Notebook paper, pencil-blue line drawings, handwritten-feeling annotations (set in type, not script fonts), specimen labels for projects. |
| **Typography** | A humanist serif or grotesk (e.g. **Source Serif 4** + **Instrument Sans**); shared mono for labels. |
| **Palette** | Paper `#EFEBE1` · Ink `#22201C` (13.7:1) · Muted `#625D53` (5.5:1) · Pencil blue `#2C4A8C` (7.2:1) · Red `#A8361A` (5.5:1) |
| **Homepage** | A short intro note, then "Specimens" (selected projects as labelled sketches), then dated notes. |
| **Navigation** | Specimens · Notes · About · Contact |
| **Motion** | Sketch lines draw on scroll (once); otherwise still. |
| **Project presentation** | Observation → sketch (system drawing) → notes on what happened → label (facts). |
| **Mobile** | Specimen cards stack; sketches scale as SVG. |
| **References** | [craigmod.com](https://craigmod.com), [lynnandtonic.com](https://lynnandtonic.com), [ncase.me](https://ncase.me) |
| **Strengths** | Memorable, human, cheap; strong writing vehicle. |
| **Weaknesses** | Can feel whimsical for CTO/enterprise readers; "notebook" aesthetics risk cliché (paper textures — avoid). |
| **Complexity** | Low–medium |
| **Originality** | Medium-high |

---

## B3 — The Logbook *(new)*

**Concept.** A flight recorder for a career: a dated, append-only log of systems shipped, decisions made, incidents handled and things learned. The homepage is the latest entries plus a compact career timeline; flagship entries expand into full case studies.

| | |
|---|---|
| **Rationale** | Shows growth and continuity over 8–10 years; makes the site visibly *alive*; suits someone who ships continuously (Cyclebyte releases feed the log). |
| **Emotional response** | Reliability. "This person has been doing real work steadily for years." |
| **Visual identity** | Ruled log pages, timestamps in mono, entry types marked with small symbols (ship ▲, decision ◆, incident ●, lesson ■), a horizontal career timeline. |
| **Typography** | A sturdy grotesk (e.g. **Archivo** or **IBM Plex Sans**) + shared mono for timestamps. |
| **Palette** | Paper `#F6F3EC` · Ink `#141414` (16.6:1) · Muted `#5A564E` (6.6:1) · Red `#A8361A` (5.9:1; incidents) · Green `#3D5A3A` (7.0:1; shipped) |
| **Homepage** | Header with status + contact; career timeline strip (employers/roles/projects, years); latest 10 log entries; "Flagship entries" (3). |
| **Navigation** | Log · Flagships · About · Résumé · Contact. Filters by entry type and domain. |
| **Motion** | Timeline scrubs on drag; entries expand in place (View Transitions, same-document). |
| **Project presentation** | A project is a thread of log entries; its flagship page compiles them into a narrative with a system drawing. |
| **Mobile** | Timeline becomes vertical; entries stay a simple list. |
| **References** | [simonwillison.net](https://simonwillison.net) (dated, continuous), changelog pages of [Linear](https://linear.app) and [Raycast](https://www.raycast.com) |
| **Strengths** | Shows longevity and activity; filters make it useful for different readers; content accrues naturally. |
| **Weaknesses** | **Dies if not updated** — a stale log during a job search is worse than none; needs backfilling years of entries honestly. |
| **Complexity** | Medium (content-heavy). |
| **Originality** | Medium-high |

---

## B4 — System Atlas

**Concept.** The work as a set of technical drawing sheets: each project is a sheet with a title block, and the homepage is an atlas index linking them. Flagship sheets are interactive system drawings — select a component to read why it exists.

| | |
|---|---|
| **Rationale** | The most literal expression of "make systems visible". Strong for backend/IoT/infra work. |
| **Emotional response** | Respect. "This person sees whole systems." |
| **Visual identity** | Engineering-drawing conventions: title blocks, line weights, callout numbers, grid. Monochrome with one blue and one signal colour. |
| **Typography** | Technical grotesk (e.g. **Instrument Sans** or **IBM Plex Sans**) + mono labels. |
| **Palette** | Sheet `#F2F2EE` · Ink `#121417` (16.4:1) · Muted `#565D66` (5.9:1) · Line blue `#1F4FBF` (6.4:1) · Signal `#B5390F` (5.3:1) |
| **Homepage** | An atlas index of sheets (thumbnail drawings + titles + IDs) under the header block. |
| **Navigation** | Atlas · Writing · About · Contact |
| **Motion** | Drawings pan/zoom; selecting a node highlights its connections. Reduced motion: static drawing + list. |
| **Project presentation** | The drawing first, then numbered callouts that are the case study. |
| **Mobile** | Drawings become stepped (one subsystem per screen) — the hardest part to get right. |
| **References** | Round-1 System Atlas; [ciechanow.ski](https://ciechanow.ski) (explanatory drawings) |
| **Strengths** | Instantly communicates systems thinking; impressive to CTOs. |
| **Weaknesses** | Expensive per project; drawings of simple projects look inflated; touch pan/zoom conflicts with scroll. |
| **Complexity** | High |
| **Originality** | High |

---

## B5 — The Index

**Concept.** Radical clarity: one fast page that is essentially an annotated index — name, status, a dozen projects as rows with IDs, years, domains, links and one-line outcomes. Depth lives one click away.

| | |
|---|---|
| **Rationale** | The fastest possible answer to the recruiter's 5-second question; respects engineers' dislike of fluff. |
| **Emotional response** | Directness. "No nonsense." |
| **Visual identity** | Swiss typographic table; white page; one accent. |
| **Typography** | One neo-grotesk + mono. |
| **Palette** | White `#FFFFFF` · Ink `#111111` (18.9:1) · Muted `#5F5F5F` (6.4:1) · Accent `#A84300` (6.1:1) |
| **Homepage** | Header block, then the index table (sortable by year, domain, type). |
| **Navigation** | Index · Writing · About · Contact |
| **Motion** | None, other than row hover. |
| **Project presentation** | Linked case-study pages in a plain format. |
| **Mobile** | Rows become two-line entries. |
| **References** | [rauno.me](https://rauno.me), [sindresorhus.com](https://sindresorhus.com), [danluu.com](https://danluu.com) |
| **Strengths** | Cheapest; fastest; excellent usability. |
| **Weaknesses** | Low memorability; looks like many minimal sites; personality must come from writing. |
| **Complexity** | Low |
| **Originality** | Low |

---

## B6 — Signal Path

**Concept.** A dark, data-rich site in which one live signal (e.g. a real data stream from a Cyclebyte IoT project, or real build/release events) runs through the page as a line, connecting sections. Kept in the set to have a deliberately bolder option.

| | |
|---|---|
| **Rationale** | Memorable and visually ambitious; suits IoT and data-viz strengths. |
| **Emotional response** | Excitement. "This person builds live things." |
| **Visual identity** | Dark ground, one luminous orange line (fill, not glow), precise small type. Avoids terminal aesthetics: no green-on-black, no prompts. |
| **Typography** | Grotesk + mono. |
| **Palette** | Ground `#141413` · Text `#EDEAE2` (15.3:1) · Muted `#9C978C` (6.3:1) · Signal `#FF6B35` (6.5:1) · Data blue `#7FB2FF` (8.5:1) |
| **Homepage** | The signal line enters from the left; sections hang from it. |
| **Navigation** | Work · Writing · About · Contact |
| **Motion** | The line animates with real data; scroll-linked. Static line under reduced motion. |
| **Project presentation** | Each project shows a real signal from it (data, releases, uptime). |
| **Mobile** | Line runs vertically; data animation paused by default. |
| **References** | [nullschool](https://earth.nullschool.net), [windy.com](https://www.windy.com) — real data as visual identity |
| **Strengths** | Most visually striking; ties to live systems. |
| **Weaknesses** | Needs real live data; dark + animated harms readability and battery; closest to the "decorative motion" and "glow" items on the avoid list; very costly to evolve. |
| **Complexity** | High |
| **Originality** | Medium-high |

---

## Ranking

Weights: originality ×1, credibility ×2, memorability ×1, visual excellence ×1, usability ×2, feasibility ×1.5 (max 42.5). Scores 1–5. [Opinion]

| Direction | Orig. | Cred. | Mem. | Visual | Usab. | Feas. | **Total** |
|---|---|---|---|---|---|---|---|
| **B1 The Design Doc** | 4 | 5 | 4 | 4 | 4 | 5 | **37.5** |
| B2 Field Notes | 4 | 4 | 4 | 4 | 4 | 5 | **35.5** |
| B4 System Atlas | 5 | 5 | 5 | 4 | 3 | 2 | **33** |
| B5 The Index | 2 | 4 | 2 | 3 | 5 | 5 | **32.5** |
| B3 The Logbook | 4 | 4 | 3 | 3 | 4 | 3 | **30.5** |
| B6 Signal Path | 4 | 3 | 5 | 4 | 2 | 2 | **26** |

Order: **B1 (37.5) > B2 (35.5) > B4 (33) > B5 (32.5) > B3 (30.5) > B6 (26)**.

### Challenging the ranking
- **B1 and B2 are close and compatible.** Design Doc gives the structure; Field Notes gives the warmth. The recommendation combines B1's structure with B2's typography and margin notes. See [recommendations.md](recommendations.md).
- **Is B1 too clever?** A recruiter doesn't need to know what an RFC is. The header block must work as a normal personal-site intro; the RFC structure is felt in case studies more than announced on the homepage.
- **B4 scores high on everything but feasibility.** Don't drop it; use its interactive drawing for **one** flagship case study inside B1.
- **B5 is the honest fallback.** If time runs short during the job search, ship B5 first and grow into B1 — the content model is the same.
- **Have I under-rated B6?** For a creative-technologist role it would rank higher. For employment as a full-stack/systems engineer it signals the wrong thing.
