# Baseem.dev — Audience Research

**Phase 1 (round 2)** · 2026-12-07

Goal of the site: **employment**. Audience: recruiters, hiring managers, CTOs, engineering teams. Labels: **[Finding]** · **[Opinion]**.

The underlying evidence (F1–F11: Ladders 7.4 s, NN/g first 10 s, NN/g 204 hiring managers, Profy 93%/51%, AI trust, hiring for verification, template sameness, Awwwards weights, crawl weights) was gathered in round 1 and still applies: [archive/round-1/audience-research.md §1](../archive/round-1/audience-research.md#1-what-the-evidence-actually-says). It isn't repeated here; this doc applies it to Baseem specifically.

---

## 1. A fact to resolve first

[Finding — inconsistency in the inputs] The brief says **~10 years** of experience; your profile says **8 years** (JavaScript, Node.js, React, Postgres, bash). Recruiters cross-check sites against LinkedIn and résumés, and a mismatch reads as inflation. Pick one framing and use it everywhere — e.g. "8 years professional, 10 years programming" if both are true.

---

## 2. Who visits and what each one decides

| Visitor | The decision | What they need to find | What makes them leave |
|---|---|---|---|
| **Technical recruiter** | Forward or not, in seconds | Role, seniority, core stack in words, **work authorisation and time zone**, availability, résumé, contact | Loader, cryptic nav, no role statement, hidden résumé |
| **Engineering manager** | Interview or not | Shipped and maintained systems; scope and ownership; trade-offs; failure handling; readable code | Tutorial projects, logo walls, buzzwords |
| **CTO / technical founder** | Trust unsupervised or not | Architecture reasoning, production and cost awareness, security and data handling, judgement about *not* building | Hype, unproven claims, AI-sounding prose |
| **Engineering team (peer interviewer)** | "Would I want to work with this person?" | Writing, clarity, curiosity, how they explain hard things | Arrogance, jargon, nothing to talk about |

[Finding, F3/F5] Hiring readers reward **context** — problem, constraints, why this approach, trade-offs, what was learned — over raw complexity, and seldom read everything, so pages must be scannable.

---

## 3. Your specific situation — answer it before they ask

[Opinion]

| Question a reader will have | Suggested proactive answer (you decide what's true) |
|---|---|
| "Can they work for a US company?" | **US citizen** — state it. It removes a silent filter for US remote roles. |
| "Where are they? What hours?" | "Based in Cebu, Philippines (UTC+8) · overlaps US [Pacific/Eastern] mornings/evenings" — or whatever arrangement is true. How much location to publish is your call. |
| "Remote only? Would they relocate?" | One line. |
| "They run a company — are they committed?" | A plain statement of Cyclebyte's status if employed (see [brand-strategy.md — the tension](../shared/brand-strategy.md#a-tension-the-brief-doesnt-mention--and-it-matters)). |
| "Did AI write all of this?" | The AI note in each case study, plus one essay on how you verify (§6). |
| "What level are they?" | Show scope: systems owned end to end, decisions made, people/stakeholders worked with — not a title claim. |

---

## 4. The 5 / 15 / 60-second model — Baseem.dev

[Opinion, built on F1 (7.4 s résumé scan) and F2 (first 10 s decide stay/leave)]

| Time | Visitor should know | Delivered by |
|---|---|---|
| **5 s** | Who: name, "software engineer", one-line scope ("end-to-end: product, backend, mobile, infrastructure"), **available for full-time roles**, US citizen / UTC+8, contact and résumé visible | First viewport, plain text, no animation required to read |
| **15 s** | What kind of engineer: 3 selected projects with one-line *problem → outcome*; core stack in words (not logos); where the work lives (live apps, repos) | Selected-work list directly below; catalogue IDs + status |
| **60 s** | How they think: open one case study and see the problem, a system drawing, one key decision with alternatives, how it was verified, what went wrong, an AI note | Case study opening screen designed to be scanned in under a minute |

**Test for Phase 2:** five people from the target audience, each given 5 s / 15 s / 60 s, asked to write down what they learned. If any 5 s answer misses "available" or "software engineer", the homepage fails.

---

## 5. What makes an engineer memorable

[Opinion, informed by F5, F9 and the crawl]

1. **One idea they can repeat.** "The engineer whose portfolio reads like design docs" or "the one who builds apps with no data collection" — something a hiring manager can say to a colleague.
2. **One project they can open right now.** A live app on their phone beats ten screenshots.
3. **One honest failure.** Rare on portfolios, very memorable, and evidence of seniority.
4. **Visible judgement.** "I chose not to build X because…" is more memorable than "I built X".
5. **A distinctive but quiet visual identity.** F9: AI-built and template sites converge on the same look. Not matching it is already distinctive; it doesn't require spectacle.

---

## 6. Communicating AI-assisted development to this audience

[Finding, F6/F7] Developers largely distrust AI accuracy (46% distrust, 3% highly trust — Stack Overflow 2025). Hiring is shifting toward judging **verification, critique and steering of AI output**; both raw-paste and AI-refusal are red flags.

[Opinion] What to show:
- **Per case study, an "AI note"** (three lines): where AI tools helped, where they were wrong, how it was verified.
- **One essay**: how you review and test AI-assisted code — your actual process, with an example of a subtle bug caught.
- **Ownership language**: "I designed, built, deployed and maintain…", never "I generated".
- **Don't** perform AI enthusiasm or AI scepticism. Matter-of-fact, like describing your use of a debugger.

---

## 7. What triggers contact

[Opinion]
- A clear availability statement plus one-click actions: email, résumé PDF, LinkedIn, calendar link (optional).
- A case study that ends with an invitation to talk about it ("Ask me about the sync-conflict bug").
- Low friction: no forms required; email is visible.
- Recruiter-ready résumé: one-page PDF, text-selectable, matching the site's facts.

---

## 8. What would damage credibility

- Years, titles or project scope inconsistent with LinkedIn/résumé (see §1).
- Metrics without sources; "increased performance by 300%" with no baseline.
- Technology logo walls and skill bars (on the brief's avoid list).
- A terminal-themed or AI-template look (F9).
- Hiding the company or over-promoting it on the employment site.
- Broken demos, stale "currently working on" sections, dead links.
