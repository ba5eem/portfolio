# Reference Websites

**Phase 1 — Cyclebyte portfolio research** · captured 2026-12-07

## How this list was built

Every site below was **opened in a real browser (headless Chromium via Playwright)** at a 1440×900 desktop viewport and again at a 390×844 phone viewport, given 4 seconds to settle after load, and then inspected programmatically. For each site I recorded the computed fonts (weighted by amount of text), the dominant text and background colours, whether a WebGL canvas was running, video count, transferred bytes, load time, presence of `prefers-reduced-motion` rules, horizontal overflow on mobile, and heuristic library detection. Raw data: [`../../data/crawl-results.json`](../../data/crawl-results.json). Screenshots: [`screenshots/`](../../screenshots/) (`<id>-desktop.jpg`, `<id>-mobile.jpg`).

**80 sites attempted, 70 verified.** Ten could not be inspected because they block automated browsers (listed at the end). That is itself a finding: several design galleries and luxury brands now sit behind bot walls.

### Legend

- **[Measured]** — observed directly in the crawl on 2026-12-07.
- **[Known]** — publicly documented fact about the site or its makers.
- **[Opinion]** — my critical judgement as creative director. Disagree freely.

### Caveats on the measurements

- *Weight* counts only responses that declared `Content-Length`, so it **under-counts**; treat it as a floor. Streaming video inflates some numbers (NASA).
- *Library detection* is heuristic (script URLs and globals). Indicative, not authoritative.
- *Reduced-motion* detection reads only same-origin stylesheets, so "no" can mean "not detectable" — and JS-driven handling is invisible to it.
- A 4-second settle is roughly what an impatient recruiter gives a page. Sites still showing a loader at that point were recorded as such deliberately.

---

## Part A — Significant examples (full critique)

### 1. Bartosz Ciechanowski — [ciechanow.ski](https://ciechanow.ski)
Screenshots: `ciechanowski-desktop.jpg`, `ciechanowski-mobile.jpg`

- **Memorable because** [Opinion]: Every article ("Moon", Dec 2024, was on the homepage) contains dozens of small, manipulable WebGL figures, each answering exactly one question. The interactivity *is* the explanation.
- **Visual identity** [Measured]: Near-white `#f8f8f8`, a single saturated blue header band `#2052bb`, black figure stages `#000000`. Almost no decoration.
- **Typography** [Measured]: IBM Plex Sans body, Inter UI. Max size ~45 px — the type never competes with the figures.
- **Layout**: Single reading column, figures break out to full width.
- **Motion**: Zero ambient animation. Everything moves only when you drag a slider.
- **Navigation**: Two links (Blog, Archives). The content *is* the navigation.
- **Storytelling**: Socratic — builds from first principles, each figure adds one variable.
- **Interaction**: Sliders and drag-to-rotate, always with a reset. Touch-friendly.
- **Mobile** [Measured]: Single column reflows cleanly; figures resize.
- **Performance** [Measured]: 5.8 MB, 5.5 s to load event — heavy, but the weight is *the content*.
- **Learn**: The gold standard for "interaction that serves understanding". Hiring engineers find this credible because you cannot fake it.
- **Avoid**: The production cost per piece is enormous (months each). We cannot ship a site that only works if we produce one Ciechanowski-grade piece per project.

### 2. Bruno Simon — [bruno-simon.com](https://bruno-simon.com)
Screenshots: `bruno-simon-*.jpg`

