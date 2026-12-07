# Design audit: first impressions and professional visual audit

**Method**
- Each concept was opened in Chromium at three sizes: 1440 × 900, 834 × 1112 and 390 × 844.
- Home pages were captured in light and dark at about 1 second and about 5 seconds, then scrolled fully.
- Every interactive component was exercised (31 captures in `screenshots/interactions/`).

**The two kinds of statement are kept apart:**
- **[Observed]** marks what the renders show or the tools measured.
- **[Judgement]** marks a professional opinion.

The time windows mean:

| Window | What a visitor has done |
|---|---|
| **5 s** | Seen the first screen only |
| **15 s** | Read the headline and first paragraph, and maybe scrolled once |
| **60 s** | Explored, used one interaction and opened one project |

## Findings that apply to every concept

These are the reasons the whole set sits at "competent but ordinary".

| Issue | Evidence | Why it matters |
|---|---|---|
| No person, no photograph | [Observed] Zero photographs of Baseem across 16 pages. | Personal sites that win attention lead with a face or an unmistakable voice ([samwho.dev](screenshots/references/samwho-desktop.jpg), [rauno.me](screenshots/references/rauno-desktop.jpg)). |
| Products shown small or not at all | [Observed] The three Baseem homes show no product image in the first screen. The Cycle shows six identical dial icons for six products ([evidence](screenshots/annotated/15-cyclebyte-c-app-tiles.jpg)). | The live products are attractive ([live captures](screenshots/references/)). Hiding them wastes the strongest visual asset available. |
| One graphic motif for everything | [Observed] A ring of eight ticks appears as the Cyclebyte mark, as every project glyph and as every catalogue cover. | Meaningless repetition. The covers differ only by hue ([evidence](screenshots/annotated/07-cyclebyte-a-first-screen.jpg)). |
| Monospace micro-labels everywhere | [Observed] Every concept uses 11–12.5 px monospace labels with "·" separators for metadata. | [Judgement] It reads as "a developer made this", and it flattens the hierarchy: everything looks like a footnote. |
| Disclaimers on the first screens | [Observed] "Verification pending", "Not published", "To confirm", "(placeholder)", "None published yet". | [Judgement] Correct for a prototype, but the design never decides where honesty should live. In production these would read as unreadiness. |
| Same page skeleton throughout | [Observed] Hero, numbered sections, a three-link bridge row ([evidence](screenshots/annotated/22-ai-pattern-repeated-bridge-rows.jpg)). | Six "different" concepts share one information architecture with different skins. |
| Motion is incidental | [Observed] Self-drawing sketches, a scroll-driven ring, split-flap letters, a scrubber diff. No page transition beyond the cross-document View Transition default. | [Judgement] None of the motion creates an emotional moment. The flaps and the ring are the closest, and both hurt legibility. |

---

## Baseem A: The Design Doc

**First impressions**
- **5 s:** [Observed] The first thing read is a four-cell metadata table ("Document RFD 0001 · Author · State · Work"), then a large serif name. The right third of the screen is empty, and nothing shows a project ([annotated](screenshots/annotated/01-baseem-a-first-screen.jpg)). [Judgement] "A writer with a nice typeface." It reads as a person, but nothing says engineer.
- **15 s:** The line "A software engineer who writes things down" lands. The revision paragraph below shows red strikethroughs and blue highlights. [Judgement] At a glance the strikethrough reads as an error or an unfinished edit.
- **60 s:** After dragging the scrubber, the idea clicks: the paragraph rewrites itself year by year. Selected work sits about 1,600 px down, as three small text entries with abstract glyphs. The decision log is excellent content, rendered as a table with a red strikethrough column ([annotated](screenshots/annotated/02-baseem-a-decision-log.jpg)).

**Questions from the brief**
- **Credible?** Yes, through the writing.
- **Curious?** Mildly.
- **Looks expensive?** No.
- **Memorable?** No: it would be remembered as "a blog".
- **Shareable?** Only among engineers who like RFCs.

**Visual audit**
- **Typography:** Newsreader at large sizes is handsome. JetBrains Mono at 11 px for metadata is cramped, and its grey fails contrast in six places (axe).
- **Composition:** A 200 px table of contents, a 66-character column and an empty third column. The third column only fills where margin notes appear, three times on the whole page.
- **Colour:** Near-white and ink, a blue pencil and a red. The red is spent on strikethroughs, so red means "wrong" across the page.
- **Art direction:** None.
- **Craftsmanship:** Clean spacing and rhythm. The project page's lifecycle figure is a wireframe of boxes. The provisioning chart draws 24–53 s as a shorter bar than 4.9 s ([screenshot](screenshots/pages/baseem-a-project--desktop-full.jpg)), which misrepresents the data.

