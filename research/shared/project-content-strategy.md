# Shared Project Content Strategy

**Phase 1 (round 2)** · 2026-12-07

How one portfolio of real projects serves two brands without duplication. Labels: **[Finding]** · **[Opinion]**. Nothing here commits to a CMS or framework (Phase 2 decides); this defines the **content model and editorial rules**.

---

## 1. Principle: one fact base, two narratives

```
                 ┌──────────────────────────────┐
                 │  PROJECT RECORD  (CB-007)     │   ← maintained once
                 │  facts · media · releases ·   │
                 │  privacy · metrics · links    │
                 └──────────────┬───────────────┘
                ┌───────────────┴───────────────┐
      ┌─────────▼─────────┐           ┌─────────▼─────────┐
      │ ENGINEERING LENS  │           │  PRODUCT / CLIENT  │
      │ (baseem.dev)      │◀── links ─▶│  LENS (cyclebyte)  │
      │ architecture,     │           │  capabilities,     │
      │ decisions, AI note│           │  use cases, value, │
      │ verification,     │           │  engagement,       │
      │ lessons, my role  │           │  privacy label     │
      └───────────────────┘           └────────────────────┘
```

**Facts** (dates, platforms, status, store links, screenshots, release notes, privacy disclosures, metrics with sources) are written once. **Narratives** are written per brand and never copied between sites. Every narrative page links to its counterpart by the shared ID.

---

## 2. Content model (proposed schema)

### Project record (shared)
| Field | Notes |
|---|---|
| `id` | `CB-NNN`, permanent, never reused |
| `name`, `slug`, `tagline` | Tagline is neutral; each lens writes its own headline |
| `status` | `in-development` · `live` · `maintained` · `archived` · `client-confidential` |
| `kind` | `cyclebyte-app` · `client-engagement` · `open-source` · `research` · `experiment` |
| `domains` | IoT, mobile, game, nutrition/health, devtools, data viz, simulation, productivity, web, backend, infrastructure |
| `dates` | Started, first release, latest release |
| `platforms` | iOS, Android, web, desktop, firmware… |
| `roles` | Baseem's role(s), plus any collaborators — **named only with permission** |
| `client` | Name if permitted, otherwise an anonymised descriptor ("a university research lab"), plus a `permission` flag |
| `links` | Live, App Store, Play, repository, docs, demo |
| `media` | Screenshots, video, diagrams — each with alt text and a caption |
| `privacy` | `data_collected` (none/list), `network_endpoints` (none/list with purpose), `third_party_sdks` (none/list), store label links, privacy-policy URL |
| `accessibility` | Statement, conformance target, known gaps, ACR/VPAT link if any |
| `metrics[]` | value · unit · **source** · **date** · method — no metric without provenance |
| `releases[]` | version · date · notes (feeds changelogs on both sites) |
| `glyph`, `accent` | Per-project identity within each brand's system |
| `tier` | 1 (record + short narratives) · 2 (+ diagram/chart) · 3 (+ bespoke interactive) |

### Engineering narrative (Baseem.dev)
Problem → constraints → architecture (drawing) → key decisions (options, choice, trade-off) → hardest problems → verification (tests, benchmarks, monitoring, incidents) → AI note (helped / was wrong / verified) → what failed → evolution → what I'd do differently.

### Product / client narrative (Cyclebyte.dev)
For apps: who it's for → what it does (capabilities) → screenshots/demo → privacy label → platforms and download → support → changelog.
For client work: situation → goal → what was delivered → how the engagement ran → result (sourced) → what the client owns → maintenance → link to engineering notes.

---

## 3. The same project, two readings — worked examples

[Opinion. Project specifics are placeholders until you supply real projects.]

