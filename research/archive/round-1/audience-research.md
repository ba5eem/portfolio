# Audience Research

**Phase 1 — Cyclebyte portfolio research** · 2026-12-07

Labels: **[Finding]** = sourced research or measured data. **[Opinion]** = my synthesis and judgement.

---

## 1. What the evidence actually says

The honest headline: **there is very little rigorous research on developer portfolios specifically.** Most published advice comes from vendors, bootcamps, and template sellers. The findings below are the most defensible I could locate; where evidence is thin, I say so.

| # | Finding | Source | Strength |
|---|---|---|---|
| F1 | Recruiters spent an average of **7.4 seconds** on an initial resume screen. Job titles and subheadings got the most attention. Short accomplishment statements beat paragraphs. Clutter, multiple columns, and long sentences performed poorly. | [Ladders eye-tracking study, 2018 (PDF)](https://www.bu.edu/com/files/2018/10/TheLadders-EyeTracking-StudyC2.pdf); [HR Dive summary](https://www.hrdive.com/news/eye-tracking-study-shows-recruiters-look-at-resumes-for-74-seconds/541582/) | Moderate. Vendor study; methodology criticised ([ERE](https://www.ere.net/articles/is-the-6-second-resume-scan-a-myth)). Applies to resumes, not sites, but the scanning behaviour transfers. |
| F2 | The **first 10 seconds** of a page visit are critical to the decision to stay or leave; the average page visit is a little under a minute. | [Nielsen Norman Group — How Long Do Users Stay on Web Pages?](https://www.nngroup.com/articles/how-long-do-users-stay-on-web-pages/) | Strong (large dataset), but general web, not portfolios. |
| F3 | In a survey of 204 people who hire UX designers: show the **whole process** not just polished artifacts; write for several audiences (recruiters, managers, peers); make it **scannable** — managers seldom read everything; have it available before the interview. | [NN/g — UX Design Portfolios](https://www.nngroup.com/articles/ux-design-portfolios/) | Strong for design hiring; the closest analogue to engineering case studies. |
| F4 | In a survey of 60+ developer hiring managers, **93% would look at a portfolio site** if provided, but **51% said not having one would not hurt** a candidate. | [Profy.dev survey](https://dev.to/profydev/this-survey-among-60-hiring-managers-reveals-don-t-waste-your-time-on-a-react-portfolio-website-17ge) | Weak–moderate. Small, self-selected. |
| F5 | Engineers who review candidates look at GitHub for project structure, tests, commit history, and whether projects run; reviewers reward **context — the problem, why this approach, the trade-offs, what was learned** — over raw complexity; live deployments let reviewers interact with the work. | [Underdog.io](https://underdog.io/blog/software-engineer-portfolio), [SOLTECH](https://soltech.net/what-do-hiring-managers-actually-look-for-in-a-github-portfolio/), [Ask HN thread](https://hn.svelte.dev/item/43134745) | Weak individually (practitioner opinion), consistent collectively. |
| F6 | Developer trust in AI tool accuracy is falling: **46% distrust** AI output accuracy (up from 31%); only about a third trust it; **3% "highly" trust** it. | [Stack Overflow 2025 Developer Survey results](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here), [InfoWorld](https://www.infoworld.com/article/4031673/) | Strong (large survey). Note: sources quote 29% vs 33% for "trust" depending on the measure. |
| F7 | Hiring in the AI era is shifting from "can you write code" to **"can you verify, critique and steer AI output"**: verification depth, architectural impact, cost/value judgement, explaining *why* output is wrong, catching subtle failures. Engineers who paste raw output — and those who refuse AI on principle — are both red flags. | [Built In — audit interview scorecard](https://builtin.com/articles/audit-interview-scorecard), [LeadDev — hiring for judgment and taste](https://leaddev.com/hiring/how-to-hire-engineers-for-strong-judgment-and-taste), [HackerRank](https://www.hackerrank.com/blog/nobody-knows-what-a-good-engineer-looks-like-anymore/), [Amazing CTO](https://www.amazingcto.com/hiring-developers-when-ai-writes-code/) | Moderate. Several are vendors selling assessments. |
| F8 | Clients choosing freelancers rely on reliability signals — case studies with measurable outcomes, referrals, visible process, prompt communication, conservative estimates. Without them, prospects choose "safer" options even at higher cost. | [Aalto thesis on freelance trust (PDF)](https://core.ac.uk/download/162136426.pdf), [SolidGigs](https://solidgigs.com/blog/?p=1427), [Atomic Object](https://spin.atomicobject.com/?p=3668373) | Weak–moderate. |
| F9 | Hiring managers report scanning many portfolios built from the **same templates (e.g. shadcn) with similar AI-built projects**, making candidates indistinguishable; AI-generated sites converge on "the median" (e.g. default indigo palettes). | [DEV — portfolio strategy 2026](https://dev.to/pickuma/portfolio-strategy-for-2026-surviving-the-ai-generated-noise-filter-4oj3), [The New Stack](https://thenewstack.io/how-ai-changes-developer-portfolios/), [DEV — indigo-500](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p) | Anecdotal but widely echoed. |
| F10 | Award juries (Awwwards) weight **Design 40%, Usability 30%, Creativity 20%, Content 10%**. Design + Usability = 70%. | [Awwwards evaluation](https://www.awwwards.com/about-evaluation) | Strong (primary source). |
| F11 | In my crawl of 70 sites, the 12 award-winning studios had a **median page weight of ~10 MB** vs **~470 KB** for 21 independent developer portfolios; 4 of 12 studios were still on a loader after a 4-second settle, and 2 more showed an "Enter" gate or a near-empty intro. | [`../../data/crawl-results.json`](../../data/crawl-results.json) | Measured (small sample, floor estimates). |

**[Opinion] The tension in F10 vs F1/F2 is the central design problem of this project.** Juries reward visual ambition and give content only 10%. Recruiters give you 7–10 seconds and care almost exclusively about content. Experienced engineers punish weight and gimmicks. A site that wins awards by spending 5 seconds on a loader loses the hiring audience; a site that is a plain résumé loses the jury. The only route to winning both: **the distinctive experience must itself *be* the content** (as in Ciechanowski, samwho, nullschool), not decoration in front of it.

---

## 2. The six audiences

[Opinion, informed by findings above]

### Technical recruiter
- **Goal:** Decide in seconds whether you match an open requisition, then forward you.
- **Needs:** Role title, seniority, core stack in plain words, location, **time zone and work authorization**, availability, contact, résumé PDF, LinkedIn.
- **Stays when:** Answers are visible without interaction. Scannable keywords.
- **Leaves when:** Loader, cryptic navigation, no role statement, can't find résumé.
- **Initiates contact when:** A clear "available for …" statement + one-click email/résumé.
- **Specific to you:** You are a **US citizen living in Cebu (UTC+8)**. For US remote roles this is a question every recruiter will have: "Can they work for a US company? What hours overlap?" Answer it proactively — e.g. "US citizen · based in Cebu, Philippines · works US-overlap hours". Leaving it ambiguous is a silent disqualifier. (How much location detail to publish is your call.)

### Engineering manager
- **Goal:** Will this person ship reliably on my team and raise the bar?
- **Needs:** Evidence of shipped, maintained systems; scope and ownership; how you handle ambiguity, trade-offs, failure; collaboration; code they can read.
- **Stays when:** A case study opens with the problem and constraints, not the tech stack.
- **Leaves when:** Tutorial clones, technology logo walls, buzzwords, no depth.
- **Initiates contact when:** One case study makes them think "I'd like to hear them talk about this."

### CTO / technical founder
- **Goal:** Can this person own a system end-to-end, make good architectural calls, and be trusted unsupervised?
- **Needs:** Architecture reasoning, infrastructure and cost awareness, security and data handling, production incidents and how they were resolved, judgement about *not* building things.
- **Stays when:** Diagrams, decision records, measured outcomes, honesty about failure.
- **Leaves when:** Hype, claims without proof, AI-generated prose.
- **Specific signal:** Your **"no data collection" product philosophy** is a powerful architecture-and-values signal for this audience if shown concretely (e.g. "this app has no backend user table — here is how sync works without one").

### Startup founder (hiring or contracting)
- **Goal:** Can this person take an idea to a working product fast without supervision?
- **Needs:** End-to-end products you shipped alone (Cyclebyte apps are perfect), speed, breadth (web, mobile, backend, infra), communication.
- **Stays when:** Live products they can open on their phone right now.
- **Initiates contact when:** "Independent, has shipped full products, available" is obvious.

### Prospective client
- **Goal:** Reduce the risk of hiring an independent developer.
- **Needs:** Process (how engagements work), proof of delivery, clear scope of services, response expectations, evidence you finish things.
- **Leaves when:** Unclear whether you take client work at all.
- **Caution:** Do *not* fake testimonials or client logos. If you have no client quotes yet, use **verifiable artifacts** instead (live apps, app store listings, public repos, write-ups).

### Experienced engineer (peer)
- **Goal:** Curiosity, and silent judgement of craft.
- **Needs:** Depth, original thinking, correct details, performance, accessibility, source code.
- **Stays when:** Something teaches them a thing they didn't know.
- **Leaves when:** Over-animation, heavy bundles, broken back button, scroll-jacking, inaccurate claims.
- **Will check:** Lighthouse, view-source, network tab, keyboard navigation, reduced-motion, the repo. **The site's own engineering is evaluated as a work sample.**

---

## 3. The 5 / 15 / 60-second model

[Opinion, derived from F1, F2, F3]

### First 5 seconds — "Who is this, and is it worth my time?"
Must be visible with **zero interaction, zero scroll, zero loader**, on a phone:
1. Name and **Cyclebyte** relationship (who is the person vs the brand).
2. A one-sentence positioning statement in plain language — what you build and at what level. Example shape: *"Independent software engineer. I design, build, deploy, and verify complete systems — web, mobile, backend, infrastructure."* (Draft only; final copy is yours.)
3. A visual signature that is instantly memorable (the distinctive layer) — rendered progressively, never blocking text.
4. Evidence the page is *fast*: it must paint meaningful content in under ~1 s (Core Web Vitals "good" LCP is ≤2.5 s at p75 — [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds); we should aim far below).

### First 15 seconds — "Do they fit what I need?"
1. Role / seniority / years (one number, consistent with résumé and LinkedIn — **note: your profile notes say 8 years and this brief says ~10; pick one defensible figure and use it everywhere**).
2. Range: the 4–6 domains you work in, as words not logos.
3. 3–5 flagship projects with one-line outcomes.
4. Availability + location/time zone + contact + résumé.

### First 60 seconds — "Can they think?"
1. Open one case study and see problem → constraints → decision → evidence within one screen.
2. One interactive demonstration that teaches something real.
3. Signals of rigor: tests, benchmarks, incident notes, architecture diagram, "what I'd do differently".
4. The values: free, no ads, no subscriptions, no IAP, no data collection — stated once, shown repeatedly.

After 60 seconds, NN/g data suggests visitors who stay tend to stay much longer. That is where long-form case studies, writing, and experiments earn their keep.

---

## 4. What makes developer portfolios look amateur, generic, outdated, or unconvincing

[Opinion, corroborated by F5, F9 and crawl observations]

**Amateur**
- Tutorial projects (todo apps, weather apps, Netflix clones) as flagship work.
- Skill bars and percentages ("JavaScript 90%").
- Spelling mistakes, broken links, dead demos, expired SSL on demos.
- Placeholder sections ("Blog — coming soon").

**Generic**
- The Brittany-Chiang-clone layout (navy, teal, sticky left column) or a stock shadcn/Tailwind template.
- "Hi, I'm X 👋 — a passionate full-stack developer who loves to build things."
- Technology logo walls as a substitute for evidence.
- Three-card grid of projects with screenshot + badges + "GitHub" + "Live" buttons.
- Default indigo/purple gradients, glassmorphism cards, glowing borders.

**Outdated**
- Typewriter-effect hero text; parallax for its own sake; full-screen loaders; "scroll down" mouse icons.
- Jumbo hero photo with sunglasses; jQuery-era carousels.
- Fake terminal UI.

**Unconvincing**
- Unverifiable or inflated numbers ("improved performance by 300%" without context).
- Fake testimonials or client logos.
- Vague contributions on team projects ("worked on the platform").
- AI-generated prose — engineers recognise the cadence immediately (F6/F9 suggest this audience is primed to distrust it).
- A portfolio site that is itself slow, inaccessible, or broken on mobile — **the most damning signal for a senior engineer**, because the site is the one work sample everyone actually opens.

---

## 5. AI-assisted engineering vs. code generation — how to make the difference visible

[Opinion, grounded in F6, F7]

The brief asks how to show the difference between someone who generates code with AI and an engineer who understands requirements, evaluates architecture, challenges decisions, deploys, and verifies. Claims won't do it — everyone claims this. **Artifacts will.** Recommended evidence types:

| Capability | Weak signal (claim) | Strong signal (artifact) |
|---|---|---|
| Understands requirements | "I gather requirements" | A short requirements note showing what was *cut* and why; a user constraint that changed the design |
| Evaluates architecture | "Scalable microservices" | A decision record: options considered, criteria, the choice, the trade-off accepted, and whether it held up |
| Challenges design decisions | "I think critically" | A case where the obvious (or AI-suggested) approach was wrong, how you detected it, what you did instead |
| Deploys infrastructure | AWS/GCP logos | An infrastructure diagram of a running system; cost per month; how deploys and rollbacks work |
| Verifies it works | "Tested" badge | Test strategy, a benchmark with methodology, a real incident and its fix, monitoring screenshot |
| Uses AI responsibly | "AI-powered" | A transparent "how AI was used on this project" note: where it helped, where it was wrong, what was verified by hand |

**[Opinion] The most credible move is a recurring "Verification" section in every case study** — how you know the thing works — plus an honest note on how AI tools were used. Given that only 3% of developers highly trust AI output (F6), an engineer who *shows their checking* stands out precisely because most portfolios now hide it.

---

## 6. Implications for the design

1. **Text before effects.** Name, positioning, role, availability, and contact must render as HTML first, instantly, on any device. Any visual layer is progressive enhancement.
2. **No loaders, no gates.** Award studios can afford them; you cannot.
3. **Scannable surface, deep interior.** Recruiter-level answers on the surface; manager/CTO-level depth one click in; peer-level depth (code, benchmarks, decision records) two clicks in.
4. **Distinctiveness through evidence.** The memorable thing should be something that *demonstrates thinking* (an interactive system diagram, a live data visualization) rather than decorates.
5. **The site is a work sample.** Performance budget, accessibility, and open source are part of the content.
6. **Never fabricate.** No fake stats, testimonials, or logos. Absent evidence is better than invented evidence.
