# Cyclebyte.dev — Creative Directions

**Phase 1 (round 2)** · 2026-12-07

Five directions for the company site. All are **[Opinion]**. Each was designed against [audience-research.md](audience-research.md) (buyers, universities, procurement) and the gap in [competitive-analysis.md](competitive-analysis.md). Typefaces are **candidates**; nothing is final.

**Palette contrast** — WCAG ratios against each background, computed for every text colour listed; all ≥ 4.5:1 (AA body text). `#B5390F` is the text-safe form of the shared signal colour; `#FF6B35` is used only for fills/large marks on light backgrounds.

**Constraint for every direction:** the app philosophy (free, no ads, no subscriptions, no IAP, no personal data collection) is always scoped to **Cyclebyte Apps** and never reads as the price of services ([brand-strategy.md §5](../shared/brand-strategy.md#5-the-product-philosophy--without-implying-free-services)).

---

## C1 — The Catalogue

**Concept.** Cyclebyte as a publisher of software. Everything it makes — its own apps and (with permission) client engagements — is a numbered **catalogue entry** (`CB-007`) with a plate image, a colophon of facts, and, for apps, the **product label** (a nutrition-label-style panel: price · ads · subscriptions · purchases · data collected · network requests · source).

| | |
|---|---|
| **Rationale** | A catalogue scales from 2 entries to 50 without redesign; makes a small company look *orderly*, not small; the product label turns the philosophy into a checkable artefact; the IDs connect to Baseem.dev. |
| **Emotional response** | Confidence in care and order. "These people finish things and keep track of them." |
| **Visual identity** | Cool shell background, graphite type, catalogue plates on a strict grid, thin rules, colophon blocks, the product label as the signature component. |
| **Typography** | A clear grotesk (e.g. **Archivo**, Instrument Sans) + the shared mono for IDs and metadata. |
| **Palette** | Shell `#F2F3F1` · Graphite `#16191C` (15.9:1) · Muted `#545B62` (6.2:1) · Blue `#2449B8` (6.9:1; links, services) · Signal `#B5390F` (5.3:1; live/verified) |
| **Homepage** | One-line positioning → two clearly labelled doors: **Services** (for organisations) and **Cyclebyte Apps** (free, private) → the catalogue (latest entries) → Company Facts strip (entity, location, founder, accessibility/security statements) → contact. |
| **Navigation** | Services · Apps · Work · Company · Contact |
| **Motion** | Plate hover reveals the colophon; product label rows expand to show the evidence (e.g. network disclosure). Nothing autoplays. |
| **Project presentation** | Apps: plate, what it does, screenshots, product label, download, support, changelog, "Engineering notes on baseem.dev". Client work: situation → goal → delivered → engagement → result → ownership. |
| **Mobile** | Plates become a list with thumbnails; the product label stays complete and legible. |
| **References** | [sindresorhus.com](https://sindresorhus.com) (catalogue of apps), [iconfactory.com](https://iconfactory.com), museum collection pages ([rijksmuseum.nl](https://www.rijksmuseum.nl), [Cooper Hewitt](https://www.cooperhewitt.org)), [fossify.org](https://www.fossify.org) |
| **Strengths** | Scales, honest about size, highly ownable (label + IDs), cheap to maintain. |
| **Weaknesses** | Can feel archival/cold; services can be overshadowed by apps — the two doors must be equal. |
| **Complexity** | Low–medium |
| **Originality** | High (the product label and shared IDs) |

---

## C2 — The Cycle

**Concept.** The company name made literal: a closed loop of **Understand → Design → Build → Verify → Operate → Evolve**. The homepage is the cycle as an interactive ring; each phase links to what Cyclebyte does there and real evidence from projects. (This was the original mockup's direction.)

| | |
|---|---|
| **Rationale** | Buyers want to know *how* an engagement runs; procurement wants a method. The name gives the brand a built-in idea. |
| **Emotional response** | Reassurance. "They have a method and they stay after launch." |
| **Visual identity** | A ring of six phases (or eight ticks for the "byte"), project sheets, phase stamps. |
| **Typography** | Grotesk + shared mono. |
| **Palette** | `#F5F5F2` · Ink `#101214` (17.2:1) · Muted `#5B6167` (5.7:1) · Signal `#B5390F` (5.4:1) · Steel blue `#1E5A8A` (6.7:1) |
| **Homepage** | The ring with the current phase highlighted; selecting a phase shows the service, deliverables and an example. Below: apps, facts, contact. |
| **Navigation** | Process · Services · Apps · Company · Contact |
| **Motion** | Ring rotates between phases on selection; static under reduced motion. |
| **Project presentation** | Case studies organised by phase tabs (the mockup's Work page). |
| **Mobile** | Ring becomes a horizontal stepper. |
| **References** | Round-1 The Cycle; [atomicobject.com](https://atomicobject.com) (process) |
| **Strengths** | Memorable; explains the name; shows Operate/Evolve (continuity). |
| **Weaknesses** | Interactive rings are a known pattern; process diagrams can look like agency boilerplate; risk of style over content. |
| **Complexity** | Medium |
| **Originality** | Medium |

---

## C3 — Open Workshop

**Concept.** The company as a workshop with the doors open: what's **on the bench** (in progress), what **shipped** (releases), and what's **maintained** (status of every app and service). A living changelog is the homepage.

| | |
|---|---|
| **Rationale** | Answers the "will they still be around?" worry with visible activity; suits a builder who ships often. |
| **Emotional response** | Liveliness and honesty. "Real work happens here." |
| **Visual identity** | Workshop board: columns, dated cards, status dots (shared signal = live), release notes. |
| **Typography** | Grotesk + mono for dates and versions. |
| **Palette** | `#ECEDE8` · Ink `#1A1C1E` (14.5:1) · Muted `#555A5E` (5.9:1) · Green `#2E6B3F` (5.4:1; shipped/healthy) · Amber-brown `#A84300` (5.1:1; in progress) |
| **Homepage** | Positioning line → three columns (Bench · Shipped · Maintained) → services → facts. |
| **Navigation** | Workshop · Services · Apps · Company · Contact |
| **Motion** | New entries slide in on load once; otherwise static. |
| **Project presentation** | Each project page includes its release history and current status. |
| **Mobile** | Columns become tabs. |
| **References** | Changelogs of [Linear](https://linear.app) and [Raycast](https://www.raycast.com); [simonwillison.net](https://simonwillison.net) |
| **Strengths** | Shows continuity; content comes naturally from work. |
| **Weaknesses** | **Fails when quiet** — an empty bench during a job search signals a dormant company. Can look informal to procurement. |
| **Complexity** | Medium |
| **Originality** | Medium-high |

---

## C4 — The Capability Statement

**Concept.** Procurement-first. The site reads like a beautifully typeset **capability statement**: core competencies, differentiators, past performance, company data, contacts — Swiss typography, white page, navy and one red rule.

| | |
|---|---|
| **Rationale** | Universities and agencies look for exactly this structure; making it the homepage removes friction for them. |
| **Emotional response** | Institutional trust. "They'll pass our vendor review." |
| **Visual identity** | International Typographic Style: strict grid, flush-left, numbered sections, a red rule, data tables. |
| **Typography** | Neo-grotesk (e.g. **Instrument Sans**, **IBM Plex Sans**) + mono for identifiers. |
| **Palette** | White `#FFFFFF` · Ink `#0E1116` (18.9:1) · Muted `#5A6270` (6.1:1) · Navy `#1A3A6B` (11.3:1) · Red rule `#B5390F` (5.9:1) |
| **Homepage** | Positioning; Core competencies; Differentiators; Past performance (only real); Company data (entity, NAICS codes, registrations if they exist); Apps (short section); Contact. Downloadable PDF of the same. |
| **Navigation** | Capabilities · Work · Apps · Company · Contact |
| **Motion** | None. |
| **Project presentation** | Past-performance entries: client type, scope, period, outcome. |
| **Mobile** | Single column; tables reflow. |
| **References** | Government capability-statement conventions ([audience-research.md §5](audience-research.md#5-what-procurement-teams-expect-to-find)); [Pentagram](https://www.pentagram.com)'s typographic rigour |
| **Strengths** | Maximally useful to procurement; fast; credible. |
| **Weaknesses** | Cold for startups and SMBs; generic to anyone who isn't procurement; exposes thin past performance. |
| **Complexity** | Low |
| **Originality** | Low-medium (unusual as a homepage; familiar as a document) |

---

## C5 — Product Shelf

**Concept.** Products first, like Panic or Iconfactory: each Cyclebyte app as a well-lit object on a shelf with its own accent colour; services are a clear but secondary room.

| | |
|---|---|
| **Rationale** | Live apps are the most tangible proof of capability; products are more appealing than service descriptions. |
| **Emotional response** | Delight and craft. "They make lovely things." |
| **Visual identity** | Warm off-white, large product imagery, per-app accent colours, generous whitespace. |
| **Typography** | Friendly grotesk + shared mono. |
| **Palette** | `#F7F6F2` · Ink `#1B1B1B` (15.9:1) · Muted `#5C5A55` (6.4:1) · per-app accents e.g. `#B5390F` (5.5:1), `#2449B8` (7.1:1), `#2E6B3F` (5.9:1) |
| **Homepage** | The shelf (apps), then "Cyclebyte also builds software for organisations →", then facts. |
| **Navigation** | Apps · Services · About · Contact |
| **Motion** | Products tilt subtly on hover (CSS); screenshots in device frames. |
| **Project presentation** | Product pages with screenshots and the product label. |
| **Mobile** | Shelf becomes a vertical feed. |
| **References** | [panic.com](https://panic.com), [iconfactory.com](https://iconfactory.com), [culturedcode.com/things](https://culturedcode.com/things/) |
| **Strengths** | Most appealing to consumers and startups; shows craft. |
| **Weaknesses** | **Makes services secondary** — the wrong priority for winning contracts; reads as an app studio, which can amplify the "free" misunderstanding; depends on having several polished apps. |
| **Complexity** | Medium (imagery production) |
| **Originality** | Low-medium |

---

## Ranking

Weights: originality ×1, credibility ×2, memorability ×1, visual excellence ×1, usability ×2, feasibility ×1.5 (max 42.5). [Opinion]

| Direction | Orig. | Cred. | Mem. | Visual | Usab. | Feas. | **Total** |
|---|---|---|---|---|---|---|---|
| **C1 The Catalogue** | 5 | 5 | 4 | 4 | 4 | 4 | **37** |
| C4 Capability Statement | 2 | 5 | 2 | 3 | 5 | 5 | **34.5** |
| C2 The Cycle | 3 | 4 | 4 | 4 | 4 | 4 | **33** |
| C3 Open Workshop | 4 | 4 | 3 | 3 | 4 | 3 | **30.5** |
| C5 Product Shelf | 2 | 3 | 3 | 4 | 4 | 3 | **27.5** |

### Challenging the ranking
- **C4 scores high but would be a mistake on its own.** It's the right *content* for procurement and the wrong *homepage* for everyone else. Use it as the **Company Facts page** and a downloadable PDF inside C1.
- **C2 dropped from the mockup's lead.** The cycle is still the best way to explain how engagements run — keep it as the **Services/Process page** inside C1, not as the homepage.
- **Is the Catalogue too product-heavy for a services business?** It would be if the two doors weren't equal. Rule: the Services door comes first in reading order; client engagements are catalogue entries too.
- **Does C1 depend on having enough entries?** With 2–3 entries a catalogue looks thin. Mitigation: include experiments, open-source tools and (permitted) client work; show "CB-001 – CB-00n" honestly — a young catalogue is fine if it's clearly growing.
- **C5 is ranked last for this goal**, not on merit: if Cyclebyte later becomes primarily an app company, it should be revisited.
