# Cyclebyte.dev — Competitive Analysis

**Phase 1 (round 2)** · 2026-12-07

Who a client, university or procurement officer compares Cyclebyte with. Crawl figures are from [data/crawl-results.json](../data/crawl-results.json) (KB transferred within a 4 s settle at 1440×900; primary computed font). Detailed critiques: [design-references.md Part A](../shared/design-references.md#part-a--new-significant-references-full-critique). Labels: **[Finding]** · **[Opinion]**.

---

## 1. Three competitive sets

### Set 1 — Software development firms and consultancies
| Site | KB · font | What it does well [Opinion] | What Cyclebyte shouldn't copy |
|---|---|---|---|
| [thoughtbot.com](https://thoughtbot.com) | 7,059 · PP Mori | Long track record; open-source as proof; clear services | Weight; agency scale Cyclebyte can't claim |
| [atomicobject.com](https://atomicobject.com) | 2,695 · URW DIN | Process transparency; long-running blog (Spin) | Team-photo-led trust (needs a team) |
| [evilmartians.com](https://evilmartians.com) | 838 · Martian Grotesk | Distinctive brand, own typeface, open-source tools as marketing | Playful mascot voice depends on scale and history |
| [mainmatter.com](https://mainmatter.com) | 314 · Core Sans A | Light, specific about expertise | — |
| [thoughtworks.com](https://www.thoughtworks.com) | 3,197 · Inter | Thought leadership (Technology Radar) | Enterprise scale and copy |
| Metalab / ustwo / Instrument | 9,270 / 505 / 13,388 | Product-studio polish; case studies as visual stories | Heavy imagery; brand-agency language |

[Finding, crawl] The development-firm group's median was **~3.2 MB and ~3.2 s** load — the slowest of the round-2 groups.

### Set 2 — Small independent software studios with their own products
| Site | KB · font | What it does well | Lesson |
|---|---|---|---|
| [iconfactory.com](https://iconfactory.com) | 9,926 · Myriad Pro | Sells **services and its own apps** side by side, for 25+ years | The closest model for Cyclebyte's dual offer |
| [panic.com](https://panic.com) | 5,343 · Booton | Products as beautifully presented objects; personality | Product craft *is* the brand |
| [culturedcode.com](https://culturedcode.com/things/) | 530 · system | One product, extreme polish, calm copy | Restraint |
| [sindresorhus.com](https://sindresorhus.com) | 56 · system | One person, dozens of apps, listed plainly | Scale through a simple catalogue |

### Set 3 — Values-led products (privacy, no ads, open)
| Site | KB · font | How it states its values |
|---|---|---|
| [fossify.org](https://www.fossify.org) | 424 · system-ui | "No ads · No unnecessary permissions · Open source" — values as a short row |
| [mullvad.net](https://mullvad.net) | 1,782 · Open Sans | Privacy proven by policy (no accounts with email, cash accepted) and audits |
| [kagi.com](https://kagi.com) | 206 · system-ui | Business model stated as the reason for trust (paid, no ads) |
| [plausible.io](https://plausible.io) / [usefathom.com](https://usefathom.com) | 98 / 236 | Privacy as product; light pages |
| [organicmaps.app](https://organicmaps.app) | 2,556 | Free, no ads, no tracking, open source |
| Standard Notes / Obsidian | 706 / 503 | Data ownership; local-first |

[Finding] The values-led group's sites were light (median ~0.5 MB). The most credible ones **prove** values with checkable facts — audits, open source, payment models, permission lists — rather than slogans. This matters because store privacy labels are widely inaccurate: 97% of "Data Not Collected" labels conflicted with the app's own privacy policy in one large study ([audience-research.md C8](audience-research.md#1-evidence)).

---

## 2. Comparison on what buyers need

[Opinion, applying [audience-research.md §3–7](audience-research.md#3-what-makes-a-company-trust-an-independent-software-business)]

| Buyer need | Dev firms | Small studios | Values-led | **Cyclebyte opportunity** |
|---|---|---|---|---|
| Who's behind it | Team pages | Named founders | Often faceless | Openly founder-led, named |
| Proof of delivery | Many client case studies | Their own products | Their own product | Own apps (live, verifiable) + client work as it accrues |
| Process / how engagements run | Strong (Atomic, thoughtbot) | Weak | n/a | The Cycle — a clear, honest engagement model |
| Procurement facts (entity, tax, insurance, accessibility, security) | Usually behind sales | Rare | Rare | **A public Company Facts page** — rare in all three sets |
| Ownership / no lock-in | Varies | n/a | Strong for users | Client-owned code and accounts as standard |
| Speed / accessibility of own site | Often heavy | Mixed | Light | Light and accessible — itself a proof |
| Values | Generic ("people first") | Implicit | Explicit and provable | Provable app philosophy, linked to standards in client work |

---

## 3. Positioning gap

**[Opinion] No one in these sets combines (a) provable privacy-first products, (b) a clear and honest engagement model for organisations, and (c) procurement facts published up front.**

- Dev firms have (b) but rarely (a) or (c).
- Small studios have (a)-ish but rarely (b) or (c).
- Values-led products have (a) but sell products, not services.

Cyclebyte's opening: *a small software company that's easy to evaluate* — its own apps prove how it builds; its process shows how it works with you; its facts page answers procurement before they ask.

---

## 4. Lessons

| From | Take | Leave |
|---|---|---|
| Iconfactory | Services and apps side by side, without confusion | Dated layout |
| Evil Martians | A distinctive, ownable identity (own type use, voice) | Mascots, scale claims |
| Atomic Object | Transparent process | Team-photo trust |
| Fossify / Mullvad | Values as checkable facts | Faceless presentation |
| Panic | Products as beautiful objects | Heavy pages |
| sindresorhus.com | A plain catalogue scales with many apps | No services offer |
| Oxide | Decision documents as public trust ([A14](../shared/design-references.md#a14-oxide-rfd--rfdsharedoxidecomputer)) | — |

---

## 5. Honest weaknesses vs. competitors

- **No client track record shown yet** (as far as this research knows). Don't hide it; lead with own products and process, add client work only as it's real and permitted.
- **One person.** Competitors show teams. Turn into a strength only where true: direct access to the engineer, no hand-offs, documented handover.
- **Procurement identifiers may not exist yet** (UEI, CAGE, insurance). List only what exists; the Facts page can grow.