| Project type | Cyclebyte reading (product/commercial) | Baseem reading (engineering) | Interactive opportunity | Privacy/ethics notes |
|---|---|---|---|---|
| **IoT platform** | Real-time monitoring for [who]; reliability; device fleet management; data ownership | Device → gateway → ingest → storage → dashboards; offline buffering; clock drift; backpressure; field failures | Live or replayed sensor stream; interactive system drawing | Location/sensor data sensitivity; retention; who owns readings |
| **Mobile app** | What it does in a tap; screenshots; privacy label; download | Offline-first data model; sync without accounts; performance on low-end devices; store review lessons | Embedded phone mockup with a real flow | No analytics SDKs; local-only storage; store labels linked |
| **Game** | Play it; trailer; platforms; free and no IAP | Game loop, determinism, frame budget, procedural generation, input latency | Playable web build or slice | No dark patterns (no loot boxes, no engagement manipulation) — say so |
| **Nutrition/health** | Helps people [do what]; simple; private | Food database sourcing and licensing, unit conversion, rounding/precision errors, accessibility | Interactive calculator with real data | **Not medical advice** disclaimer; cite data sources and licences; avoid health claims; health data stays on-device |
| **Developer tooling** | Who should use it; install; docs | API design, DX decisions, performance benchmarks, compatibility | Live playground in the page | Telemetry: none, or opt-in and documented |
| **Data visualization** | The question it answers; for whom | Data pipeline, encoding choices, perceptual accuracy, performance at N points | The chart itself, explorable | Data provenance; personal data aggregation |
| **Simulation** | What it lets people explore or decide | Numerical method, stability, time-stepping, validation against known results | Run the simulation with parameters | Model limitations stated next to outputs |
| **Productivity** | The job it does; workflow; private | Local-first storage, sync/conflict resolution, keyboard UX | Try-it-in-the-page demo | No account required; export always available |

---

## 4. Editorial rules for avoiding duplication

1. **Facts render from the record** on both sites; prose is never pasted between them.
2. **Headlines differ by audience**: Cyclebyte says what it *does for someone*; Baseem says what was *hard and how it was solved*.
3. **One narrative can be short.** If a project matters more to one audience, the other gets a compact page (record + two paragraphs + cross-link). Not every project needs a full case study on both sites.
4. **Screenshots are shared, diagrams lean Baseem.** Product imagery leads on Cyclebyte; architecture drawings lead on Baseem, with a simplified "how it works" version on Cyclebyte where helpful.
5. **Releases update both** automatically via the shared `releases[]`.
6. **Confidential client work**: Cyclebyte may show an anonymised outcome; Baseem may show a *generalised* engineering lesson without client detail. Each needs explicit permission, recorded in the record.
7. **Metrics carry provenance** on both sites (source, date, method). Missing provenance means the metric isn't shown.

---

## 5. Should products have dedicated websites?

[Opinion]

| Criterion for a dedicated domain | Why |
|---|---|
| It has users who don't care about Cyclebyte | Their search and loyalty is product-first |
| It has documentation, community, or support volume beyond one page | Needs its own information architecture |
| It has press, store featuring, or a distinct visual brand | Product identity outgrows a sub-page |
| It may be spun out, sold, or open-sourced independently | Clean separation helps |

Until a product meets **two or more** of these, keep it at `cyclebyte.dev/apps/<name>`. That page still satisfies store requirements: a privacy policy URL is required for every App Store app ([Apple](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy)) [Finding], and a support URL is expected. A graduated product keeps the endorsement ("a Cyclebyte app") and the catalogue ID.

---

## 6. Maintenance workflow (one person)

[Opinion]
1. **Add a project** → create the record (facts, media, privacy). Both sites list it automatically at Tier 1.
2. **Write narratives** when ready → engineering first if it's a technical showcase; product first if it has users.
3. **Ship a release** → add to `releases[]` → both changelogs update.
4. **Quarterly review** → statuses, links, metrics, screenshots; archive honestly ("archived — no longer maintained").
5. **Automated checks** (Phase 2) → broken links, missing alt text, metrics without sources, missing privacy fields, accessibility tests — these checks are themselves engineering evidence.

---

## 7. Interactive demonstrations — rules

[Opinion, see [technical-research.md](technical-research.md)]
- Real software beats imitations: embed the real thing (web build, playground, replayed real data) where possible.
- Every interactive has a static equivalent (image + description or data table) and loads only on demand.
- Demos never collect data — consistent with the philosophy and with "no cookie banner".
- Tier 3 interactives are rare: one or two flagships per site.