## Baseem B: Field Notes

**First impressions**
- **5 s:** [Observed] Green engineering-pad paper, a big serif "Field notes on *building* things", a sticky note with status and contact, and a sketched ship. [Judgement] It has the most personality in the set, and the only one with a "made by a person" signal.
- **15 s:** The sketch draws itself, but it is made of perfect rectangles, a 12-sided polygon "sun" and straight lines ([annotated](screenshots/annotated/03-baseem-b-spread2-defects.jpg)). It reads as code-generated, not hand-drawn. The "162 MHz" annotation appears struck through where the sketch crosses it.
- **60 s:** Page-turning works with arrows, keys and tabs. Spreads 2 and 3 show colliding labels and a card cut off by the page edge [Observed]. About 60% of every spread is empty grid. The Logreader decoder is the most impressive interactive in the set for engineers, and opaque for everyone else.

**Questions from the brief**
- **Personality:** Yes.
- **Expensive:** No.
- **Memorable:** Partly ("the notebook one").
- **Makes you want to hire:** For developers, somewhat. For recruiters, the handwriting and paper cost credibility.

**Visual audit**
- **Typography:** Instrument Serif, Caveat, Source Serif 4 and JetBrains Mono: four families. Caveat is an overused "handwriting" font.
- **Composition:** A two-page spread on a 16:9 screen leaves the right page mostly empty.
- **Tablet:** The spread shrinks to small type at 834 px ([screenshot](screenshots/pages/baseem-b--tablet-light-1s.jpg)).
- **Mobile:** The header wraps "day / night" onto its own line.
- **Illustration:** This is the weakest element. Real hand drawing or a commissioned illustrator would make this concept work, and code-drawn boxes do not.

## Baseem C: System Atlas

**First impressions**
- **5 s:** [Observed] A drawing-sheet border, "Baseem Missaghi" in condensed sans, and a timeline chart with lanes and dial glyphs in orange rings. [Judgement] "A data visualisation." Intriguing to engineers, cold to everyone else.
- **15 s:** Reading the chart left to right, the eye finds learning repositories in 2017–18, then **almost nothing until 2026**, where every real project crowds together ([annotated](screenshots/annotated/04-baseem-c-atlas.jpg)). This is the most damaging message in the set for a job seeker, because it implies a six-year gap. In reality those years are simply undocumented.
- **60 s:** Clicking a node opens a callout that covers the node it describes. The Overview lens is a plain modal. On the project page, the exploded isometric is a genuinely good idea, but at 100% explode two of the seven plates are clipped out of view ([annotated](screenshots/annotated/06-baseem-c-explode-clipped.jpg)).

**Phone:** [Observed] The atlas becomes a long column of unlabelled dots ([annotated](screenshots/annotated/05-baseem-c-mobile-atlas.jpg)).

**Visual audit**
- **Typography:** IBM Plex Condensed is competent and generic. The title block is the best-designed object here.
- **Composition:** The sheet border, zone letters and title block are decoration from technical drawing that the visitor never uses.
- **Colour:** Black, white and orange: functional, not ownable.

## Cyclebyte A: The Catalogue

**First impressions**
- **5 s:** [Observed] "Software, numbered and kept." in DM Serif, two "doors" (For organisations / For everyone), then colourful covers. [Judgement] The most attractive first screen in the set, thanks to the colour and the tilted phone screenshots. The headline describes the numbering system, not what the company does ([annotated](screenshots/annotated/07-cyclebyte-a-first-screen.jpg)).
- **15 s:** The CB-001…006 index on the left, the filter pills and "6 catalogued" read as internal bookkeeping. The covers are one sunburst motif, recoloured.
- **60 s:** The empty dashed "Client work: None published yet" plate ([annotated](screenshots/annotated/09-cyclebyte-a-empty-client-plate.jpg)), a product-label table (a good idea, rendered as a nutrition label), then "Company facts" with three "Not published", one "To confirm" and one "In preparation" ([annotated](screenshots/annotated/08-cyclebyte-a-company-facts.jpg)).

**Project page:** The Matchroom page is the most commercial page in the set: a large cover, a primary call to action and a screenshot strip.

**Visual audit**
- **Typography:** DM Serif Display with Hanken Grotesk is a 2020s default pairing.
- **Composition:** A solid grid.
- **Art direction:** The covers are the only original graphics in the six concepts, and they need variation and meaning.
- **Craftsmanship:** Consistent.

