# Project presentation review

**Bottom line:** the projects are more interesting than the prototypes make them look. They are described accurately and carefully. They are not *shown*. Abstract glyphs, catalogue numbers and status badges replace them. A visitor should want to play Matchroom, watch Conspectus destroy an event, and hear a ship's radio become a dot on a chart. Today they read paragraphs.

[Observed] The live product sites themselves ([Matchroom](screenshots/references/live-matchroom-desktop.jpg), [Conspectus](screenshots/references/live-conspectus-desktop.jpg), [Elevé](screenshots/references/live-eleve-desktop.jpg)) are visually stronger than any prototype page that presents them.

## Coverage matrix

Each prototype was checked against the brief's questions. ✓ = clearly answered; ~ = present but buried or weak; ✗ = absent.

| | What it does | Why it exists | Problem solved | What's interesting | Engineering challenges | Status | Baseem's contribution | AI use | Cyclebyte capability | Visual attention |
|---|---|---|---|---|---|---|---|---|---|---|
| **Logreader** | ✓ | ✓ | ✓ | ✓ (decoder) | ✓ | ✓ | ~ "to be confirmed" | ✓ predates AI | ~ | ~ (decoder is a debug panel; no photo of the rig) |
| **Conspectus** | ✓ | ✓ | ✓ | ~ | ✓✓ (best documented) | ✓ | ✓ | ✓✓ | ✓ | ✗ (one dashboard screenshot near the bottom; lifecycle figure is wireframe boxes) |
| **Matchroom** | ✓ | ~ | ~ | ~ | ✓ (isometric) | ✓ | ✓ | ✓ | ✓ | ~ (best on Cyclebyte A; board never playable) |
| **Nouri** | ✓ | ✓ | ~ | ~ | ~ | ✓ | ✓ | ~ | ~ | ✗ (mockups only, small) |
| **Pelorus** | ~ | ✓ (lineage) | ~ | ~ | ✗ | ✓ | ✓ | ~ | ~ | ✗ (icon only) |
| **Elevé** | ✓ | ✓ | ✓ | ✓ | ✓ (Cycle C page) | ✓ | ✓ | ~ | ✓ | ✓ (only on Cyclebyte C) |

## Project by project

### Logreader (2018–19, research prototype, team context)

- **Strength:** the strongest *story*: a ship's radio, a Raspberry Pi, Honolulu harbour, and an iPhone AR label on each ship. It is human, visual and memorable.
- **Weaknesses:**
  - The prototypes show a bit grid and a table.
  - There is no photo of the hardware, the harbour or the AR view, apart from one 2026 exhibition rendering.
  - The contribution is honestly "to be confirmed". Until it is confirmed, the page should describe Baseem's part only in terms already documented in his notes, written in his own words.
- **Opportunity:** a radio message arrives, decodes field by field, and a ship slides onto a chart of Honolulu harbour. This uses the existing `ais.js` engine; synthetic positions must be labelled. It would be one of the best personal-site moments anywhere.

### Conspectus (2026, live; iOS app in review)

- **Strength:** the deepest engineering (46 ADRs, isolation, signed deletion receipts, a measured performance case study) and a real research-buyer story.
- **Weaknesses:**
  - Visually the most under-served project.
  - The live product has a confident dark map UI. The prototypes show grey box diagrams.
  - The provisioning chart misrepresents its slowest case.
- **Opportunity:** a full-bleed live-map visual, then one animated sequence (create event → devices stream → event ends → resources vanish one by one → receipt is signed), with an "illustrative" label on the receipt.

### Matchroom (2026, iOS release candidate, web live)

- **Strength:** the most *desirable* product: a beautiful wood board, 100 fictional opponents, and a real engine.
- **Weaknesses:**
  - The prototypes never let anyone play.
  - The board appears as a small tilted screenshot or as wireframe isometric plates.
- **Opportunity:** embed one playable position, or link prominently to the existing web build. Then show the engineering (pure-TypeScript rules with explicit dice, journalled save) beside it.

### Nouri (2026, in development)

- **Strength:** warm, characterful UI mockups ("celebrates what you eat").
- **Weakness:** in development, with design mockups only.
- **Recommendation:** not a flagship yet. Show it as "in the workshop" on Cyclebyte with one hero mockup clearly labelled. On Baseem.dev, mention it as current work.

### Pelorus (2026, in development, about 6,000 lines of Swift)

- **Strength:** the narrative continuation of Logreader (radio decoder → game engine), and an evocative name (a pelorus is a navigation instrument).
- **Weakness:** an icon only, no screenshots, and an unverified privacy claim.
- **Recommendation:** present it as the epilogue of the Logreader chapter on Baseem.dev. Do not catalogue it separately until it has screens.

### Elevé (2026, live, MIT)

- **Strength:** live, free, useful, and well designed. Its product page on Cyclebyte C is the best project page in the set.
- **For Cyclebyte:** a flagship for "people" (consumer).
- **For Baseem:** a strong secondary example of product judgement ("nothing is invented", "score informs, never blocks"). It is also ironically relevant to a job seeker; use that lightly.

## Is the flagship selection right?

The two sites should not emphasise the same three projects.

| | Baseem.dev (hire the engineer) | Cyclebyte.dev (hire the company / use the apps) |
|---|---|---|
| 1 | **Conspectus**: depth, architecture, production, AI-assisted with verification | **Conspectus**: the organisational and research-buyer case |
| 2 | **Logreader → Pelorus**: curiosity, hardware, the long arc of an idea | **Matchroom**: a polished consumer product |
| 3 | **Matchroom**: product craft and an engine | **Elevé**: live, free, no account |
| Supporting | Elevé, Nouri | Nouri, Pelorus ("in the workshop") |

**Logreader should not be a Cyclebyte flagship.** It predates the company, was team research, and showing it under the CB-001 number implies Cyclebyte made it.

## Status presentation

[Observed] Status badges ("Archived", "In development", "release candidate", "Verification pending") are among the most visible elements on several pages.

[Judgement] Status should be **accurate and quiet**: one line in the project's facts. The exception is a primary call to action that depends on it, such as "Play on the web" versus "App Store: coming soon". Never use status as decoration.

## AI-assisted development

The per-project AI notes (helped / was wrong / checked by) are the best treatment of this topic in any portfolio reviewed in Phase 1 or here. Keep them exactly as a pattern:
- On Baseem.dev, inside each deep-dive.
- On Cyclebyte.dev, summarised as a working principle ("AI agents work under written specifications and acceptance tests; a person reviews everything") rather than per page.
