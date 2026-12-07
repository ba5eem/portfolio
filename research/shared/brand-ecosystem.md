# Brand Ecosystem — How Baseem and Cyclebyte Coexist

**Phase 1 (round 2)** · 2026-12-07

This covers the *relationship mechanics* — visual, navigational, technical and search. The visual concepts for the pair are in [paired-creative-directions.md](paired-creative-directions.md). Labels: **[Finding]** · **[Opinion]**.

---

## 1. Siblings, strangers, or one family home?

| Model | Visual relationship | Evidence in the wild [Finding] | Fit for Baseem + Cyclebyte [Opinion] |
|---|---|---|---|
| **Strangers** — fully independent | No shared design | mitchellh.com (Inter + PT Serif, plain) vs ghostty.org (Pretendard + JetBrains Mono, dark product UI); dhh.dk (system font, plain) vs 37signals.com (Lab Grotesque on pink) | Works when the person is already famous. For an unknown founder it wastes the trust each brand could lend the other. |
| **Siblings** — distinct identities, shared DNA | Shared typeface family, conventions or components; different temperature | vanschneider.com and semplice.com **share Maison Neue** (crawl) but differ in colour and tone; simonwillison.net and datasette.io share a plain Helvetica/Georgia sensibility | **Recommended.** Recognisably related, clearly different purpose. |
| **One family home** — a single unified system | Same design, different content | Corporate sub-brands (branded house) | Visitors can't tell which brand they're on, and recruiters may think it's a company page — the confusion the brief wants to avoid. |

**[Opinion] Recommendation: siblings, endorsed.** Each site should be identifiable within a second as *itself*, and a returning visitor should sense *the same hand* behind both.

---

## 2. The shared design DNA — what is shared and what is not

