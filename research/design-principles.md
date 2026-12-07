# Design Principles — Baseem & Cyclebyte

**Phase 1 (round 2)** · 2026-12-07

Fourteen principles that apply to **both** sites, each written so it can be **tested** in Phase 2. Updated from round 1's twelve ([archive/round-1/design-principles.md](archive/round-1/design-principles.md)); principles 13 and 14 are new for the two-brand ecosystem. These are **[Opinion]**, grounded in the evidence cited in the audience research.

| # | Principle | Baseem.dev reading | Cyclebyte.dev reading | Test |
|---|---|---|---|---|
| 1 | **Content is never behind the experience** | Name, role, availability and contact readable with no interaction | What Cyclebyte does, for whom, and how to contact readable with no interaction | First viewport passes the 5 s test with JS disabled |
| 2 | **Every effect carries information** | Motion only on figures, margin notes, drawings | Motion only on plates, labels, status | Remove each animation: if nothing is lost, delete it |
| 3 | **Show the thinking, not just the thing** | Decisions, alternatives, verification, failure in every flagship | How engagements run; what clients own afterwards | Each case study has a decision with alternatives (Baseem) / an ownership section (Cyclebyte) |
| 4 | **Proof over claims** | Live links, repos, real numbers | Live apps, product labels, real case studies, facts page | No adjective without a link or number nearby |
| 5 | **Never fabricate** | No invented metrics, titles or years | No invented clients, staff, testimonials, logos, registrations | Every metric has source/date; every identifier exists |
| 6 | **Constant frame, variable cover** | One case-study template; each project has its own glyph/figure | One catalogue entry template; each app has its own accent/plate | New project added without new layout code |
| 7 | **Fast is a feature** | ≤ 200 KB homepage | ≤ 500 KB homepage | Measured; LCP < 1.5 s / 2.0 s on mid-range Android |
| 8 | **Accessible by construction** | WCAG 2.2 AA | WCAG 2.2 AA + public accessibility statement | Automated checks + manual keyboard and screen reader |
| 9 | **Native behaviour is sacred** | No scroll hijacking, real links, back button works | Same | Back/forward, middle-click, text selection all work |
| 10 | **Specific voice, human authorship** | "I", technical and reflective | "Cyclebyte" + signed "I", plain and calm | No banned words; read-aloud test |
| 11 | **Values shown, not just stated** | Privacy-first architecture explained in case studies | Product label + network disclosure; no trackers on the site | Every app claim verifiable from its page |
| 12 | **Built to iterate** | Content model first, design second | Same | Adding a project = adding a record + narrative |
| 13 | **Same facts, different stories** *(new)* | Engineering narrative | Product/client narrative | Facts render from one record; no prose copied between sites |
| 14 | **Each site leads with itself** *(new)* | Baseem's CTAs are employment; Cyclebyte mentioned once | Cyclebyte's CTAs are enquiries; founder named, not featured in hero | A homepage screenshot of each is unmistakable; CTAs never cross |

---

## Visual standards (both sites)

- Text contrast ≥ 4.5:1 (all proposed palettes checked — see the creative-direction docs); large text and UI ≥ 3:1.
- The shared signal colour means **live / verified** on both sites and nothing else. Text-safe `#B5390F`; fill `#FF6B35`.
- The shared mono typeface is used only for facts: IDs, dates, versions, metadata.
- Focus rings visible and identical across both sites.
- Motion respects `prefers-reduced-motion` (WCAG 2.3.3, technique C39).

## The avoid list, with reasons

| Avoid (from the brief) | Why [Opinion unless noted] |
|---|---|
| Generic SaaS templates, bento grids | The template sameness hiring managers report (round-1 F9) |
| Gradients, glassmorphism, glows | Decoration with no information (principle 2) |
| Decorative animation | Principle 2; performance (7) |
| Fake statistics, fake testimonials, stock employees | Principle 5; the brief's explicit constraint |
| Generic copy | Principle 10 |
| Terminal themes | A cliché for developer sites; signals "front-end theme" not engineering |
| Technology badges / logo walls | Say nothing about judgement; recruiters can read a stack written in words |
