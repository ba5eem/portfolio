/* Shared project records — the single fact source every prototype reads.
   Every fact below is taken from the project's own repository documents
   (README, CASE-STUDY, PROGRESS, VALIDATION, PRIVACY) as of 2026-12-07.
   Catalogue numbers are PROVISIONAL (chronological order, to be confirmed).
   Where a claim has not been independently verified, `verified:false` says so. */
window.PROJECTS = [
  {
    id: "CB-001", slug: "logreader", name: "Logreader", alt: "AIS-to-AR",
    kind: "research", kindLabel: "Research prototype",
    years: "2018–2019", place: "Honolulu", status: "Archived · revisited 2026",
    platforms: ["Raspberry Pi Zero W", "Node.js", "iPhone AR"],
    domain: "Maritime · hardware · AR",
    line: "Live 162 MHz ship radio decoded on a Raspberry Pi and projected into an iPhone AR view.",
    problem: "On a bridge wing, matching distant hulls to a scrolling table of coordinates means constant guesswork.",
    facts: [
      ["Receiver", "Dual-channel USB dAISy VHF receiver (161.975 / 162.025 MHz)"],
      ["Compute", "Headless Raspberry Pi Zero W, single-core 1 GHz ARM11"],
      ["Decoding", "168-bit ITU-R M.1371 !AIVDM payloads, 6-bit ASCII unpacking"],
      ["Lookup", "64,119-vessel MMSI registry sharded across 14 ITU country-prefix modules"],
      ["Projection", "Spherical Mercator → right-handed metre space (x East, −z North) for the AR camera"]
    ],
    contribution: "Personal engineering in a team research context (report, demos, keynote). Exact division of work to be confirmed before publishing.",
    ai: "Original 2018–19 code predates AI coding assistants. The 2026 interactive exhibition (aisToAR) is a separate, AI-assisted rebuild.",
    links: [["Original repository (private)", ""], ["2026 exhibition repository", "https://github.com/ba5eem/aisToAR"]],
    images: ["ais-mercator", "ais-bits"],
    privacy: null,
    lineage: ["CB-006"]
  },
  {
    id: "CB-002", slug: "nouri", name: "Nouri", alt: "",
    kind: "product", kindLabel: "Independent product · in development",
    years: "2026", place: "", status: "In development",
    platforms: ["iOS 17+", "SwiftUI", "SwiftData"],
    domain: "Nutrition · mobile",
    line: "A native iOS food diary that celebrates what you eat instead of counting it.",
    problem: "Food logging tends to feel like accounting. Nouri turns each meal into shapes on a plate, with the nutrition science one tap away.",
    facts: [
      ["Data", "USDA FNDDS food database bundled — 6,754 foods, public domain"],
      ["Storage", "Fully offline; entries stay on the phone (SwiftData)"],
      ["Guidance", "Daily amounts from the Dietary Guidelines for Americans 2020–2025, Appendix 3"],
      ["Parity", "Rebuild of the Portion Size PWA; 36 carried-over capabilities tracked"],
      ["Accuracy note", "Uses real saturated fat from FNDDS; 103 regional foods estimated from solid fats"]
    ],
    contribution: "Independently developed.",
    ai: "AI-assisted: the repository includes AI agent instructions (CLAUDE.md). Extent to be described by the author.",
    links: [["Repository", "https://github.com/ba5eem/nouri"]],
    images: ["nouri-identity", "nouri-today", "nouri-search", "nouri-diary"],
    imageNote: "Approved design mockups from the repository, not App Store screenshots.",
    privacy: { price: "Free", ads: "None", subs: "None", iap: "None", account: "None", data: "Stays on device (per README)", network: "Offline by design (per README)", source: "Public repository", verified: false },
    lineage: []
  },
  {
    id: "CB-003", slug: "eleve", name: "Elevé", alt: "",
    kind: "product", kindLabel: "Independent product · live",
    years: "2026", place: "", status: "Live (web)",
    platforms: ["Web", "iPhone"],
    domain: "Productivity · careers",
    line: "Paste a job description, find the experience you already have that fits, and leave with a targeted resume.",
    problem: "Resume editors start from a blank page. Elevé starts from the job and keeps your career history once, in a reusable library.",
    facts: [
      ["Principle", "Nothing is invented: the engine only selects, orders and words content the person supplied"],
      ["Scoring", "The score informs and never blocks; every change in score has a plain-language reason"],
      ["Model", "Career library (canonical facts) kept apart from per-job applications"],
      ["Licence", "MIT"],
      ["Account", "Not needed"]
    ],
    contribution: "Independently developed.",
    ai: "AI-assisted development; engineering notes published in the repository (docs/ENGINEERING.md).",
    links: [["Live app", "https://eleve.cyclebyte.dev/"], ["Repository", "https://github.com/ba5eem/Eleve"]],
    images: ["eleve-landing", "eleve-matches", "eleve-iphone", "eleve-scanner"],
    imageNote: "Screenshots from the repository; they use a fictional sample profile.",
    privacy: { price: "Free", ads: "None", subs: "None", iap: "None", account: "Not needed", data: "None collected (per README)", network: "To be documented", source: "MIT, public", verified: false },
    lineage: []
  },
  {
    id: "CB-004", slug: "matchroom", name: "Matchroom", alt: "Backgammon",
    kind: "product", kindLabel: "Independent product · release candidate",
    years: "2026", place: "", status: "iOS release candidate · web live",
    platforms: ["iPhone", "Web (WebAssembly)"],
    domain: "Games",
    line: "An offline backgammon app: 100 fictional opponents, a rated Career, Practice, tournaments and replay.",
    problem: "A strong engine and a long career, with nothing leaving the phone.",
    facts: [
      ["Engine", "Open Sage by Mark Higgins, used under the Mozilla Public License 2.0, bundled for offline play"],
      ["Opponents", "Calibrated roster of 100 fictional opponents"],
      ["Rules", "Pure TypeScript game domain; explicit dice so positions are reproducible in tests"],
      ["Persistence", "Versioned accepted-action journal (V3) with tested V1/V2 migration"],
      ["Tests", "169 tests in 27 suites passed at release-candidate preparation (VALIDATION.md)"]
    ],
    contribution: "Independently developed.",
    ai: "AI-assisted: the repository includes AI agent instructions (AGENTS.md) and phase evidence written for review.",
    links: [["Web version", "https://matchroom.cyclebyte.dev/"], ["Repository", "https://github.com/ba5eem/backgammon"]],
    images: ["mr-board", "mr-career", "mr-training", "mr-review", "mr-ivory"],
    imageNote: "Marketing screenshots from the repository.",
    privacy: { price: "Free", ads: "None", subs: "None", iap: "None", account: "None", data: "On-device storage (per README)", network: "Offline play with bundled engine", source: "Public repository", verified: false },
    lineage: []
  },
  {
    id: "CB-005", slug: "conspectus", name: "Conspectus", alt: "",
    kind: "product", kindLabel: "Independent product · live",
    years: "2026", place: "", status: "Live · iOS guest app in App Store review",
    platforms: ["Web", "Docker", "iOS guest app"],
    domain: "IoT · research infrastructure",
    line: "Temporary, isolated common operating pictures for IoT field research — created for an event, destroyed with proof.",
    problem: "General IoT platforms are long-lived and keep data indefinitely. Field researchers need a live map for a few days, then their data, then nothing left behind.",
    facts: [
      ["Isolation", "Each event gets its own PostGIS container, worker, internal network with no egress, volume and credentials"],
      ["Deletion", "Ed25519-signed receipt listing each removed resource, verifiable offline"],
      ["Ingestion", "REST, WebSocket, embedded MQTT and LoRaWAN; acknowledged only after commit"],
      ["Decisions", "46 architecture decision records"],
      ["Hosting", "One $16/month Droplet (1 vCPU / 2 GiB)"]
    ],
    measures: [
      { label: "Typical provisioning", before: 4.9, after: [1.5, 3.7], unit: "s", src: "CASE-STUDY.md" },
      { label: "Live ingestion p99 during full-scale jobs", value: 37, unit: "ms", src: "CASE-STUDY.md" },
      { label: "Full-scale event", value: 2.6, unit: "M readings", src: "100 devices · 72 h · 10 s interval" }
    ],
    contribution: "Owner and engineer: specification, architecture decisions, review, operations. An AI coding agent (Claude Code) did most of the implementation, per the project's own case study.",
    ai: "Built with Claude Code doing most implementation under a written spec, milestone acceptance criteria, hard rules and an ADR per decision.",
    links: [["Live", "https://conspectus.cyclebyte.dev/"], ["Repository", "https://github.com/ba5eem/Conspectus"]],
    images: ["cons-map-dark", "cons-dash", "cons-overview", "cons-mobile", "cons-alerts", "cons-map-light"],
    imageNote: "Screenshots from the repository.",
    privacy: { price: "Free tier", ads: "None", subs: "—", iap: "None", account: "Researcher accounts", data: "Event data deleted at expiry with a receipt", network: "Required (live platform)", source: "Public repository", verified: false },
    lineage: []
  },
  {
    id: "CB-006", slug: "pelorus", name: "Pelorus", alt: "",
    kind: "product", kindLabel: "Independent product · in development",
    years: "2026", place: "", status: "In development",
    platforms: ["iPhone", "iPad", "SceneKit", "ARKit"],
    domain: "Games · maritime simulation",
    line: "A maritime discovery and strategy game with a real AIS simulation inside — grown from the 2018 Logreader project.",
    problem: "Turning a hardware research project into something a child can explore and an engineer can master.",
    facts: [
      ["Engine", "One deterministic Swift simulation; Mercator / ENU / CPA math; !AIVDM codec"],
      ["Daily challenge", "SplitMix64 date seeding gives every device the same harbour with no internet"],
      ["Perspectives", "Classic diorama, Tower 360°, optional Tabletop AR"],
      ["Licence", "MIT"],
      ["Scope note", "Feature list is from the README; the app is in development"]
    ],
    contribution: "Independently developed.",
    ai: "AI-assisted development (to be described by the author).",
    links: [["Repository", "https://github.com/ba5eem/pelorus"]],
    images: ["pel-icon"],
    imageNote: "No screenshots yet — app icon only.",
    privacy: { price: "Free", ads: "None", subs: "None", iap: "None", account: "None", data: "None (PRIVACY.md)", network: "No network requests claimed (PRIVACY.md)", source: "MIT, public", verified: false },
    lineage: []
  }
];
window.PROJECT = (slug) => window.PROJECTS.find(p => p.slug === slug || p.id === slug);
window.IMG = (k) => (window.ASSET_BASE || "../assets/img/") + k + ".webp";

