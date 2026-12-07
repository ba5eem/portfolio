# Baseem.dev — Content Strategy

**Phase 1 (round 2)** · 2026-12-07

What goes on the site, in what order, and in what voice. Shared project facts come from the record defined in [project-content-strategy.md](../shared/project-content-strategy.md); this doc covers the Baseem-specific layer. All **[Opinion]** unless cited.

---

## 1. Site map

| Page | Purpose | Must contain |
|---|---|---|
| **Home** | Pass the 5 s and 15 s tests ([audience-research.md §4](audience-research.md#4-the-5--15--60-second-model--baseemdev)) | Name, role, scope line, availability, work authorisation and time zone, résumé + email; 3 selected projects; one line on Cyclebyte |
| **Work** | All projects | Index of records (ID, name, year, domain, status, one-line outcome); filters by domain |
| **Case study** (×2–4 flagships) | Pass the 60 s test; show judgement | Engineering narrative (see §3) |
| **Writing** | Thinking over time | Essays: verification of AI-assisted code, one technical deep dive per flagship, lessons |
| **About** | The person | Short bio, how you work, what you want next, Cyclebyte relationship and status, location/time zone, photo (optional) |
| **Résumé** | Recruiter artefact | HTML page + one-page PDF with matching facts |
| **Contact** | Low friction | Email visible, LinkedIn, GitHub, optional calendar link |
| **Colophon** | Quiet craft signal | How the site is built, performance and accessibility notes, no tracking |

---

## 2. Homepage copy skeleton

Placeholders in [brackets] — to be written by you; nothing here claims anything on your behalf.

```
Baseem [surname]
Software engineer — I build software end to end: [product, backend, mobile, infrastructure].
Available for full-time roles · US citizen · Cebu, Philippines (UTC+8), [overlap hours]
Résumé · Email · GitHub · LinkedIn

Selected work
CB-0xx  [Project]  [one-line problem → outcome]  [status]
CB-0xx  [Project]  …
CB-0xx  [Project]  …
All work →

How I work
[Two sentences: how you go from requirements to running software, and how you verify it.]
[One sentence on AI tools: used for X, never trusted without Y.]

Also: I run Cyclebyte, a small software company that makes free, private apps. → cyclebyte.dev
[One sentence on Cyclebyte's status if employed — what's true.]
```

---

## 3. Case-study template (engineering lens)

Built from round 1's anatomy (Plate, Why, Constraints, System, Decisions, What went wrong, Verification, AI note, Evolution, Artifacts) mapped onto the Design Doc direction:

| § | Section | Length | Notes |
|---|---|---|---|
| — | Header block | — | ID, status, dates, my role, platforms, links (live / store / repo / Cyclebyte product page) |
| 1 | Summary | 3 sentences | Problem, what was built, result — scannable alone |
| 2 | Context and constraints | ≤ 150 words | Who needed it, limits (time, money, devices, data, people) |
| 3 | Goals / non-goals | Bullets | Non-goals show judgement |
| 4 | Architecture | Figure + ≤ 200 words | System drawing (SVG); Tier 3 flagships make it interactive |
| 5 | Decisions | 2–4 entries | Each: options considered, choice, trade-off accepted |
| 6 | Verification | Bullets | Tests, benchmarks, monitoring, incidents — with real numbers and sources |
| 7 | What went wrong | ≤ 150 words | One honest failure and what changed |
| 8 | AI note | 3 lines | Helped with / was wrong about / how verified |
| 9 | Status and evolution | Short | Maintained? Next? What I'd do differently |

Target: readable in 5–8 minutes; scannable in 60 s through the header, summary, figure and decision headings.

---

## 4. Which projects to feature

Pick 3 flagships covering different strengths. Suggested mix:
1. **A system with a backend and real operation** (e.g. IoT or data platform) — shows end-to-end ownership.
2. **A shipped Cyclebyte app** — readers can open it now; shows product sense and the privacy architecture.
3. **Something technically hard or unusual** (simulation, devtool, game engine detail) — gives the memorable conversation.

Everything else is listed in Work at Tier 1 (record + short narrative).

If the strongest professional work is confidential, write a **generalised** case study: real architecture and decisions, no client names or data, with permission recorded.

---

## 5. Writing plan

| Piece | Why |
|---|---|
| "How I verify AI-assisted code" | Answers the AI question with process and a real example |
| One deep dive per flagship | Gives engineers something to discuss in interviews |
| "Building apps that collect nothing" | Links philosophy to architecture; differentiates |
| Occasional short notes | Shows activity — but only commit to a cadence you'll keep |

---

## 6. Voice

- First person singular, specific, plain.
- Numbers with context ("p95 from 1.8 s to 420 ms on [device], measured with [tool]").
- Name trade-offs and failures.
- No: "passionate", "rockstar", "leveraging", "cutting-edge", skill bars, logo walls, AI-sounding filler.

---

## 7. Facts checklist before publishing

- [ ] Years of experience consistent with résumé/LinkedIn (8 vs ~10 — see [audience-research.md §1](audience-research.md#1-a-fact-to-resolve-first))
- [ ] Employment/IP and moonlighting implications of describing Cyclebyte work checked
- [ ] Client names only with permission
- [ ] Every metric has source, date, method
- [ ] Location detail you're comfortable publishing
- [ ] Résumé PDF matches the site
