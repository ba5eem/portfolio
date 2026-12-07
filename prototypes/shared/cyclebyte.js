/* Cyclebyte shared identity pieces used by the company prototypes and the
   ecosystem previews: the mark (ring of eight ticks, one marked), per-product
   accents, generated catalogue covers, and the product label. */
window.ACCENT = { "CB-001": "#0F6E7A", "CB-002": "#C9502F", "CB-003": "#5B3FD6", "CB-004": "#8A4B22", "CB-005": "#2C7A55", "CB-006": "#1E5BA8" };

window.cbMark = function (size = 28, ink = "currentColor", lit = 2) {
  const c = size / 2, R = size * 0.42; let o = `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true">`;
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2 - Math.PI / 2, r1 = R * (i === lit ? 0.35 : 0.62);
    o += `<line x1="${(c + Math.cos(a) * r1).toFixed(2)}" y1="${(c + Math.sin(a) * r1).toFixed(2)}" x2="${(c + Math.cos(a) * R).toFixed(2)}" y2="${(c + Math.sin(a) * R).toFixed(2)}" stroke="${ink}" stroke-width="${(size / (i === lit ? 9 : 14)).toFixed(2)}" stroke-linecap="round"/>`;
  }
  return o + "</svg>";
};

/* Generated cover: deterministic from the catalogue ID, so it is the same on every page. */
window.cover = function (id, w = 400, h = 500) {
  let s = [...id].reduce((a, ch) => (a * 131 + ch.charCodeAt(0)) % 2147483647, 17) || 1;
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const acc = ACCENT[id] || "#333", cx = w * (0.3 + r() * 0.4), cy = h * (0.32 + r() * 0.3);
  let o = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${w}" height="${h}" fill="${acc}"/>`;
  const rings = 5 + Math.floor(r() * 6);
  for (let i = rings; i > 0; i--) { const rr = i * (w * 0.09 + r() * 6); o += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rr.toFixed(1)}" fill="none" stroke="rgba(255,255,255,${(0.12 + (i % 3) * 0.07).toFixed(2)})" stroke-width="${(1 + (i % 2) * 1.5).toFixed(1)}"/>`; }
  const ticks = 8;
  for (let i = 0; i < ticks; i++) {
    const a = i / ticks * Math.PI * 2 - Math.PI / 2 + r() * 0.05, R = w * 0.34, on = r() > 0.4, L = on ? w * 0.12 : w * 0.05;
    o += `<line x1="${(cx + Math.cos(a) * R).toFixed(1)}" y1="${(cy + Math.sin(a) * R).toFixed(1)}" x2="${(cx + Math.cos(a) * (R - L)).toFixed(1)}" y2="${(cy + Math.sin(a) * (R - L)).toFixed(1)}" stroke="#fff" stroke-width="${on ? 6 : 3}" stroke-linecap="round"/>`;
  }
  const rows = 7 + Math.floor(r() * 5);
  for (let i = 0; i < rows; i++) { const y = h * 0.72 + i * 8, len = w * (0.15 + r() * 0.6); o += `<line x1="${w * 0.08}" y1="${y.toFixed(1)}" x2="${(w * 0.08 + len).toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(255,255,255,.28)" stroke-width="2"/>`; }
  return o + `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(w * 0.035).toFixed(1)}" fill="#fff"/></svg>`;
};

/* Product label rows (shared component: identical on every Cyclebyte concept). */
window.labelRows = function (p) {
  const v = p.privacy; if (!v) return [];
  return [["Price", v.price], ["Advertising", v.ads], ["Subscriptions", v.subs], ["In-app purchases", v.iap], ["Account", v.account], ["Personal data", v.data], ["Network", v.network], ["Source", v.source]];
};
