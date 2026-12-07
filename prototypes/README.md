# Phase 2 — Prototype exhibition

These are temporary design prototypes for **baseem.dev** (the person) and **cyclebyte.dev** (the company). They are for review and are **not a production architecture**: plain HTML, CSS and JavaScript, no build step, no framework, no hosting configuration. Nothing here commits either brand to a direction.

Open `index.html` through any static server (for example `python3 -m http.server` in this folder).

## What's here

| Path | What it is |
|---|---|
| `index.html` | Concept selection screen |
| `view.html#<concept>[/project]` | Full-screen viewer: home and project page, desktop, tablet and phone frames, light and dark, previous and next |
| `dashboard.html` | Scores: 12 criteria × 6 concepts, plus the ecosystem pairings |
| `critique.html` | Per-concept critique, fixes made after review, recommendation |
| `baseem-a/` | **The Design Doc**: the person as a living RFD. Project page: Conspectus, with an interactive lifecycle figure |
| `baseem-b/` | **Field Notes**: an engineering notebook. Project page: Logreader, with a live AIS sentence decoder |
| `baseem-c/` | **System Atlas**: every project on one drawing sheet. Project page: Matchroom, as an exploded architecture |
| `cyclebyte-a/` | **The Catalogue**: numbered products and a services door. Project page: Matchroom CB-004 |
| `cyclebyte-b/` | **Capability Statement**: a procurement document with an A4 mode. Project page: Conspectus as past performance |
| `cyclebyte-c/` | **The Cycle**: a six-phase method you can turn. Project page: Elevé through the cycle |
| `workshop/` | **Open Workshop**: a Cyclebyte companion page used in the Workshop & Logbook pairing |
| `ecosystems/` | Three pairings shown side by side with brand boards: Author & Imprint, Workshop & Logbook, Practice & Principal |
| `shared/projects.js` | The single project record every page reads (facts, status, AI notes, sources) |
| `shared/ais.js` | AIS type 1–3 decoder and encoder, checked against a gpsd test sentence |
| `shared/review.js` | Scores, critique and recommendation data |
| `screenshots/` | Chromium renders: every page at 1440 × 900 and 390 × 844, home pages also in dark |
| `assets/img/` | Product screenshots taken from the owner's own repositories, converted to WebP |

## Facts and sources

- Project facts come from the owner's repositories: `README`, `docs/ENGINEERING.md`, `docs/CASE-STUDY.md`, ADRs, `PRIVACY.md` and the Logreader notes.
- Measurements such as Conspectus provisioning time, p99 latency and the test counts are quoted as documented. They were **not re-run** for these prototypes.
- AI involvement is labelled on every project. Logreader predates AI coding tools. The 2026 projects were AI-assisted, and Conspectus says Claude Code did most of the implementation.
- No client work, customers, testimonials or registrations are shown, because none are published.

## Assets and usage rights

- `assets/img/` contains only images from the owner's own product repositories. Nouri images are design mockups and are labelled as such.
- The third-party reference screenshots from Phase 1 stay private in `research/screenshots/` and are **not** used here. Review their usage rights before any of them is shared.
- Fonts load from Google Fonts. All are open-licence families.

## Placeholders and items to confirm

- Placeholders: `hello@baseem.dev`, `projects@cyclebyte.dev`, the CV link and some cross-site links (`#`).
- Exact professional dates (experience wording is kept neutral).
- The personal contribution to Logreader, which was team research; collaborators' names are deliberately omitted.
- Every product's no-data, no-ads or no-account claim. The labels say "verification pending".
- Company ownership and employment arrangements, which are left undecided.
- Pelorus status, and Portion Size dates.
- Catalogue numbers (CB-001 to CB-006) are provisional and in chronological order.

## Review method

Every page was rendered in Chromium (Playwright) at desktop and phone sizes. Each render was checked for console errors and horizontal overflow and looked at by eye, then fixed and rendered again. The fixes are listed in `critique.html`. Scores are one reviewer's judgement, not user research.
