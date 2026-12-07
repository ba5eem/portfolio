/* Ecosystem preview renderer. Each pairing page sets window.ECO_KEY before loading this file.
   Prototype only: shows two brands side by side, a brand board and the shared/independent split. */
(function () {
  const ECO = {
    "author-imprint": {
      name: "Author & Imprint", n: "I",
      idea: "Baseem writes; Cyclebyte publishes. The person is an author whose design documents explain the work, and the company is the imprint that prints, numbers and keeps it.",
      a: { site: "baseem.dev", concept: "A · The Design Doc", home: "../baseem-a/index.html", project: "../baseem-a/project.html",
        word: '<span style="font:400 46px/1 Newsreader,serif;letter-spacing:-.02em">Baseem <i style="font-weight:300">Missaghi</i></span>',
        mark: '<span style="font:600 13px \'JetBrains Mono\',monospace;border:1.5px solid currentColor;padding:6px 8px">RFD 0001</span>',
        type: [["Newsreader", "Newsreader,serif", "Display and text: a reading face with optical sizes"], ["JetBrains Mono", "'JetBrains Mono',monospace", "Metadata, revisions, references"]],
        pal: [["Paper", "#FCFCFA"], ["Ink", "#121212"], ["Blue pencil", "#2337C6"], ["Review red", "#B3261E"]],
        chip: '<span style="font:600 12px \'JetBrains Mono\',monospace;color:#2337C6">Appendix B · CB-004</span>',
        bridge: ["Appendix B · Matchroom", "Product page, screenshots and label on cyclebyte.dev →", "Newsreader,serif", "#2337C6"] },
      b: { site: "cyclebyte.dev", concept: "A · The Catalogue", home: "../cyclebyte-a/index.html", project: "../cyclebyte-a/project.html",
        word: '<span style="display:flex;gap:10px;align-items:center;font:800 40px/1 \'Hanken Grotesk\',sans-serif;letter-spacing:-.02em">{MARK40}Cyclebyte</span>',
        mark: "{MARK56}",
        type: [["DM Serif Display", "'DM Serif Display',serif", "Plate titles and headlines"], ["Hanken Grotesk", "'Hanken Grotesk',sans-serif", "Interface and body"], ["JetBrains Mono", "'JetBrains Mono',monospace", "Catalogue numbers (shared)"]],
        pal: [["Shell", "#F2F3F1"], ["Graphite", "#16191C"], ["Catalogue blue", "#2449B8"], ["Live", "#B5390F"]],
        chip: '<span style="font:700 12px \'JetBrains Mono\',monospace;background:#16191C;color:#F2F3F1;padding:4px 8px">CB-004</span>',
        bridge: ["CB-004 · Engineering notes", "How the engine, rules and journal fit together, on baseem.dev →", "'DM Serif Display',serif", "#16191C"] },
      shared: ["CB catalogue numbers, set in JetBrains Mono on both sites", "One project record: names, status, facts, AI notes and sources", "A blue in the same family (pencil on one side, catalogue on the other)", "Bridge links phrased as citations: an appendix points to a plate, a plate points to notes"],
      independent: ["Voice: first-person author vs. third-person catalogue", "Type: a reading serif vs. a display serif plus grotesk", "Layout: a long document with margin notes vs. a grid of plates", "Signature object: the revision diff vs. the product label"],
      risk: "The two serifs are close enough that a visitor may read them as one brand in two moods. Keep Cyclebyte's grotesk dominant in the interface.",
      fonts: "family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,300..600&family=Hanken+Grotesk:wght@400;600;800&family=DM+Serif+Display&family=JetBrains+Mono:wght@500;600;700"
    },
    "workshop-logbook": {
      name: "Workshop & Logbook", n: "II",
      idea: "Cyclebyte is the workshop with the door open; Baseem keeps the logbook. The company shows what is on the bench today, and the person's notebook shows how it got there.",
      a: { site: "baseem.dev", concept: "B · Field Notes", home: "../baseem-b/index.html", project: "../baseem-b/project.html",
        word: '<span style="font:400 50px/1 \'Instrument Serif\',serif">Baseem <i style="color:#1F3DA8">Missaghi</i></span>',
        mark: '<span style="font:700 34px/1 Caveat,cursive;color:#1F3DA8;border-bottom:2px solid #C8483A">field notes</span>',
        type: [["Instrument Serif", "'Instrument Serif',serif", "Spread titles"], ["Caveat", "Caveat,cursive", "Annotations only, never body"], ["Source Serif 4", "'Source Serif 4',serif", "Body"], ["JetBrains Mono", "'JetBrains Mono',monospace", "Labels and numbers (shared)"]],
        pal: [["Engineering pad", "#EAF1E1"], ["Ink", "#24282A"], ["Pen blue", "#1F3DA8"], ["Margin red", "#C8483A"], ["Highlighter", "#F7E463"]],
        chip: '<span style="font:700 20px Caveat,cursive;color:#1F3DA8">CB-004 ↗</span>',
        bridge: ["Matchroom, from the bench", "Live status and the web version on cyclebyte.dev →", "'Instrument Serif',serif", "#1F3DA8"] },
      b: { site: "cyclebyte.dev", concept: "Companion · Open Workshop", home: "../workshop/index.html", project: "../cyclebyte-a/project.html",
        word: '<span style="display:flex;gap:10px;align-items:center;font:700 40px/1 \'Space Grotesk\',sans-serif;letter-spacing:-.03em">{MARK40}Cyclebyte</span>',
        mark: '<span style="display:inline-flex;gap:2px">' + "004".split("").map(c => '<span style="display:inline-grid;place-items:center;width:28px;height:40px;background:#1A1A18;color:#F2B33D;font:700 26px \'JetBrains Mono\',monospace;border-radius:3px">' + c + "</span>").join("") + "</span>",
        type: [["Space Grotesk", "'Space Grotesk',sans-serif", "Headlines and body"], ["JetBrains Mono", "'JetBrains Mono',monospace", "Board flaps and numbers (shared)"]],
        pal: [["Board", "#1A1A18"], ["Paper", "#EFEDE6"], ["Amber flap", "#F2B33D"], ["Live lamp", "#5FD38D"]],
        chip: '<span style="font:700 12px \'JetBrains Mono\',monospace;background:#1A1A18;color:#F2B33D;padding:4px 8px">004</span>',
        bridge: ["004 · The notebook entry", "How it was built and what went wrong, on baseem.dev →", "'Space Grotesk',sans-serif", "#1A1A18"] },
      shared: ["CB numbers and the status vocabulary (live, in review, in development, archived)", "One project record feeds both the board and the notebook", "JetBrains Mono for every identifier", "Dates only when a repository records them"],
      independent: ["Material: paper and pen vs. a lit board", "Motion: sketches drawing themselves vs. flaps settling", "Tense: past (what I learned) vs. present (what is live)", "Navigation: page-turning spreads vs. one status board"],
      risk: "The Workshop page is only a companion sketch here; the Catalogue product page stands in for its project view. Field Notes' handwriting must stay limited to annotations to remain readable and accessible.",
      fonts: "family=Instrument+Serif:ital@0;1&family=Caveat:wght@700&family=Source+Serif+4:opsz,wght@8..60,400&family=Space+Grotesk:wght@400;700&family=JetBrains+Mono:wght@500;700"
    },
    "practice-principal": {
      name: "Practice & Principal", n: "III",
      idea: "Cyclebyte is the practice, with a method anyone can follow; Baseem is the principal, and the drawings show every system built so far. The company sells the cycle, and the person shows the system behind it.",
      a: { site: "baseem.dev", concept: "C · System Atlas", home: "../baseem-c/index.html", project: "../baseem-c/project.html",
        word: '<span style="font:600 44px/1 \'IBM Plex Sans Condensed\',sans-serif;letter-spacing:-.02em">Baseem Missaghi</span>',
        mark: '<span style="display:inline-grid;grid-template-columns:auto auto;border:1.5px solid currentColor;font:500 11px \'IBM Plex Mono\',monospace"><span style="padding:6px 8px;border-right:1px solid currentColor">SHEET</span><span style="padding:6px 8px">01 / 06</span></span>',
        type: [["IBM Plex Sans Condensed", "'IBM Plex Sans Condensed',sans-serif", "Titles, labels, body"], ["IBM Plex Mono", "'IBM Plex Mono',monospace", "Title block, scales, references"]],
        pal: [["Sheet", "#FFFFFF"], ["Ink", "#0E1116"], ["Drawing blue", "#1F4FBF"], ["Live orange", "#D9480F"]],
        chip: '<span style="font:500 11px \'IBM Plex Mono\',monospace;border:1px solid #0E1116;padding:3px 6px">SHEET 04 · CB-004</span>',
        bridge: ["Sheet 04 · Matchroom", "The product, and the cycle it went through, on cyclebyte.dev →", "'IBM Plex Sans Condensed',sans-serif", "#1F4FBF"] },
      b: { site: "cyclebyte.dev", concept: "C · The Cycle", home: "../cyclebyte-c/index.html", project: "../cyclebyte-c/project.html",
        word: '<span style="display:flex;gap:10px;align-items:center;font:900 42px/1 \'Schibsted Grotesk\',sans-serif;letter-spacing:-.04em">{MARK40}Cyclebyte</span>',
        mark: "{RING}",
        type: [["Schibsted Grotesk", "'Schibsted Grotesk',sans-serif", "Headlines at 900, body at 400"], ["JetBrains Mono", "'JetBrains Mono',monospace", "Phase numbers and sources"]],
        pal: [["Paper", "#F7F7F4"], ["Understand", "#2F5BD3"], ["Design", "#7A3FC7"], ["Build", "#C4561C"], ["Verify", "#14805A"], ["Operate", "#B8324F"], ["Evolve", "#8A6A00"]],
        chip: '<span style="font:700 12px \'JetBrains Mono\',monospace;color:#14805A">CB-003 · Verify</span>',
        bridge: ["CB-003 · Engineering notes", "The drawing behind this product on baseem.dev →", "'Schibsted Grotesk',sans-serif", "#111312"] },
      shared: ["CB numbers, and the eight-tick ring: a mark for Cyclebyte, a glyph per project on baseem.dev", "One project record, organised by phase on one side and by system on the other", "Blue as the first colour of both", "Evidence printed with its source on both sites"],
      independent: ["Shape: a circle (method) vs. a drawing sheet (system)", "Type: a confident grotesk vs. a condensed technical sans", "Reading order: scroll turns the ring vs. select a component on the atlas", "Audience: buyers of a process vs. hiring managers reading a body of work"],
      risk: "The ring appears on both sides; it must stay a mark on Cyclebyte and a data glyph on baseem.dev, or the person becomes a sub-brand of the company.",
      fonts: "family=IBM+Plex+Sans+Condensed:wght@400;600&family=IBM+Plex+Mono:wght@500&family=Schibsted+Grotesk:wght@400;700;900&family=JetBrains+Mono:wght@500;700"
    }
  };
  window.ECO = ECO;
  const K = window.ECO_KEY, E = ECO[K];
  if (!E) return;
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?" + E.fonts + "&display=swap"; document.head.appendChild(l);
  const ring = () => { let s = '<svg width="64" height="64" viewBox="-32 -32 64 64" aria-hidden="true">'; const C = ["#2F5BD3", "#7A3FC7", "#C4561C", "#14805A", "#B8324F", "#8A6A00"]; C.forEach((c, i) => { const a0 = (i / 6) * Math.PI * 2 - Math.PI / 2 + .06, a1 = ((i + 1) / 6) * Math.PI * 2 - Math.PI / 2 - .06; s += `<path d="M${Math.cos(a0) * 26} ${Math.sin(a0) * 26} A26 26 0 0 1 ${Math.cos(a1) * 26} ${Math.sin(a1) * 26}" stroke="${c}" stroke-width="5" fill="none"/>` }); return s + "</svg>" };
  const fill = s => s.replace("{MARK40}", cbMark(36)).replace("{MARK56}", cbMark(56)).replace("{RING}", ring());
  const order = Object.keys(ECO), idx = order.indexOf(K);
  const side = (x, who) => `<div class="side">
    <div class="sh"><span class="mono">${x.site}</span><span class="mono mut">${x.concept}</span></div>
    <div class="cell word">${fill(x.word)}</div>
    <div class="grid2"><div class="cell"><span class="lab">Mark</span><div class="mk">${fill(x.mark)}</div></div><div class="cell"><span class="lab">Project number</span><div class="mk">${x.chip}</div></div></div>
    <div class="cell"><span class="lab">Type</span>${x.type.map(t => `<div class="ty"><span style="font-family:${t[1]}">${t[0]}</span><small>${t[2]}</small></div>`).join("")}</div>
    <div class="cell"><span class="lab">Palette</span><div class="pal">${x.pal.map(p => `<span><i style="background:${p[1]}"></i>${p[0]}<code>${p[1]}</code></span>`).join("")}</div></div>
    <div class="cell"><span class="lab">Cross-domain link, as it appears on ${x.site}</span><a class="bridge" href="${who === "a" ? E.b.home : E.a.home}" style="--bc:${x.bridge[3]}"><b style="font-family:${x.bridge[2]}">${x.bridge[0]}</b><span>${x.bridge[1]}</span></a></div>
  </div>`;
  document.getElementById("app").innerHTML = `
  <header class="top"><a href="../index.html" class="mono">← Exhibition</a><span class="mono mut">Ecosystem ${E.n} of III</span><div class="tg"><button id="th" class="mono" aria-label="Toggle light and dark">◐ Light / dark</button></div></header>
  <section class="intro"><h1>${E.name}</h1><p>${E.idea}</p></section>
  <div class="ctl"><div class="seg" role="group" aria-label="Page"><button class="mono on" data-p="home">Home</button><button class="mono" data-p="project">Project page</button></div><div class="seg" role="group" aria-label="Device"><button class="mono on" data-d="desk">Desktop</button><button class="mono" data-d="mob">Mobile</button></div></div>
  <section class="frames" id="frames">
    ${["a", "b"].map(w => `<figure class="fr"><figcaption class="mono"><b>${E[w].site}</b> · ${E[w].concept}<a href="${E[w].home}" data-open="${w}" target="_blank" rel="noopener">Open full ↗</a></figcaption><div class="vp"><iframe data-w="${w}" title="${E[w].site} preview" loading="lazy"></iframe></div></figure>`).join("")}
  </section>
  <h2 class="h2">Brand board</h2>
  <section class="board">${side(E.a, "a")}${side(E.b, "b")}</section>
  <section class="split"><div><h2 class="h2">Shared</h2><ul>${E.shared.map(s => `<li>${s}</li>`).join("")}</ul></div><div><h2 class="h2">Independent</h2><ul>${E.independent.map(s => `<li>${s}</li>`).join("")}</ul></div><div class="risk"><h2 class="h2">Risk</h2><p>${E.risk}</p></div></section>
  <nav class="pn">${idx > 0 ? `<a href="${order[idx - 1]}.html"><span class="mono mut">Previous</span><b>${ECO[order[idx - 1]].name}</b></a>` : "<span></span>"}${idx < order.length - 1 ? `<a href="${order[idx + 1]}.html" style="text-align:right"><span class="mono mut">Next</span><b>${ECO[order[idx + 1]].name}</b></a>` : `<a href="../dashboard.html" style="text-align:right"><span class="mono mut">Next</span><b>Comparison dashboard</b></a>`}</nav>`;
  let page = "home", dev = "desk";
  const frames = [...document.querySelectorAll("iframe")];
  const theme = () => document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const load = () => frames.forEach(f => { const x = E[f.dataset.w]; f.src = x[page] + "?theme=" + theme(); document.querySelector(`[data-open="${f.dataset.w}"]`).href = x[page] });
  const fit = () => { document.getElementById("frames").classList.toggle("mob", dev === "mob"); frames.forEach(f => { const vp = f.parentElement, W = dev === "mob" ? 390 : 1280, H = dev === "mob" ? 844 : 800, s = Math.min(1, vp.clientWidth / W); f.style.width = W + "px"; f.style.height = H + "px"; f.style.transform = `scale(${s})`; vp.style.height = H * s + "px" }) };
  document.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { page = b.dataset.p; document.querySelectorAll("[data-p]").forEach(x => x.classList.toggle("on", x === b)); load() });
  document.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { dev = b.dataset.d; document.querySelectorAll("[data-d]").forEach(x => x.classList.toggle("on", x === b)); fit() });
  document.getElementById("th").onclick = () => { toggleTheme(); const t = theme(); frames.forEach(f => f.contentWindow && f.contentWindow.postMessage({ theme: t }, "*")) };
  new ResizeObserver(fit).observe(document.getElementById("frames"));
  load(); fit();
})();
