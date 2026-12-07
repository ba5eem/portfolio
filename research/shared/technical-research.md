# Technical Research — Two Sites, One System

**Phase 1 (round 2)** · 2026-12-07

Labels: **[Finding]** sourced, measured or verified · **[Opinion]** judgement. **No framework or stack is selected here.** Phase 2 makes that decision after you choose a creative direction.

The library landscape (npm versions, licences, publish dates, downloads) and the technique-by-technique evaluation from round 1 still hold and aren't repeated: see [archive/round-1/technical-research.md §2–3](../archive/round-1/technical-research.md#2-library-landscape-verified-via-npm-2026-12-07). This document adds what round 2 needs: **two domains, one content source, one design system**.

---

## 1. Measured baseline from the crawl

[Finding — [data/crawl-results.json](../data/crawl-results.json), 107 verified sites, 1440×900 desktop, 4 s settle; transfer weights are what the page loaded in that window]

| Group | Median transfer | Median load | Observation |
|---|---|---|---|
| Indie engineer portfolios (round 1) | ~472 KB | — | Fast, mostly static |
| Award-winning studios (round 1) | ~10.2 MB | — | WebGL, video, loaders |
| Tech companies (round 1) | ~1.3 MB | — | Product imagery |
| Software development firms (round 2) | ~3.2 MB | ~3.2 s | Stock imagery, tracking scripts, video |
| Founder / personal sites (round 2) | ~139 KB | ~1.1 s | Text-first |
| Privacy-focused product makers (round 2) | ~503 KB | ~1.3 s | Screenshots, few scripts |

**[Opinion]** Being fast is itself a differentiator against the development-firm group that Cyclebyte competes with. The founder-site median (~139 KB) is the natural bar for Baseem.dev; the product-maker median (~0.5 MB) is a realistic ceiling for Cyclebyte.dev, which needs screenshots.

---

## 2. Rendering techniques by role

[Opinion; capability facts as cited in round 1]

| Need | First choice | Escalate to | Never |
|---|---|---|---|
| Architecture drawings (Baseem) | Hand-authored or generated **SVG**, server-rendered, keyboard-focusable nodes with descriptions | Interactive SVG with a small script (select a node, highlight its edges); an `@xyflow`-style library only if pan/zoom is truly needed | Canvas-only diagrams with no text equivalent |
| Data charts (benchmarks, sensor data) | **SVG** via a charting library such as D3 or Observable Plot, rendered at build time where possible | Client-side interactivity on the same SVG | Charts without a data table or summary |
| Signature visual (one per site, optional) | SVG + CSS/WAAPI | WebGL via OGL (small) or three.js only if it **shows real data or real software** | Decorative shaders, particles, cursor trails |
| Product imagery (Cyclebyte) | Optimised raster (AVIF/WebP with fallback), correct `width`/`height`, lazy below the fold | Short, muted, captioned video with a poster frame | Autoplaying background video |
| Page transitions | Native **View Transitions** (same-origin), progressive | — | JS routers that break back/forward or no-JS reading |
| Scroll effects | CSS **scroll-driven animations** for progress/reveal | — | Scroll hijacking / smooth-scroll libraries |
| Procedural graphics (per-project glyphs) | Deterministic SVG generated **at build time** from the project ID (seeded) | — | Runtime randomness that changes on every load (bad for caching and recognition) |