A three-layer token system (format: W3C Design Tokens Community Group **Format 2025.10**, the first stable version — [designtokens.org](https://designtokens.org/), [W3C announcement](https://w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/)) [Finding for the format; Opinion for the structure]:

| Layer | Shared? | Contents |
|---|---|---|
| **Core** | Shared by both | Spacing scale, grid logic, type-scale ratios, motion durations and easing, focus-ring rules, contrast rules, breakpoints, the **catalogue ID style** (`CB-007`), the **product label** component, the **metadata (mono) typeface** |
| **Brand** | Separate | Voice/display typefaces, colour palettes, logo, imagery rules, layout personality, signature interaction |
| **Product** | Per project | Glyph, accent colour (generated within each brand's constraints), screenshots, diagrams |

**What a visitor should notice** [Opinion]: identical treatment of catalogue IDs, metadata and the product label; the same mono typeface; the same precision in rules and spacing. **What should differ**: palette temperature, display typography, homepage structure, motion personality, and tone.

---

## 3. Typography relationships — options

| Option | Example | Effect | Verdict [Opinion] |
|---|---|---|---|
| **One superfamily, split by brand** | Instrument Serif (Baseem) / Instrument Sans (Cyclebyte); Source Serif 4 / Source Sans 3; IBM Plex Serif / Plex Sans | Strong kinship; clear role split (voice vs. clarity) | Good. Risks feeling *too* related |
| **Shared mono as the thread, different display faces** | Baseem: Newsreader; Cyclebyte: Archivo/Söhne; both: one mono (Geist Mono / Martian Mono / Berkeley Mono) for IDs and metadata | Distinct personalities, subtle family resemblance in the "data layer" | **Recommended** — mirrors the content model: *facts* look the same on both, *narrative* differs |
| **Completely different** | No shared faces | Independence | Wastes the trust bridge |

---

## 4. Colour relationships — options

| Option | Baseem | Cyclebyte | Verdict [Opinion] |
|---|---|---|---|
| **Warm / cool split, one shared signal** | Warm paper and ink | Cool shell/white and graphite | One accent hue shared by both, always meaning *live / verified* | **Recommended** — relation is felt, not matched |
| **Shared neutrals, different accents** | Paper + orange | Paper + blue | Can look like a theme switch |
| **Inverted** | Light | Dark | Clear difference; dark modes complicate it |

The shared signal should mean the same thing on both sites (a working, live, verified thing), so it becomes a semantic link, not decoration.

---

## 5. Logos and endorsement lockups

[Opinion]
- **Baseem**: a name wordmark set in the voice face (optionally a monogram for favicons). Personal sites rarely need a symbol; the name *is* the mark.
- **Cyclebyte**: wordmark + symbol. The name suggests a symbol based on a **cycle** (closed loop) and a **byte** (8 units) — e.g. a ring of eight ticks with one marked. This is for Phase 2 brand design; no logo is finalised here.
- **Endorsement lockups**:
  - On Cyclebyte: footer and About — "Cyclebyte LLC · founded and run by Baseem [surname] → baseem.dev".
  - On Baseem: header or intro — "Founder of Cyclebyte →".
  - On each app: "A Cyclebyte app" + product label.
- **Never** put the Cyclebyte logo in Baseem's header, or Baseem's face in Cyclebyte's hero. Each brand leads with itself.

---

## 6. Search engine optimisation

[Finding] Google recommends Organization structured data on a company homepage to help disambiguate it; schema.org defines `founder` (Person or Organization) and `sameAs` for linking an entity's other profiles ([Google — Organization structured data](https://developers.google.com/search/docs/appearance/structured-data/organization), [schema.org/Organization](https://schema.org/Organization)). Google offers no specific guidance on a founder whose personal site is separate; the pattern below is a reasoned use of the vocabulary.

[Opinion] Plan:

| Concern | Approach |
|---|---|
| Entity linking | baseem.dev publishes a `Person` (with `@id`, `sameAs`: GitHub, LinkedIn, cyclebyte.dev About page). cyclebyte.dev publishes an `Organization` with `founder` → Baseem's `@id`, plus `SoftwareApplication` for each app. |
| Intent separation | Baseem targets the **name and role** queries ("Baseem [surname]", "[surname] software engineer"). Cyclebyte targets **company, service and product** queries ("Cyclebyte", "research software development", app names). |
| Duplicate content | Facts may repeat (dates, platforms); **narratives must differ.** Every page is self-canonical. An essay published on both points its canonical to baseem.dev. |
| Products | App pages live on cyclebyte.dev (canonical). Baseem's engineering case study links to them and vice versa. |
| Identity verification | `rel="me"` links between the personal site and profiles (GitHub, Mastodon etc.) — a common IndieWeb convention. |
| AI summarisers | Structured, explicit facts summarise accurately (84% of B2B buyers use AI summaries during evaluation — [cyclebyte/audience-research.md C2](../cyclebyte/audience-research.md)). Consider an `llms.txt` (an emerging convention seen on levels.io's nav in the crawl) — low cost, but optional and unproven. |

---

## 7. Cross-domain navigation

[Opinion]
- **No shared global nav.** Each site's top navigation belongs to that brand alone.
- **Two kinds of crossing:**
  1. *Identity crossing* — footer and About link to the sibling (always present, never prominent).
  2. *Content crossing* — on every project page, a labelled bridge: on Cyclebyte, "**Engineering notes** — how this was built (baseem.dev)"; on Baseem, "**Product page** — what it does and who it's for (cyclebyte.dev)". Same catalogue ID on both ends.
- **Say where the link goes.** Name the destination domain in cross-brand links so the change of context is expected.
- **Technical note** [Finding, see [technical-research.md](technical-research.md)]: cross-document View Transitions only animate same-origin navigations, so a seamless animated hand-off between the two domains isn't possible — and needn't be. The visual DNA provides continuity.

---

## 8. Preventing competition and confusion — rules

1. **One question per site.** Baseem.dev: "Should we hire this engineer?" Cyclebyte.dev: "Should we contract this company?" Any content that answers the other question links out.
2. **Calls to action never cross.** Baseem's CTAs are about employment conversations; Cyclebyte's about project enquiries. Each site may *mention* the other offer once, in context.
3. **Projects are told twice, never copied.** Shared facts, different narratives, cross-linked by ID.
4. **Visual difference is immediate.** A screenshot of either homepage must be unmistakable (different temperature, typography and structure).
5. **Shared things look identical.** Catalogue IDs, metadata and the product label are rendered identically on both — that consistency is what builds cross-brand trust.
6. **One email per intent.** e.g. hello@baseem.dev for roles and projects@cyclebyte.dev for enquiries, so neither audience feels redirected.

---

## 9. Products — dedicated sites?

[Opinion, see also [project-content-strategy.md §5](project-content-strategy.md#5-should-products-have-dedicated-websites)]
- **Default:** every product lives at `cyclebyte.dev/apps/<name>` with its own glyph and accent: one canonical place for store links, the privacy label, the support page and the privacy policy. [Finding] Apple requires a privacy policy URL for every app ([App Store Connect help](https://developer.apple.com/help/app-store-connect/manage-app-information/manage-app-privacy)), so these pages are needed anyway.
- **Graduate to its own domain** only when a product has its own audience, community or press — the 37signals pattern (Basecamp, HEY) and the Simon Willison pattern (Datasette). It stays endorsed: "a Cyclebyte app".
