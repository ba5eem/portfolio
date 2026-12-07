# Technical Research

**Phase 1 — Cyclebyte portfolio research** · 2026-12-07

**Scope.** This document evaluates techniques and libraries for *feasibility and trade-offs*. Per the brief it does **not** select a final stack — that's Phase 2. Labels: **[Finding]** (sourced/measured) and **[Opinion]**.

**Verification method.** Library facts below (version, licence, last publish, weekly downloads, repository) were pulled live from the **npm registry** on 2026-12-07. I could not query GitHub's API directly (this session's GitHub access is scoped to your repository only), so star counts are omitted; repository links come from each package's own `repository` field. Browser-support claims come from secondary sources and are flagged — **re-check MDN/caniuse at implementation time.**

---

## 1. Guiding constraint

**[Opinion]** Every technique must pass three gates before it's used:
1. **Purpose** — does it serve orientation, causality, explanation, or a single rare attention cue? ([design-research.md §4](design-research.md#4-motion-observations))
2. **Progressive** — does the page fully work (content, navigation, contact) without it?
3. **Budget** — does it fit the performance budget on a mid-range Android phone over 4G (relevant to you in Cebu and to many visitors)?

---

## 2. Library landscape (verified via npm, 2026-12-07)

| Package | Version | Licence | Last publish | Weekly downloads | Repository | Notes |
|---|---|---|---|---|---|---|
| `three` | 0.187.0 | MIT | 2026-10-30 | ~42.1 M | [mrdoob/three.js](https://github.com/mrdoob/three.js) | De facto WebGL/WebGPU library |
| `@react-three/fiber` | 9.8.2 | MIT | 2026-12-06 | ~9.3 M | [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) | React renderer for three |
| `@react-three/drei` | 10.7.9 | MIT | 2026-12-03 | ~6.1 M | [pmndrs/drei](https://github.com/pmndrs/drei) | Helpers for R3F |
| `@react-three/a11y` | 3.0.0 | MIT | 2026-08-07 | ~717 | [pmndrs/react-three-a11y](https://github.com/pmndrs/react-three-a11y) | Accessible R3F objects — very low adoption |
| `postprocessing` | 6.39.6 | Zlib | 2026-11-01 | ~1.8 M | [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | Post effects for three |
| `ogl` | 1.0.11 | Unlicense | 2025-01-27 | ~1.1 M | [oframe/ogl](https://github.com/oframe/ogl) | Minimal WebGL library — far smaller than three |
| `gsap` | 3.15.1 | **GSAP "Standard no-charge" licence** (not OSI open source) | 2026-11-30 | ~9.1 M | [greensock/GSAP](https://github.com/greensock/GSAP) | All plugins free incl. commercial since Webflow acquisition ([Webflow](https://webflow.com/blog/gsap-becomes-free), [GSAP 3.13 notes](https://gsap.com/blog/3-13/)) |
| `motion` | 15.0.1 | MIT | 2026-12-04 | ~42.1 M | [motiondivision/motion](https://github.com/motiondivision/motion) | Formerly Framer Motion; vanilla + React |
| `animejs` | 5.0.0 | MIT | 2026-12-01 | ~1.3 M | [juliangarnier/anime](https://github.com/juliangarnier/anime) | Lightweight alternative |
| `lenis` | 1.3.30 | MIT | 2026-12-01 | ~2.8 M | [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) | Smooth scroll (old `@studio-freight/lenis` deprecated) |
| `@theatre/core` | 0.7.2 | Apache-2.0 | **2024-05-19** | ~40 K | [AriaMinaei/theatre](https://github.com/AriaMinaei/theatre) (as declared in npm) | Motion design editor — **no npm release in ~2.5 years: maintenance risk** |
| `@barba/core` | 2.10.3 | MIT | **2024-08-12** | ~13 K | [barbajs/barba](https://github.com/barbajs/barba) | Page transitions — slowing; native View Transitions largely supersede |
| `swup` | 4.10.0 | MIT | 2026-09-03 | ~44 K | [swup/swup](https://github.com/swup/swup) | Page transitions — actively maintained |
| `@rive-app/canvas` | 2.57.1 | MIT | 2026-12-02 | ~1.8 M | [rive-app/rive-wasm](https://github.com/rive-app/rive-wasm) | Interactive vector animation with state machines |
| `lottie-web` | 5.13.0 | MIT | 2025-05-21 | ~11.3 M | [airbnb/lottie-web](https://github.com/airbnb/lottie-web) | After Effects playback; heavy JSON |
| `d3` | 7.9.2 | ISC | 2026-11-03 | ~38.1 M | [d3/d3](https://github.com/d3/d3) | Low-level data viz |
| `@observablehq/plot` | 0.6.19 | ISC | 2026-11-05 | ~1.5 M | [observablehq/plot](https://github.com/observablehq/plot) | Concise grammar-of-graphics charts on D3 |
| `deck.gl` | 9.4.2 | MIT | 2026-11-29 | ~294 K | [visgl/deck.gl](https://github.com/visgl/deck.gl) | GPU geospatial/large-data viz |
| `maplibre-gl` | 6.21.0 | BSD-3-Clause | 2026-12-04 | ~12.3 M | [maplibre/maplibre-gl-js](https://github.com/maplibre/maplibre-gl-js) | Open-source vector maps |
| `@xyflow/react` | 13.0.3 | MIT | 2026-11-23 | ~24.4 M | [xyflow/xyflow](https://github.com/xyflow/xyflow) | Node/edge diagrams (React Flow) — relevant to architecture diagrams |
| `@use-gesture/react` | 10.3.1 | MIT | 2024-03-21 | ~10.0 M | [pmndrs/use-gesture](https://github.com/pmndrs/use-gesture) | Gesture handling |
| `astro` | 7.4.14 | MIT | 2026-12-01 | ~13.5 M | [withastro/astro](https://github.com/withastro/astro) | Listed for completeness (content-first/islands architecture); **not a stack decision** |
| `splitting` | 1.1.0 | MIT | 2024-05-31 | ~9 K | [shshaw/splitting](https://github.com/shshaw/splitting) | Text splitting; GSAP SplitText now free alternative |

**[Opinion] Signals from this table**
- Healthy, actively maintained: three, R3F/drei, motion, GSAP, d3, Plot, MapLibre, xyflow, Rive, Lenis, swup.
- Maintenance risk: **Theatre.js** and **Barba** (no recent releases) — avoid as foundations.
- GSAP is free but **not open-source licensed**. If the site's own source will be published under an open licence, GSAP code can still be used under its own terms, but it is worth knowing; Motion (MIT) or native CSS/WAAPI avoid the question.
- Accessibility tooling for WebGL is thin (`@react-three/a11y` ~717 weekly downloads). We must design our own semantic layer.

---

## 3. Technique-by-technique evaluation

Impact columns: **A11y** (accessibility), **Mobile**, **Speed**, **SEO**, **Maint.** (maintainability). ✅ good · ⚠️ manageable with care · ❌ significant cost.

| Technique | Use for | A11y | Mobile | Speed | SEO | Maint. | Verdict [Opinion] |
|---|---|---|---|---|---|---|---|
| **Semantic HTML + modern CSS** | Everything foundational | ✅ | ✅ | ✅ | ✅ | ✅ | The base layer for all directions |
| **SVG (static + CSS/WAAPI animation)** | Diagrams, cycle ring, glyphs, architecture drawings | ✅ (titles/desc, focusable) | ✅ | ✅ | ✅ (text in SVG is indexable) | ✅ | **First choice for diagrams** |
| **CSS scroll-driven animations** | Progress indicators, reveal tied to reading | ⚠️ (respect reduced motion) | ✅ off-main-thread | ✅ | ✅ | ✅ | Now cross-browser per recent sources (Chrome 115, Safari 26, Firefox 159 — [DEV](https://dev.to/richicodes/scroll-driven-animations-are-baseline-at-last-3c8g), [techbytes](https://techbytes.app/posts/firefox-159-enables-css-scroll-driven-animations-completing-baseline-support/)); **verify on MDN**. Prefer over JS scroll listeners. |
| **View Transitions API** | Page transitions, shared-element morphs | ✅ (respect reduced motion) | ✅ | ✅ | ✅ (real navigations) | ✅ | Same-document widely supported; cross-document in Chrome/Safari, **Firefox not yet stable** per recent sources ([webperfclinic](https://webperfclinic.com/article/cross-document-view-transitions-mpa-2026)). Degrades to normal navigation — ideal progressive enhancement. |
| **GSAP / Motion** | Complex choreographed sequences, physics springs | ⚠️ | ✅ | ⚠️ (~tens of KB) | ✅ | ✅ | Use only where CSS/WAAPI can't express it |
| **Smooth scroll (Lenis)** | Inertial scrolling | ⚠️ (alters native behaviour) | ⚠️ | ⚠️ | ✅ | ✅ | **Avoid by default** — engineers notice and dislike hijacked scroll |
| **WebGL (three / OGL)** | One signature visualization at most; data viz at scale | ❌ unless paired with DOM equivalent | ⚠️ (battery, heat, GPU variance) | ⚠️–❌ (three core is large; OGL is much lighter) | ❌ canvas content not indexed | ⚠️ | **Only if it carries information**, lazy-loaded, with a static/SVG fallback |
| **WebGPU (three WebGPURenderer + TSL)** | Advanced effects | ❌ same as WebGL | ⚠️ support varies | ⚠️ | ❌ | ⚠️ | Interesting (Bruno Simon's 2025 site auto-switches WebGPU↔WebGL — [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html)); unnecessary for our needs |
| **Shaders (GLSL/TSL)** | Texture, distortion, data fields | ❌ | ⚠️ | ⚠️ | ❌ | ⚠️ | Use only for data-driven fields (e.g. sensor heatmaps), never for decoration |
| **Rive** | Interactive vector illustrations with states (e.g. glyphs that respond) | ⚠️ | ✅ | ⚠️ (WASM runtime) | ❌ | ✅ | Good for per-project animated glyphs if needed |
| **Lottie** | Pre-rendered vector animation | ⚠️ | ✅ | ⚠️ (JSON weight) | ❌ | ✅ | Less flexible than Rive or SVG |
| **D3 / Observable Plot** | Benchmarks, timelines, real data charts | ✅ if SVG + table equivalent | ✅ | ✅ | ✅ (SVG text) | ✅ | **Core** for data-viz evidence |
| **deck.gl / MapLibre** | Geospatial or large IoT datasets | ⚠️ | ⚠️ | ⚠️ | ❌ | ✅ | Only inside a relevant case study |
| **xyflow (React Flow)** | Interactive architecture diagrams | ⚠️ (has keyboard support; needs testing) | ⚠️ (pan/zoom on touch) | ⚠️ | ⚠️ | ✅ | Candidate for System Atlas-style diagrams |
| **Variable fonts + self-hosted WOFF2** | Typography identity | ✅ | ✅ | ✅ (subset!) | ✅ | ✅ | Core. Subset to needed glyphs; `font-display: swap`; preload one face |
| **Creative typography (SplitText-style)** | Kinetic headlines | ⚠️ (screen readers may read split letters individually unless handled) | ✅ | ✅ | ⚠️ | ✅ | Use sparingly; keep the original text node accessible |

### Modern CSS worth exploiting (all progressive)
[Opinion; verify support during Phase 2]
- **Container queries** — components (project plates, case-study figures) adapt to their container, not the viewport.
- **`:has()`** — state-driven styling without JS (e.g. filter UI).
- **`@property` + registered custom properties** — animatable gradients/angles for the cycle ring without JS.
- **OKLCH colour + `color-mix()`** — perceptually even per-project accent palettes from one base hue.
- **`light-dark()` and `color-scheme`** — robust dark mode.
- **`text-wrap: balance` / `pretty`** — editorial headline and paragraph quality.
- **Popover API / `<dialog>`** — accessible side panels and notes without libraries.
- **Scroll-snap, `scroll-timeline`, `view-timeline`** — scroll-linked progress without hijacking.

---

## 4. Accessibility research

**[Finding]**
- WCAG **SC 2.3.3 Animation from Interactions** (Level AAA) addresses non-essential motion triggered by interaction; motion can trigger vestibular reactions (dizziness, nausea, headaches). Technique **C39** uses `prefers-reduced-motion` to stop such motion. ([W3C Understanding 2.3.3](https://www.w3.org/WAI/WCAG21/Understanding/animation-from-interactions), [C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html))
- "Reduce" doesn't have to mean "remove": shorter, non-spatial transitions (fades) are generally acceptable. ([web.dev — motion](https://web.dev/learn/accessibility/motion))
- `<canvas>` content is opaque to assistive technology; fallback content and ARIA (`role="img"`, `aria-label`) are partial solutions; the robust pattern is a **semantic DOM layer** synchronised with the canvas. ([three.js forum](https://discourse.threejs.org/t/accessibility-for-3d-websites/87092), [Codrops — accessible WebGL text](https://tympanus.net/Tutorials/AccessibleWebGLText), [WHATWG issue](https://www.github.com/whatwg/html/issues/7490))

**[Opinion] Accessibility requirements for any direction**
1. WCAG 2.2 AA as the floor; meet 2.3.3 (AAA) for motion because it's cheap and on-brand.
2. Every interactive visualization has an equivalent: a table, list, or prose description that conveys the same information.
3. Every canvas/SVG interaction is keyboard operable with visible focus.
4. A visible motion toggle in addition to the OS preference (some users don't know the OS setting exists).
5. Contrast ≥ 4.5:1 for text (palettes in [creative-directions.md](creative-directions.md) were checked).
6. Test with VoiceOver (iOS/macOS), TalkBack (Android), NVDA (Windows), keyboard-only, 200% zoom, and reduced motion.

---

## 5. Performance research

**[Finding]** Core Web Vitals "good" thresholds at the 75th percentile: **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1**; poor: LCP > 4 s, INP > 500 ms, CLS > 0.25. Same thresholds for mobile and desktop. ([web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds))

**[Finding]** In my crawl, the median award-winning studio homepage transferred ~10 MB vs ~470 KB for independent portfolios; several studios still showed loaders after 4 s. ([competitive-analysis.md §4](competitive-analysis.md#4-measured-comparison))

**[Opinion] Proposed budget** (to be finalised in Phase 2):
| Metric | Target |
|---|---|
| HTML+CSS+critical font, homepage | ≤ 150 KB compressed |
| Total homepage without optional visual layer | ≤ 300 KB |
| Optional visual layer (lazy) | ≤ 700 KB, loaded after LCP and only on capable devices |
| LCP on mid-range Android, 4G | < 1.5 s |
| INP | < 100 ms |
| CLS | 0 |
| JavaScript required to read content | 0 KB |
| Third-party requests | 0 (no analytics that collect personal data; if any analytics at all, self-hosted, cookieless, aggregate) |

---

## 6. SEO research

**[Opinion]**
- All meaningful text in server-rendered/static HTML; never only inside canvas or client-rendered JS.
- Real URLs per project, per stage, per note (no hash-routing).
- Structured data: `Person` and `CreativeWork`/`SoftwareApplication` schema for apps.
- Open Graph images generated per project, using each project's glyph/accent (on-brand sharing cards on LinkedIn/Slack, where recruiters actually share links).
- Descriptive titles: "Project Name — case study · Cyclebyte".
- A good `/resume` page in HTML (plus PDF), which recruiters and search engines both read.

---

## 7. Maintainability research

**[Opinion]**
- **Content as data:** projects, decisions, metrics, and product labels in structured files (e.g. Markdown/MDX + frontmatter) so adding a project is writing, not re-engineering. The case-study anatomy becomes a schema.
- **Ambition tiers per project:** *Tier 1* plate + text + static diagram (every project); *Tier 2* interactive diagram/chart; *Tier 3* bespoke interactive explainer (1–2 flagships only). Prevents ambition debt.
- **Avoid foundations with maintenance risk** (Theatre.js, Barba).
- **Visual regression + accessibility checks in CI** (Playwright screenshots, axe) — and show that CI publicly as part of the "verification" story.

---

## 8. Relevant open-source projects and learning resources

[All links are to official homepages or repositories as declared in npm metadata; GitHub pages themselves were not crawled in this session.]

- **Three.js** — [threejs.org](https://threejs.org), [repo](https://github.com/mrdoob/three.js); forum thread on [3D accessibility](https://discourse.threejs.org/t/accessibility-for-3d-websites/87092).
- **pmndrs ecosystem** — [react-three-fiber](https://github.com/pmndrs/react-three-fiber), [drei](https://github.com/pmndrs/drei), [react-three-a11y](https://github.com/pmndrs/react-three-a11y), [postprocessing](https://github.com/pmndrs/postprocessing), [use-gesture](https://github.com/pmndrs/use-gesture).
- **OGL** (minimal WebGL) — [oframe/ogl](https://github.com/oframe/ogl).
- **GSAP** — [greensock/GSAP](https://github.com/greensock/GSAP); Codrops: [creative demos with the now-free plugins](https://tympanus.net/codrops/2025/05/14/from-splittext-to-morphsvg-5-creative-demos-using-free-gsap-plugins/).
- **Motion** — [motiondivision/motion](https://github.com/motiondivision/motion).
- **Lenis** — [darkroomengineering/lenis](https://github.com/darkroomengineering/lenis) (from the studio in the references).
- **Rive** — [rive-app/rive-wasm](https://github.com/rive-app/rive-wasm).
- **Data viz** — [d3/d3](https://github.com/d3/d3), [observablehq/plot](https://github.com/observablehq/plot), [visgl/deck.gl](https://github.com/visgl/deck.gl), [maplibre/maplibre-gl-js](https://github.com/maplibre/maplibre-gl-js).
- **Diagrams** — [xyflow/xyflow](https://github.com/xyflow/xyflow).
- **Page transitions** — [swup/swup](https://github.com/swup/swup); native View Transitions (MDN).
- **Interactive explanation canon** — [explorabl.es](https://explorabl.es), [ncase.me](https://ncase.me), [samwho.dev](https://samwho.dev), [ciechanow.ski](https://ciechanow.ski), [distill.pub](https://distill.pub).
- **Case studies of award portfolios** — Bruno Simon's [2025 portfolio case study](https://www.awwwards.com/brunos-portfolio-case-study.html); Codrops [game-portfolio essay](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/).
- **Typefaces (OFL)** — Inter (by Rasmus Andersson, [rsms.me](https://rsms.me) — verified in crawl), Geist (Vercel), IBM Plex, Source Serif 4, Newsreader, Fraunces, Instrument Sans, Archivo, Martian Mono, JetBrains Mono (all available via Google Fonts / their foundries; self-host).

---

## 9. What would make each direction technically fail

| Direction | Technical failure risk [Opinion] |
|---|---|
| The Cycle | SVG ring state + routing done in client JS only → no-JS/SEO breakage. Must be real URLs with server-rendered states. |
| Field Notes | Sidenote layout breaking on narrow screens; heavy figure JS loaded eagerly. |
| System Atlas | Pan/zoom conflicts with page scroll on touch; keyboard parity; diagram state explosion as projects grow. |
| The Catalogue | Large object imagery/renders bloating pages; 3D object viewers per card multiplying WebGL contexts (browsers cap active contexts). |
| Signal Path | Scroll-linked WebGL jank on mid-range Android; memory pressure; enormous re-work cost per new project. |
| The Index | Very little technical risk — its risk is creative, not technical. |