/* Neutral, confirmed-only person facts. Dates of employment intentionally omitted. */
window.PERSON = {
  name: "Baseem Missaghi",
  role: "Software engineer",
  status: "Open to full-time roles",
  auth: "US citizen",
  where: "Cebu, Philippines · UTC+8",
  experience: "Several years of professional software engineering", /* neutral until dates are confirmed */
  stack: "JavaScript, TypeScript, Node.js, React, PostgreSQL, Swift, bash"
};

/* Seeded procedural glyph shared by every concept: same ID → same mark everywhere. */
window.glyph = function (id, size = 64, ink = "currentColor") {
  let s = [...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 2147483647, 7) || 1;
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const n = 8, c = size / 2, R = size * 0.42;
  let out = `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="${ink}" stroke-width="${size / 48}"/>`;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 - Math.PI / 2, on = r() > 0.45, L = on ? R * 0.42 : R * 0.18;
    const x1 = c + Math.cos(a) * R, y1 = c + Math.sin(a) * R, x2 = c + Math.cos(a) * (R - L), y2 = c + Math.sin(a) * (R - L);
    out += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${ink}" stroke-width="${size / (on ? 18 : 30)}" stroke-linecap="round"/>`;
  }
  const k = Math.floor(r() * n), a = k / n * Math.PI * 2 - Math.PI / 2;
  out += `<circle cx="${(c + Math.cos(a) * R).toFixed(1)}" cy="${(c + Math.sin(a) * R).toFixed(1)}" r="${size / 14}" fill="${ink}"/></svg>`;
  return out;
};

/* Theme hand-off: the exhibition viewer posts {theme} to the frame. */
(function () {
  const root = document.documentElement;
  try { const t = new URLSearchParams(location.search).get("theme"); if (t) root.dataset.theme = t; } catch (e) {}
  addEventListener("message", (e) => { if (e.data && e.data.theme) root.dataset.theme = e.data.theme; });
  window.toggleTheme = () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
  };
})();
