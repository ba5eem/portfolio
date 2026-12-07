# Audit evidence

All captures were made in Chromium (Playwright) on 2026-12-07 against the Phase 2 prototypes at commit `93cc887`, served locally.

| Folder | Contents |
|---|---|
| `pages/` | Every page at 1440 × 900 (desktop), 834 × 1112 (tablet) and 390 × 844 (mobile). Each page has a first-screen capture at about 1 s in light and dark, and a full-page scroll capture. Names: `<page>--<viewport>-<theme>-1s.jpg`, `<page>--<viewport>-full.jpg`. `_capture-report.json` holds page height, word count, overflow and errors. |
| `interactions/` | Each interactive component exercised: revision scrubber, page turns, decoder presets, atlas nodes and lens, explode slider, filters, A4 mode, ring scroll, flap animation, viewer frames, keyboard focus. `_interaction-report.json` holds the keyboard tab order, reduced-motion check and page weights. |
| `annotated/` | Evidence images with numbered boxes and captions, referenced throughout the audit. `20`–`21` pair prototypes with reference sites; `22` shows the repeated page skeleton. |
| `references/` | 20 reference sites and the 3 live product sites, desktop and mobile. **Third-party content: internal review only, do not publish or deploy.** |
| `_axe-report.json` | axe-core WCAG 2 A/AA violations per page. |
