# Design References — Shared Catalogue

**Phase 1 (round 2)** · captured 2026-12-07

**Scope:** 120 sites attempted across two crawls; **107 verified** by loading them in a real browser (headless Chromium) at 1440×900 and 390×844. For each, the computed fonts, colours, WebGL use, video count, page weight, load time, reduced-motion rules, mobile overflow and libraries were recorded. Raw data: [`../data/crawl-results.json`](../data/crawl-results.json) (`batch: "round-2"` marks the new sites). Screenshots: [`../screenshots/`](../screenshots/) as `<id>-desktop.jpg` and `<id>-mobile.jpg`.

**Round 1** (70 verified sites: developer portfolios, award studios, tech companies, architecture, automotive, museums, science) is critiqued in full in [archive/round-1/reference-websites.md](../archive/round-1/reference-websites.md). This document adds **37 new verified sites** chosen for the two-brand brief — software development firms, independent software studios, founder-and-company pairs, and privacy-first product makers — then picks the most relevant references from both rounds for each brand.

Labels: **[Measured]** crawl data · **[Known]** public fact · **[Opinion]** creative judgement.
Measurement caveats: weight under-counts (only `Content-Length` responses); library detection is heuristic; reduced-motion detection sees same-origin CSS only.

### Gallery coverage
Awwwards, CSS Design Awards, SiteInspire, Observable and HashiCorp returned 502/429 to automated browsers. I used Awwwards' published [evaluation criteria](https://www.awwwards.com/about-evaluation) and visited award winners directly. godly.website now redirects to recent.design (verified). Land-book was verified. Behance requires login to browse projects and blocks automation. GitHub API access in this session is scoped to the portfolio repository, so open-source projects were verified via the npm registry instead ([technical-research.md](technical-research.md)).

### Status of the two domains
`baseem.dev` and `cyclebyte.dev` are both **registered with DNS zones** (Google Cloud DNS and Squarespace DNS respectively) but have **no address records**, so neither serves a site today. [Measured via DNS lookup, 2026-12-07.] Nothing existing needs to be preserved or redirected. Note: every `.dev` domain is on browsers' HSTS preload list, so both sites must be HTTPS-only. [Known]

---

## Part A — New significant references (full critique)

### A1. 37signals — [37signals.com](https://37signals.com) · company + product ecosystem
- **First impression** [Measured]: A full-bleed pink (`#cf6fb6`) page whose homepage *is* a numbered list of principles — "00. Start here · 01. An obligation to independence · 02. Work isn't war · 03. Small teams · 04. Profit motive …" — with product names (Basecamp, HEY, Fizzy, ONCE) in the top nav. 117 KB.
- **Typography**: Lab Grotesque, one size, no hierarchy games.
- **Storytelling**: The company *is* its beliefs; products are evidence of them.
- **Ecosystem** [Known/Measured]: The founder's personal site ([dhh.dk](https://dhh.dk)) introduces him by his creations ("creator of Ruby on Rails, creator of Omarchy, co-owner of 37signals…"). Each product has its own domain and its own visual identity ([basecamp.com](https://basecamp.com), [hey.com](https://www.hey.com)).
- **Learn** [Opinion]: **A small company can lead with a numbered set of principles** — directly relevant to Cyclebyte's free/no-ads/no-subscriptions/no-IAP/no-data philosophy. Products with their own identity under one parent is the endorsed-brand model in practice.
- **Avoid**: The tone is polemical; it works for founders with a 20-year public record. Cyclebyte should state principles calmly and *prove* them.

### A2. Sindre Sorhus — [sindresorhus.com](https://sindresorhus.com) · one person, many apps
- **Measured**: 56 KB; avatar, name, "Full-Time Open-Sourcer & App Maker", two buttons: **Apps** and **Code**.
- **Learn**: The closest real analogue to Baseem plus Cyclebyte's apps: a single person whose output is a *catalogue of small apps plus open source*, presented with total simplicity. Two buttons = two audiences.
- **Avoid**: No commercial-services story; personality is carried entirely by reputation.

