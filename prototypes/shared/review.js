/* Self-evaluation data for the exhibition. Scores are the designer's judgement after reviewing
   desktop and mobile renders in Chromium; they are not user-research results. */
window.CRITERIA = ["Visual excellence", "Originality", "Memorability", "Credibility", "Audience relevance", "Navigation", "Mobile", "Accessibility", "Performance", "Brand differentiation", "Storytelling", "Feasibility"];

window.CONCEPTS = [
  { key: "baseem-a", brand: "Baseem", name: "The Design Doc", tag: "A person written up as a living design document.",
    home: "baseem-a/index.html", project: "baseem-a/project.html", projectName: "Conspectus RFD",
    scores: [7, 7, 7, 9, 9, 8, 8, 8, 9, 7, 8, 9],
    works: ["The revision scrubber turns 'experience' into a diff you can drag; it is the most honest way the set shows growth without inventing dates.", "Reads like an engineer thinks: goals, non-goals, decisions with the rejected option beside them.", "Lightest page in the set; plain HTML with progressive enhancement."],
    blocks: ["Visually the quietest concept; at a glance it can pass for a well-set blog.", "The type pairing (Newsreader + mono) is tasteful but familiar in developer portfolios.", "Margin notes vanish below 1100 px and become tap-to-open footnotes, which few people will tap."],
    award: "Make the revision history the hero: a full-bleed, typographic diff that animates through the years on load, with each project appendix as its own beautifully set document.",
    fixed: ["Margin notes were placed against the viewport, not the column, adding 336 px of sideways scroll at 1440 px. Fixed (the asides were closing their paragraphs)."] },
  { key: "baseem-b", brand: "Baseem", name: "Field Notes", tag: "An engineering notebook you turn page by page.",
    home: "baseem-b/index.html", project: "baseem-b/project.html", projectName: "Logreader journal + live AIS decoder",
    scores: [8, 8, 9, 7, 7, 6, 6, 6, 8, 9, 9, 6],
    works: ["The most personal concept: curiosity and judgement come through in the sketches and the margin.", "The live AIS decoder on the Logreader page is real: a gpsd test sentence decodes field by field, bit by bit.", "Sketches draw themselves; the spreads feel made by hand without images."],
    blocks: ["Horizontal page-turning is delightful once and slower than scrolling every time after.", "Handwriting (Caveat) and green grid paper risk reading as whimsical to a hiring manager in a hurry.", "Below 820 px it falls back to a plain vertical stack and loses most of its charm."],
    award: "Commission or draw real sketches for each project, keep handwriting to annotations only, and make page turns physical (curl, shadow) with a fast index for people in a hurry.",
    fixed: ["Removed the unverified '$25 computer' claim from the Logreader spread."] },
  { key: "baseem-c", brand: "Baseem", name: "System Atlas", tag: "Every project drawn as one engineering sheet.",
    home: "baseem-c/index.html", project: "baseem-c/project.html", projectName: "Matchroom exploded architecture",
    scores: [8, 9, 8, 9, 8, 7, 5, 6, 8, 8, 7, 6],
    works: ["One drawing shows breadth, depth and lineage at once: Logreader → aisToAR → Pelorus is visible, not claimed.", "The title block is a résumé header that recruiters scan instantly (status, US citizen, UTC+8, contact).", "The exploded isometric Matchroom sheet explains an architecture faster than a paragraph."],
    blocks: ["Dense: label collisions appeared in the first render and needed manual placement, which will not scale as projects are added.", "On phones the atlas becomes a long vertical chart with lane labels shortened to one word.", "SVG nodes need more keyboard and screen-reader work to reach parity with the Overview lens."],
    award: "Give the atlas a data-driven layout engine with collision avoidance, zoom from career to component level, and transitions from a node straight into its exploded sheet.",
    fixed: ["Axis label collision ('2021–22 compressed' over year labels): replaced by an axis break mark and a note.", "Clipped Logreader label at the top edge and dot labels overlapping: lanes re-spaced, labels placed per dot.", "Mobile lane headers ran together: short lane names.", "Mobile isometric labels were cut at the right edge: plate stack moved left."] },
  { key: "cyclebyte-a", brand: "Cyclebyte", name: "The Catalogue", tag: "Software numbered and kept, like an imprint's list.",
    home: "cyclebyte-a/index.html", project: "cyclebyte-a/project.html", projectName: "Matchroom · CB-004",
    scores: [8, 6, 7, 8, 8, 8, 8, 8, 8, 7, 6, 8],
    works: ["Two equal doors (Services, Apps) resolve the 'agency or app studio?' question on the first screen.", "Generated covers give every product a consistent plate even before it has screenshots.", "The product label makes privacy claims checkable and marks them 'verification pending'."],
    blocks: ["Closest to familiar product-studio sites; the cover art carries most of the originality.", "Little story: it says what exists, not why the company works this way.", "Services door has nothing to show yet ('None published'), which is honest but thin."],
    award: "Turn the catalogue into a physical object: printable, numbered plates with a colophon, a running edition count and covers that evolve with each release.",
    fixed: [] },
  { key: "cyclebyte-b", brand: "Cyclebyte", name: "Capability Statement", tag: "A procurement document that is also a website.",
    home: "cyclebyte-b/index.html", project: "cyclebyte-b/project.html", projectName: "PP-01 Conspectus",
    scores: [7, 6, 7, 9, 7, 8, 8, 9, 10, 8, 5, 9],
    works: ["The Web / A4 toggle re-flows the page into a printable sheet: genuinely useful to a buyer.", "Every figure prints its source file beneath it; gaps (no ACR, no published registrations) are stated.", "Fastest and most accessible page in the set."],
    blocks: ["Narrow audience: reads as government contracting first and small business second.", "Swiss-red and expanded grotesk are bold but expected for the genre.", "No emotional hook; nothing here says why someone would enjoy working with Cyclebyte."],
    award: "Keep it as the Company / For procurement page of whichever direction wins; it is the strongest supporting page, not a homepage.",
    fixed: ["The masthead and the contact address overflowed a 390 px phone by 34 px. Fixed with a smaller minimum size and wrapping."] },
  { key: "cyclebyte-c", brand: "Cyclebyte", name: "The Cycle", tag: "A method you can watch turn: understand → evolve.",
    home: "cyclebyte-c/index.html", project: "cyclebyte-c/project.html", projectName: "Elevé through six phases",
    scores: [9, 8, 9, 7, 8, 7, 7, 6, 7, 8, 9, 7],
    works: ["The most memorable first screen: a draggable ring and 'Software doesn't end at launch.'", "Each phase is backed by a real artefact (tests, migrations, an IndexedDB failure caught in operation).", "The Elevé page proves the method on one product instead of describing it."],
    blocks: ["A one-person company presenting a six-phase method can read as bigger than it is; the founder quote has to carry that.", "Scroll-driven rotation and six colours need careful contrast and reduced-motion handling.", "Ring interaction on touch competes with page scroll."],
    award: "Make the ring the navigation for the whole site and the evidence for each phase live (CI status, uptime, release notes) once those feeds exist.",
    fixed: ["Phase pointer was off-centre on the active phase; ring mapping corrected.", "Removed staff-implying 'we' from the navigation."] }
];