### Procedural graphics — the strongest fit for this ecosystem
[Opinion] A seeded generator (input: `CB-007` + a few project attributes such as domain and platforms → output: a small SVG glyph and accent within the brand's colour constraints) gives every project a unique, stable mark on **both** sites, costs nothing at runtime, and is itself a small piece of engineering worth writing about. It's the procedural equivalent of a library's spine label. Risk: generated glyphs look arbitrary unless the rules encode real meaning (e.g. ring segments = platforms, notch = status).

### Shaders
[Opinion] Only where the GPU is the right tool for the content: e.g. a heat-field rendering of real IoT sensor data in that case study, or a simulation that genuinely runs on the GPU. Any shader needs a static image fallback, `prefers-reduced-motion` handling, and pauses when off-screen.

---

## 3. Browser capabilities that shape the design

| Capability | Status [Finding] | Consequence [Opinion] |
|---|---|---|
| **Cross-document View Transitions** | Chrome 126+, Safari 18.2+; Firefox not stable; **same-origin only** ([MDN — View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API), round-1 sources) | Animated continuity *within* each site is possible; **between baseem.dev and cyclebyte.dev it isn't**. Cross-brand continuity has to come from visual DNA, not animation. |
| **Scroll-driven animations** | Chrome 115, Safari 26, Firefox 159 per round-1 sources — verify on MDN before Phase 2 | Usable as progressive enhancement |
| **`prefers-reduced-motion`** | Universal | Every motion has a reduced alternative (WCAG 2.3.3, technique C39) |
| **HSTS preload on `.dev`** | The whole `.dev` TLD is on the HSTS preload list — browsers only connect over HTTPS ([Google Registry](https://get.dev/)) | Both sites need valid TLS from day one; no HTTP staging on these domains |
| **Variable fonts / WOFF2** | Universal | One variable file per family; subset; preload only the LCP face |
| **Container queries, `:has()`, subgrid, `text-wrap: balance/pretty`** | Broadly supported (round 1) | Component-level responsive layout for cards and product labels shared by both sites |

---

## 4. A shared design system across two domains

[Opinion; format Finding]
- **Tokens:** W3C Design Tokens Community Group **Format 2025.10**, the first stable version ([designtokens.org](https://designtokens.org/)). Three layers (core → brand → product) as defined in [brand-ecosystem.md §2](brand-ecosystem.md#2-the-shared-design-dna--what-is-shared-and-what-is-not). A token build tool (e.g. Style Dictionary, which supports the DTCG format) can emit CSS custom properties per brand.
- **Components:** only the components that should look *identical* are shared: catalogue ID, metadata row, product label, figure/caption, data table, cross-brand bridge link, focus styles. Everything else is brand-local. A shared component library that tries to cover both homepages would homogenise them.
- **Framework-neutral delivery:** shared components should be expressible as plain HTML + CSS (optionally web components) so Phase 2 isn't locked into one framework for both sites.
- **Visual regression:** screenshot tests of shared components in both themes catch accidental drift — and show engineering rigour.

---

## 5. Shared content management

[Opinion — options, not a decision]

| Option | How | Strengths | Weaknesses |
|---|---|---|---|
| **A. Content in the repo (files)** | One `content/` package: project records as YAML/JSON + narratives as Markdown/MDX, validated against a schema at build | Versioned with code; free; reviewable diffs; works offline; schema validation is itself evidence of rigour | Editing requires a code editor; images in git need care (LFS or an asset host) |
| **B. Git-backed CMS UI** | A CMS that commits to the repo (e.g. Decap, Keystatic, TinaCMS class) | Option A + a web editing UI | Another moving part; auth setup |
| **C. Headless CMS (hosted)** | API-delivered content | Rich editing, media handling | Recurring cost, vendor dependence, a third-party in the privacy story |
| **D. Two separate content stores** | Each site owns its content | Simple per site | Duplication and drift — contradicts the strategy |

**Leaning:** **A** (possibly B later). One person; content that changes weekly at most; and the privacy story favours no third-party content services. A schema (the record in [project-content-strategy.md §2](project-content-strategy.md#2-content-model-proposed-schema)) validated in CI enforces the editorial rules: no metric without source/date, no app without privacy fields, no image without alt text.

---

## 6. Cross-domain architecture

[Opinion]

```
repo (monorepo)
├── content/            project records, releases, media metadata, narratives (per brand)
├── tokens/             core / baseem / cyclebyte / product layers (DTCG JSON)
├── packages/shared/    identical components: catalogue ID, product label, metadata row, figure
├── sites/baseem/       baseem.dev — its own layouts, homepage, nav
└── sites/cyclebyte/    cyclebyte.dev — its own layouts, homepage, nav
```

- **Two independent deployments** from one repo: a failure or redesign on one site doesn't touch the other.
- **Static output by default** (pre-rendered HTML): best for speed, SEO, security and hosting cost. Interactive islands only where needed.
- **Cross-links generated from IDs**, never hand-typed: a project page on one site resolves its counterpart URL on the other at build time, so links can't rot silently.
- **Structured data generated from records**: `Person` (baseem.dev), `Organization` + `founder` + `SoftwareApplication` (cyclebyte.dev) — see [brand-ecosystem.md §6](brand-ecosystem.md#6-search-engine-optimisation).
- **Domain status** [Finding]: as of 2026-12-07 both `baseem.dev` and `cyclebyte.dev` resolve to SOA records but **no A records** (checked via public DNS), so there's no live site to audit or migrate.

The monorepo layout is a sketch to show feasibility, not a stack choice.

---

## 7. Analytics without contradicting the philosophy

[Opinion]
- Cyclebyte says its apps don't collect personal data. If its *website* then loads trackers and a cookie banner, that's the first thing a careful evaluator will notice.
- Options: **no analytics**; **server log analysis** (aggregate, no client script); or a **cookieless, aggregate, self-hosted or EU-hosted** analytics tool. Whichever is chosen, publish a one-paragraph "This site's privacy" note listing it.
- Never embed third-party widgets that set cookies (social embeds, chat bubbles, video players without privacy mode).

---

## 8. Performance budgets (both sites)

[Opinion, based on the crawl medians and Core Web Vitals thresholds of LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 ([web.dev](https://web.dev/articles/vitals))]

| Budget | Baseem.dev | Cyclebyte.dev |
|---|---|---|
| Homepage transfer (no optional layer) | ≤ 200 KB | ≤ 500 KB |
| Optional interactive layer | ≤ 700 KB, lazy, capable devices only | ≤ 700 KB, lazy, on product pages only |
| JavaScript needed to read content | 0 | 0 |
| LCP (mid-range Android, 4G) | < 1.5 s | < 2.0 s |
| INP / CLS | < 100 ms / ~0 | < 100 ms / ~0 |
| Third-party requests | 0 | 0 (store badges self-hosted) |

---

## 9. Accessibility for procurement

[Finding — see [cyclebyte/audience-research.md](../cyclebyte/audience-research.md)] Universities and public institutions commonly request a **VPAT/ACR** (Accessibility Conformance Report) and a **HECVAT** for software they buy. [Opinion] Cyclebyte.dev should itself be a credible reference implementation: target WCAG 2.2 AA, publish an accessibility statement with known gaps, and run automated checks plus manual keyboard and screen-reader testing. A company that sells accessible software to universities can't have an inaccessible website.

---

## 10. Technical risks per ecosystem concept

| Risk | Where it bites | Mitigation |
|---|---|---|
| Shared components homogenise the brands | Any concept with a heavy shared library | Share only the "facts layer" components |
| Content schema too rigid early | Before real projects exist | Start with required core fields; optional rest |
| Interactive flagship eats the timeline | Tier-3 case studies | Ship Tier 1 for all projects first; add Tier 3 one at a time |
| Two deploys double maintenance | Everything | One repo, one CI, shared checks |
| Images bloat the repo | Cyclebyte product screenshots | Asset pipeline or object storage, decided in Phase 2 |