### A3. Simon Willison + Datasette — [simonwillison.net](https://simonwillison.net) / [datasette.io](https://datasette.io) · person and product, two domains
- **Measured**: Weblog is dense, dated and link-rich (Helvetica Neue/Georgia, ~1.6 MB); Datasette has its own lilac-and-blue identity and documentation-first nav (Uses, Documentation, Tutorials, Examples, Plugins).
- **Learn**: Separation by *purpose*: the person writes and thinks in public; the product site is task-oriented. Cross-links are constant but each site stands alone. Publishing working notes (TILs) builds enormous credibility over time.
- **Avoid**: Visual design is secondary on both. Not an award-level model.

### A4. Mitchell Hashimoto + Ghostty — [mitchellh.com](https://mitchellh.com) / [ghostty.org](https://ghostty.org)
- **Measured**: Personal site is ~104 KB of plain biography with links to the companies and products ("I'm a developer living in Los Angeles… co-founded HashiCorp… I started Ghostty…"). Ghostty's site is a dark product page with an animated ASCII ghost *rendered in the terminal's own style* — a terminal aesthetic **earned** by a terminal product.
- **Learn**: The personal site lets the work speak; the product owns the spectacle. Also a clean lesson on the brief's "no terminal themes" rule: the aesthetic is legitimate only when it *is* the product.

### A5. Tobias van Schneider + Semplice — [vanschneider.com](https://vanschneider.com) / [semplice.com](https://www.semplice.com)
- **Measured**: Personal site: Maison Neue, "I CREATE; THEREFORE I AM", numbered nav (01 ThreeRooms, 02 Essays…), **12 videos, ~37 MB**. Semplice (his product): yellow/black commercial page, ~19 MB.
- **Learn**: A strong creative personality and a commercial product can coexist with different temperatures — expressive person, commercial product.
- **Avoid**: Weight. Founder ego can eclipse the product.

