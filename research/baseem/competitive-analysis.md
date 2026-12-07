# Baseem.dev — Competitive Analysis

**Phase 1 (round 2)** · 2026-12-07

Who Baseem.dev is compared with, implicitly, by a recruiter or hiring manager: other engineers' personal sites. Weights are from the crawl ([data/crawl-results.json](../data/crawl-results.json), transfer in KB within a 4 s settle; small numbers can mean a very light page or an early cut-off). Screenshots: [screenshots/](../screenshots/). Labels: **[Finding]** · **[Opinion]**.

---

## 1. Six archetypes of engineer sites

| Archetype | Crawled examples (KB · primary font) | What it signals | Weakness for a job search [Opinion] |
|---|---|---|---|
| **1. The plain page** — a name, a paragraph, a list of links | rauno.me (51 · custom), robbowen.digital (47), leerob.com (54 · Iowan Old Style), sindresorhus.com (56), brianlovin.com (99 · Inter), mitchellh.com (104 · Inter) | Confidence; "my work speaks" | Only works if the work is already famous or the links are strong. For an unknown candidate it says too little. |
| **2. The template portfolio** — hero, about, skills, projects grid, contact | brittanychiang.com (2,747 · Inter) — its open-source earlier version is widely forked [widely known; not re-verified here] | Competence, polish | F9: hiring managers report indistinguishable template sites. Looks like everyone else. |
| **3. The interactive explainer** — essays that teach with live figures | ciechanow.ski (5,802 · IBM Plex Sans), samwho.dev (121 · Seravek), joshwcomeau.com (472 · Wotfard), blog.maximeheckel.com (742), wattenberger.com (75,150), ncase.me (1,608) | Deep understanding; teaching skill; craft | Explains *concepts*, rarely the author's own production systems. Very expensive per piece. |
| **4. The creative technologist** — 3D, playful interactions, the site as a demo | bruno-simon.com (2,803 · WebGL), cassie.codes (348), jhey.dev (8), lynnandtonic.com (383) | Front-end virtuosity | Signals "creative developer", not "owns backend systems" — the wrong signal for a full-stack/systems role. |
| **5. The writer-engineer** — a long-running blog is the portfolio | gwern.net (373 · Source Serif 4), simonwillison.net (1,575), craigmod.com (1,027), danluu.com (text only) | Thinking, consistency over years, intellectual honesty | Takes years to build; hard to scan in 15 seconds. |
| **6. The design engineer** — interface craft, motion detail | emilkowal.ski (1,058), paco.me (354 · Söhne), rauno.me | Taste and detail | Narrow: front-end/UI-focused roles. |

[Finding] Across the 21 indie portfolios in round 1, median transfer was ~472 KB, and **Inter** was the most common primary face (16 sites in the full crawl). [Opinion] Using Inter is now a non-choice; not a flaw, but no help with memorability.

---

## 2. What hiring readers see across these sites

[Opinion, applying [audience-research.md](audience-research.md)]

| Signal hiring readers want | Plain | Template | Explainer | Creative | Writer | Design-eng |
|---|---|---|---|---|---|---|
| Role and availability in 5 s | ◐ | ● | ○ | ○ | ○ | ◐ |
| Shipped, maintained systems | ◐ (links) | ◐ (cards) | ○ | ○ | ◐ | ◐ |
| Architecture and trade-offs | ○ | ○ | ◐ (concepts) | ○ | ● (in posts) | ○ |
| Verification / production operation | ○ | ○ | ○ | ○ | ◐ | ○ |
| Honest failure | ○ | ○ | ○ | ○ | ● | ○ |
| Distinctive identity | ◐ | ○ | ● | ● | ◐ | ● |
| Fast and accessible | ● | ◐ | ◐ | ○ | ● | ◐ |

● strong · ◐ partial · ○ rare

---

## 3. The positioning gap

**[Opinion] Almost nobody makes their own production systems visible.** Explainer sites visualise *concepts*; template sites show *screenshots*; writer sites *describe* systems in prose. Very few personal sites let a reader **see the architecture of something the author built and runs, the decisions behind it, and how it's verified.**

The nearest models are outside personal portfolios:
- **Oxide's RFDs** — decision documents with context, alternatives and rationale, published openly ([rfd.shared.oxide.computer](https://rfd.shared.oxide.computer); [design-references.md A14](../shared/design-references.md#a14-oxide-rfd--rfdsharedoxidecomputer)).
- **Engineering blogs at companies** (incident reviews, architecture posts) — but those are institutional, not personal.

**Baseem's opening:** *the engineer whose work you can inspect* — a personal site where each flagship project reads like a short design doc with a real system drawing, real decisions, real verification and an honest AI note, backed by live Cyclebyte apps you can open. That combines archetype 5's honesty, archetype 3's visual explanation (applied to *own* systems), and archetype 1's speed.

---

## 4. Lessons to take from each archetype

| From | Take | Leave |
|---|---|---|
| Plain page | Speed, confidence, text-first, under 200 KB | Saying too little |
| Template | Clear role statement, obvious contact, résumé link | The look, the grid, skill bars |
| Explainer | One flagship interactive figure where it teaches something real | Making every page a production |
| Creative technologist | Delight in *one* considered interaction | 3D for its own sake, loaders |
| Writer-engineer | Dated writing, honesty, failure, opinions | Requiring years of archive before it works |
| Design engineer | Precise typography and motion detail | UI-only framing |

---

## 5. Risks in this positioning

- **Content-dependent.** "Inspectable work" requires 2–3 real projects with enough depth. If the strongest work is confidential, the generalised version must still be specific (see [project-content-strategy.md §4](../shared/project-content-strategy.md#4-editorial-rules-for-avoiding-duplication), rule 6).
- **Slower to scan.** Design docs are dense; the homepage must stay recruiter-fast (5 s test) with depth one click away.
- **Could look academic.** Mitigate with live products and plain language.
