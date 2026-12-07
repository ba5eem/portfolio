# Brand Strategy — Baseem & Cyclebyte

**Phase 1 (round 2)** · 2026-12-07

Labels: **[Finding]** sourced/measured · **[Opinion]** strategic judgement.

---

## 1. The two brands in one sentence each

| | Baseem.dev | Cyclebyte.dev |
|---|---|---|
| **Is** | An independent software engineer with ~10 years of programming experience | An independent software company (Cyclebyte LLC) that builds software for organisations and publishes its own apps |
| **Wins when** | Someone wants to **hire Baseem** — employ the person | Someone wants to **hire Cyclebyte** — contract the company |
| **Audience** | Recruiters, hiring managers, CTOs, engineering teams | Businesses, universities, research institutions, startups, procurement |
| **Currency of trust** | Judgement, depth, accountability, growth | Delivery, reliability, compliance, ownership, products |
| **Voice** | First person singular: "I" | Company voice, honest about size, founder named |
| **Draft positioning** *(for you to rewrite)* | "I engineer software end to end — from requirements to running infrastructure — and I verify it works." | "Cyclebyte builds dependable software for organisations, and makes free, private apps for everyone." |

---

## 2. Is separating the two sites the right strategy?

The brief asks me to challenge this. Five structures were evaluated:

| Option | Description | Clarity for each audience | Maintenance (one person) | SEO | Credibility | Main risk |
|---|---|---|---|---|---|---|
| **A. Fully independent** | Two unrelated brands; no shared look; minimal cross-linking | High | Poor (two systems) | Split | Cyclebyte looks faceless; Baseem's company work looks hidden | Buyers can't see the person; recruiters can't see the company's work |
| **B. Endorsed siblings** | Two domains, two distinct identities, one shared design DNA, explicit endorsement ("Cyclebyte — founded by Baseem"; "Baseem — founder of Cyclebyte") and one shared content source | High | Good (shared system + content) | Mutually reinforcing via `founder` / `sameAs` | Highest: each brand vouches for the other | Overlap must be managed |
| **C. One domain, two sections** | e.g. cyclebyte.dev with /baseem, or baseem.dev with /studio | Medium: one front door serves two intents | Best | Concentrated | A company inside a personal site (or vice versa) looks smaller | Mixed message: "is he for hire, or is the company?" |
| **D. Baseem only** | Cyclebyte as a section/imprint on baseem.dev | Low for procurement | Best | Personal only | Weak for RFPs: procurement wants a company site | Fails the Cyclebyte objective |
| **E. Cyclebyte only** | Baseem as a founder page | Low for recruiters | Good | Company only | Weak for employment: recruiters want the individual | Fails the Baseem objective |