- **Memorable because**: You drive a small car through a 3D world to find his projects. It became a reference point for an entire genre of "game portfolios". [Known] He documented the 2025 rebuild (Three.js, WebGPU/TSL with WebGL fallback) in an [Awwwards case study](https://www.awwwards.com/brunos-portfolio-case-study.html); he also teaches Three.js Journey.
- **Visual identity** [Measured]: Saturated purple/violet night palette with pink accents (`#ff87a2`), toy-like low-poly world.
- **Typography** [Measured]: Nunito UI, Amatic SC for hand-drawn labels — deliberately playful.
- **Layout/composition**: Full-viewport canvas; HTML only for overlays.
- **Motion**: Physics-driven; continuous.
- **Navigation**: Spatial — drive to areas. Keyboard/touch controls.
- **Storytelling**: Exploration and play; the narrative is "this person can build anything in 3D".
- **Mobile** [Measured]: Canvas renders with touch controls; usable but slow to reach information.
- **Performance** [Measured]: ~4.6 MB, WebGL, no detectable reduced-motion CSS.
- **Learn**: One coherent metaphor executed with total commitment beats ten disconnected effects. It works because 3D *is his profession*.
- **Avoid**: Information is locked behind a game. A recruiter cannot answer "what does he do, and is he available?" in 15 seconds. Copying this genre in 2027 reads as derivative ([Codrops' 2025 "turned my portfolio into a game"](https://tympanus.net/codrops/2025/10/06/self-doubt-and-the-quest-for-fun-how-i-ended-up-turning-my-portfolio-into-a-game/) shows how common it has become).

### 3. Rauno Freiberg — [rauno.me](https://rauno.me)
- **Memorable because**: A horizontal canvas of panels and a giant yellow cursor-follower circle; the craft of each micro-interaction is the portfolio.
- **Visual identity** [Measured]: `#ededed` ground, white cards, a single acid yellow `#ffff02`.
- **Typography** [Measured]: Custom face (computed as "X"), set very large; text-as-image composition.
- **Performance** [Measured]: 51 KB, under 1 s. Remarkably light.
- **Navigation** [Measured]: No conventional nav links were found.
- **Mobile** [Measured]: **Horizontal overflow at 390 px** — the layout does not contain itself on phones.
- **Learn**: Light pages can still feel crafted. Small, precise interactions read as "this person sweats details".
- **Avoid**: Discoverability and mobile containment. Craft without an information path frustrates recruiters.

### 4. Lynn Fisher — [lynnandtonic.com](https://lynnandtonic.com)
- **Memorable because** [Known]: She redesigns her site every year; the homepage shows the version (`v.XIX`). The archive of past versions is itself a portfolio of design evolution.
- **Visual identity** [Measured]: Warm paper `#e4e2d7`, black ink.
- **Typography** [Measured]: Sydonia Atramentiqua (display serif) and a rough hand face (Hubano-Rough); max 96 px.
- **Navigation**: A book-style table of contents with dotted leaders and roman numerals (I–VI).
- **Mobile** [Measured]: TOC translates perfectly to a phone.
- **Learn**: Versioning a personal site publicly ("this is version 19") demonstrates iteration — directly relevant to the *Cyclebyte* name (cycles).
- **Avoid**: Whimsy may undersell systems/backend seniority for CTO audiences.

### 5. Amelia Wattenberger — [wattenberger.com](https://wattenberger.com)
- **Memorable because**: Big expressive serif name, a hand-made "this site is WIP" flower badge, personality throughout; a data-viz practitioner (she literally wrote the book *Fullstack D3*) [Known].
- **Typography** [Measured]: Parclo (display serif, 173 px) + Inter.
- **Palette** [Measured]: White with pale sky `#e0f2fe` / indigo `#e0e7ff` washes, deep ink `#0f2b3d`.
- **Performance** [Measured]: **29 videos and ~75 MB transferred** on the homepage — a cautionary number.
- **Learn**: A confident display typeface does more for personality than any effect.
- **Avoid**: Autoplaying video weight. A mobile visitor on a Philippine 4G connection would pay for that.

### 6. Josh W. Comeau — [joshwcomeau.com](https://www.joshwcomeau.com)
- **Memorable because**: Warm, whimsical 3D character, delightful details (sound toggle, springy hovers), interactive tutorials.
- **Typography** [Measured]: Wotfard + Cartograph CF (mono). **Palette**: sky `#a0d4ee`, ink `#0a0c10`, multicolour rainbow arc.
- **Motion** [Measured]: Has reduced-motion rules. Uses Rive.
- **Learn**: Delight with an off switch (sound, motion) shows respect for the visitor.
- **Avoid**: The voice is tuned for an education business; tone doesn't transfer to a senior systems engineer.

### 7. Brittany Chiang — [brittanychiang.com](https://brittanychiang.com)
- **Memorable because** [Known]: Her earlier version (v4) was open-sourced and became perhaps **the most-cloned developer portfolio on the internet**.
- **Visual identity** [Measured]: Navy `#0f172a`, slate text `#94a3b8`, teal accent `#5eead4`. Inter.
- **Layout**: Sticky left column (name, role, section nav ABOUT/EXPERIENCE/PROJECTS), scrolling right column.
- **Learn**: Excellent scannability; experience list with dates, role, and stack is exactly what recruiters want in 15 s.
- **Avoid**: **This look now reads as "template".** A hiring manager who has seen 200 clones discounts it instantly. We must achieve its scannability *without* its appearance.

### 8. Samuel Rose ("samwho") — [samwho.dev](https://samwho.dev)
- **Memorable because** [Known]: Interactive visual essays on backend topics — load balancing, hashing, bloom filters, memory allocation.
- **Typography** [Measured]: Seravek + Iowan Old Style. Deep navy `#000038`, blue `#0072b2`.
- **Performance** [Measured]: 121 KB.
- **Learn**: **The most directly relevant model for a backend/infra engineer**: invisible systems made visible and playable. Proves interactive explanation isn't only for front-end developers.
- **Avoid**: The homepage itself is plain; the magic only appears inside posts.

### 9. Oxide Computer Company — [oxide.computer](https://oxide.computer)
- **Memorable because**: Rendered server rack with green status lights; copy that is specific and technical ("On-prem that feels like the public cloud"). [Known] Oxide publishes its internal design documents (RFDs) and a podcast — credibility through transparency.
- **Typography** [Measured]: Suisse Int'l + GT America Mono.
- **Palette** [Measured]: Near-black oklch-based dark greens; hardware green as the only accent.
- **Learn**: Engineering credibility comes from *specificity* and publishing your reasoning.
- **Avoid**: Dark-with-green "infra" aesthetic is common in the category.

### 10. Teenage Engineering — [teenage.engineering](https://teenage.engineering)
- **Memorable because**: Pure-white 3D objects in a numbered grid (a December advent calendar at capture time); tiny icon-labelled nav; an industrial-design company that makes software feel like objects.
- **Typography** [Measured]: Custom te-20.
- **Learn**: Treating each product as an *object* with a number and a spec is a powerful, cohesive system — relevant to Cyclebyte's independent apps.
- **Avoid**: Cryptic navigation; it relies on existing brand love.

### 11. Stripe Press — [stripe.press](https://stripe.press)
- **Memorable because**: Each book is rendered as a 3D object; the homepage is an italic serif marquee of titles; every book has its own art direction inside one coherent system.
- **Typography** [Measured]: Cardinal Fruit, Ivar Headline (serifs), Suisse + Suisse Mono. Max 137 px.
- **Palette** [Measured]: Paper `#e8e7e0`, ink `#191715`.
- **Tech** [Measured]: WebGL, Barba-style page transitions, ~3.5 MB.
- **Learn**: **The best model for "each project its own identity, one portfolio."** The wrapper (paper, mono metadata, serif) is constant; each item's cover is unique.
- **Avoid**: Carousel-style browsing can hide items.

### 12. Linear — [linear.app](https://linear.app)
- **Typography** [Measured]: Inter Variable + Berkeley Mono. Near-black `#08090a`, grey hierarchy `#8a8f98 → #f7f8f8`.
- **Learn**: Typographic hierarchy through grey values alone; restraint.
- **Avoid**: **The "Linear look" (dark, subtle gradient, glowing edges) is the most imitated SaaS aesthetic of the decade** — and exactly what the brief bans.

### 13. darkroom.engineering (formerly Studio Freight) — [darkroom.engineering](https://darkroom.engineering)
- **Memorable because**: Red-on-black monospaced display at **251 px** ("WHERE THINGS GET DEVELOPED"), "Open Source" in the main nav. [Known] They maintain **Lenis**, the smooth-scroll library used by many award sites.
- **Typography** [Measured]: Replica Mono, AS Therma, AS Module.
- **Performance** [Measured]: 210 KB, <1 s, has reduced-motion rules.
- **Learn**: A studio whose credibility comes from **shipping open-source tools other studios use**. That's a model for Cyclebyte.
- **Avoid**: Poster aggression can drown content.

### 14. Lusion — [lusion.co](https://lusion.co)
- **Measured**: ~24.6 MB, load event at 6.7 s, WebGL; after 4 s settle the screen still showed a **loading counter ("093")**.
- **Learn**: World-class 3D craft; physically convincing materials.
- **Avoid**: Loader-gated experience. For our audience, a loader is a door that some people will not wait to open.

### 15. Locomotive — [locomotive.ca](https://locomotive.ca/en)
- **Measured**: HelveticaNowDisplay + custom LocomotiveNew; ~19 MB; Three.js + Lenis; pixelated-face video hero. [Known] Authors of locomotive-scroll.
- **Learn**: Strong voice, tight type system.
- **Avoid**: Weight; emoji-laden H1 ("🔶 Locomotive® …🍺🔞") is fun for an agency, wrong for us.

### 16. BIG — Bjarke Ingels Group — [big.dk](https://big.dk)
- **Memorable because**: Each project in the list has its **own pictogram** next to its thumbnail.
- **Typography** [Measured]: Everett, very small (max 18 px). Lenis.
- **Learn**: **Per-project glyphs** are a cheap, elegant way to give each project an identity inside a strict system. Directly adoptable.
- **Avoid**: Flat typographic hierarchy; everything whispers.

### 17. Snøhetta — [snohetta.com](https://www.snohetta.com)
- **Measured**: Custom "Dovre" face; homepage leads with one statement sentence (60 px), then a scattered image collage.
- **Learn**: Lead with a sentence of positioning, not a tagline.
- **Avoid**: Collage composition hurts scannability.

### 18. earth :: nullschool — [earth.nullschool.net](https://earth.nullschool.net)
- **Measured**: 752 KB, WebGL globe, loads in <1 s; UI is the word "earth" and a menu.
- **Learn**: The data visualization *is* the interface. Proof that WebGL can be light. Relevant to the IoT/data-viz work.
- **Avoid**: Hidden controls.

### 19. The Pudding — [pudding.cool](https://pudding.cool)
- **Measured**: Gooper SemiCondensed, Atlas Grotesk, Atlas Typewriter; issue numbers (#229…); each story card has its own colour and illustration.
- **Learn**: Numbered issues + bespoke art direction per story within a constant frame.
- **Avoid**: The homepage is a conventional card grid.

### 20. Ink & Switch — [inkandswitch.com](https://www.inkandswitch.com)
- **Memorable because**: An interactive line-art piece (the name built from drawings), then long-form research essays. [Known] An independent research lab known for "local-first software" essays.
- **Typography** [Measured]: Merriweather, Merriweather Sans, Geogrotesque.
- **Learn**: Independent technical work earns authority through *essays plus working prototypes*. Their local-first values overlap strongly with your "no data collection" philosophy.
- **Avoid**: The art piece doesn't explain what they do.

### 21. Gwern.net — [gwern.net](https://gwern.net)
- **Measured**: Source Serif 4 / Source Sans 3 / IBM Plex Mono; sidenotes, link popups, a floating toolbar (dark mode, reader mode).
- **Learn**: Sidenotes as a home for "rejected alternatives" and "why not X?" — perfect for engineering reasoning.
- **Avoid**: Density overwhelms non-readers.

### 22. Apple — AirPods Pro — [apple.com/airpods-pro](https://www.apple.com/airpods-pro/)
- **Measured**: SF Pro; 16 videos; ~7.7 MB; reduced-motion handling present.
- **Learn**: Pacing. One idea per screen, scroll as a timeline.
- **Avoid**: Requires professional video production we don't have; imitation looks cheap.

---

## Part B — Additional verified references (concise)

| Site | Category | Measured | What to learn [Opinion] | What to avoid [Opinion] |
|---|---|---|---|---|
| [paco.me](https://paco.me) | Design engineer | Söhne + Newsreader italic; 354 KB; reduced-motion | Text-only home with columns (Building / Projects / Writing); serif italic for voice | Low differentiation from peers |
| [emilkowal.ski](https://emilkowal.ski) | Design engineer | 1 MB; `#fdfdfc` ground | Lists open-source projects (Sonner, Vaul) with one-line value — proof by adoption | Very sparse above the fold |
| [leerob.com](https://leerob.com) | Engineer/writer | Iowan Old Style; 54 KB | Bio states roles plainly; illustrated city image adds warmth | — |
| [blog.maximeheckel.com](https://blog.maximeheckel.com) | Engineer/writer | Inter + Departure Mono; WebGL particle ∞ hero | Shader-heavy articles with interactive playgrounds | Particle hero is a common trope |
| [cassie.codes](https://www.cassie.codes) | Creative dev | Three.js + GSAP; full-bleed liquid render | SVG/GSAP animation expertise shown by doing | Content hidden behind art |
| [robbowen.digital](https://robbowen.digital) | Creative dev | 49 KB; illustrated self-portrait; "HIRE ME" in nav | Clear call to action in the header | — |
| [craigmod.com](https://craigmod.com) | Writer/maker | FF Meta; newsletter-first | Independence + membership model presented with dignity | Award laurels look dated |
| [antfu.me](https://antfu.me) | OSS engineer | Inter + DM Mono; project logos inline | "Creator of / Core team of / Maintaining" lines = instant credibility via real projects | Logo soup risk |
| [jhey.dev](https://jhey.dev) | Creative dev | Astro; ~8 KB counted | Monospace metadata, signature, latest list | — |
| [joshuawootonn.com](https://www.joshuawootonn.com) | Engineer | DM Sans + Space Grotesk; sketch-box UI | Hand-drawn borders as a coherent motif | Space Grotesk is overused |
| [rsms.me](https://rsms.me) | Engineer/type designer | Inter var (he designed Inter) | A plain page is credible when the work is famous | Only works with famous work |
| [danluu.com](https://danluu.com) | Engineer/writer | Unstyled HTML, Times | Proof that engineers trust *content* over design | Would fail the design-award audience |
| [ncase.me](https://ncase.me) | Explorable explanations | Helvetica; hand-drawn | "Shtuff you can play" — playable essays | Childlike tone |
| [explorabl.es](https://explorabl.es) | Movement hub | Open Sans; **mobile overflow** | Canon of interactive explanation | Dated layout |
| [fly.io](https://fly.io) | Infra company | Fricolage Grotesque + Mackinac; illustrated | Illustration makes infra friendly | Illustration style is costly to produce |
| [planetscale.com](https://planetscale.com) | Infra company | Monospace-only, 157 KB | Radical plainness signals confidence | Mono for everything hurts reading |
| [railway.com](https://railway.com) | Infra company | Inter + JetBrains Mono + IBM Plex Serif; pixel-art sky | Product screenshot as hero | Purple dark SaaS look |
| [tailscale.com](https://tailscale.com) | Infra company | Inter + mdio; warm `#f9f7f6` | Headline with opinion ("Maybe don't put it on the public internet.") | — |
| [tldraw.dev](https://tldraw.dev) | Dev tools | Archivo + Geist Mono | Live embedded demo in the hero — the product *is* the hero | — |
| [panic.com](https://panic.com) | Independent software co. | Booton + Space Mono | An independent maker brand with personality (apps, games, hardware) | — |
| [vercel.com](https://vercel.com) | Tech company | Geist + Geist Mono | Geist is a high-quality free (OFL) family | Template-level familiarity |
| [stripe.com](https://stripe.com) | Tech company | Söhne var + Source Code Pro; WebGL gradient | Copy specificity; animated gradient is *their* signature | Gradient imitations are a cliché |
| [raycast.com](https://www.raycast.com) | Tech company | Inter + Geist Mono; 2.5 MB, 6.4 s | Tight product storytelling | Glowing red streaks = "random glow" |
| [nothing.tech](https://nothing.tech) | Consumer hardware | NType82 dot-matrix face | A typeface can carry an entire brand | Cookie wall covered the hero |
| [basement.studio](https://basement.studio) | Studio | Geist + flauta; WebGL; 234 requests | "Lab" section for experiments | Profanity in the title |
| [igloo.inc](https://www.igloo.inc) | Studio/brand | **Still loading after 4 s** | Award-winning 3D | Loader gate |
| [resn.co.nz](https://resn.co.nz) | Studio | ~28 MB; loader at 4 s | Legendary craft | Weight, loader |
| [obys.agency](https://obys.agency) | Studio | Custom "Obys"; WebGL; loader at 4 s | Typographic boldness | Loader |
| [14islands.com](https://www.14islands.com) | Studio | BentonSans + AftenScreen; ~13 MB | Clear statement headline | Weight |
| [hellomonday.com](https://www.hellomonday.com) | Studio | NB International + Clarendon; rotating word "Branding" | Kinetic single-word hero | — |
| [immersive-g.com](https://immersive-g.com) | Studio | ~17 MB; near-empty at 4 s | Restraint in UI chrome | Empty first impression |
| [unseen.co](https://unseen.co) | Studio | Neue Montreal + Saol Display; 11.3 s load; "Enter" gate | Character mascot | **Explicit "Enter" gate** before content |
| [dogstudio.co](https://dogstudio.co) | Studio | GT Sectra Display; WebGL | Serif + 3D contrast | Showed outdated-browser banner to Chrome 131 UA |
| [polestar.com](https://www.polestar.com/us/) | Automotive | Polestar Unica; ~6 MB | Rigorous Scandinavian grid | Cookie modal over hero |
| [porsche.com](https://www.porsche.com/usa/) | Automotive | Porsche Next; **mobile overflow** | Typeface as brand | Consent wall |
| [rivian.com](https://rivian.com) | Automotive | Adventure + Söhne + Liga; ~17.7 MB | Warm photography | 343 requests |
| [rimac-automobili.com](https://www.rimac-automobili.com) | Automotive | ~29 MB; loader at 4 s | Engineering heritage storytelling | Loader |
| [zha.com](https://www.zha.com) (zaha-hadid.com redirects here) | Architecture | Neue Haas Unica; ~39 MB | — | Legal disclaimer gate (trademark change in 2025) |
| [cooperhewitt.org](https://www.cooperhewitt.org) | Museum | Custom Cooper Hewitt typeface (open-sourced by the museum) [Known] | Institutional type system; rule lines | — |
| [rijksmuseum.nl](https://www.rijksmuseum.nl/en) | Museum | RijksText; dark slate | Masterpiece-as-hero confidence | Cookie overlay |
| [science.nasa.gov/eyes](https://science.nasa.gov/eyes/) (eyes.nasa.gov redirects) | Science viz | Public Sans + DM Mono | Real-time 3D science apps as a portfolio of tools | Heavy streaming video |
| [distill.pub](https://distill.pub) | Science publishing | System fonts; hiatus since 2021 | Peer-reviewed interactive articles; diagrams as primary content | Abandoned — a reminder that ambitious formats are hard to sustain |
| [ourworldindata.org](https://ourworldindata.org) | Data viz | Lato + Playfair Display | Every chart is shareable, sourced, downloadable | Busy homepage |
| [windy.com](https://www.windy.com) | Data viz | WebGL wind field | Real-time data as experience | Dense controls |
| [are.na](https://www.are.na) | Product | Areal; list-style hero ("Are.na is a. … b. …") | Enumerated definition as a hero device | ~16 MB |
| [readymag.com](https://readymag.com) | Tool / gallery | ~29 MB; **mobile overflow** | Collage energy | Overload |
| [recent.design](https://recent.design/?ref=godly) (godly.website redirects here) | Gallery | 18 videos | Curation of current trends | — |
| [land-book.com](https://land-book.com) | Gallery | Inter | Category taxonomy of sections | Shows how homogenous landing pages are |

---

## Part C — Could not verify (blocked automated browsers)

| Site | Result |
|---|---|
| [awwwards.com](https://www.awwwards.com) | 502 to headless browser. Used their [evaluation criteria page](https://www.awwwards.com/about-evaluation) via search instead. |
| [cssdesignawards.com](https://www.cssdesignawards.com) | 502 to headless browser |
| [siteinspire.com](https://www.siteinspire.com) | 429 security checkpoint |
| [observablehq.com](https://observablehq.com) | 429 security checkpoint |
| [metmuseum.org](https://www.metmuseum.org) | 429 security checkpoint |
| [senseable.mit.edu](https://senseable.mit.edu) | 502 |
| [aesop.com](https://www.aesop.com/us/) | 403 bot challenge |
| [moma.org](https://www.moma.org) | 403 bot challenge |
| [hermes.com](https://www.hermes.com/us/en/) | 200 status but served "Access is temporarily restricted" |
| [activetheory.net](https://activetheory.net) | Redirected headless Chromium to `/unsupported` |

Behance was not crawled: project pages require login for full viewing and the service blocks automation; it was not needed given the breadth above.
