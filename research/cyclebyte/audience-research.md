# Cyclebyte — Audience Research

**Phase 1 (round 2) · Cyclebyte.dev** · 2026-12-07

Labels: **[Finding]** = sourced evidence · **[Opinion]** = my synthesis.

Cyclebyte LLC must persuade organisations to contract with it: businesses, universities, research institutions, startups, and procurement teams. That's a different job from Baseem.dev, which persuades organisations to *employ* a person. The audiences overlap in one way only: both are ultimately judging the same engineer. See [../shared/brand-strategy.md](../shared/brand-strategy.md).

---

## 1. Evidence

| # | Finding | Source | Strength |
|---|---|---|---|
| C1 | In complex B2B purchases buyers spent about **two-thirds of their time researching independently** and only **17% meeting potential suppliers** — ~5% each when three are considered (2018). Gartner's later material cites **24%**. Either way, **the website does most of the selling before contact.** | [Gartner — B2B buying journey](https://www.gartner.com/en/sales/insights/b2b-buying-journey), [Gartner press release](https://gartner.com/en/newsroom/press-releases/gartner-says-b2b-sales-leaders-must-rethink-their-go-to-market-s), [Gartner 2018](https://www.gartner.com/en/newsroom/press-releases/2018-08-08-gartner-says-b2b-buyers-want-more-simplicity-in-accessing-the-right-information-with-or-without-a-sales-rep) | Strong (n=750), dated |
| C2 | Among 1,100+ executives, the thing that most raises trust in a vendor is **a clear grasp of the buyer's challenges, priorities and constraints (56%)** — far ahead of the next answer (14%). **89%** share useful material privately (email, chat, meetings); **76%** say material discussed inside their buying group helped them judge vendor understanding; **84%** use AI to summarise vendor material during evaluation. | [Edelman–LinkedIn B2B Thought Leadership Impact Report (2026 coverage)](https://www.odwyerpr.com/story/public/25611/2026-11-13/thought-leadership-counts-b2b-buying-decisions.html), [2024 report PDF](https://www.edelman.com/sites/g/files/aatuss191/files/2024-02/_2024%20Edelman-LinkedIn%20B2B%20Thought%20Leadership%20Impact%20Report%20Final.pdf) | Strong (large survey; vendor-sponsored) |
| C3 | Universities assess vendor security with the **HECVAT** (Higher Education Community Vendor Assessment Toolkit) from EDUCAUSE, Internet2 and REN-ISAC. **Vendors fill it in**. Editions run from Full to Lite/Triage, and it's free to use. | [EDUCAUSE — HECVAT](https://www.educause.edu/higher-education-community-vendor-assessment-toolkit), [HECVAT FAQ for corporations](https://www.educause.edu/higher-education-community-vendor-assessment-toolkit/hecvat-faqs-for-corporations) | Strong (primary) |
| C4 | Universities commonly require a **VPAT/ACR** (Accessibility Conformance Report) documenting **WCAG 2.1 A/AA** conformance for software purchases, and some won't proceed without one. Some will accept an **accessibility roadmap** where conformance is incomplete. | [Clemson](https://www.clemson.edu/accessibility/access/procurement.html), [Yale](https://usability.yale.edu/digital-accessibility/procurement), [U. Maine](https://tdx.maine.edu/TDClient/2624/Portal/KB/ArticleDet?ID=134777), [UNR](https://www.unr.edu/accessibility/resources/software/procure), [Santa Clara](https://www.scu.edu/accessibility/procurement/), [Harvard — interpreting a VPAT](https://accessibility.huit.harvard.edu/interpret-vpat) | Strong (primary policy pages) |
| C5 | US public-sector capability statements are typically **1–2 pages** with five parts: **core competencies, past performance, differentiators, company data (UEI, CAGE, NAICS codes matching SAM.gov), contact.** New businesses can cite relevant professional experience in place of past contracts. | [HHS — write a capability statement](https://www.hhs.gov/grants-contracts/contracts/get-ready-to-do-business/write-a-capability-statement/), [NIH format (PDF)](https://oamp.od.nih.gov/sites/default/files/SBODocs/Contracting_Capability_Statement_IndustryFormat.pdf), [HUD (PDF)](https://www.hud.gov/sites/dfiles/SDB/documents/Creating%20an%20Effective%20Capability%20Statement.pdf), [SBA 8(a) example (PDF)](https://sbaone.atlassian.net/wiki/download/attachments/2653847553/8(a)_CapabilitesStatement_508.pdf?api=v2) | Strong (agency guidance) |
| C6 | Clients choosing independent developers rely on reliability signals — case studies with outcomes, referrals, visible process, communication, conservative estimates. Without them they choose "safer" options at higher cost. | [Aalto thesis (PDF)](https://core.ac.uk/download/162136426.pdf), [SolidGigs](https://solidgigs.com/blog/?p=1427), [Atomic Object](https://spin.atomicobject.com/?p=3668373) | Weak–moderate |
| C7 | Buyers vet development firms by portfolios of *similar* work, scale, and independent reviews or referrals. | [Capterra](https://www.capterra.com/resources/how-to-choose-a-software-development-company/), [Clutch](https://clutch.co/get-matched/software-development) | Weak (vendor/platform content) |
| C8 | An analysis of ~475,000 App Store apps found that **97% of apps labelled "Data Not Collected" had privacy policies indicating otherwise.** A "no data" claim is one readers have good reason to doubt. | [arXiv 2306.17063](https://arxiv.org/pdf/2306.17063v1), [Apple — app privacy details](https://developer.apple.com/support/app-privacy-on-the-app-store) | Moderate–strong (academic) |
| C9 | Apple requires a **privacy policy URL for all apps** and a privacy label for every app, with a distinct label when no data is collected. | [App Store Connect — manage app privacy](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy) | Strong (primary) |

---

## 2. Audience segments

[Opinion, built on C1–C9]

| Segment | What they're buying | Their primary risk | What persuades them | What disqualifies |
|---|---|---|---|---|
| **Small/medium businesses** | A working product or system | Paying for something that never ships | Similar shipped work, clear process, fixed scope options, a human they can talk to | Vague services list, no prices or ranges, no visible person |
| **Startups / founders** | Speed to a credible v1 | Building the wrong thing or a fragile thing | End-to-end products shipped solo; judgement about what *not* to build; code they own | Agency theatre, lock-in, "we" pretending to be 40 people |
| **Universities & research groups** | Research software, data tools, lab/IoT systems, visualization, apps for studies | Compliance (security, accessibility, data), sustainability after the grant ends | HECVAT-ready answers, an accessibility statement/ACR, data-handling clarity, documentation and handover, open-source licensing options | No security/accessibility documentation; unclear data handling |
| **Procurement officers** | A vendor who satisfies requirements on paper | Audit and non-compliance | A findable "company facts" page: legal name, registration, tax/vendor forms, insurance, codes, policies, capability statement PDF | Missing basics; claims they can't verify |
| **Technical evaluators** (inside any of the above) | Assurance the vendor can actually engineer | Hidden technical debt | Engineering depth — architecture, verification, code samples. This is where Baseem.dev links in. | Logo walls; no technical substance |

**[Opinion] The decisive insight:** a Cyclebyte buyer is usually a *group* — a champion, a technical evaluator, a budget holder, and sometimes procurement (C2: 76% of buyers discuss within their group). The site has to give **each member their own artifact to forward**: a product page for the champion, an engineering case study for the evaluator, a one-page capability statement for procurement. And because 84% now use AI to summarise vendor material, these pages need **explicit, structured facts** that summarise accurately: plain headings, real numbers, dates, no vague adjectives.

---

## 3. What makes a company trust an independent software business

[Opinion, grounded in C2, C6, C7]

1. **Evidence that they understand *my* problem** (C2's 56%). Case studies framed by the client's constraints, not by the tech stack.
2. **Similar shipped work, live.** Real products a buyer can open today (the Cyclebyte apps are an asset here).
3. **A visible, accountable person.** For a small company, the founder *is* the risk and the guarantee. Hiding the founder to look bigger backfires.
4. **A process with checkpoints.** How an engagement runs: discovery, fixed-price first phase, demos, handover.
5. **No lock-in.** "Your repositories, your cloud accounts, your data, documented handover." This is the strongest answer to key-person risk a one-person company can give.
6. **Verification.** Tests, accessibility, security practices, monitoring — shown, not claimed.
7. **Honest scope.** What Cyclebyte does *not* do, and when it brings in specialists (only if true).
8. **Paperwork ready.** For institutions, missing documents end the conversation silently.

---

## 4. How a small company shows credibility without pretending to be a large agency

[Opinion]

| Don't | Do instead |
|---|---|
| "Our team of experts…" | "Cyclebyte is an independent software company founded and run by Baseem [surname]." Say what's true about size. |
| Stock photos of an office or team | A real photo of the founder, real product screenshots, real diagrams |
| Logo wall of clients you can't name | Named work where permitted; anonymised case studies labelled as such ("a regional research lab") |
| Fake capacity ("24/7 support") | Explicit service levels you can actually keep (e.g. response times on weekdays in stated time zones) |
| Vague "end-to-end solutions" | A concrete list of engagement types with typical durations and price *ranges* (if you're comfortable publishing them) |
| Hide that it's one person | Turn it into an advantage: the person who scopes the work writes the code, runs the infrastructure and answers the email |

Evidence from the crawl that small can read as premium: **Panic**, **Iconfactory**, **Cultured Code**, **Teenage Engineering** and **Oxide** all lead with *products and craft*, not headcount. See [competitive-analysis.md](competitive-analysis.md).

**Specific to Cyclebyte:** a buyer will also wonder whether the founder will take a full-time job and disappear. That isn't paranoid: the founder is actively job hunting. [Opinion] Answer it structurally, with no-lock-in delivery, documentation, and handover as standard, rather than with promises. On the Baseem side, the reverse worry exists; see [../baseem/audience-research.md](../baseem/audience-research.md).

---

## 5. What procurement teams expect to find

[Finding C3–C5, C9 + Opinion on presentation]

A **"Company facts"** page (often called "Trust", "Procurement" or "Vendor information") with only what is **true and current**:

| Item | Notes |
|---|---|
| Legal name, entity type, state of formation, formation year | "Cyclebyte LLC, [State] limited liability company, est. [year]" |
| Registered business address / contact | As registered |
| US tax/vendor forms | W-9 available on request |
| SAM.gov registration, UEI, CAGE | **Only if registered.** Registration is needed for federal contracts; many university and private buyers don't require it |
| NAICS codes | e.g. 541511 (Custom Computer Programming Services), 541512 (Computer Systems Design) — **must match the registration if you register** |
| Insurance | General liability / professional liability (E&O) / cyber — **only what is actually held**; certificate on request |
| Capability statement | 1–2 page PDF, accessible (tagged), structured per C5 |
| Security overview | Practices: MFA, least privilege, encryption, backups, dependency updates, incident contact. Optionally a **completed HECVAT Lite** for university buyers |
| Accessibility | Accessibility statement; WCAG 2.1/2.2 AA practice; ACR/VPAT for any product sold to institutions |
| Privacy & data handling | How client data is handled during engagements (distinct from the apps' no-collection policy) |
| Contracting | MSA/SOW approach, IP ownership (client owns deliverables), payment terms |
| References | Real references on request only — never invented |

[Opinion] Present this page as quietly as a museum's collection record: dense, precise, downloadable. Procurement readers reward completeness, not design flair — but the *quality* of the layout signals the quality of the vendor.

---

## 6. Commercially convincing case studies

[Opinion, grounded in C2, C6, C7]

Structure (client lens — compare the engineering lens in [../baseem/content-strategy.md](../baseem/content-strategy.md)):
1. **Situation** — who the client was (named or anonymised), the constraint that mattered.
2. **Goal** — the business or research outcome needed.
3. **What was delivered** — product capabilities in plain language, with screenshots.
4. **How the engagement ran** — phases, timeline, checkpoints, the client's involvement.
5. **Result** — measured outcomes, with their source and date. Qualitative is fine; invented is not.
6. **What the client owns now** — code, docs, infrastructure, handover.
7. **Next** — maintenance or evolution.
8. → "Engineering notes on this project" (Baseem.dev), for the technical evaluator.

---

## 7. The 5 / 15 / 60-second model — Cyclebyte

**5 s — "What is this company and is it relevant to me?"**
- Name and what Cyclebyte does in one sentence (builds software products and systems for organisations; publishes its own free, private apps).
- Who it's for (businesses, research and education, startups).
- Proof of reality: real product imagery, not abstraction.
- A clear contact route.

**15 s — "Can they do *my* kind of work, and are they legitimate?"**
- Capabilities in buyer language (apps, platforms, IoT and data systems, research software, visualization), each linked to proof.
- 2–4 featured works with outcomes.
- Founder-led statement with a face and a name.
- Location/time zone/working hours; legal entity visible in the footer.

**60 s — "Should I contact them or forward this?"**
- One case study read end to end.
- How an engagement works (process, ownership, handover).
- The company-facts page, with the capability statement downloadable.
- The product philosophy, understood as *about Cyclebyte's own apps*, not about service pricing (see [../shared/brand-strategy.md §5](../shared/brand-strategy.md#5-the-product-philosophy--without-implying-free-services)).

---

## 8. What makes a client initiate contact

[Opinion]
- A **low-commitment first step** with a clear outcome: "a 30-minute call to scope the problem", or "a paid discovery sprint (1–2 weeks) with a written plan you keep".
- **Expectations set**: response time, time zone overlap, what to include in the first message.
- **A form that respects them**: few fields, no tracking, a direct email alternative.
- **Something to forward**: the capability statement or a case study PDF for the internal champion.
