/* Minimal AIS (ITU-R M.1371) codec for message types 1–3, written for the
   Logreader prototype pages. Decodes real !AIVDM sentences and encodes
   synthetic ones (clearly labelled as synthetic where used). */
(function (g) {
  const FIELDS = [
    ["type", 0, 6, "Message type"], ["repeat", 6, 2, "Repeat indicator"], ["mmsi", 8, 30, "MMSI"],
    ["status", 38, 4, "Navigation status"], ["rot", 42, 8, "Rate of turn", 1], ["sog", 50, 10, "Speed over ground"],
    ["acc", 60, 1, "Position accuracy"], ["lon", 61, 28, "Longitude", 1], ["lat", 89, 27, "Latitude", 1],
    ["cog", 116, 12, "Course over ground"], ["hdg", 128, 9, "True heading"], ["sec", 137, 6, "Timestamp (s)"],
    ["rest", 143, 25, "Manoeuvre, spare, RAIM, radio"]
  ];
  const STATUS = ["Under way using engine", "At anchor", "Not under command", "Restricted manoeuvrability", "Constrained by draught", "Moored", "Aground", "Engaged in fishing", "Under way sailing", "Reserved", "Reserved", "Reserved", "Reserved", "Reserved", "AIS-SART", "Not defined"];
  const MID = { 201: "Albania", 211: "Germany", 219: "Denmark", 232: "United Kingdom", 235: "United Kingdom", 244: "Netherlands", 257: "Norway", 303: "Alaska (US)", 338: "United States", 351: "Panama", 366: "United States", 367: "United States", 368: "United States", 369: "United States", 412: "China", 431: "Japan", 440: "South Korea", 477: "Hong Kong", 503: "Australia", 525: "Indonesia", 533: "Malaysia", 538: "Marshall Islands", 548: "Philippines", 563: "Singapore", 636: "Liberia" };
  const checksum = (body) => { let c = 0; for (const ch of body) c ^= ch.charCodeAt(0); return c.toString(16).toUpperCase().padStart(2, "0"); };
  function dearmor(p) { let b = ""; for (const ch of p) { let v = ch.charCodeAt(0) - 48; if (v > 40) v -= 8; b += v.toString(2).padStart(6, "0"); } return b; }
  function armor(bits) { while (bits.length % 6) bits += "0"; let s = ""; for (let i = 0; i < bits.length; i += 6) { let v = parseInt(bits.slice(i, i + 6), 2); s += String.fromCharCode(v < 40 ? v + 48 : v + 56); } return s; }
  const uint = (b) => parseInt(b, 2);
  const sint = (b) => (b[0] === "1" ? parseInt(b, 2) - 2 ** b.length : parseInt(b, 2));
  function decode(sentence) {
    const s = sentence.trim();
    const m = s.match(/^!(AIVDM|AIVDO),(\d),(\d),(\d*),([AB12]?),([^,]*),(\d)\*([0-9A-Fa-f]{2})$/);
    if (!m) throw new Error("Not a single-sentence !AIVDM message");
    const body = s.slice(1, s.indexOf("*")), ok = checksum(body) === m[8].toUpperCase();
    const bits = dearmor(m[6]);
    const raw = {}; for (const [k, o, l, , signed] of FIELDS) { const b = bits.slice(o, o + l); raw[k] = b.length ? (signed ? sint(b) : uint(b)) : null; }
    if (![1, 2, 3].includes(raw.type)) throw new Error("Message type " + raw.type + " — this demo decodes position reports (types 1–3)");
    const mid = String(raw.mmsi).padStart(9, "0").slice(0, 3);
    return {
      ok, given: m[8].toUpperCase(), computed: checksum(body), channel: m[5], payload: m[6], bits,
      fields: FIELDS.map(([k, o, l, label]) => ({ k, o, l, label, bits: bits.slice(o, o + l), raw: raw[k] })),
      v: {
        type: raw.type, mmsi: String(raw.mmsi).padStart(9, "0"), mid, country: MID[+mid] || "Unlisted MID",
        status: STATUS[raw.status], sog: raw.sog === 1023 ? null : raw.sog / 10, lon: raw.lon / 600000, lat: raw.lat / 600000,
        cog: raw.cog === 3600 ? null : raw.cog / 10, hdg: raw.hdg === 511 ? null : raw.hdg, sec: raw.sec
      }
    };
  }
  function encode({ mmsi, status = 0, sog = 0, lon, lat, cog = 0, hdg = 511, sec = 60, channel = "A" }) {
    const u = (v, l) => (v >>> 0).toString(2).padStart(l, "0").slice(-l);
    const sg = (v, l) => (v < 0 ? (2 ** l + v) : v).toString(2).padStart(l, "0").slice(-l);
    let b = u(1, 6) + u(0, 2) + u(mmsi, 30) + u(status, 4) + sg(-128, 8) + u(Math.round(sog * 10), 10) + "0" +
      sg(Math.round(lon * 600000), 28) + sg(Math.round(lat * 600000), 27) + u(Math.round(cog * 10), 12) + u(hdg, 9) + u(sec, 6) + "0".repeat(25);
    const body = `AIVDM,1,1,,${channel},${armor(b)},0`;
    return `!${body}*${checksum(body)}`;
  }
  g.AIS = { decode, encode, FIELDS };
})(typeof window !== "undefined" ? window : globalThis);
