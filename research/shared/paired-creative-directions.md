# Paired Creative Directions — Ecosystem Concepts

**Phase 1 (round 2)** · 2026-12-07

Five concepts for how the **two sites look and behave as a pair**. Each pairs a Baseem direction ([baseem/creative-directions.md](../baseem/creative-directions.md)) with a Cyclebyte direction ([cyclebyte/creative-directions.md](../cyclebyte/creative-directions.md)) and defines the shared thread. Everything here is **[Opinion]** unless cited. Palettes were contrast-checked (WCAG ratios against the page background are listed in the individual direction docs; every text colour listed is ≥ 4.5:1).

---

## P1 — Author & Imprint

**Idea.** Publishing gives us a ready-made model: an **author** writes books; an **imprint** publishes them. Baseem is the author — voice, judgement, the work's reasoning. Cyclebyte is the imprint — catalogue, production standards, distribution, the products in people's hands. Both carry the same **catalogue numbers** (`CB-007`), like an ISBN appearing on both the author's bibliography and the publisher's list.

| | Baseem.dev | Cyclebyte.dev |
|---|---|---|
| Direction | **The Design Doc** (B1) | **The Catalogue** (C1) |
| Emotional response | "This person thinks clearly and owns their decisions." | "This is a careful, well-run publisher of software." |
| Visual identity | Warm paper, ink, margin notes, numbered sections | Cool shell, graphite, catalogue plates, colophons |
| Typography | Serif voice (e.g. Newsreader) + shared mono | Grotesk (e.g. Archivo / Instrument Sans) + shared mono |
| Palette | `#F4F1EA` paper · `#1B1A17` ink · `#5E5A52` muted · `#B5390F` signal | `#F2F3F1` shell · `#16191C` graphite · `#545B62` muted · `#2449B8` blue · `#B5390F` signal |
| Homepage | A one-page "design doc" of the person: Context, Goals, Approach, Selected work, Open questions | A catalogue: numbered plates of apps and engagements + "Cyclebyte Apps" line + Company Facts strip |
| Navigation | Work · Writing · About · Résumé · Contact | Services · Apps · Work · Company · Contact |
| Motion | Almost none: margin notes slide in; diagrams draw on demand | Plate hover lifts metadata; product label expands |
| Project presentation | Engineering case study as an RFC | Catalogue entry → product page or commercial case study |
| Shared thread | `CB-NNN` IDs · identical metadata rows · the product label · one mono typeface · the signal colour means "live/verified" | |
| Mobile | Single column, margin notes become inline callouts | Plates become a list; product label stays complete |
| References | [Oxide RFD](https://rfd.shared.oxide.computer/), Penguin/Faber colophons, [Semplice ↔ vanschneider](../shared/design-references.md) | Iconfactory, Things, Fossify ([design-references.md](design-references.md)) |
| Strengths | A metaphor that explains the relationship without a diagram; scales with every new project; honest about scale (an imprint can be one person) | |
| Weaknesses | "Imprint" is literary — must be shown, not explained; the catalogue can look like a museum unless products feel alive | |
| Complexity | Medium | |
| Originality | High — catalogue numbers shared across a person and a company are rare in the crawl | |

---

## P2 — Practice & Principal

**Idea.** The architecture-firm model: a **practice** (Cyclebyte) with a named **principal** (Baseem). Architecture firms routinely present the principal's thinking alongside the practice's built work. Clients trust practices; employers hire principals.

| | Baseem.dev | Cyclebyte.dev |
|---|---|---|
| Direction | **System Atlas** (B4) — work as drawings | **The Cycle** (C2) — the engagement process as brand |
| Emotional response | "This person sees whole systems." | "This practice has a method." |
| Visual identity | Technical drawing sheets, title blocks, line weights | Project-sheet aesthetic, phase ring, stamps |
| Typography | Grotesk + mono (drawing labels) | Same grotesk, different weights + mono |
| Palette | `#F2F2EE` · `#121417` · `#565D66` · `#1F4FBF` · `#B5390F` | `#F5F5F2` · `#101214` · `#5B6167` · `#1E5A8A` · `#B5390F` |
| Homepage | An interactive system drawing of a flagship project; select a node to open its story | The cycle: Understand → Design → Build → Verify → Operate → Evolve, each linked to real evidence |
| Shared thread | Drawing title blocks on both (ID, date, revision, author) | |
| Strengths | Very credible to technical evaluators and to procurement | |
| Weaknesses | The two sites look **too similar** (both technical drawings); the Atlas is expensive per project; "practice" may imply staff | |
| Complexity | High | |
| Originality | Medium-high | |

---

## P3 — One System, Two Lenses

**Idea.** One design system with a **lens** switch: Baseem.dev shows a project's internals (the engineering lens); Cyclebyte.dev shows its face (the product lens). Same grid, same components, different temperature and content.

| | Baseem.dev | Cyclebyte.dev |
|---|---|---|
| Direction | **The Index** (B5) with engineering depth | **Product Shelf** (C5) |
| Palette | `#FFFFFF` · `#111111` · `#5F5F5F` · `#A84300` | `#F7F6F2` · `#1B1B1B` · `#5C5A55` · per-app accents (e.g. `#B5390F`, `#2449B8`, `#2E6B3F`) |
| Typography | One grotesk family for both + shared mono | |
| Shared thread | Almost everything | |
| Strengths | Cheapest to build and maintain; perfectly consistent | |
| Weaknesses | Violates [brand-ecosystem rule 4](brand-ecosystem.md#8-preventing-competition-and-confusion--rules) — the homepages risk looking like one site; recruiters may read Baseem.dev as a company page | |
| Complexity | Low | |
| Originality | Low-medium | |

---

## P4 — Workshop & Logbook

**Idea.** Process-forward: Cyclebyte is an **open workshop** (releases, status, changelogs, what's on the bench); Baseem keeps the **logbook** (a dated record of decisions, problems and lessons across a career). Both are visibly *alive* — the opposite of a stale portfolio.

| | Baseem.dev | Cyclebyte.dev |
|---|---|---|
| Direction | **The Logbook** (B3) | **Open Workshop** (C3) |
| Palette | `#F6F3EC` · `#141414` · `#5A564E` · `#A8361A` · `#3D5A3A` | `#ECEDE8` · `#1A1C1E` · `#555A5E` · `#2E6B3F` · `#A84300` |
| Homepage | Latest log entries + a career timeline; flagship entries expand to case studies | "On the bench" (in progress), "Shipped" (releases), "Maintained" (status of each app) |
| Shared thread | Dated entries with `CB-NNN` tags appear on both; a release on Cyclebyte becomes a log entry on Baseem | |
| Strengths | Proves activity and maintenance — high value to clients worried about continuity, and to employers wanting growth | |
| Weaknesses | **Only works if updated.** A logbook that stops in March looks worse than no logbook — a serious risk during a job search | |
| Complexity | Medium (content-heavy, not code-heavy) | |
| Originality | Medium-high | |

---

## P5 — Strangers (deliberate independence)

**Idea.** Two unrelated identities: Baseem.dev as a plain, fast personal site; Cyclebyte.dev as a conventional, polished company site. Linked only from footers and About pages.

| | Baseem.dev | Cyclebyte.dev |
|---|---|---|
| Direction | **Field Notes** (B2) | **Capability Statement** (C4) |
| Palette | `#EFEBE1` · `#22201C` · `#625D53` · `#2C4A8C` · `#A8361A` | `#FFFFFF` · `#0E1116` · `#5A6270` · `#1A3A6B` · `#B5390F` |
| Strengths | Zero confusion; each site optimised for one audience; can be built in either order | |
| Weaknesses | Wastes the trust bridge; makes Cyclebyte look faceless, and Baseem's company work look hidden. Works for dhh.dk / 37signals because both are famous [Finding — [design-references.md](design-references.md#for-the-ecosystem)] | |
| Complexity | Low per site, but two systems to maintain | |
| Originality | Depends entirely on each site | |

---

## Ranking

Scores 1–5; weights as in round 1 (credibility and usability weigh most for these audiences). [Opinion]

| Concept | Originality ×1 | Credibility ×2 | Memorability ×1 | Visual excellence ×1 | Usability ×2 | Feasibility ×1.5 | **Total /42.5** |
|---|---|---|---|---|---|---|---|
| **P1 Author & Imprint** | 5 | 5 | 5 | 4 | 4 | 4 | **38** |
| P4 Workshop & Logbook | 4 | 4 | 4 | 3 | 4 | 3 | **31.5** |
| P2 Practice & Principal | 4 | 5 | 4 | 4 | 3 | 2 | **31** |
| P5 Strangers | 2 | 3 | 2 | 3 | 5 | 4 | **29** |
| P3 One System, Two Lenses | 2 | 3 | 2 | 3 | 4 | 5 | **28.5** |

### Challenging the ranking
- **Am I over-rewarding the metaphor?** P1 wins partly because it's a good story *to me*. A recruiter will never think "imprint". The test: does it work for someone who never notices the metaphor? Yes — they see a clear personal site and a clear company site with matching project numbers. The metaphor guides design decisions; it never needs to be explained on the page.
- **P4's best idea should be stolen.** "Visibly alive" (releases, status, dated entries) is the strongest answer to the continuity worry for both audiences. Recommendation: fold a **status/changelog layer** from P4 into P1.
- **P5 is the safe fallback.** If you can't commit to maintaining a shared system, two independent good sites beat one ambitious system half-built.
- **Feasibility is the real constraint.** You're one person, job-hunting. P1 is feasible only if the shared layer stays small (IDs, metadata, product label, mono face) — see [technical-research.md §4](technical-research.md#4-a-shared-design-system-across-two-domains).

**Recommended ecosystem:** **P1 Author & Imprint, plus P4's status/changelog layer.** See [recommended-direction.md](../recommended-direction.md).
