# Baseem.dev: audience review

**The goal:** make recruiters, engineering managers and CTOs want to interview and hire Baseem. The site should show engineering judgement, creativity, personality and credibility, without exaggerating.

**Bottom line**
- **What all three concepts get right:** the *content* for senior technical readers. Decisions with the rejected alternative, what went wrong, AI notes, and honest contribution notes are rare and valuable.
- **What all three get wrong:** the *first 15 seconds* for everyone else. There is no face, no headline value proposition, no visible experience, and no product you want to touch.
- **None of them makes the visitor feel** "I want to talk to this person."

## Facts the site needs before any design can succeed

These are content gaps, not design gaps, but they cap every concept.

1. **Years and roles.** The user preferences state about 8 years of professional JavaScript, Node.js, React, PostgreSQL and bash. The prototypes deliberately use neutral wording until dates are confirmed. The result is that recruiters see **no professional history at all**, and the Atlas visually implies a gap. Confirm the dates. Until then, the site should say what can be said, for example "8 years building JavaScript and Node.js systems", once confirmed, rather than draw an empty timeline.
2. **A portrait.** Recruiters and founders hire people. None of the six concepts shows one.
3. **A one-line positioning.** For example: "Full-stack engineer who ships complete systems: from radio hardware to App Store." The prototypes offer descriptions of the page ("a design document about me") instead of descriptions of the person.

## Audience by audience

### Recruiter reviewing hundreds of applicants (about 30 s per site)

| | A Design Doc | B Field Notes | C System Atlas |
|---|---|---|---|
| Finds role, availability and location in 5 s | Partly: a metadata table, but it reads as a form | Partly: on a sticky note | **Yes**: the title block is the best answer in the set |
| Finds years of experience | No | No | No (and the timeline implies a gap) |
| Finds a résumé link | Footer only | No | Title block ("CV PDF") |
| Overall impression | "A writer" | "Creative, quirky" | "Data person, cold" |

**What fails:** none of the three leads with "who, what level, what stack, available now", plus a face and a résumé button.

**Better approach:** [brittanychiang.com](https://brittanychiang.com) (in the Phase 1 catalogue) and [samwho.dev](screenshots/references/samwho-desktop.jpg) answer "who and what" in one glance, with warmth.

### Senior engineering manager

- **Most convincing:** Baseem A's project page. The Conspectus RFD has decisions D1–D5 with rejected alternatives, "what went wrong" and an AI note covering where it helped, where it was wrong and how it was checked. This is exactly what a manager probes in an interview.
- **The problem is burial:** the manager must click past an abstract dial glyph to find it.
- **Baseem B's Logreader page** shows curiosity and low-level skill (bit unpacking, sharding a 64,119-vessel registry for a single-core Pi).
- **Baseem C's Matchroom drawing** shows architecture thinking.
- **What fails:** no concept shows collaboration, scope ownership in a team, or production responsibility outside Baseem's own products. That is a content gap, and confirmed professional history would fill it.

### CTO hiring an experienced engineer

- **Will notice the AI angle.** The candour ("Claude Code did most of the implementation" on Conspectus) is a double-edged sword. A forward-looking CTO reads it as fluency with agents plus strong specification and verification habits; a sceptical one reads it as "didn't write it". The prototypes frame it well ("Generating code isn't the same as owning the result; I own the result"). Keep that framing, and lead with what Baseem decided and verified, not with what the agent typed.
- **Will look for judgement.** The decision log does this. Its red strikethrough column makes the rejected options look like errors rather than considered trade-offs.
- **What fails:** visual polish signals taste. A CTO building consumer products will judge the portfolio's craft against its products, and the products' own sites (for example the live Matchroom site) look better than the portfolio.

### Fellow software developer

- **Responds best to Baseem B's decoder and Baseem C's isometric:** real interactive engineering, done in the browser.
- **Will share** a page like [ciechanow.ski](screenshots/references/ciechanowski-desktop.jpg) because the interactive *is* the explanation. The decoder is close in substance, but visually it is a debug panel (a bit grid and a table) rather than an explanation (a radio message becoming a ship on a chart).

### Professional visual designer

**Would call all three "developer-designed":**
- monospace micro-labels
- default contemporary pairings (Newsreader + JetBrains Mono, Instrument Serif + Caveat, IBM Plex)
- no art direction
- no imagery
- generated glyphs that carry no meaning
- empty grid space mistaken for restraint

Baseem B is the only one with a point of view, and its illustration is the weakest part.

### Startup founder seeking technical talent

- **Wants:** "Can this person ship a whole product alone, and is it any good?"
- **The evidence is strong:** a live IoT platform, a release-candidate iOS game with an engine, a live web app, an App Store submission.
- **The prototypes undersell it:** status badges ("In development", "Archived", "release candidate") are more visible than the products. A founder should be able to *play* Matchroom and *see* Conspectus's map within one click of the homepage.

## Does the site exaggerate?

**No.** The prototypes are, if anything, over-cautious:
- The Logreader contribution is "to be confirmed".
- AI use is labelled per project.
- Unverified claims were removed.

Two cautions:
1. Calling Baseem "independent software engineer" while also "Founder of Cyclebyte" needs one clear sentence. Recommended: "I'm looking for a full-time role; I also run Cyclebyte, a small software company."
2. The revision text for 2020–2024 mentions "production systems I'll describe once dates are confirmed". Vague placeholders like this read as evasive. Replace them with confirmed facts, or remove them.

## Per-concept verdict for Baseem.dev

| Concept | Keep | Verdict |
|---|---|---|
| A The Design Doc | The case-study structure (constraints, decisions with alternatives, what went wrong, AI note); the open-questions ending; the voice | **Retire the concept; keep the writing format** for project deep-dives |
| B Field Notes | The decoder engine; the warmth and first-person voice; the idea that sketches can explain systems (with real illustration) | **Retire the concept.** The notebook metaphor costs credibility and mobile quality |
| C System Atlas | The title block (as a recruiter header); the exploded architecture idea (fixed, and used once) | **Retire the concept.** The timeline draws a gap, and the chart doesn't work on phones |

Recommended direction: "Built by Baseem", in [missed-opportunities.md](missed-opportunities.md#baseemdev--built-by-baseem-recommended).