### A6. Evil Martians — [evilmartians.com](https://evilmartians.com) · engineering consultancy with a strong brand
- **Measured**: Martian Grotesk + Martian Mono (their own typefaces; Martian Mono is open-source and appears in [Mullvad](https://mullvad.net)'s site too), dark maroon `#18000f`, giant wordmark, "Design and engineering consultancy for developer tools, AI and cybersecurity startups". Nav includes **Open Source**, **Products** and **Brand guidelines**. Astro, ~838 KB.
- **Learn**: A consultancy whose credibility rests on **open-source tools and its own typefaces** — engineering output as marketing. A narrow, named audience ("for developer tools… startups") beats "we build everything".
- **Avoid**: Alien/space playfulness is theirs.

### A7. thoughtbot — [thoughtbot.com](https://thoughtbot.com)
- **Measured**: Dark brown `#201313`, PP Mori + Cosmica + JetBrains Mono, real staff photos in coloured shapes, "When the stakes are high, experience matters". ~7 MB.
- **Learn**: Real people as proof. Their decades of open source and public playbook (known) back the claim.
- **Avoid**: Team-photo hero is impossible — and dishonest to imitate — for a one-person company.

### A8. Atomic Object — [atomicobject.com](https://atomicobject.com)
- **Measured**: URW DIN + Merriweather italic, black hero "Custom Software Development + Design — Move faster. Build for impact. Never compromise on quality." Nav: Offerings, Platforms, Industries, Portfolio, Team. GSAP, Webflow, ~2.7 MB.
- **Learn**: Classic, procurement-friendly information architecture (offerings × industries × platforms). Their long-running engineering blog (known) is their credibility engine.
- **Avoid**: Generic tagline language.

### A9. ustwo / Metalab / Instrument — digital product studios
- **ustwo** [Measured]: ABC Diatype Condensed at **196 px** ("DIGITAL PRODUCTS PEOPLE STICK WITH"), bold colour fields. **Metalab**: "We make interfaces" in serif italic over a dark 3D render; client list as left nav. **Instrument**: viewport-wide "INSTRUMENT" wordmark over video; **Instrument Sans/Serif are their own open-source typefaces** [Known].
- **Learn**: Studios use one huge typographic gesture as identity. Instrument's open-source fonts show how a studio's craft becomes a public good.
- **Avoid**: Weights of 9–13 MB (Metalab, Instrument); cookie banners on all three.

### A10. Iconfactory — [iconfactory.com](https://iconfactory.com) · small independent studio, 25+ years
- **Measured**: "Be iconic." "For over 25 years, we've helped clients create beautiful, friendly, and engaging apps." Nav: **Services, Apps, Blog, Contact** — services and own products side by side. ~9.9 MB.
- **Learn**: **The exact business shape Cyclebyte has: client services + own apps.** Their own apps prove the craft they sell.
- **Avoid**: Promotional banner layout.

### A11. Cultured Code — Things — [culturedcode.com/things](https://culturedcode.com/things/)
- **Measured**: Calm off-white `#f2f5f7`, app icon, one sentence, an App Store Awards laurel (their real award), ~530 KB.
- **Learn**: A single product page with nothing but the product. Real awards, displayed modestly.

### A12. Fossify — [fossify.org](https://www.fossify.org) · privacy-first free apps
- **Measured**: Pale green `#fbfcf8`, three value statements with icons: **"No ads · No unnecessary permissions · Open source"**, app screenshots on phones. Astro, ~424 KB.
- **Learn**: Strong precedent for stating a product philosophy as a compact row. **Important** [Opinion]: Cyclebyte's five principles must therefore look *distinctively Cyclebyte* (the product-label concept), not like Fossify's icon row.

### A13. Mullvad / Kagi / Plausible / Fathom / Organic Maps / Standard Notes / Obsidian — values-led products
- **Measured**: Mullvad "Privacy is for the people" (Martian Mono, navy `#192e45`, yellow CTA); Kagi "100% user-funded. 0% advertising."; Plausible and Fathom position as privacy-first analytics (~98 KB and ~236 KB); Organic Maps "No ads. No tracking." with every store badge; Standard Notes "Free your mind."; Obsidian "Sharpen your thinking." (free, private, ~503 KB).
- **Learn**: Values-led products state their position in the first line, then **make it verifiable** — open source, audits, transparent funding. That matters doubly given the finding that 97% of "Data Not Collected" App Store labels conflict with their own privacy policies ([cyclebyte/audience-research.md C8](../cyclebyte/audience-research.md)).
- **Avoid**: Every one of them says "privacy"; the word alone no longer differentiates.

### A14. Oxide RFD — [rfd.shared.oxide.computer](https://rfd.shared.oxide.computer)
- **Measured**: A searchable, public index of design documents with number, title, status (PUBLISHED) and updated date; SuisseIntl + GT America Mono, ~110 KB.
- **Learn**: **Design documents as a public artifact** — the model for the Baseem "Design Doc" direction ([../baseem/creative-directions.md](../baseem/creative-directions.md)).

### A15. Pentagram / FIELD.IO — design practices
- **Measured**: Pentagram: Plain typeface, architecture photography, 21 videos, ~22 MB; FIELD.IO: DM Sans/Mono, ~45 MB, 18 videos.
- **Learn**: Pentagram's partner model (individual partners with their own reputations inside one firm) is a relevant analogue for "person inside company". FIELD's practice/impact nav for research-led work.
- **Avoid**: Both are heavy and gated by cookie banners.

### A16. Founders' minimal personal sites — Brian Lovin, Frank Chimero, levels.io
- **Measured**: Brian Lovin ~99 KB, one sentence; Frank Chimero ~2 KB, Courier on green-grey, links to **Studio Frank** (his studio); levels.io ~174 KB, photo, blog, "projects", "stats".
- **Learn**: Personal sites of people with companies often shrink to a pointer — "here's who I am, here's what I make". Chimero's link from person to studio is the minimal two-brand bridge.

---

## Part B — Measured comparison of round-2 groups

| Group | n | Median weight | Median load | WebGL | Reduced-motion rules |
|---|---|---|---|---|---|
| Software development firms/agencies | 9 | ~3.2 MB | ~3.2 s | 2 | 7 |
| Founders' personal sites | 8 | ~139 KB | ~1.1 s | 1 | 2 |
| Independent/privacy product makers | 15 | ~503 KB | ~1.3 s | 1 | 9 |

Round-1 groups for comparison ([archive](../archive/round-1/competitive-analysis.md#4-measured-comparison)): indie developer portfolios ~472 KB; award studios ~10.2 MB; tech companies ~1.3 MB.

**[Opinion]** Agencies are heavy and look alike (dark hero, team photos, cookie banner). Founders' sites are light and plain. Values-led product makers are light and clear but visually conventional. **Nobody in these groups combines award-level design, lightness, and verifiable values** — the opening for both brands.

---

## Part C — Reference shortlist per brand

### For Baseem.dev (individual engineer)
| Reference | Why | Round |
|---|---|---|
| [ciechanow.ski](https://ciechanow.ski) | Interactive explanation as proof of understanding | 1 |
| [samwho.dev](https://samwho.dev) | Backend concepts made visual | 1 |
| [rfd.shared.oxide.computer](https://rfd.shared.oxide.computer) | Design docs as public artifacts | 2 |
| [lynnandtonic.com](https://lynnandtonic.com) | Versioned personal site; book-like TOC | 1 |
| [gwern.net](https://gwern.net) | Sidenotes for reasoning | 1 |
| [stripe.press](https://stripe.press) | Editorial craft; per-item identity | 1 |
| [mitchellh.com](https://mitchellh.com) | Person site that points to products | 2 |
| [simonwillison.net](https://simonwillison.net) | Working in public | 2 |
| [rauno.me](https://rauno.me) / [paco.me](https://paco.me) | Micro-interaction craft at tiny weight | 1 |
| [earth.nullschool.net](https://earth.nullschool.net) | Data as interface (IoT/data viz) | 1 |

### For Cyclebyte.dev (company)
| Reference | Why | Round |
|---|---|---|
| [37signals.com](https://37signals.com) | Principles as homepage; product ecosystem | 2 |
| [iconfactory.com](https://iconfactory.com) | Services + own apps, small studio | 2 |
| [teenage.engineering](https://teenage.engineering) | Products as numbered objects | 1 |
| [panic.com](https://panic.com) | Independent maker with personality | 1 |
| [oxide.computer](https://oxide.computer) | Engineering credibility through specificity | 1 |
| [evilmartians.com](https://evilmartians.com) | Consultancy credibility via open source and own type | 2 |
| [atomicobject.com](https://atomicobject.com) | Procurement-friendly IA | 2 |
| [fossify.org](https://www.fossify.org) / [organicmaps.app](https://organicmaps.app) | Values row precedent (to differ from) | 2 |
| [big.dk](https://big.dk) / [snohetta.com](https://www.snohetta.com) | Practice presenting projects with per-project glyphs | 1 |
| [cooperhewitt.org](https://www.cooperhewitt.org) | Institutional typography and collection records | 1 |

### For the ecosystem
| Pair | Model |
|---|---|
| [dhh.dk](https://dhh.dk) ↔ [37signals.com](https://37signals.com) ↔ product domains | Founder + company + endorsed products |
| [simonwillison.net](https://simonwillison.net) ↔ [datasette.io](https://datasette.io) | Person writes; product documents |
| [mitchellh.com](https://mitchellh.com) ↔ [ghostty.org](https://ghostty.org) | Minimal person; expressive product |
| [vanschneider.com](https://vanschneider.com) ↔ [semplice.com](https://www.semplice.com) | Expressive person; commercial product |
| [frankchimero.com](https://frankchimero.com) → Studio Frank | Person points to practice |
| [sindresorhus.com](https://sindresorhus.com) | Person *is* the catalogue (no separate company site) |