window.ECO_SCORES = {
  criteria: ["Relationship clarity", "Separation", "Recruiter path", "Buyer path", "Maintenance"],
  rows: [
    { key: "author-imprint", name: "Author & Imprint", pair: "Design Doc + Catalogue", scores: [9, 6, 9, 7, 9], note: "Clearest metaphor; the two serifs make the sites feel related enough to blur." },
    { key: "workshop-logbook", name: "Workshop & Logbook", pair: "Field Notes + Open Workshop", scores: [8, 9, 7, 7, 6], note: "Most distinct pair; the notebook asks more of a recruiter's time." },
    { key: "practice-principal", name: "Practice & Principal", pair: "System Atlas + The Cycle", scores: [8, 8, 8, 9, 7], note: "Best for a buyer; the shared ring needs discipline to avoid a sub-brand look." }
  ]
};

window.RECOMMENDATION = {
  baseem: "Design Doc as the base, with the System Atlas brought in as Figure 1 of §3.",
  cyclebyte: "The Cycle as the homepage, with the Capability Statement as its Company / For procurement page.",
  why: [
    "Design Doc scored highest for Baseem (96/120) on credibility, audience fit, mobile and feasibility, which matter most for an active job search. Its weakness is visual quietness, and the Atlas, the most original Baseem drawing, fixes that inside one figure without having to work as a whole site on a phone.",
    "The Cycle scored 92 and Capability Statement 93; they do different jobs. The Cycle is the most memorable company story in the set, and the Capability Statement is the most credible supporting page. Together they cover a curious visitor and a procurement reader.",
    "The pair keeps the two brands far apart: a reading serif and drawings for the person, a heavy grotesk and colour for the company. The shared elements stay small: CB numbers, mono identifiers and a blue in the same family.",
    "Field Notes is the most personal concept and should not be lost; its live AIS decoder and sketches can become a project-page format for Logreader and Pelorus."
  ],
  caveat: "This is a recommendation for review, not a decision. Scores are judgement from rendered prototypes, not user testing."
};