## Cyclebyte B: Capability Statement

**First impressions**
- **5 s:** [Observed] A huge expanded-black "Cyclebyte" with its descenders sitting on the subtitle ([annotated](screenshots/annotated/10-cyclebyte-b-masthead-collision.jpg)), a red "Rev. 2026-12" tag and big red numerals. [Judgement] The most confident first screen typographically, though Swiss poster style is a well-worn genre.
- **15 s:** "Capability statement. A small, founder-led software company…" The page is clearly a document.
- **60 s:** Competencies with "Evidence:" links, past performance labelled "not client engagements", then a vendor checklist where 7 of 10 items are "Not available" or "In preparation" ([annotated](screenshots/annotated/11-cyclebyte-b-vendor-checklist.jpg)). The A4 toggle is a neat trick that a procurement officer would never use: they want a PDF.

**Project page:** "PP-01" wraps at the hyphen ([annotated](screenshots/annotated/12-cyclebyte-b-project-wrap.jpg)).

**Visual audit**
- **Typography:** Archivo at width 125 and weight 900 is strong.
- **Content:** Zero imagery on the homepage, and dense text everywhere else.
- **Grid:** The 12-column grid is disciplined.
- **Emotional range:** None.

## Cyclebyte C: The Cycle

**First impressions**
- **5 s:** [Observed] "Software doesn't end at launch." in heavy black grotesk with a blue "launch.", next to a large ring of six phases with a pointer. [Judgement] The best headline in the set: it states a belief. The ring is memorable but reads as a generic process diagram, and its bottom labels are upside-down ([annotated](screenshots/annotated/13-cyclebyte-c-ring.jpg)).
- **15 s:** Scrolling turns the ring. Inactive phases fade to 25% opacity, so at rest most of the page is pale and unreadable ([annotated](screenshots/annotated/14-cyclebyte-c-faded-phases.jpg)). axe reports 51 contrast failures.
- **60 s:** Each phase has pill tags and an evidence card. Then come six tiny identical app tiles with dial icons, and the products vanish ([annotated](screenshots/annotated/15-cyclebyte-c-app-tiles.jpg)). "Talk to the engineer" is good, but "Client engagements: None published yet · Registrations: None published" sits beside it.

**Project page:** The Elevé page is the best project page visually, because a large real screenshot leads it.

**Visual audit**
- **Typography:** Schibsted Grotesk at 900 is confident.
- **Colour:** Six phase colours with no hierarchy.
- **Motion:** The ring rotation is smooth but contributes nothing beyond "process".
- **Composition:** Large empty gaps between phases on desktop.

## Open Workshop (companion)

- **5 s:** "The workshop door is open." in Space Grotesk, plus a dark split-flap board.
- **15 s:** The flaps settle into project names and statuses.
- **60 s:** A logbook of six entries.

[Observed] While the flaps animate, the board is unreadable ([annotated](screenshots/annotated/16-workshop-flap-garble.jpg)). Screen readers receive the text letter by letter, and axe flags six critical ARIA errors. [Judgement] An airport-board aesthetic is a cliché, and four of six rows say "in development" or "archived", which turns a status board into a list of unfinished things.

## Ecosystem pages

The three pairing pages are presentation boards (two iframes, a brand board, and shared/independent lists). They serve this review well, but they are not experiences to score as visitor-facing design.

[Observed] In every pairing, both halves share monospace labels, CB chips and the dial glyph, so the "independent" columns are less independent than claimed. See [brand-ecosystem-review.md](brand-ecosystem-review.md).

## Where genuine craftsmanship exists

- **Baseem A:** the revision diff as an idea, and the decision log, "what went wrong" and AI note as content.
- **Baseem B:** the Logreader decoder. It is a real 168-bit unpacking, field-highlighting and checksum tool.
- **Baseem C:** the title block, and the isometric idea before it clips.
- **Cyclebyte A:** the generated covers as a starting point, and the Matchroom product page.
- **Cyclebyte B:** the masthead's typographic energy.
- **Cyclebyte C:** the headline, and the Elevé project page.

## Where it feels unfinished, generic or amateur

- Code-drawn "hand" sketches.
- Recoloured identical covers and icons.
- The mono-label rash.
- Pill tags.
- Disclaimers as design elements.
- Upside-down labels, collisions, clipped plates and hyphen wraps.
- Empty thirds of the screen.
- A misleading chart.
- A drawing that advertises a career gap.