**[Finding]** that informs this:
- Brand-architecture theory puts these on a spectrum from *branded house* to *house of brands*, with **endorsed brands** in between: independent brands that carry a parent's endorsement ([Aaker & Joachimsthaler, California Management Review, 2000](https://cmr-mig.berkeley.edu/2000/08/42-4-the-brand-relationship-spectrum-the-key-to-the-brand-architecture-challenge)).
- Real founder/company pairs in the crawl mostly use **separate domains with strong cross-links**: dhh.dk ↔ 37signals.com; simonwillison.net ↔ datasette.io; mitchellh.com ↔ ghostty.org; vanschneider.com ↔ semplice.com; frankchimero.com → Studio Frank ([design-references.md Part C](design-references.md#for-the-ecosystem)). The exception, sindresorhus.com, has no company to sell.
- Procurement expects a company-level presence with entity facts ([cyclebyte/audience-research.md §5](../cyclebyte/audience-research.md#5-what-procurement-teams-expect-to-find)); recruiters evaluate a person ([baseem/audience-research.md](../baseem/audience-research.md)).

**[Opinion] Recommendation: Option B, endorsed siblings — with two refinements that challenge the original brief.**

1. **Asymmetric, not symmetrical.** The sites shouldn't mirror each other. Baseem.dev is the *deep* site: thinking, engineering, writing. Cyclebyte.dev is the *clear* site: what's offered, what's been delivered, the products, the paperwork. Duplicating "everything twice with different words" is a maintenance trap for one person.
2. **The catalogue is the shared spine.** Every project gets one permanent ID (e.g. `CB-007`) and one fact record. Both sites read from it; each tells its own story. The ID visibly ties the brands together: the same work, two readings. See [project-content-strategy.md](project-content-strategy.md).

### A tension the brief doesn't mention — and it matters
**[Opinion]** Baseem is actively seeking employment *and* Cyclebyte seeks clients. Each audience may see the other site as a risk:
- A **recruiter or hiring manager** may wonder: "Will he keep running a company on the side? Is he committed?"
- A **client** may wonder: "If he takes a job, who maintains our system?"

Neither should be hidden; both can be answered:
- On **Baseem.dev**: a plain statement of Cyclebyte's status and what would happen to it under full-time employment (for example, continuing to maintain its own free apps, with no client work that conflicts with an employer). **You need to decide what's true here**, and check any employment contract's moonlighting and IP-assignment clauses; that is a legal question, not a design one.
- On **Cyclebyte.dev**: continuity built into the offer: client-owned repositories and accounts, documentation and handover as standard, defined maintenance terms. Lock-in-free delivery is honest risk mitigation rather than a promise.

---

## 3. Founder visibility

**[Opinion, grounded in [cyclebyte/audience-research.md §3–4](../cyclebyte/audience-research.md)]**
- Cyclebyte should be **openly founder-led**: name and face on the About page and in the footer, no "team of experts".
- Use "Cyclebyte" as the subject in company copy ("Cyclebyte builds…") and avoid a collective "we" that implies staff. Where a person is speaking — engagement process, contact — use "I", signed by Baseem. That's honest and warm, and it's what small studios such as Iconfactory and Panic do implicitly through named people.
- If collaborators are ever brought in, say so only when true, and describe how ("specialist subcontractors under Cyclebyte's contract and supervision").

---

## 4. Tone of voice

| | Baseem | Cyclebyte |
|---|---|---|
| Person | I | Cyclebyte (third person); I in signed sections |
| Register | Reflective, precise, curious, technically specific | Clear, confident, plain-language, calm |
| Typical sentence | "I chose a write-ahead queue over direct inserts because the gateway drops connections in the field; the cost was a 2-second delay." *(illustrative structure only)* | "Cyclebyte designs, builds and maintains software for research groups that need it to keep working after the grant ends." *(illustrative)* |
| Allowed | Doubt, failure, opinion, humour | Commitments it can keep, prices or ranges, scope limits |
| Never | Buzzwords, AI-sounding prose, inflated claims | "Solutions", "synergy", fake scale, fake urgency |

---

## 5. The product philosophy — without implying free services

Cyclebyte's own apps are: **free · no advertisements · no subscriptions · no in-app purchases · no personal data collection.**

**Risk** [Opinion]: stated on a company homepage, "Free. No subscriptions." can be misread as the pricing of client work — or make the company look like a hobby.

**Strategy:**
1. **Name the scope every time.** Not "Cyclebyte is free" but "**Cyclebyte Apps** are free…". A named sub-line — *Cyclebyte Apps* (or a better name you choose) — carries the philosophy, while *Cyclebyte Studio/Services* carries commercial work. One company, two clearly labelled offers.
2. **Make it a recognisable artifact, not a slogan.** The **product label** — a compact, nutrition-label-style panel on every app page and in each app's About screen — is ownable and consistent ([mockup](https://claude.ai/artifact/W4hwXSB8tBnSMAYfNHJQPd)). It shouldn't look like Fossify's icon row ([design-references.md A12](design-references.md#a12-fossify--fossifyorg--privacy-first-free-apps)).
3. **Make it verifiable.** Given that 97% of "Data Not Collected" store labels conflict with their own privacy policies ([cyclebyte/audience-research.md C8](../cyclebyte/audience-research.md)), the claim is only worth something if it can be checked:
   - a per-app **network disclosure** ("this app makes no network requests" or a list of the exact endpoints and why);
   - no third-party SDKs (list them if any exist);
   - source code where possible;
   - the App Store and Play privacy labels linked from the product page.
4. **Explain why, briefly.** One paragraph on why Cyclebyte publishes free, private apps: craft, public good, proof of capability. Avoid moralising.
5. **Connect it to services as evidence, not price.** "The same standards — privacy by design, no lock-in, accessibility — apply to client work. Client work is paid, scoped and contracted." That turns the philosophy into a selling point for services.

---

## 6. Communicating AI-assisted development

**[Finding]** Developer trust in AI accuracy is low and falling: 46% distrust it, about a third trust it, 3% trust it highly ([Stack Overflow 2025](https://stackoverflow.blog/2025/07/29/developers-remain-willing-but-reluctant-to-use-ai-the-2025-developer-survey-results-are-here)). Hiring is shifting toward evaluating **verification and judgement over generation** ([archive audience research F7](../archive/round-1/audience-research.md#1-what-the-evidence-actually-says)). B2B buyers use AI themselves to summarise vendor material (84%, [Edelman–LinkedIn](https://www.odwyerpr.com/story/public/25611/2026-11-13/thought-leadership-counts-b2b-buying-decisions.html)).

**[Opinion] Position:** *AI tools generate code. Engineers are accountable for software.* Say it once, plainly, then show it:

| Baseem.dev | Cyclebyte.dev |
|---|---|
| An "AI note" in every case study: where it helped, where it was wrong, how it was checked | A short "How Cyclebyte uses AI" policy: where AI tools are used, what is always human-reviewed, how client code and data are protected (e.g. which tools may see client code, under what terms) |
| An essay on how you verify AI-assisted code | Verification described as part of the delivery process (tests, review, accessibility and security checks) |
| Tone: matter-of-fact, neither boastful nor apologetic | Tone: a policy, like a security statement |

The distinction to draw everywhere: **generating software ≠ owning the outcome.** Ownership means understanding requirements, choosing architecture, verifying behaviour, operating it in production, and answering for it when it breaks.

---

## 7. Naming conventions (proposed)

- **Baseem** — the person; domain baseem.dev. Decide on full name usage (search and recruiters need a surname).
- **Cyclebyte** — the company brand; **Cyclebyte LLC** in legal and procurement contexts only.
- **Cyclebyte Apps** (working name) — the free/private product line.
- **CB-NNN** — catalogue IDs shared across both sites.
- Product names stand on their own, endorsed as "a Cyclebyte app".

---

## 8. What not to do

- Don't invent team members, clients, testimonials, metrics, awards or certifications. Placeholders stay visible until real.
- Don't let the two sites compete for the same search intent (see [brand-ecosystem.md §6](brand-ecosystem.md#6-search-engine-optimisation)).
- Don't make visitors choose between brands on arrival. Each domain is a complete experience; the other is one clear link away.
- Don't publish procurement identifiers (UEI, CAGE, insurance) before they exist.
