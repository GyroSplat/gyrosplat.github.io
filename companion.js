

try {


(function gsPetEngine() {
  "use strict";
  if (window.GSPet) return;
  const TAU = Math.PI * 2, VER = "1.1";
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const sm = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u);
  const io = u => u <= 0 ? 0 : u >= 1 ? 1 : u * u * u * (u * (6 * u - 15) + 10);
  const fin = v => typeof v === "number" && v === v && v !== Infinity && v !== -Infinity;
  const wrapA = a => { a = (a + Math.PI) % TAU; if (a < 0) a += TAU; return a - Math.PI; };
  const lerpA = (a, b, t) => a + wrapA(b - a) * t;
  let seed0 = (Date.now() ^ 0x9e3779b9) >>> 0;
  const rnd = () => { seed0 = (seed0 + 0x6D2B79F5) >>> 0; let t = seed0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const rr = (a, b) => a + (b - a) * rnd();
  const hash = (i, s) => { let h = Math.imul((i | 0) ^ 0x27d4eb2d, 0x165667b1) ^ Math.imul((s | 0) + 0x3c6ef372, 0x85ebca6b); h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; return (h >>> 0) / 4294967296; };
  const noise = (x, s) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i, s || 0), hash(i + 1, s || 0), u) * 2 - 1; };
  const warn = (() => { const seen = new Set(); return (k, ...a) => { if (seen.has(k)) return; seen.add(k); try { console.warn("companion:", ...a); } catch (e) {} }; })();


  const backOut = (t, k) => { const c1 = 1.70158 * (k == null ? 1 : k), c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  const backIn = (t, k) => { const c1 = 1.70158 * (k == null ? 1 : k), c3 = c1 + 1; return c3 * t * t * t - c1 * t * t; };
  const backInOut = (t, k) => { const c2 = 1.70158 * (k == null ? 1 : k) * 1.525; return t < 0.5 ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2 : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2; };
  const bounceOut = t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) { t -= 1.5 / d; return n * t * t + 0.75; } if (t < 2.5 / d) { t -= 2.25 / d; return n * t * t + 0.9375; } t -= 2.625 / d; return n * t * t + 0.984375; };
  const ease = {
    linear: t => clamp(t, 0, 1),
    in: t => { t = clamp(t, 0, 1); return t * t * t; },
    out: t => { t = clamp(t, 0, 1); return 1 - Math.pow(1 - t, 3); },
    inOut: t => { t = clamp(t, 0, 1); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
    sine: t => { t = clamp(t, 0, 1); return -(Math.cos(Math.PI * t) - 1) / 2; },
    smooth: t => sm(t),
    smoother: t => io(t),
    back: (t, k) => backOut(clamp(t, 0, 1), k),
    backIn: (t, k) => backIn(clamp(t, 0, 1), k),
    backInOut: (t, k) => backInOut(clamp(t, 0, 1), k),
    elastic: t => { t = clamp(t, 0, 1); if (t === 0 || t === 1) return t; return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * TAU / 3) + 1; },
    bounce: t => bounceOut(clamp(t, 0, 1)),
    anticipate: (t, k) => { t = clamp(t, 0, 1); k = k == null ? 0.18 : k; return t < 0.28 ? -k * sm(t / 0.28) : lerp(-k, 1, 1 - Math.pow(1 - (t - 0.28) / 0.72, 3)); }
  };
  const util = {
    clamp, lerp, mix: lerp, smooth: sm, smoother: io, noise,
    pulse: (t, a, b) => t <= a || t >= b ? 0 : Math.sin(Math.PI * (t - a) / (b - a)),
    hold: (t, a, b, c, d) => t <= a || t >= d ? 0 : t < b ? sm((t - a) / (b - a)) : t <= c ? 1 : 1 - sm((t - c) / (d - c)),
    env: (t, a, d) => sm(t / Math.max(1e-6, a)) * (1 - sm((t - 1 + d) / Math.max(1e-6, d))),
    wave: (t, n, ph) => Math.sin(TAU * (n * t + (ph || 0))),
    decay: (t, n, k) => t <= 0 || t >= 1 ? 0 : Math.sin(TAU * n * t) * Math.exp(-(k == null ? 4 : k) * t) * (1 - t),
    arc: (t, h) => 4 * h * clamp(t, 0, 1) * (1 - clamp(t, 0, 1)),
    lag: (t, d) => clamp((t - d) / Math.max(1e-6, 1 - d), 0, 1),
    stagger: (t, i, n, spread) => clamp((t - spread * i / Math.max(1, n - 1)) / Math.max(1e-6, 1 - spread), 0, 1),
    keys: (t, list) => { if (!list || !list.length) return 0; if (t <= list[0][0]) return list[0][1]; for (let i = 1; i < list.length; i++) { const a = list[i - 1], b = list[i]; if (t <= b[0]) { const f = b[2] ? (typeof b[2] === "function" ? b[2] : ease[b[2]] || sm) : sm; return lerp(a[1], b[1], f((t - a[0]) / Math.max(1e-6, b[0] - a[0]))); } } return list[list.length - 1][1]; },
    angle: (dx, dy) => Math.atan2(dy, dx),
    wrap: wrapA
  };
  const PRINCIPLES = { "squash-stretch": "squash and stretch", anticipation: "anticipation", staging: "staging", "straight-ahead": "straight ahead action", "pose-to-pose": "pose to pose", "follow-through": "follow through", overlapping: "overlapping action", "slow-in-out": "slow in and slow out", arcs: "arcs", "secondary-action": "secondary action", timing: "timing", exaggeration: "exaggeration", "solid-drawing": "solid drawing", appeal: "appeal" };


  const PARTS = ["disc", "orbit", "lower", "line", "top", "bottom", "core0", "core1", "core2"];
  const AGG = { cores: ["core0", "core1", "core2"], band: ["lower", "line"], poles: ["top", "bottom"] };
  const PK = ["x", "y", "rot", "scale", "sq", "sqa", "melt", "alpha"];
  const POLEK = ["root", "len", "bend", "tip", "aim"];
  const XK = { disc: ["drop"], orbit: ["spin"], lower: ["spin", "open"], band: ["spin", "open"], top: POLEK, bottom: POLEK, poles: POLEK };
  const GK = ["x", "y", "rot", "tilt", "sq", "sqa", "scale", "alpha", "turn", "spread", "morph", "aimX", "aimY"];
  const EK = ["x", "y", "gaze", "narrow", "lid", "lidTilt", "glow", "size", "droop", "fire", "spin"];
  const RK = ["len", "width"];
  const ALLP = PARTS.concat(Object.keys(AGG));
  const RANGE = { tilt: [-1.2, 1.2], scale: [-1.2, 0.8], alpha: [-1, 0], spread: [0, 1.5], morph: [0, 1], aimX: [-2000, 2000], aimY: [-2000, 2000],
    eye: { x: [-1.5, 1.5], y: [-1.5, 1.5], gaze: [-1, 0], narrow: [-1, 1], lid: [0, 1], lidTilt: [-1, 1], glow: [-1, 1.5], size: [-0.6, 0.6], droop: [0, 1], fire: [0, 1] },
    reach: { len: [0, 1], width: [-0.5, 0.8] },
    part: { x: [-160, 160], y: [-160, 160], scale: [-1.5, 1], melt: [0, 1], alpha: [-1, 0], drop: [-1, 1], open: [-2.5, 1.2], len: [-0.8, 2.5], bend: [-1, 1], tip: [0, 1], aim: [0, 1] } };
  const blank = () => { const o = {}; GK.forEach(k => { o[k] = 0; }); o.eye = {}; EK.forEach(k => { o.eye[k] = 0; }); o.reach = {}; RK.forEach(k => { o.reach[k] = 0; });
    ALLP.forEach(p => { const q = {}; PK.forEach(k => { q[k] = 0; }); (XK[p] || []).forEach(k => { q[k] = 0; }); o[p] = q; }); return o; };
  const zero = o => { GK.forEach(k => { o[k] = 0; }); if (!o.eye || typeof o.eye !== "object") o.eye = {}; EK.forEach(k => { o.eye[k] = 0; }); if (!o.reach || typeof o.reach !== "object") o.reach = {}; RK.forEach(k => { o.reach[k] = 0; });
    ALLP.forEach(p => { let q = o[p]; if (!q || typeof q !== "object") { q = o[p] = {}; } PK.forEach(k => { q[k] = 0; }); (XK[p] || []).forEach(k => { q[k] = 0; }); }); };
  const channelList = () => { const L = []; GK.forEach(k => L.push(k)); EK.forEach(k => L.push("eye." + k)); RK.forEach(k => L.push("reach." + k)); ALLP.forEach(p => { PK.forEach(k => L.push(p + "." + k)); (XK[p] || []).forEach(k => L.push(p + "." + k)); }); return L; };


  const clips = new Map(), handlers = {}, forms = new Map(), LAYERS = ["base", "body", "eye", "over"];
  let packName = "";
  const errs = [];
  const fail = (what, e) => { errs.push({ what, error: String(e && e.message || e).slice(0, 200), t: Math.round(performance.now()) }); if (errs.length > 60) errs.shift(); warn("x" + what, what, e); };

  const TEXTK = ["equation", "table", "number", "list", "sizebar"], ASSIGN = new Map();
  const asList = (v, ok) => (Array.isArray(v) ? v : v == null ? [] : [v]).filter(ok);
  const okFig = v => typeof v === "string" && /^[A-Za-z][A-Za-z0-9_-]*$/.test(v), okChap = v => Number.isInteger(v) && v >= 0 && v <= 9, okBand = v => Number.isInteger(v) && v >= 1 && v <= 4, okText = v => TEXTK.includes(v);
  function elig(d, o) {
    if (!o) return; asList(o.figures, okFig).forEach(v => { if (!d.figs.includes(v)) d.figs.push(v); }); asList(o.chapters, okChap).forEach(v => { if (!d.chaps.includes(v)) d.chaps.push(v); });
    asList(o.scroll, okBand).forEach(v => { if (!d.bands.includes(v)) d.bands.push(v); }); asList(o.texts, okText).forEach(v => { if (!d.texts.includes(v)) d.texts.push(v); }); }
  function assign(name, o) {
    if (typeof name !== "string" || !o || typeof o !== "object") return false; const L = ASSIGN.get(name) || []; L.push(o); ASSIGN.set(name, L);
    const d = clips.get(name); if (d) elig(d, o); return true; }
  function clip(name, def) {
    if (typeof name !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) { warn("n" + name, "clip name must be lowercase words joined by dashes:", name); return false; }
    if (!def || typeof def.update !== "function") { warn("u" + name, "clip needs an update function:", name); return false; }
    const tags = Array.isArray(def.tags) ? def.tags.filter(t => typeof t === "string" && t) : [];
    if (!tags.length) warn("t" + name, "clip without tags:", name);
    const pr = Array.isArray(def.principles) ? def.principles.filter(p => typeof p === "string") : [];
    const bad = pr.filter(p => !PRINCIPLES[p]); if (bad.length) warn("p" + name, "unknown principles in", name, bad.join(", "));
    const layer = LAYERS.includes(def.layer) ? def.layer : tags.includes("base") ? "base" : tags.includes("blink") || tags.includes("eye") ? "eye" : "body";
    const d = { name, tags, layer, dur: Math.max(60, +def.dur || 1000), loop: !!def.loop, weight: def.weight == null ? 1 : Math.max(0, +def.weight || 0), when: typeof def.when === "function" ? def.when : null,
      principles: pr, update: def.update, start: typeof def.start === "function" ? def.start : null, end: typeof def.end === "function" ? def.end : null,
      fadeIn: def.fadeIn == null ? 160 : Math.max(0, +def.fadeIn || 0), fadeOut: def.fadeOut == null ? 220 : Math.max(0, +def.fadeOut || 0), cooldown: def.cooldown == null ? 5000 : Math.max(0, +def.cooldown || 0),
      form: typeof def.form === "string" ? def.form : null, cues: Array.isArray(def.cues) ? def.cues.filter(c => Array.isArray(c) && typeof c[1] === "function").map(c => [clamp(+c[0] || 0, 0, 1), c[1]]).sort((a, b) => a[0] - b[0]) : [],
      calm: !!def.calm, pack: packName, last: 0, plays: 0, ambient: tags.some(t => t === "idle" || t === "bored" || t === "read"),
      figs: [], chaps: [], bands: [], texts: [], mimic: !!def.mimic };
    elig(d, def); (ASSIGN.get(name) || []).forEach(o => elig(d, o));
    clips.set(name, d); return true;
  }
  function on(evt, fn) { if (typeof evt !== "string" || typeof fn !== "function") return false; (handlers[evt] = handlers[evt] || []).push(fn); return true; }
  function off(evt, fn) { const L = handlers[evt]; if (!L) return; const i = L.indexOf(fn); if (i >= 0) L.splice(i, 1); }
  const evlog = [];
  function emit(evt, data) { evlog.push({ e: evt, t: Math.round(performance.now()) }); if (evlog.length > 120) evlog.shift(); const L = handlers[evt]; if (!L) return; for (const fn of L.slice()) { try { fn(data || {}, api); } catch (e) { fail("handler " + evt, e); } } }
  function form(name, def) { if (typeof name !== "string" || !def || typeof def.place !== "function") { warn("f" + name, "form needs a place function:", name); return false; } forms.set(name, { place: def.place, n: def.n || 0 }); return true; }


  const SLOTS = ["hat", "belt", "ring", "blob", "color"], ACC = new Map(), WEAR = { hat: null, belt: null, ring: null, blob: null, color: null }, WISH = {};
  function accessory(id, def) {
    if (typeof id !== "string" || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) { warn("a" + id, "accessory id must be lowercase words joined by dashes:", id); return false; }
    if (!def || !SLOTS.includes(def.slot)) { warn("as" + id, "accessory needs a slot (hat, belt, ring, blob, color):", id); return false; }
    if (def.slot === "color" ? typeof def.colors !== "function" : typeof def.draw !== "function") { warn("af" + id, "accessory needs", def.slot === "color" ? "colors(k)" : "draw(g, k)", id); return false; }
    const layer = def.layer === "back" || def.layer === "both" || def.layer === "front" ? def.layer : def.slot === "belt" || def.slot === "ring" ? "both" : "front";
    ACC.set(id, { id, slot: def.slot, def, layer, pack: packName, bad: 0, ms: 0 });
    if (WISH[def.slot] === id) { delete WISH[def.slot]; wear(def.slot, id); } else if (WEAR[def.slot] === id) wearChanged(def.slot);
    return true;
  }
  function wear(slot, id) {
    if (!SLOTS.includes(slot)) return false;
    if (id == null) { delete WISH[slot]; if (WEAR[slot] === null) return true; const prev = WEAR[slot]; WEAR[slot] = null; wearChanged(slot); emit("wear", { slot, id: null, prev }); return true; }
    const a = ACC.get(id); if (!a) { if (typeof id !== "string") return false; WISH[slot] = id; return true; }
    if (a.slot !== slot) return false; delete WISH[slot]; if (WEAR[slot] === id) return true;
    const prev = WEAR[slot]; WEAR[slot] = id; a.bad = 0; wearChanged(slot); emit("wear", { slot, id, prev }); if (S && S.on && S.now - S.t0 > 3000) engage(0.1, true); return true;
  }
  function wearChanged(slot) { ctx.wear[slot] = WEAR[slot]; if (slot === "color" && S && S.on) { readColours(); kick(); } }
  const accList = () => [...ACC.values()].map(a => { const o = { id: a.id, slot: a.slot, pack: a.pack }; for (const k in a.def) { const v = a.def[k]; if (typeof v !== "function" && k !== "slot") o[k] = v && typeof v === "object" ? JSON.parse(JSON.stringify(v)) : v; } return o; });


  const ICON = {
    disc: 45, rim: 8, pole: 9, band: 10, lineW: 5, orbitW: 7,
    orbit: { r: 47, tau: Math.acos(23 / 47), roll: 38 * Math.PI / 180 },
    lower: { cx: 0.69, cy: -1.17, r: 55.53, sel: 23.28 / 55.53, roll: 2.75 * Math.PI / 180, a0: -3.6 * Math.PI / 180, a1: 200.9 * Math.PI / 180 },
    line: { dx: 2.92, dy: -6.67, r: 54.33, sel: 21.96 / 54.33, roll: 0.61 * Math.PI / 180, a0: 31.1 * Math.PI / 180, a1: 165.7 * Math.PI / 180 },
    cores: [[0, 0, 21, 15, -28 * Math.PI / 180], [3, -3, 14, 11, -28 * Math.PI / 180], [7, -7, 7, 6, 0]],
    eye: [3, -3], par: [4.5, 7, 9.5], depth: [0, 7, 13], ell: [12, 9, 5],
    foot: 61.5
  };

  const HP = ["top", "bottom", "disc", "orbit", "core0", "core1", "core2", "lower"];
  const HV = [[0, -42, 0.2, 2.6, 15, 0.6, 0.14, 2.6, 0.3], [0, 42, 0.2, 2.6, 15, 0.6, 0.14, 2.6, 0.3], [0, 0, 0.24, 0, 45, 1.6, 0, 1.9, 0.32], [0, 0, 1.1, 1.8, 47, 4, 0.06, 2.2, 0.3],
    [0, 0, 1.3, 1.9, 21, 4, 0.09, 2.4, 0.3], [3, -3, 1.6, 2, 14, 4.5, 0.1, 2.6, 0.3], [7, -7, 2, 2, 7, 5, 0.12, 2.8, 0.3], [0, 0, 0.85, 1.6, 55, 4, 0.05, 2, 0.3]];
  const LAGB = [0.34, 0.34, 0.05, 0.2, 0.12, 0.18, 0.24, 0.16];

  const SLV = 8, SLC = 2.5, OM = 23.6, OMC = 30.7, FG = 0.45, ZG = 0.3, ZH = 0.7, CQ = 0.1, ZP = 0.3, SLF = 300;
  const SLG = [[0, 1], [0, 1], [0, 1], [0.3, 1.15], [0.2, 1.5], [0.28, 1.8], [0.35, 2.2], [0.22, 0.95]];
  const SPA = [[1, 1, 0, 0], [1, 1, 0, 0], [1, 1.25, 3, 0], [1.3, 1.05, 6, 0.9], [1.15, 1.45, 8, -0.7], [1.55, 1.25, 8, 1.6], [1.9, 1.6, 8, -2.2], [0.85, 1.1, 5, 0.35]];
  const STI = [[1.5, 0.38, 1], [1.35, 0.38, -1], [1, 0, 0], [0.9, 0.2, 1], [1.3, 0.17, -1], [1.7, 0.24, 1], [2.1, 0.3, -1], [1, 0.12, 1]];
  const SSQ = [[1, 0, 0], [1, 0, 0], [1.7, 0.08, 1.57], [1.5, 0.1, 0.5], [2, 0.14, 0], [2.3, 0.16, 1], [2.6, 0.18, -0.8], [1.3, 0.07, 0.3]];
  const SPREAD = { top: [0, -24], bottom: [0, 24], disc: [0, 0], orbit: [-16, 12], lower: [0, 22], line: [0, 28], core0: [6, -6], core1: [12, -12], core2: [20, -20] };


  const hex = s => { s = String(s || "").trim(); if (s[0] === "#") { if (s.length === 4) s = "#" + s[1] + s[1] + s[2] + s[2] + s[3] + s[3]; return [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); } const m = s.match(/rgba?\(([^)]+)\)/); if (m) { const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); if (p.length >= 3) return p.slice(0, 3).map(v => Math.round(v)); } return null; };
  const mixc = (a, b, w) => [a[0] + (b[0] - a[0]) * w, a[1] + (b[1] - a[1]) * w, a[2] + (b[2] - a[2]) * w];
  const rgba = (c, a) => "rgba(" + Math.round(c[0]) + "," + Math.round(c[1]) + "," + Math.round(c[2]) + "," + (a == null ? 1 : Math.max(0, Math.min(1, a))).toFixed(3) + ")";
  const DEF_ICON = { ink: "#0B2238", disc: "#3A1C71", heat: [[0, "#6B2A7B"], [0.38, "#E0452B"], [0.72, "#F7931E"], [1, "#FFD23F"]], core: ["#E0452B", "#F7931E", "#FFD23F"] };
  let COL = null;
  function readColours() {
    let ic = null; try { ic = typeof cvdIcon === "function" ? cvdIcon() : null; } catch (e) { ic = null; } if (!ic || !ic.ink) ic = DEF_ICON;
    let dark = false; try { dark = typeof isDark === "function" ? isDark() : matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { dark = false; }
    const cs = getComputedStyle(document.documentElement), v = n => hex(cs.getPropertyValue(n));
    const ink = hex(ic.ink) || [11, 34, 56], txt = v("--ink") || (dark ? [229, 234, 240] : [20, 24, 31]);
    COL = { dark, ink, disc: hex(ic.disc) || [58, 28, 113], heat: ic.heat.map(h => [h[0], hex(h[1]) || [255, 128, 0]]), core: ic.core.map(c => hex(c) || [255, 128, 0]),
      out: v("--out") || [224, 122, 66], in: v("--in") || [53, 179, 165], plate: v("--plate") || (dark ? [21, 28, 37] : [255, 255, 255]), text: txt,
      cvd: document.documentElement.getAttribute("data-cvd") || "" };
    COL.line = dark ? mixc(ink, txt, 0.4) : ink;
    COL.key = COL.cvd + (dark ? "d" : "l");
    COL.cs = cs; COL.vars = {}; COL.bg = v("--bg") || COL.plate;
    COL.base = { ink: COL.ink, disc: COL.disc, line: COL.line, core: COL.core.slice() };
    const cw = WEAR.color ? ACC.get(WEAR.color) : null;
    if (cw && cw.bad < 3) { let p = null; try { p = cw.def.colors(accK(null)); } catch (e) { cw.bad++; fail("accessory " + cw.id, e); } if (p && typeof p === "object") { applyPal(p); COL.key += "|" + cw.id; } }
    grads = null; KCOL.key = "";
  }

  const lin = x => { x /= 255; return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
  const lum = c => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const apart = (c, from, need) => { if (contrast(c, from) >= need) return c; const to = lum(from) > 0.35 ? [0, 0, 0] : [255, 255, 255]; for (let w = 0.1; w <= 1.001; w += 0.1) { const m = mixc(c, to, w); if (contrast(m, from) >= need) return m; } return to; };
  function applyPal(p) {
    const H = k => { const h = typeof p[k] === "string" ? hex(p[k]) : Array.isArray(p[k]) ? p[k] : null; return h && h.length >= 3 && h.every(fin) ? h.slice(0, 3) : null; };
    const ink = H("ink"), disc = H("disc"), line = H("line");
    if (ink) COL.ink = ink; if (disc) COL.disc = disc; if (line) COL.line = line; else if (ink) COL.line = COL.dark ? mixc(ink, COL.text, 0.4) : ink;
    for (let i = 0; i < 3; i++) { const c = H("core" + i); if (c) COL.core[i] = c; }
    if (Array.isArray(p.heat) && p.heat.length >= 2) { const hs = p.heat.map(h => Array.isArray(h) ? [clamp(+h[0] || 0, 0, 1), hex(h[1])] : null).filter(h => h && h[1]); if (hs.length >= 2) COL.heat = hs.sort((a, b) => a[0] - b[0]); }
    for (let i = 0; i < 3; i++) COL.core[i] = apart(COL.core[i], COL.disc, i ? 1.9 : 2.4);
    COL.line = apart(COL.line, COL.bg, 1.6);
  }
  const heatAt = s => { const H = COL.heat; s = clamp(s, 0, 1); let j = 0; while (j < H.length - 2 && s > H[j + 1][0]) j++; const a = H[j], b = H[j + 1]; return mixc(a[1], b[1], (s - a[0]) / Math.max(1e-6, b[0] - a[0])); };
  const cssVar = k => { if (k in COL.vars) return COL.vars[k]; let h = null; try { h = /^--[A-Za-z0-9_-]+$/.test(k) ? hex(COL.cs.getPropertyValue(k)) : null; } catch (e) { h = null; } return (COL.vars[k] = h); };
  const colKey = (k, own) => { if (Array.isArray(k)) return k; if (typeof k !== "string") return own || COL.disc; if (k === "own") return own || COL.disc; if (k === "out") return COL.out; if (k === "in") return COL.in; if (k === "plate") return COL.plate; if (k === "disc") return COL.disc; if (k === "ink") return COL.line;
    if (k === "core0" || k === "core1" || k === "core2") return COL.core[+k[4]]; if (k.startsWith("heat:")) return heatAt(+k.slice(5) || 0); if (k.startsWith("--")) return cssVar(k) || own || COL.disc; const h = hex(k); return h || own || COL.disc; };


  const Mm = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
  const Mt = (x, y) => [1, 0, 0, 1, x, y];
  const Mr = a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, -s, c, 0, 0]; };
  const Ms = (x, y) => [x, 0, 0, y == null ? x : y, 0, 0];
  const Mq = (p, q) => { const s = Math.hypot(p, q); if (s < 1e-7) return [1, 0, 0, 1, 0, 0]; const ch = Math.cosh(s), sh = Math.sinh(s) / s; return [ch - sh * p, sh * q, sh * q, ch + sh * p, 0, 0]; };
  const Mp = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const Mab = (m, x, y) => Mm(Mt(x, y), Mm(m, Mt(-x, -y)));
  const Minv = m => { const det = m[0] * m[3] - m[1] * m[2] || 1e-9, a = m[3] / det, b = -m[1] / det, c = -m[2] / det, d = m[0] / det; return [a, b, c, d, -(a * m[4] + c * m[5]), -(b * m[4] + d * m[5])]; };
  const sqpq = (sq, sqa) => [sq * Math.cos(2 * sqa), sq * Math.sin(2 * sqa)];


  let S = null, grads = null;
  const TUNE = { visitChance: 0.4, visitCooldown: 22000, clingChance: 0.55, idleMin: 2600, idleMax: 6800, napAfter: 150000, moveTap: 7, moveTapTouch: 12, tapMs: 260, pushMs: 500, freeMs: 2800, throwMin: 280,

    tossVy: 520,
    catchGrow: 1.8, catchGrowTouch: 2.3,
    hangV: 420, hangG: 0.4, fallG: 0.7,
    hardThrow: 1500, hardHit: 600, hardCount: 3, hardWindow: 30000, portalSpeed: 1800, holeDrop: 0.62,
    sliderChance: 1 / 3, sliderEvery: 60000, readMs: 3000, restMs: 1500, mimicChance: 0.5, mimicChanceM: 0.65, mimicCooldown: 20000, chapterChance: 1 / 3, chapterEvery: 40000, scrollEvery: 2500,
    band1: 1200, band2: 2600, band3: 4800, band4: 8000, fixAfter: 90000, fixEvery: 300000, fixMax: 12000, fixRate: 1 / 60,
    engageFall: 1 / 240, engageClock: 1, helloAfter: 60000, helloEvery: 240000, helloMax: 2,
    dockBoredMin: 8000, dockBoredMax: 15000, dockIdleMin: 3000, dockIdleMax: 6000, dockCurious: 5000, dockFill: 0.74 };
  const ctx = { now: 0, dt: 16, t: 0, mode: "off", state: "off", stateMs: 0, small: false, reduced: false, touch: false, theme: "light", cvd: "",
    view: { w: 0, h: 0 }, safe: { top: 0, right: 0, bottom: 0, left: 0 }, size: { unit: 0.594, r: 29, icon: 76 },
    body: { x: 0, y: 0, vx: 0, vy: 0, speed: 0, rot: 0, ground: false, wall: null, peek: false, home: { x: 0, y: 0 } },
    pointer: { x: -1, y: -1, vx: 0, vy: 0, speed: 0, type: "", down: false, idleMs: 1e9, near: 1e9, over: "none", on: false },
    press: null, focus: { kind: "none", x: 0, y: 0, dx: 0, dy: 0, d: 1e9 }, read: null, slider: null, figure: null,
    scroll: { vy: 0, ms: 1e9, fast: false }, flick: { ms: 1e9, speed: 0, count: 0, dizzy: 0 }, impact: { ms: 1e9, side: null, speed: 0 },
    idleMs: 0, game: null, scrollbar: null, fidget: null, float: null,
    chapter: null, streak: 0, best: 0, wear: { hat: null, belt: null, ring: null, blob: null, color: null }, scrollBand: null, text: null, fixit: null, from: "", engage: 0.45 };


  function sizeClass() {
    const w = innerWidth, coarse = matchMedia("(pointer: coarse)").matches && !matchMedia("(any-pointer: fine)").matches, small = w < 600 || coarse;
    const icon = small ? (w < 400 ? 58 : 64) : 76, unit = icon / 128;
    return { small, icon, unit, CS: small ? 120 : 140, dprMax: small ? 2 : 3, thick: small ? 1.16 : 1, blobs: small ? 0.6 : 1, gentle: small ? 0.72 : 1, travel: small ? 0.7 : 1, hitR: Math.max(26, Math.round(icon * 0.42)), coarse };
  }


  function makeBlobs(f) {
    const out = [], n = k => Math.max(1, Math.round(k * f));
    const nr = n(12), ni = n(16);
    for (let i = 0; i < nr; i++) { const a = TAU * (i + 0.5) / nr; out.push({ p: "disc", kind: "rim", s: a, x: 45 * Math.cos(a), y: 45 * Math.sin(a), rx: 0.62 * TAU * 45 / nr, ry: 4.4, a: a + Math.PI / 2, c: "line" }); }
    const rb = 0.62 * Math.sqrt(Math.PI * 41 * 41 / ni), Rd = 41 - rb;
    for (let i = 0; i < ni; i++) { const r = Rd * Math.sqrt((i + 0.5) / ni), w = i * 2.39996; out.push({ p: "disc", kind: "in", x: r * Math.cos(w), y: r * Math.sin(w), rx: rb, ry: rb, a: 0, c: "disc" }); }
    const no = n(12); for (let i = 0; i < no; i++) { const a = TAU * (i + 0.5) / no; out.push({ p: "orbit", s: a, rx: 0.62 * TAU * 47 * 0.75 / no, ry: 3.6, c: "orbitheat" }); }
    const nl = n(9); for (let i = 0; i < nl; i++) out.push({ p: "lower", s: lerp(ICON.lower.a0, ICON.lower.a1, (i + 0.5) / nl), rx: 0.6 * 55 * (ICON.lower.a1 - ICON.lower.a0) / nl * 0.7, ry: 5, c: "line" });
    const nn = n(6); for (let i = 0; i < nn; i++) out.push({ p: "line", s: lerp(ICON.line.a0, ICON.line.a1, (i + 0.5) / nn), rx: 0.6 * 54 * (ICON.line.a1 - ICON.line.a0) / nn * 0.75, ry: 2.6, c: "lineheat" });
    const np = n(2); for (const p of ["top", "bottom"]) for (let i = 0; i < np; i++) out.push({ p, s: (i + 0.5) / np, rx: 15 / np * 0.7 + 3, ry: 4.5, c: "line" });
    for (let i = 0; i < 3; i++) { const c = ICON.cores[i]; out.push({ p: "core" + i, x: c[0], y: c[1], rx: c[2], ry: c[3], a: c[4], c: "core" + i }); }
    out.forEach((b, j) => { b.j = j; b.ph = hash(j, 7) * TAU; b.side = hash(j, 11) < 0.5 ? -1 : 1; });
    return out;
  }


  const api = {
    version: VER, principles: PRINCIPLES, ease, util,
    channels: channelList,
    toss: (vx, vy) => !!(api.debug && api.debug.flick(vx, vy, true)),
    clip, on, off, form,
    assign, accessory, wear, wearing: () => Object.assign({}, WEAR), accessories: () => accList(),
    home: why => goHome(why),
    body: () => S && S.on ? { x: +S.B.x.toFixed(1), y: +S.B.y.toFixed(1), r: +(49 * S.Z.unit).toFixed(2), icon: S.Z.icon, state: S.st, small: S.Z.small } : null,
    best: () => bestGet(),
    hold: (key, on) => { key = String(key); if (on === false) HOLDS.delete(key); else HOLDS.add(key); return HOLDS.size; },
    reader: () => { const now = performance.now(); return { on: !!(S && S.on), down: !!(S && S.ptr.down), idleMs: S ? Math.round(now - S.lastAct) : null, scrollMs: S && S.scr.t ? Math.round(now - S.scr.t) : null, engage: +ENG.toFixed(3), touched: TOUCHED, hidden: !!(S && S.hidMode), state: S ? S.st : "off", holds: HOLDS.size }; },
    keepBest: o => keepBest(o),
    fixit: () => fixSnap("api"),
    play: (name, opts) => { if (!S || !S.on) return false; const d = clips.get(name); if (!d) return false; const it = startClip(d, Object.assign({ react: true }, opts || {})); if (it) { S.parked = false; kick(); } return !!it; },
    stopClip: name => { if (!S) return; S.active.forEach(it => { if (it.d.name === name) beginOut(it); }); },
    emit: (evt, data) => { if (typeof evt === "string" && /^[a-z][a-z0-9-]*$/.test(evt)) emit("x-" + evt, data); },
    fx: (kind, opts) => fx(kind, opts || {}),
    present: (box, opts) => present(box, opts),
    dock: (box, opts) => dock(box, opts),
    undock: why => undock(why || "api"),
    docked: () => S && S.dock ? { mood: S.dock.mood, since: Math.round(S.now - S.dock.t0), box: ctx.dock ? { x: ctx.dock.x, y: ctx.dock.y, w: ctx.dock.w, h: ctx.dock.h } : null, state: S.st } : null,
    focus: (x, y, ms) => { if (!S) return; if (x == null) { S.override = null; return; } S.override = { x: +x || 0, y: +y || 0, until: S.now + (+ms || 1200) }; },
    clips: () => [...clips.keys()],
    clipInfo: name => { const d = clips.get(name); return d ? { name: d.name, tags: d.tags.slice(), layer: d.layer, dur: d.dur, loop: d.loop, weight: d.weight, principles: d.principles.slice(), form: d.form, pack: d.pack,
      figures: d.figs.slice(), chapters: d.chaps.slice(), scroll: d.bands.slice(), texts: d.texts.slice(), mimic: d.mimic, calm: d.calm, cooldown: d.cooldown } : null; },
    mode: () => S && S.on ? "pet" : "off",
    start: (mode, opts) => start(mode, opts),
    stop: () => stop(),
    sleep: () => { if (S && S.on) goSleep(true); },
    game: null, debug: null
  };


  function startClip(d, opts) {
    if (!S) return null; opts = opts || {}; const now = S.now;
    if (d.layer !== "over") S.active.forEach(it => { if (it.d.layer === d.layer && it.out < 0 && it.d !== d) beginOut(it); });
    else { const ov = S.active.filter(it => it.d.layer === "over" && it.out < 0); if (ov.length >= 4) beginOut(ov[0]); }
    const same = S.active.find(it => it.d === d && it.out < 0); if (same && d.loop) return same;
    if (same) beginOut(same);
    const it = { d, t0: now, out: -1, outW: 1, w: 0, t: 0, r: blank(), seed: rnd(), side: rnd() < 0.5 ? -1 : 1, play: ++d.plays, loops: 0, cue: 0, ms: opts.ms ? Math.max(60, +opts.ms) : 0, amp: opts.amp == null ? 1 : clamp(+opts.amp || 0, 0, 2), opts };
    it.info = { seed: it.seed, side: it.side, play: it.play, ms: 0, dur: d.dur, loops: 0, weight: 0, opts };
    d.last = now; S.lastIn[d.layer] = d.name; S.lastClip = d.name;
    S.active.push(it);
    if (d.start) { try { d.start(ctx, api, it.info); } catch (e) { fail("start " + d.name, e); } }
    emit("clip", { name: d.name, layer: d.layer });
    if (d.form) emit("morph", { form: d.form, phase: "start", clip: d.name });
    return it;
  }
  function beginOut(it) { if (!it || it.out >= 0) return; it.out = S ? S.now : 0; it.outW = it.w; }
  let ONLY = null;
  function want(tag, opts) {
    if (!S) return null; opts = opts || {}; const now = S.now, list = []; let tot = 0, last = null;
    for (const d of clips.values()) {
      if (opts.pred ? !opts.pred(d) : !d.tags.includes(tag)) continue;
      if (ONLY && !ONLY.has(d.name) && tag !== "base" && tag !== "blink") continue;
      if (opts.layer && d.layer !== opts.layer) continue;
      if (S.reduced && !d.calm && d.layer !== "eye" && d.layer !== "base") continue;
      if (!opts.force && d.last && now - d.last < d.cooldown) continue;
      if (d.when) { let ok = false; try { ok = !!d.when(ctx); } catch (e) { fail("when " + d.name, e); continue; } if (!ok) continue; }
      let wt = d.weight; if (S.bias) for (const t of d.tags) if (S.bias[t]) wt *= 1 + Math.max(0, S.bias[t]);
      if (opts.fresh && d.last > S.t0) wt *= 0.2;
      if (!(wt > 0)) continue;
      if (S.lastIn[d.layer] === d.name) { last = [d, wt]; if (!opts.react) continue; wt *= 0.15; }
      list.push([d, wt]); tot += wt;
    }
    if (!list.length) return null;
    let x = rnd() * tot; for (const [d, wt] of list) { x -= wt; if (x <= 0) return opts.dry ? d : startClip(d, opts); }
    return opts.dry ? list[list.length - 1][0] : startClip(list[list.length - 1][0], opts);
  }
  const anyIn = layer => S.active.some(it => it.d.layer === layer && it.out < 0);
  function stopTag(tag) { S.active.forEach(it => { if (it.d.tags.includes(tag)) beginOut(it); }); }


  const F = blank(), FS = {}; ["group"].concat(PARTS).forEach(p => { FS[p] = [0, 0]; });
  function clearF() { zero(F); for (const k in FS) { FS[k][0] = 0; FS[k][1] = 0; } }
  function addPose(r, w) {
    if (!(w > 0)) return;
    for (const k of GK) { if (k === "sq" || k === "sqa") continue; const v = r[k]; if (v && fin(v)) F[k] += w * v; }
    if (r.sq && fin(r.sq)) { const pq = sqpq(r.sq, fin(r.sqa) ? r.sqa : 0); FS.group[0] += w * pq[0]; FS.group[1] += w * pq[1]; }
    const e = r.eye; if (e) for (const k of EK) { const v = e[k]; if (v && fin(v)) F.eye[k] += w * v; }
    const h = r.reach; if (h) for (const k of RK) { const v = h[k]; if (v && fin(v)) F.reach[k] += w * v; }
    for (const p of ALLP) { const q = r[p]; if (!q) continue; const T = AGG[p] || [p];
      for (const k in q) { if (k === "sq" || k === "sqa") continue; const v = q[k]; if (!v || !fin(v)) continue; for (const t of T) { const o = F[t]; if (k in o) o[k] += w * v; } }
      if (q.sq && fin(q.sq)) { const pq = sqpq(q.sq, fin(q.sqa) ? q.sqa : 0); for (const t of T) { FS[t][0] += w * pq[0]; FS[t][1] += w * pq[1]; } } }
  }
  function clampF() {
    for (const k in RANGE) { if (k === "eye" || k === "reach" || k === "part") continue; F[k] = clamp(F[k], RANGE[k][0], RANGE[k][1]); }
    for (const k in RANGE.eye) F.eye[k] = clamp(F.eye[k], RANGE.eye[k][0], RANGE.eye[k][1]);
    for (const k in RANGE.reach) F.reach[k] = clamp(F.reach[k], RANGE.reach[k][0], RANGE.reach[k][1]);
    for (const p of PARTS) { const o = F[p]; for (const k in RANGE.part) if (k in o) o[k] = clamp(o[k], RANGE.part[k][0], RANGE.part[k][1]); }
    for (const k in FS) { const s = Math.hypot(FS[k][0], FS[k][1]); if (s > 0.8) { FS[k][0] *= 0.8 / s; FS[k][1] *= 0.8 / s; } }
  }
  function runClips(now) {
    const yieldEye = S.fk === "pointer" || S.fk === "touch" || S.fk === "press" || S.fk === "slider" || S.fk === "figure" || S.fk === "fixit" || S.fk === "scrollbar";
    for (let i = S.active.length - 1; i >= 0; i--) {
      const it = S.active[i], d = it.d, el = now - it.t0, u = el / d.dur;
      let t; if (d.loop) { t = u - Math.floor(u); const L = Math.floor(u); if (L > it.loops) { it.loops = L; it.cue = 0; } } else t = Math.min(1, u);
      if (it.out < 0 && ((!d.loop && u >= 1) || (it.ms && el >= it.ms))) beginOut(it);
      let w = d.fadeIn > 0 ? sm(el / d.fadeIn) : 1;
      if (it.out >= 0) { const k = d.fadeOut > 0 ? 1 - sm((now - it.out) / d.fadeOut) : 0; w = Math.min(w, it.outW * k); if (k <= 0 || w <= 0.0005) { S.active.splice(i, 1); if (d.end) { try { d.end(ctx, api, it.info); } catch (e) { fail("end " + d.name, e); } } emit("clipend", { name: d.name }); if (d.form) emit("morph", { form: d.form, phase: "end", clip: d.name }); continue; } }
      it.w = w; it.t = t;
      while (it.cue < d.cues.length && d.cues[it.cue][0] <= t && it.out < 0) { const c = d.cues[it.cue++]; try { c[1](ctx, api, it.info); } catch (e) { fail("cue " + d.name, e); } }
      zero(it.r); const inf = it.info; inf.ms = el; inf.loops = it.loops; inf.weight = w;
      try { d.update(t, it.r, ctx, inf); } catch (e) { fail("update " + d.name, e); S.active.splice(i, 1); continue; }
      if (yieldEye && d.ambient) { const e = it.r.eye; e.gaze *= 0.25; e.x *= 0.25; e.y *= 0.25; }
      addPose(it.r, w * it.amp);
      if (d.form && it.r.morph > 0) { const m = w * it.amp * it.r.morph; if (m > S.formW) { S.formW = m; S.form = d.form; } }
    }
  }


  function measure() {
    const L = S.lay, sx = scrollX, sy = scrollY; L.dirty = false; L.t = S.now;
    const R = e => { const r = e.getBoundingClientRect(); return { l: r.left + sx, t: r.top + sy, r: r.right + sx, b: r.bottom + sy, el: e }; };
    const blocks = [], figs = [], rights = [];
    const shut = e => !!e.closest("details:not([open])") && !e.closest("details:not([open]) > summary");
    document.querySelectorAll("main p, main li, main h2, main h3, main h4, main figcaption, main blockquote").forEach(e => { if (e.closest("dialog, nav, .gsp-layer") || shut(e)) return; const r = R(e); if (r.r - r.l < 40 || r.b - r.t < 6) return; r.k = e.tagName.toLowerCase(); blocks.push(r); if (!e.closest("figure, .plate")) rights.push(r.r - sx); });
    document.querySelectorAll("main figure, main .fig").forEach(e => { if ((e.parentElement && e.parentElement.closest("figure, .fig")) || shut(e)) return; const r = R(e); if (r.r - r.l < 60 || r.b - r.t < 40) return; figs.push(r); rights.push(r.r - sx); });
    blocks.sort((a, b) => a.t - b.t); figs.sort((a, b) => a.t - b.t);
    rights.sort((a, b) => a - b);
    L.blocks = blocks; L.figs = figs; L.colR = rights.length ? rights[Math.min(rights.length - 1, Math.floor(rights.length * 0.92))] : innerWidth - 16;
    const toc = document.querySelector("nav.toc"); L.toc = null; if (toc) { const r = toc.getBoundingClientRect(); if (r.width && r.height) L.toc = { l: r.left, t: r.top, r: r.right, b: r.bottom }; }
    figs.forEach(f => { f.id = f.el.id || ""; });

    const h2 = []; document.querySelectorAll("main h2").forEach(e => { if (e.closest("dialog, nav, .gsp-layer") || shut(e)) return; const r = e.getBoundingClientRect(); if (!r.width && !r.height) return; const sec = e.querySelector(".sec");
      const title = (sec ? [...e.childNodes].filter(n => n !== sec).map(n => n.textContent).join("") : e.textContent).replace(/\s+/g, " ").trim();
      let index = sec ? parseInt(sec.textContent, 10) : NaN; const low = title.toLowerCase();
      if (!(index >= 1 && index <= 6)) index = /^overview/.test(low) ? 0 : /^related/.test(low) || e.id === "related" ? 7 : /^citation/.test(low) || e.id === "bibtex" ? 8 : /^references/.test(low) ? 9 : -1;
      const id = e.id || low.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48); h2.push({ t: r.top + sy, id, index, title }); });
    h2.sort((a, b) => a.t - b.t); h2.forEach((c, i) => { if (c.index < 0) c.index = Math.min(9, i); }); L.h2 = h2;

    const tx = [], seen = new Set(), addT = (kind, e, n) => { if (seen.has(e) || e.closest("dialog, nav, .gsp-layer, .toc, .pins") || shut(e)) return; const r = e.getBoundingClientRect(); if (r.width < 30 || r.height < 12) return; seen.add(e); tx.push({ kind, el: e, id: e.id || kind + "-" + n, l: r.left + sx, t: r.top + sy, r: r.right + sx, b: r.bottom + sy }); };
    document.querySelectorAll("#figM .moC-big, #figM .moC-keep, #figM .moC-zqF figcaption b").forEach((e, n) => addT("number", e, n));
    document.querySelectorAll("#figM .moC-sizes").forEach((e, n) => addT("sizebar", e, n));
    document.querySelectorAll("main .eq, main [role=math]").forEach((e, n) => { if (e.parentElement && e.parentElement.closest(".eq, [role=math]")) return; addT("equation", e, n); });
    document.querySelectorAll("main table").forEach((e, n) => addT("table", e, n));
    document.querySelectorAll("main ul, main ol").forEach((e, n) => { if (e.closest("figure, .fig, .plate, details:not([open]), .symtbl") || (e.parentElement && e.parentElement.closest("ul, ol")) || e.children.length < 2) return; addT("list", e, n); });
    tx.sort((a, b) => a.t - b.t); L.texts = tx;
    L.docH = document.documentElement.scrollHeight;
  }
  function readTarget() {
    const L = S.lay, H = innerHeight, y0 = 0.4 * H + scrollY; let best = null, bd = 1e9;
    const A = L.blocks; let lo = 0, hi = A.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (A[m].t < y0 - 400) lo = m + 1; else hi = m; }
    for (let i = Math.max(0, lo - 2); i < A.length && A[i].t < y0 + 500; i++) { const b = A[i]; const d = y0 < b.t ? b.t - y0 : y0 > b.b ? y0 - b.b : 0; if (d < bd) { bd = d; best = b; } }
    for (const f of L.figs) { if (f.t > y0 + 400 || f.b < y0 - 400) continue; const d = y0 < f.t ? f.t - y0 : y0 > f.b ? y0 - f.b : 0; if (d < bd - 20) { bd = d; best = f; best.k = "figure"; } }
    return best && bd < H * 0.45 ? best : null;
  }


  const isCtl = el => !!(el && el.closest && el.closest("button, a[href], input, select, textarea, summary, label, [role=button], [role=slider], [role=tab], [role=switch], [contenteditable], .g5P-dot"));
  const sliderOf = el => el && el.closest ? el.closest("input[type=range], [role=slider]") : null;
  const figOf = el => { if (!el || !el.closest) return null; const f = el.closest("figure, .fig"); if (f) return f; return el.tagName === "CANVAS" && !el.closest(".gsp-layer") ? el.parentElement : null; };
  const classify = el => { if (!el || !el.closest || el.closest(".gsp-layer")) return "none"; if (sliderOf(el)) return "slider"; if (isCtl(el)) return "control"; if (figOf(el)) return "figure"; if (el.closest("p, li, h1, h2, h3, h4, figcaption, blockquote, td, th")) return "text"; return "none"; };
  function sensors(add) {
    const f = add ? "addEventListener" : "removeEventListener", W = window, o = { passive: true }, oc = { passive: true, capture: true };
    W[f]("pointermove", onMove, o); W[f]("pointerdown", onDown, oc); W[f]("pointerup", onUp, oc); W[f]("pointercancel", onUp, oc);
    W[f]("touchmove", onTouchMove, o); W[f]("scroll", onScroll, o); W[f]("keydown", onKey, oc); W[f]("resize", onResize, o);
    document[f]("visibilitychange", onVis); document[f]("input", onInput, oc); document[f]("toggle", onFold, oc);
  }
  function activity() { if (!S) return; S.lastAct = S.now || performance.now(); if (S.st === "sleep" && S.nap) wakeUp(); }
  function onMove(e) {
    if (!S || !S.on) return; const now = performance.now(), P = S.ptr, x = e.clientX, y = e.clientY;
    if (S.pressId != null && e.pointerId !== S.pressId) return;
    if (S.pressId != null && e.pointerType === "mouse" && e.buttons === 0 && S.press && S.press.phase === "grab") { onPressUp(e, false); return; }
    if (!e.isPrimary && e.pointerType === "touch") return;
    const dt = Math.max(1, now - P.t), dx = x - P.x, dy = y - P.y, had = P.t > 0 && now - P.t < 150 && P.type === e.pointerType;
    if (had) { const k = 1 - Math.exp(-dt / 50); P.vx += (dx / dt * 1000 - P.vx) * k; P.vy += (dy / dt * 1000 - P.vy) * k; } else { P.vx = 0; P.vy = 0; }
    const px = P.x, py = P.y; P.x = x; P.y = y; P.t = now; P.type = e.pointerType || "mouse"; P.moved = now;
    if (e.target !== P.el) { P.el = e.target; P.over = classify(e.target); P.fig = P.over === "figure" ? figOf(e.target) : P.over === "slider" ? null : P.over === "none" || P.over === "text" ? null : P.fig; if (P.over !== "figure") P.fig = null;
      const tq = e.target && e.target.closest ? e.target.closest(".eq, [role=math], table, ul, ol, .moC-big, .moC-keep, .moC-sizes, .moC-zqF figcaption b") : null, tx = tq && (S.lay.texts || []).find(q => q.el === tq || q.el.contains(tq)); P.tx = tx ? tx.el : null; }
    if (S.pressId != null && e.pointerId === S.pressId && e.target !== S.hit) onPressMove(e);
    if (P.tx && P.type !== "touch") { if (P.tx !== S.txEl) { S.txEl = P.tx; S.txT = now; S.txX = x; S.txY = y; } else if (Math.hypot(x - S.txX, y - S.txY) > 46) { S.txT = now; S.txX = x; S.txY = y; } } else if (P.type !== "touch") S.txEl = null;
    if (P.type !== "touch") { S.touch = false; activity(); }
    if (had && !S.pressId && P.type !== "touch") passOver(px, py, x, y, dt, P.type);
    if (!S.pressId && P.type !== "touch") fidFeed(x, y, now, P.type);
    if (S.sl && S.sl.id === e.pointerId) sliderTrack(x, y);
    if (P.fig && P.type !== "touch") { if (P.fig !== S.figEl) { S.figEl = P.fig; S.figT = now; S.figX = x; S.figY = y; } else if (Math.hypot(x - S.figX, y - S.figY) > 46) { S.figT = now; S.figX = x; S.figY = y; } } else if (P.type !== "touch" && S.figEl && !P.fig) { S.figEl = null; }
  }
  function onTouchMove(e) {
    if (!S || !S.on || S.pressId) return; const t = e.touches && e.touches[0]; if (!t) return; const now = performance.now(), T = S.tch;
    if (T.t && now - T.t < 260) passOver(T.x, T.y, t.clientX, t.clientY, Math.max(1, now - T.t), "touch");
    T.x = t.clientX; T.y = t.clientY; T.t = now; activity(); fidFeed(t.clientX, t.clientY, now, "touch");
  }
  function onDown(e) {
    if (!S || !S.on) return; const now = performance.now(), x = e.clientX, y = e.clientY, tgt = e.target; activity();
    S.ptr.down = true; if (e.pointerType === "touch") { S.touch = true; S.tch.t = 0; }
    if (tgt && tgt.closest && tgt.closest(".gsp-layer")) return;
    const sl = sliderOf(tgt); if (sl) { sliderStart(sl, e); return; }
    const fg = figOf(tgt); if (fg) { if (e.pointerType === "touch") S.figPend = { el: fg, x, y, t: now, id: e.pointerId }; else { S.figEl = fg; S.figT = now - 2000; S.figX = x; S.figY = y; S.figTouch = false; S.figWork = now; engage(0.05); emit("figure", { phase: "press", id: fg.id || "", x: Math.round(x), y: Math.round(y) }); } }
    S.tap = { x, y, t: now, type: e.pointerType };
    if (isCtl(tgt) && Math.hypot(x - S.B.x, y - S.B.y) < S.Z.icon * 1.6) dodge(x, y);
  }
  function onUp(e) {
    if (!S || !S.on) return; S.ptr.down = false;
    if (S.pressId != null && e.pointerId === S.pressId && e.target !== S.hit) { onPressUp(e, e.type === "pointercancel"); if (!S || !S.on) return; }
    if (S.sl && S.sl.id === e.pointerId) sliderEnd();
    const fp = S.figPend; if (fp && fp.id === e.pointerId) { S.figPend = null; if (e.type === "pointerup" && !(S.scr.t > fp.t)) { const now = performance.now(); S.figEl = fp.el; S.figT = now - 2000; S.figX = fp.x; S.figY = fp.y; S.figTouch = true; S.figWork = now; engage(0.05); emit("figure", { phase: "press", id: fp.el.id || "", x: Math.round(fp.x), y: Math.round(fp.y) }); } }
  }
  function onInput(e) { if (!S || !S.on) return; const el = e.target; if (S.sl && S.sl.el === el) sliderTrack(null, null); }
  function onScroll() {
    if (!S || !S.on) return; const now = performance.now(), y = scrollY, Sc = S.scr, dt = Math.max(8, now - Sc.t);
    if (now - Sc.t < 450) { const v = (y - Sc.y) / dt * 1000, k = 1 - Math.exp(-dt / 70); Sc.vy += (v - Sc.vy) * k; } else Sc.vy = 0;
    if (!(now - Sc.t < 250)) Sc.t0 = now; Sc.y = y; Sc.t = now; activity(); S.figEl = S.figTouch ? null : S.figEl;
  }
  function onKey(e) { if (!S || !S.on) return; if (e.key === "Escape" || e.key === "Esc") { if (S.dock) { undock("escape"); return; } if (e.defaultPrevented || document.querySelector("dialog[open], nav.toc.open, .pp[open], .pp.open, [role=dialog]:not([hidden])")) return; if (S.st !== "press" && S.st !== "held") goSleep(true); return; } activity(); }
  function onResize() { if (!S || !S.on) return; S.lay.dirty = true; const z = S.dock && S.dock.zoomed && dockRect() ? dockZ(dockRect()) : sizeClass(); if (z.small !== S.Z.small || z.icon !== S.Z.icon) { S.Z = z; buildCanvas(); } S.B.x = clamp(S.B.x, -S.Z.icon, innerWidth + S.Z.icon); S.B.y = clamp(S.B.y, 0, innerHeight); readSafe(); }
  function onFold() { if (S && S.on) { S.lay.dirty = true; S.lay.t = -1e9; } }
  function onVis() { if (!S || !S.on) return; if (document.hidden) { if (S.raf) cancelAnimationFrame(S.raf); S.raf = 0; } else kick(); }


  const hv = new Float64Array(6 * 8), sl = new Float64Array(2 + 12 * 8), spend = [0, 0];
  let slMov = false, slNc = 0, slHard = false;
  function stirPush(i, du, dv, w, lx, ly) {
    const P = HV[i], o = 6 * i, om = TAU * P[7], X = S.capx;
    hv[o + 3] += P[2] * w * du; hv[o + 4] += P[2] * w * dv;
    if (P[3]) { const ll = Math.hypot(lx, ly), lm = 1.5 * P[4]; if (ll > lm) { lx *= lm / ll; ly *= lm / ll; } hv[o + 5] += P[3] * w * (lx * dv - ly * du) / (P[4] * P[4]); }
    const vm = 1.2 * P[5] * X * om, vl = Math.hypot(hv[o + 3], hv[o + 4]), am = 1.2 * P[6] * X * om; if (vl > vm) { hv[o + 3] *= vm / vl; hv[o + 4] *= vm / vl; } hv[o + 5] = clamp(hv[o + 5], -am, am);
    S.stirOn = true;
  }
  function stirVel(i, vx, vy, vr) { const o = 6 * i; hv[o + 3] += vx; hv[o + 4] += vy; hv[o + 5] += vr || 0; S.stirOn = true; }
  function stirStep(h) {
    if (!S.stirOn) return; const n = Math.max(1, Math.ceil(h / 0.004)), dt = h / n; let live = false;
    for (let i = 0; i < 8; i++) { const P = HV[i], o = 6 * i, om = TAU * P[7], k = om * om, cz = 2 * P[8] * om;
      for (let s = 0; s < n; s++) for (let d = 0; d < 3; d++) { hv[o + 3 + d] += dt * (-k * hv[o + d] - cz * hv[o + 3 + d]); hv[o + d] += dt * hv[o + 3 + d]; }
      if (Math.abs(hv[o]) > 0.02 || Math.abs(hv[o + 1]) > 0.02 || Math.abs(hv[o + 2]) > 4e-4 || Math.abs(hv[o + 3]) > 0.3 || Math.abs(hv[o + 4]) > 0.3 || Math.abs(hv[o + 5]) > 6e-3) live = true; }
    if (!live) { hv.fill(0); S.stirOn = false; }
  }
  function slKick(jx, jy) { if (!(Math.abs(jx) + Math.abs(jy) > 1e-6) || !S || S.reduced) return; spend[0] += jx; spend[1] += jy; const l = Math.hypot(spend[0], spend[1]); if (l > SLC) { spend[0] *= SLC / l; spend[1] *= SLC / l; } slMov = true; slHard = false; emit("gust", { strength: +Math.hypot(jx, jy).toFixed(3) }); }
  const slOsc = (o, w, z0, b, dt, kick, vm) => { const x = sl[o], v = sl[o + 1], z = z0 + (1 - z0) * (1 - sm(Math.hypot(x, v / w) / b)); sl[o + 1] = clamp(v + dt * (-w * w * x - 2 * z * w * v) + kick, -vm, vm); sl[o] = x + dt * sl[o + 1]; };
  function slStep(h) {
    if (!slMov) return; const n = Math.max(1, Math.ceil(h / 0.004)), dt = h / n;
    for (let s = 0; s < n; s++) { const q = 1 - Math.exp(-dt / 0.035), jx = spend[0] * q, jy = spend[1] * q; spend[0] -= jx; spend[1] -= jy;
      const jl = Math.hypot(jx, jy), ja = Math.atan2(jy, jx), d = sl[0] - TAU * Math.round(sl[0] / TAU), m = 1 - sm(Math.abs(d) / 0.7), w = TAU * FG * (1 + 2 * m), z0 = slHard ? ZH : ZG, z = z0 + (1 - z0) * m, w0 = sl[1];
      sl[1] = clamp(w0 + dt * (-w * w * d - 2 * z * w * w0 - CQ * Math.abs(w0) * w0) + OM * jx, -OMC, OMC); sl[0] += dt * sl[1]; const dw = sl[1] - w0, nn = Math.round(sl[0] / TAU); if (nn !== slNc) { slNc = nn; slHard = true; }
      for (let i = 0; i < 8; i++) { const o = 2 + 12 * i, Pa = SPA[i], Ti = STI[i], Sq = SSQ[i], wu = TAU * Pa[0], wv = TAU * Pa[1], wa = TAU * Ti[0], ws = TAU * Sq[0], cs = Math.cos(Pa[3]), sn = Math.sin(Pa[3]);
        if (SLG[i][0]) { const wt = TAU * SLG[i][1], x = sl[o], v = sl[o + 1], zt = ZP + (1 - ZP) * (1 - sm(Math.hypot(x, v / wt) / 0.05)); sl[o + 1] = v + dt * (-wt * wt * x - 2 * zt * wt * v) - SLG[i][0] * dw; sl[o] = x + dt * sl[o + 1]; }
        const gu = Pa[2] * wu / 0.6, gv = Pa[2] * wv / 0.6, ga = Ti[1] * wa / 0.6, gs = Sq[1] * ws / 0.6;
        slOsc(o + 2, wu, ZP, 1.2, dt, gu * (jx * cs - jy * sn), 2 * gu + 1e-9); slOsc(o + 4, wv, ZP, 1.2, dt, gv * (jx * sn + jy * cs), 2 * gv + 1e-9);
        slOsc(o + 6, wa, ZP, 0.03, dt, ga * Ti[2] * jx, 2 * ga + 1e-9);
        slOsc(o + 8, ws, ZP, 0.02, dt, gs * jl * Math.cos(2 * (ja + Sq[2])), 2 * gs + 1e-9); slOsc(o + 10, ws, ZP, 0.02, dt, gs * jl * Math.sin(2 * (ja + Sq[2])), 2 * gs + 1e-9); } }
    let live = Math.abs(sl[0] - TAU * Math.round(sl[0] / TAU)) > 1.5e-3 || Math.abs(sl[1]) > 0.03 || Math.abs(spend[0]) + Math.abs(spend[1]) > 1e-4;
    if (!live) for (let o = 2; o < sl.length; o += 2) { const e = (o - 2) % 12 === 2 || (o - 2) % 12 === 4 ? 0.06 : 1.5e-3; if (Math.abs(sl[o]) > e || Math.abs(sl[o + 1]) > 20 * e) { live = true; break; } }
    if (!live) { sl.fill(0); spend[0] = spend[1] = 0; slMov = false; slNc = 0; slHard = false; }
  }

  function passOver(x0, y0, x1, y1, dtMs, type) {
    if (!S || S.reduced || !S.G0) return; const Gi = Minv(S.G0), a = Mp(Gi, x0, y0), b = Mp(Gi, x1, y1);
    const du = b[0] - a[0], dv = b[1] - a[1], dl = Math.hypot(du, dv); if (dl < 1e-3) return;
    const ex = du / dl, ey = dv / dl, t = clamp(-(a[0] * ex + a[1] * ey), 0, dl), cx = a[0] + ex * t, cy = a[1] + ey * t, dmin = Math.hypot(cx, cy);
    if (dmin > 70) return;
    const W = S.Z.icon, crossPx = dl * S.Z.unit, v = crossPx / W / (dtMs / 1000);
    let su = du, sv = dv; if (dl > 16) { su *= 16 / dl; sv *= 16 / dl; }
    for (let i = 0; i < 8; i++) { let dm = 1e9; for (const bl of S.blobsRest) { if (bl.part !== HP[i] && !(HP[i] === "lower" && bl.part === "line")) continue; const d = Math.hypot(b[0] - bl.x, b[1] - bl.y) - Math.min(bl.rx, bl.ry); if (d < dm) dm = d; }
      const w = Math.exp(-((Math.max(0, dm) / 12) ** 2)); if (w < 0.01) continue; stirPush(i, su, sv, w, b[0] - HV[i][0], b[1] - HV[i][1]); }
    if (v > SLV && dmin < 52) { const j = Math.min(1.5, (v / SLV - 1) * Math.min(1, crossPx / W)); slKick(j * ex, j * ey); }
    if (!S.stirT || S.now - S.stirT > 900) { S.stirT = S.now; emit("stir", { type, fast: v > SLV }); if (S.st === "follow" || S.st === "sleep") S.wantStir = true; }
  }


  function sliderStart(el, e) {
    const r = el.getBoundingClientRect(), cs = getComputedStyle(el), vert = /vertical/.test(cs.writingMode || "") || r.height > r.width * 1.6;
    S.sl = { el, id: e.pointerId, vert, rtl: (cs.direction === "rtl"), r, x: e.clientX, y: e.clientY, dir: 1, t0: performance.now(), last: performance.now(), lastPos: vert ? e.clientY : e.clientX, val: el.value };
    sliderTrack(e.clientX, e.clientY);

    let help = false; if (!S.reduced && !(S.st === "sleep" && !S.nap) && ["follow", "travel", "visit", "assist"].includes(S.st)) { const now = performance.now(); help = (!SLH.n && ENG >= 0.25) || (rnd() < TUNE.sliderChance * act() && now - SLH.t > TUNE.sliderEvery); SLH.n++; if (help) SLH.t = now; }
    emit("slider", { phase: "start", help });
    if (help) setAssist(); else S.glance = { x: S.sl.tx, y: S.sl.ty, until: performance.now() + 900 };
  }
  function thumbOf() {
    const s = S.sl, el = s.el, r = s.r;
    if (el.tagName === "INPUT" && el.type === "range") { const mn = +el.min || 0, mx = el.max === "" ? 100 : +el.max, v = +el.value, f = mx > mn ? (v - mn) / (mx - mn) : 0.5, th = 16;
      if (s.vert) return [r.left + r.width / 2, r.top + th / 2 + (s.rtl ? 1 - f : f) * (r.height - th)];
      return [r.left + th / 2 + (s.rtl ? 1 - f : f) * (r.width - th), r.top + r.height / 2]; }
    return [clamp(s.x, r.left - 20, r.right + 20), clamp(s.y, r.top - 20, r.bottom + 20)];
  }
  function sliderTrack(x, y) {
    const s = S.sl; if (!s) return; if (x != null) { s.x = x; s.y = y; }
    s.r = s.el.getBoundingClientRect(); const th = thumbOf(), pos = s.vert ? th[1] : th[0], d = pos - s.lastPos;
    if (Math.abs(d) > 1.5) { s.dir = d > 0 ? 1 : -1; s.lastPos = pos; s.last = performance.now(); }
    s.tx = th[0]; s.ty = th[1];
  }
  function sliderEnd() { const s = S.sl; if (!s) return; S.sl = null; emit("slider", { phase: "end" }); if (S.st === "assist") { want("slider-done", { react: true, force: true }); S.assistEnd = S.now + 1100; } }
  function sliderSpot() {
    const s = S.sl, Z = S.Z, Rb = 49 * Z.unit; if (!s) return null;
    if (s.vert) { const side = s.r.right + Rb + 16 < innerWidth - 4 ? 1 : -1; return [s.tx + side * (Rb + 14), s.ty - s.dir * Rb * 0.7, side]; }
    return [s.tx - s.dir * Rb * 0.95, s.ty - Rb - 10, -s.dir];
  }
  function setAssist() { const sp = sliderSpot(); if (!sp) return; travelTo(sp[0], sp[1], { ms: clamp(200 + Math.hypot(sp[0] - S.B.x, sp[1] - S.B.y) * 0.3, 220, 480), h: 30, then: "assist", track: () => { const q = sliderSpot(); return q ? [q[0], q[1]] : null; } }); want("slider", { react: true, force: true }); }
  function figSpot() {
    const f = S.figEl; if (!f) return null; const r = f.getBoundingClientRect(), Z = S.Z, Rb = 49 * Z.unit, px = S.figX, py = S.figY;
    if (innerWidth - r.right > 2.4 * Rb + 10) return [r.right + (innerWidth - r.right) / 2, clamp(py, Rb + 20, innerHeight - Rb - 20)];
    if (Z.small) return spotBeside(r, py);
    const sx = px + (px > innerWidth / 2 ? -1 : 1) * (Rb * 1.9 + 24), sy = py - Rb * 1.4 - 18;
    return [clamp(sx, Rb + 8, innerWidth - Rb - 8), clamp(sy < 40 ? py + Rb * 1.6 + 18 : sy, Rb + 8, innerHeight - Rb - 8)];
  }
  function maybeVisit(now) {
    if (!S.figEl || S.st !== "follow" || S.reduced) return;
    const dwell = now - S.figT, worked = S.figWork && now - S.figWork < 1200;
    if (!(dwell > 950 || worked)) return;
    if (S.figVisitT && now - S.figVisitT < TUNE.visitCooldown) return;
    if (S.figAsk === S.figEl && now - S.figAskT < 8000) return;
    S.figAsk = S.figEl; S.figAskT = now; S.figWork = 0;
    if (S.hidMode || held() || rnd() > TUNE.visitChance * act()) { S.glance = { x: S.figX, y: S.figY, until: now + 1300 }; return; }
    const sp = figSpot(); if (!sp) { S.glance = { x: S.figX, y: S.figY, until: now + 1300 }; return; } S.figVisitT = now; S.visit = { el: S.figEl, x: S.figX, y: S.figY, t0: now, morphAt: now + rr(900, 1600), morphed: false };
    travelTo(sp[0], sp[1], { then: "visit", h: 40 }); emit("figure", { phase: "visit", id: S.figEl.id || "" });
  }


  function readSafe() { const p = S.safeProbe; if (!p) return; const c = getComputedStyle(p); S.safe = { top: parseFloat(c.paddingTop) || 0, right: parseFloat(c.paddingRight) || 0, bottom: parseFloat(c.paddingBottom) || 0, left: parseFloat(c.paddingLeft) || 0 }; ctx.safe = S.safe; }
  function home() {
    const W = innerWidth, H = innerHeight, Z = S.Z, Rb = 49 * Z.unit, Rw = 60 * Z.unit, sf = S.safe, L = S.lay;
    const gap = W - sf.right - L.colR, hide = !!S.hidMode; let x, peek = false;
    if (gap >= 2 * Rw + 12 && !hide) x = L.colR + Math.min(gap / 2, Rw + 30);
    else { peek = true; const low = hide ? 0.34 : 0.42, show = S.emerge ? lerp(low, 0.78, S.emerge) : low; x = W - sf.right + Rw - show * 2 * Rw; }
    let y = H * (Z.small ? 0.7 : 0.64);
    const rt = S.readY; if (rt != null && Math.abs(y - rt) < Rb * 2.4) y = rt + Rb * 2.6;
    if (L.toc && x + Rw > L.toc.l - 6 && y + Rb > L.toc.t - 10) y = L.toc.t - Rb - 22;
    y += S.dodgeY; y = clamp(y, sf.top + Rb + 12, H - sf.bottom - 61.5 * Z.unit - 10);
    return { x, y, peek };
  }
  function dodge(px, py) { const Z = S.Z, Rb = 49 * Z.unit, H = innerHeight; const dir = py > S.B.y ? -1 : 1; let d = dir * Rb * 3.2; if (S.B.y + d < Rb * 2 || S.B.y + d > H - Rb * 2) d = -d; S.dodgeY = d; S.dodgeUntil = S.now + 1800; if (S.st === "follow") want("dodge", { react: true }); emit("dodge", {}); }
  function checkUnder() {
    if (!S.hit || S.st !== "follow") return; const h = S.hit.style.pointerEvents; S.hit.style.pointerEvents = "none"; let hitCtl = false;
    try { const Rb = 49 * S.Z.unit; for (const [dx, dy] of [[0, 0], [-Rb * 0.7, 0], [0, -Rb * 0.7], [0, Rb * 0.7]]) { const x = S.B.x + dx, y = S.B.y + dy; if (x < 0 || x >= innerWidth || y < 0 || y >= innerHeight) continue; const e = document.elementFromPoint(x, y); if (isCtl(e) || sliderOf(e)) { hitCtl = true; break; } } } catch (e) {}
    S.hit.style.pointerEvents = h; if (hitCtl) { S.dodgeY = (S.dodgeY || 0) + (S.B.y > innerHeight / 2 ? -1 : 1) * 49 * S.Z.unit * 2.2; S.dodgeUntil = S.now + 6000; }
  }


  function sprB(tx, ty, om, z, h) {
    const B = S.B, n = Math.max(1, Math.ceil(h * om / 0.25)), d = h / n;
    for (let k = 0; k < n; k++) { B.vx += d * (om * om * (tx - B.x) - 2 * z * om * B.vx); B.vy += d * (om * om * (ty - B.y) - 2 * z * om * B.vy); B.x += d * B.vx; B.y += d * B.vy; } }
  function spr2(a, tx, ty, om, z, h) {
    const n = Math.max(1, Math.ceil(h * om / 0.25)), d = h / n;
    for (let k = 0; k < n; k++) { a[2] += d * (om * om * (tx - a[0]) - 2 * z * om * a[2]); a[3] += d * (om * om * (ty - a[1]) - 2 * z * om * a[3]); a[0] += d * a[2]; a[1] += d * a[3]; } }
  function setSt(name, data) { const old = S.st; if (old === name) return; S.st = name; S.stT = S.now; S.stD = data || {};
    if (old === "float") { const Fl = S.flt; S.flt = null; ctx.float = null; emit("float", { phase: "end", why: Fl && Fl.phase === "hover" && Fl.kind === "home" && name === "follow" ? "home" : name }); }
    emit("state", { state: name, from: old }); }
  function travelTo(x, y, o) {
    o = o || {}; const B = S.B, dx = x - B.x, dy = y - B.y, d = Math.hypot(dx, dy), k = S.Z.travel;
    const D = o.ms || clamp(300 + d * 0.5 / Math.max(0.6, k), 320, 980);
    S.tr = { x0: B.x, y0: B.y, x1: x, y1: y, h: o.h != null ? o.h : clamp(d * 0.22, 12, 110) * k, t0: S.now, D, pre: o.pre != null ? o.pre : 110, then: o.then || "follow", track: o.track || null, dx: dx / (d || 1), dy: dy / (d || 1) };
    setSt("travel"); emit("travel", { x, y, ms: Math.round(D) });
  }
  function kickStrain(s, axis, vel) { const pq = sqpq(s, axis); S.sp[2] += pq[0] * (vel || 20); S.sp[3] += pq[1] * (vel || 20); }
  function impact(side, speed) {
    const now = S.now, B = S.B; ctx.impact.ms = 0; ctx.impact.side = side; ctx.impact.speed = speed; S.impT = now;
    const axis = side === "left" || side === "right" ? 0 : Math.PI / 2, amt = clamp(speed / 2600, 0.05, 0.55);
    kickStrain(amt, axis, 30); S.flare = Math.max(S.flare, clamp(speed / 1600, 0.2, 1.4));
    const nx = side === "left" ? -1 : side === "right" ? 1 : 0, ny = side === "top" ? -1 : side === "bottom" ? 1 : 0, kk = clamp(speed / 900, 0, 2.4) * S.Z.gentle;
    for (let i = 0; i < 8; i++) { const a = hash(i, Math.round(now)) * TAU, mag = (14 + 22 * hash(i, 3)) * kk; stirVel(i, nx * mag * 0.9 + Math.cos(a) * mag * 0.6, ny * mag * 0.9 + Math.sin(a) * mag * 0.6, (hash(i, 5) - 0.5) * 0.9 * kk); }
    if (side === "left" || side === "right") slKick(-nx * Math.min(1.2, speed / 2400), 0);
    S.dizzy = Math.min(2, S.dizzy + speed / 2200); S.hits.push(now); if (S.hard && speed >= TUNE.hardHit) S.hard.hit++;
    emit("impact", { side, speed: Math.round(speed) });
    if (speed > 520) { want("impact", { layer: "over", react: true, force: true }); fx("ring", { x: nx * 49 * S.Z.unit, y: ny * 49 * S.Z.unit, n: 1 }); fx("spark", { x: nx * 40 * S.Z.unit, y: ny * 40 * S.Z.unit, n: Math.round(clamp(speed / 300, 3, 9)), dir: Math.atan2(-ny, -nx), spread: 1.5 }); }
    else if (speed > 240) { want("bump", { react: true, force: true }); emit("bump", { side }); }
  }
  function goSleep(explicit) {
    if (!S || !S.on) return; S.nap = !explicit; const Z = S.Z, Rb = 49 * Z.unit, sf = S.safe;
    const x = sf.left + Rb + 14, y = innerHeight - sf.bottom - 61.5 * Z.unit - 12;
    S.sleepAt = !explicit && S.hidMode ? [S.B.x, S.B.y] : [x, y]; stopTag("slider"); S.visit = null;
    if (S.reduced) { S.B.x = x; S.B.y = y; setSt("sleep"); S.sleepSettle = S.now; } else if (!explicit && S.hidMode) { setSt("sleep"); S.sleepSettle = S.now; } else travelTo(x, y, { then: "sleep", h: 36 });
    want("sleep", { react: true, force: true }); emit("sleep", { explicit: !!explicit }); kick();
  }
  function wakeUp() { if (!S || S.st !== "sleep") return; S.nap = false; S.lastAct = S.now; setSt("follow"); want("wake", { react: true, force: true }); emit("wake", { from: "sleep" }); kick(); }

  function physics(now, dt) {
    const B = S.B, h = dt / 1000, Z = S.Z, W = innerWidth, H = innerHeight, sf = S.safe, Rw = 52 * Z.unit, Rf = 61.5 * Z.unit;
    const px = B.x, py = B.y; let kin = true;
    S.dodgeY = now > S.dodgeUntil ? S.dodgeY * Math.exp(-h * 2) : S.dodgeY;
    const hm = home(); S.home = hm;
    const st = S.st;

    if (st === "travel" && S.tr && (S.tr.then === "home" || S.tr.pop)) { const T = S.tr, u = clamp((now - T.t0 - T.pre) / Math.max(1, T.D - T.pre), 0, 1); S.holeK = T.pop ? 1 - sm(u / 0.8) : sm((u - 0.35) / 0.65); }
    else if (st !== "home") S.holeK = 0;
    if (S.reduced) {
      if (S.dock && st !== "home") { if (!S.dock.zoomed) arriveDock(true); const q = dockSpot(); if (q) { B.x = q[0]; B.y = q[1]; } if (st !== "dock" && st !== "press") setSt("dock"); }
      else if (st === "held" && S.grab) { B.x = clamp(S.ptr.x - S.grab.ox, 20, W - 20); B.y = clamp(S.ptr.y - S.grab.oy, 20, H - 20); }
      else if (st === "home") { if (now - (S.homing ? S.homing.fade || S.homing.t0 : now) > 320) { homeDone(); return; } }
      else { const c = S.calmAt, tx = c ? clamp(c[0], 49 * Z.unit, W - 49 * Z.unit) : sf.left + 49 * Z.unit + 14, ty = c ? clamp(c[1], 49 * Z.unit, H - Rf) : H - sf.bottom - Rf - 12; B.x = tx; B.y = ty; if (st !== "sleep" && st !== "calm" && st !== "press") setSt("calm"); }
      B.vx = B.vy = 0; B.rot = 0; B.w = 0; }
    else if (st === "dock") {
      const q = dockSpot(); if (q) { sprB(q[0], q[1], TAU * 2.6, 0.78, h); kin = false; } B.rot += (0 - B.rot) * (1 - Math.exp(-h * 6)); B.w = 0;
    } else if (st === "enter" || st === "follow") {
      if (st === "enter") setSt("follow");
      if (S.dock) { if (dockGo()) return; }
      const sc = S.scrOff; const tx = hm.x, ty = hm.y + sc[0], d = Math.hypot(tx - B.x, ty - B.y);
      const drift = now - (S.driftT || -1e9) < 7000 || !!S.hidMode;
      if (!drift && d > 150 * Z.travel && now - (S.tr ? S.tr.t0 + S.tr.D : 0) > 300) travelTo(hm.x, hm.y, { track: () => { const q = S.home; return [q.x, q.y]; } });
      else { sprB(tx, ty, drift ? TAU * 0.28 : TAU * (Z.small ? 0.8 : 1.0), drift ? 1 : 0.9, h); kin = false; }
      B.rot += (0 - B.rot) * (1 - Math.exp(-h * 6)); B.w = 0;
    } else if (st === "travel") {
      const T = S.tr; if (T.track) { const q = T.track(); if (q) { T.x1 = q[0]; T.y1 = q[1]; } }
      const tau = now - T.t0; if (tau < T.pre) { S.crouch = sm(tau / T.pre); }
      else { S.crouch = Math.max(0, 1 - (tau - T.pre) / 90); const u = clamp((tau - T.pre) / Math.max(1, T.D - T.pre), 0, 1), e = backInOut(u, 0.45), cx = (T.x0 + T.x1) / 2, cy = (T.y0 + T.y1) / 2 - T.h;
        const a = 1 - e; B.x = a * a * T.x0 + 2 * a * e * cx + e * e * T.x1; B.y = a * a * T.y0 + 2 * a * e * cy + e * e * T.y1;
        if (u >= 1) { S.crouch = 0; const then = T.then; S.tr.done = now; setSt(then === "follow" ? "follow" : then); if (then === "dock") arriveDock(false);
          if (then === "home") { kickStrain(-0.26, 0, 30); S.homing.inT = now; S.holeK = 1; }
          else { kickStrain(0.12, Math.atan2(T.dx, T.dy) + Math.PI / 2, 18); emit("arrive", { state: then }); want("arrive", { layer: "over", react: true }); }
          if (then === "sleep") S.sleepSettle = now; } }
      B.rot += (0 - B.rot) * (1 - Math.exp(-h * 6));
    } else if (st === "assist") {
      const q = sliderSpot(); if (q) { sprB(q[0], q[1], TAU * 3, 0.72, h); kin = false; }
      if (!S.sl && now > (S.assistEnd || 0)) { stopTag("slider"); setSt("follow"); }
    } else if (st === "visit") {
      const V = S.visit, sp = visitSpot();
      if (sp) { sprB(sp[0], sp[1], TAU * 1.4, 0.9, h); kin = false; }
      if (V && !V.arrived && V.present) { V.arrived = now; ctx.present = V.present; V.it = want(V.tag, { react: true, force: true }); V.mimicDone = V.it ? 0 : now; }
      if (V && !V.arrived) { V.arrived = now; if (V.mimic) { const d = clips.get(V.mimic); V.it = d ? startClip(d, { react: true }) : null; if (!V.it) V.mimicDone = now; } else want("figure", { react: true, force: true }); }
      if (V && !V.morphed && now > V.morphAt) { V.morphed = true; if (!want("morph", { react: true, force: true })) V.morphed = true; }
      const gone = !V || (V.present ? !!V.dlg && !V.dlg.open : V.mimic ? !sp : !S.figEl || S.figEl !== V.el);
      if (V && V.present && V.it && !V.mimicDone && !(S.active.includes(V.it) && V.it.out < 0)) V.mimicDone = now;
      if (V && V.mimic && V.it && !V.mimicDone && !(S.active.includes(V.it) && V.it.out < 0)) V.mimicDone = now;
      const over = V && (V.present ? (V.mimicDone && now - V.mimicDone > 450 && !(V.dlg && V.dlg.open)) || now - V.t0 > 120000 : V.mimic ? (V.mimicDone && now - V.mimicDone > 450) || now - V.t0 > 12000 : now - V.t0 > 6200);
      if (V && (over || (gone && now - (V.goneT || (V.goneT = now)) > (V.present ? 250 : V.mimic ? 600 : 1200)))) { if (V.it && V.it.out < 0) beginOut(V.it); S.visit = null; setSt("follow"); }
      else if (V && !gone) V.goneT = 0;
    } else if (st === "fixit") {
      const q = fixSpot(); if (q) { sprB(q[0], q[1], TAU * 2.2, 0.85, h); kin = false; } if (!S.fix) setSt("follow");
      B.rot += (0 - B.rot) * (1 - Math.exp(-h * 6));
    } else if (st === "sbar") {
      const q = sbarSpot(); if (q) { sprB(q[0], q[1], TAU * (S.sb2 && S.sb2.kind === "hide" ? 1.6 : 2.4), 0.85, h); kin = false; } if (!S.sb2) setSt("follow");
      B.rot += (0 - B.rot) * (1 - Math.exp(-h * 6));
    } else if (st === "float") {
      const Fl = S.flt; if (!Fl) setSt("follow");
      else if (Fl.phase === "hover") { const u = clamp((now - Fl.tp) / Fl.D, 0, 1), e = io(u), tg = Fl.to || [hm.x, hm.y + S.scrOff[0]], dx = tg[0] - Fl.x0, dy = tg[1] - Fl.y0, dl = Math.hypot(dx, dy) || 1;
        const cx = (Fl.x0 + tg[0]) / 2 - dy / dl * Fl.bow, cy = (Fl.y0 + tg[1]) / 2 + dx / dl * Fl.bow - Fl.lift, a = 1 - e;
        B.x = a * a * Fl.x0 + 2 * a * e * cx + e * e * tg[0]; B.y = a * a * Fl.y0 + 2 * a * e * cy + e * e * tg[1] + Fl.amp * 0.6 * Math.sin(TAU * Fl.f * (now - Fl.t0) / 1000 + Fl.ph) * Math.sin(Math.PI * u);
        B.rot += (0 - B.rot) * (1 - Math.exp(-h * 4));
        if (u >= 1) { B.x = tg[0]; B.y = tg[1]; B.vx = B.vy = 0; kin = false;
          if (Fl.kind === "home") setSt("follow"); else { Fl.phase = "stay"; Fl.ts = now; Fl.ax = B.x; Fl.ay = B.y; Fl.t0 = now; ctx.float.phase = "stay"; emit("float", { phase: "stay", x: Math.round(B.x), y: Math.round(B.y), ms: Math.round(Fl.stayMs) }); } } }
      else { kin = false; const age = (now - Fl.t0) / 1000, q = Fl.phase === "stay" ? 0.65 : 1, A = Fl.amp * q, w = TAU * Fl.f * age; let ox = 0, oy = A * Math.sin(w + Fl.ph);
        if (Fl.style === 1) ox = Fl.sw * q * Math.sin(0.5 * w + Fl.ph2);
        else if (Fl.style === 2) { ox = Fl.sw * q * Math.sin(0.5 * w + Fl.ph2); oy = A * Math.sin(w + Fl.ph) * 0.8; }
        else if (Fl.style === 3) { ox = Fl.sw * q * Math.cos(0.5 * w + Fl.ph2); oy = A * 0.8 * Math.sin(0.5 * w + Fl.ph2); }
        sprB(Fl.ax + ox, Fl.ay + oy, TAU * 1.5, 0.5, h); B.rot += (Fl.tilt * Math.sin(0.5 * w + Fl.ph2) - B.rot) * (1 - Math.exp(-h * 3));
        if (Fl.phase === "hang" && now - Fl.t0 > Fl.hang) floatDecide(now);
        else if (Fl.phase === "stay") { if (now - Fl.ts > Fl.stayMs || Math.abs(scrollY - Fl.sy0) > 1.2 * innerHeight) floatHover("home"); else if (now - (Fl.chk || 0) > 400) { Fl.chk = now; if (floatCovers(B.x, B.y)) floatAside(); } } }
      if (ctx.float) { ctx.float.x = B.x; ctx.float.y = B.y; ctx.float.ms = now - (S.flt ? S.flt.t0 : now); }
    } else if (st === "home") {
      const Hm = S.homing, r = holeRect(); if (!Hm) { homeDone(); return; }
      if (Hm.fade) { kin = false; B.vx = B.vy = 0; if (now - Hm.fade > 320) { homeDone(); return; } }
      else { if (r && holeIn(r)) { sprB(r.x + r.w / 2, r.y + r.h / 2, TAU * 4, 0.8, h); kin = false; } if (now - (Hm.inT || now) >= (r && holeIn(r) ? 240 : 0)) { homeDone(); return; } }
    } else if (st === "held") {
      const G = S.grab, om = TAU * 7, z = 0.5; let tx = S.ptr.x - G.ox, ty = S.ptr.y - G.oy; G.ox *= Math.exp(-h * 1.2); G.oy *= Math.exp(-h * 1.2);
      if (S.dock) { const r = dockRect(), q = dockSpot(); if (r && q) { const Rb = 49 * Z.unit, band = (d, m) => Math.abs(d) <= m ? d : Math.sign(d) * (m + Math.min(22, (Math.abs(d) - m) * 0.25)); tx = q[0] + band(tx - q[0], Math.max(4, r.width / 2 - Rb * 0.7)); ty = q[1] + band(ty - q[1], Math.max(4, r.height / 2 - Rb * 0.7)); } }
      sprB(tx, ty, om, z, h); kin = false;
      B.rot += (clamp(-B.vx * 0.0003, -0.5, 0.5) - B.rot) * (1 - Math.exp(-h * 8));
    } else if (st === "press") {
      pressStep(now, h); kin = false;
    } else if (st === "thrown" || st === "floor") {
      kin = false; const n = Math.max(1, Math.ceil(h / 0.008)), d = h / n, g0 = 2500 * (Z.small ? 0.85 : 1);
      for (let s = 0; s < n; s++) {
        const g = S.toss && st === "thrown" ? g0 * (Math.abs(B.vy) < TUNE.hangV ? TUNE.hangG : B.vy > 0 ? TUNE.fallG : 1) : g0;
        if (!B.ground) B.vy += g * d; B.vx *= Math.exp(-0.3 * d); B.vy *= Math.exp(-0.15 * d); B.x += B.vx * d; B.y += B.vy * d;
        if (B.ground) { B.vx *= Math.exp(-2.4 * d); B.w = B.vx / (49 * Z.unit); } else B.w *= Math.exp(-0.25 * d);
        B.rot += B.w * d;
        const L0 = sf.left + Rw, R0 = W - sf.right - Rw, T0 = sf.top + Rw, F0 = H - sf.bottom - Rf;
        if (B.x < L0) { B.x = L0; if (B.vx < 0) { const sp = -B.vx; B.vx = sp * 0.55; B.vy *= 0.9; B.w += B.vy * 0.004; if (st === "thrown") { impact("left", sp); if (maybeCling("left", sp)) return; } } }
        if (B.x > R0) { B.x = R0; if (B.vx > 0) { const sp = B.vx; B.vx = -sp * 0.55; B.vy *= 0.9; B.w -= B.vy * 0.004; if (st === "thrown") { impact("right", sp); if (maybeCling("right", sp)) return; } } }
        if (B.y < T0) { B.y = T0; if (B.vy < 0) { const sp = -B.vy; B.vy = sp * 0.5; B.vx *= 0.9; if (st === "thrown") impact("top", sp); } }
        if (B.y > F0) { B.y = F0; if (B.vy > 0) { const sp = B.vy; if (sp > 110) { B.vy = -sp * 0.42; B.vx *= 0.86; B.w = lerp(B.w, B.vx / (49 * Z.unit), 0.5); if (st === "thrown") { if (sp > 380) impact("bottom", sp); else kickStrain(clamp(sp / 2600, 0.03, 0.2), Math.PI / 2, 24); if (!S.landed) { S.landed = true; landEnd(); emit("land", { speed: Math.round(sp) }); want("land", { layer: "over", react: true, force: true }); fx("puff", { y: Rf, n: 4 }); } } } else { B.vy = 0; B.ground = true; if (st === "thrown" && !S.landed) { S.landed = true; landEnd(); } } } }
        if (S.toss && B.y < S.toss.top) S.toss.top = B.y;
      }

      if (st === "thrown") { const r = holeRect(); if (holeIn(r)) { const cx = r.x + r.w / 2, cy = r.y + r.h / 2, ex = B.x - px, ey = B.y - py, el = ex * ex + ey * ey, tq = el > 1e-6 ? clamp(((cx - px) * ex + (cy - py) * ey) / el, 0, 1) : 1, dmin = Math.hypot(px + ex * tq - cx, py + ey * tq - cy), sp = Math.hypot(B.vx, B.vy), inside = dmin < 0.5 * r.w;
        if (inside && !S.inHole && sp > TUNE.portalSpeed && now - (S.portalT || -1e9) > 600) { B.vx = -B.vx; B.vy = -B.vy; B.x = cx + B.vx / sp * 0.55 * r.w; B.y = cy + B.vy / sp * 0.55 * r.w; B.w = -B.w; S.portalT = now; S.flare = Math.max(S.flare, 1.3); kickStrain(0.3, Math.atan2(B.vx, B.vy), 30); fx("ring", { n: 1, size: 1.1, life: 420, color: "core1" }); emit("portal", { speed: Math.round(sp) }); want("portal", { layer: "over", react: true, force: true }); }
        S.inHole = inside; } else S.inHole = false; }
      if (B.ground && Math.abs(B.vx) < 30) { if (!S.restT) S.restT = now; } else S.restT = 0;
      if (st === "thrown" && (B.ground && S.restT && now - S.restT > 320 || now - S.stT > 6500)) toFloor(now);
    } else if (st === "cling") {
      kin = false; B.vx = 0; B.vy = 0; const C = S.cling; B.x = C.side === "left" ? sf.left + Rw - 4 : W - sf.right - Rw + 4; B.rot += (C.rot - B.rot) * (1 - Math.exp(-h * 10));
      if (now - S.stT > C.hold) { setSt("slide"); stopTag("cling"); want("slide", { react: true, force: true }); emit("slide", { side: C.side }); }
    } else if (st === "slide") {
      kin = false; const C = S.cling; B.vy = Math.min(190, B.vy + 260 * h); B.y += B.vy * h; B.x = C.side === "left" ? sf.left + Rw - 3 : W - sf.right - Rw + 3; B.x += Math.sin(now / 55) * 0.8;
      if (B.y > H - sf.bottom - Rf || now - S.stT > 1700) { stopTag("slide"); B.vx = C.side === "left" ? 90 : -90; B.ground = false; S.landed = false; setSt("thrown"); }
    } else if (st === "dizzy" || st === "recover") {
      kin = false; B.vx *= Math.exp(-h * 6); B.x += B.vx * h; const up = TAU * Math.round(B.rot / TAU); B.rot += (up - B.rot) * (1 - Math.exp(-h * (st === "recover" ? 7 : 1.5)));
      if (st === "dizzy" && now - S.stT > 1700) { stopTag("dizzy"); setSt("recover"); want("recover", { react: true, force: true }); emit("recover", {}); }
      else if (st === "recover" && now - S.stT > 820) { B.rot = up; S.dizzy = 0; B.ground = false; setSt("follow"); if (S.sulk) { S.sulk = 0; goHome("throws"); } else travelTo(S.home.x, S.home.y, { track: () => { const q = S.home; return [q.x, q.y]; }, h: 70 }); }
    } else if (st === "sleep") {
      const q = S.sleepAt || [B.x, B.y]; sprB(q[0], q[1], TAU * 1.2, 1, h); kin = false; B.rot += (0 - B.rot) * (1 - Math.exp(-h * 4));
    } else if (st === "calm") { kin = false; }
    if (kin) { B.vx = (B.x - px) / Math.max(1e-3, h); B.vy = (B.y - py) / Math.max(1e-3, h); }
    const k = 1 - Math.exp(-h / 0.05), ax = (B.vx - B.pvx) / Math.max(1e-3, h), ay = (B.vy - B.pvy) / Math.max(1e-3, h);
    B.ax += (clamp(ax, -30000, 30000) - B.ax) * k; B.ay += (clamp(ay, -30000, 30000) - B.ay) * k; B.pvx = B.vx; B.pvy = B.vy;
    if (!fin(B.x) || !fin(B.y)) { B.x = hm.x; B.y = hm.y; B.vx = B.vy = 0; setSt("follow"); }
  }
  function maybeCling(side, sp) { if (S.clung || sp < 520 || sp > 2800 || rnd() > TUNE.clingChance) return false; S.clung = true; S.cling = { side, hold: rr(480, 760), rot: side === "left" ? 0.25 : -0.25 }; S.B.w = 0; hardEnd(S.now); setSt("cling"); want("cling", { react: true, force: true }); emit("cling", { side }); return true; }
  function toFloor(now) {
    const B = S.B; B.ground = true; B.vx = 0; B.vy = 0; B.w = 0; S.restT = 0; hardEnd(now); if (!S.landed) { S.landed = true; landEnd(); }
    const dropped = S.dropAsk && now - S.dropAsk < 4000; S.dropAsk = 0;
    if (dropped) { S.dizzy = 0; setSt("recover"); if (!want("drop", { react: true, force: true })) want("recover", { react: true, force: true }); emit("recover", {}); return; }
    if (S.dizzy > 1 || S.hits.filter(t => now - t < 1800).length >= 3) { setSt("dizzy"); want("dizzy", { react: true, force: true }); emit("dizzy", {}); fx("star", { n: 3, y: -45 * S.Z.unit }); }
    else { setSt("recover"); want("recover", { react: true, force: true }); emit("recover", {}); }
  }


  function onPress(e) {
    if (!S || !S.on) return; if (S.pressId != null) return; activity();
    try { e.preventDefault(); } catch (er) {}
    try { S.hit.setPointerCapture(e.pointerId); } catch (er) {}
    const now = performance.now(), x = e.clientX, y = e.clientY;
    if (S.st === "sleep") { wakeUp(); }
    if (S.reduced) { S.pressId = e.pointerId; S.press = { x0: x, y0: y, x, y, t0: now, type: e.pointerType, phase: "calm", samples: [] }; S.flare = Math.max(S.flare, 0.5); emit("squish", { x, y }); return; }
    S.pressId = e.pointerId; S.press = { x0: x, y0: y, x, y, t0: now, type: e.pointerType, phase: "squish", bx: S.B.x, by: S.B.y, shove: now + 700, samples: [[now, x, y]] };
    S.ptr.x = x; S.ptr.y = y; S.ptr.type = e.pointerType || "mouse"; S.ptr.t = now; S.ptr.moved = now; if (e.pointerType === "touch") S.touch = true;
    if (S.st === "follow" || S.st === "travel" || S.st === "visit" || S.st === "assist" || S.st === "sleep" || S.st === "recover" || S.st === "dizzy" || S.st === "floor" || S.st === "thrown" || S.st === "cling" || S.st === "slide") { S.prevSt = S.st; }
    if (S.dock) dockTouch(); const caught = tryCatch(now); engage(caught ? 0.26 : 0.06); S.press.fromFloat = S.st === "float" && S.flt ? Object.assign({}, S.flt) : null;
    if (S.st === "fixit") fixEnd("gone"); if (S.sb2) S.sb2 = null; if (S.homing && S.st !== "home") S.homing = null;
    S.B.vx = S.B.vy = 0; S.tr = null; S.B.ground = false; setSt("press");
    const Gi = Minv(S.G0), b = Mp(Gi, x, y), d = Math.hypot(b[0], b[1]); S.press.nx = d > 14 ? b[0] / d : 0; S.press.ny = d > 14 ? b[1] / d : -1;
    const perp = Math.atan2(S.press.nx, S.press.ny) + Math.PI / 2;
    S.press.axis = perp;
    for (let i = 0; i < 8; i++) { const sp = SPREAD[HP[i]] || [0, 0], side = (sp[0] * Math.cos(perp) + sp[1] * Math.sin(perp)) >= 0 ? 1 : -1, mag = 10 + 8 * hash(i, 9); stirVel(i, Math.sin(perp) * side * mag, Math.cos(perp) * side * mag, (hash(i, 4) - 0.5) * 0.6); }
    S.flinch = 1; want("squish", { react: true, force: true }); emit("squish", { x, y });
    if (caught) { want("catch", { react: true, force: true }); if (S.caught && S.caught.nb) want("best", { layer: "over", react: true, force: true }); }
  }
  function onPressMove(e) {
    if (!S || e.pointerId !== S.pressId || !S.press) return; const P = S.press, now = performance.now(), x = e.clientX, y = e.clientY; P.x = x; P.y = y;
    S.ptr.x = x; S.ptr.y = y; S.ptr.t = now; S.ptr.moved = now; P.samples.push([now, x, y]); while (P.samples.length > 8) P.samples.shift();
    if (P.phase === "calm") { if (!S.dock && Math.hypot(x - P.x0, y - P.y0) > (P.type === "touch" ? TUNE.moveTapTouch : TUNE.moveTap)) { P.phase = "grab"; S.grab = { ox: P.x0 - S.B.x, oy: P.y0 - S.B.y };  setSt("held"); emit("grab", { x, y }); } return; }
    if (P.phase === "free" || P.phase === "grab") return;
    fidFeed(x, y, now, "press");
    const lim = P.type === "touch" ? TUNE.moveTapTouch : TUNE.moveTap;
    if (Math.hypot(x - P.x0, y - P.y0) > lim) {
      P.phase = "grab"; engage(0.15); S.grab = { ox: P.x0 - S.B.x, oy: P.y0 - S.B.y }; setSt("held");  stopTag("squish"); stopTag("push-off"); want("grab", { react: true, force: true }); emit("grab", { x, y }); }
  }
  function onPressUp(e, cancel) {
    if (!S || e.pointerId !== S.pressId) return; const P = S.press, now = performance.now(); S.pressId = null; S.press = null; try { S.hit.releasePointerCapture(e.pointerId); } catch (er) {}
    if (!P) return; const held = now - P.t0;
    if (P.phase === "calm") { if (held < TUNE.tapMs) { engage(0.12); want("boop", { react: true, force: true }); emit("boop", { x: P.x, y: P.y }); emit("poke", { x: P.x, y: P.y }); } return; }
    if (P.phase === "free") return;
    if (P.phase === "grab" && S.reduced) {
      if (overHole(P.x, P.y)) { goHome("drop"); return; } S.calmAt = [S.B.x, S.B.y]; setSt("calm"); emit("drop", {}); emit("release", { vx: 0, vy: 0, speed: 0 }); return; }
    if (P.phase === "grab" && S.dock) {
      stopTag("grab"); S.B.vx *= 0.2; S.B.vy *= 0.2; S.B.ground = false; S.toss = null; S.hard = null; setSt("dock"); kickStrain(0.16, P.axis || 0, 24); engage(0.04); dockTouch();
      emit("release", { vx: 0, vy: 0, speed: 0, dock: true }); return; }
    if (P.phase === "grab") {
      let vx = 0, vy = 0; let smp = P.samples.filter(s => now - s[0] < 90);
      if (smp.length === 1 && P.samples.length >= 2) { const n = P.samples.length, L = P.samples[n - 1], Q = P.samples[n - 2], gap = L[0] - Q[0]; if (gap > 0 && now - L[0] <= 1.25 * gap) smp = [Q, L]; }
      if (smp.length >= 2) { const a = smp[0], b = smp[smp.length - 1], dtt = Math.max(8, b[0] - a[0]) / 1000; vx = (b[1] - a[1]) / dtt; vy = (b[2] - a[2]) / dtt; }
      const sp = Math.hypot(vx, vy), cap = 4200 * (S.Z.small ? 0.8 : 1); if (sp > cap) { vx *= cap / sp; vy *= cap / sp; }
      stopTag("grab"); const B = S.B; B.ground = false; S.landed = false; S.clung = false; S.hits = []; S.dizzy *= 0.5;
      if (!cancel && sp < 900 && overHole(P.x, P.y)) { goHome("drop"); return; }
      if (cancel || Math.hypot(vx, vy) < TUNE.throwMin) { engage(0.04); S.toss = null; S.hard = null; const k = cancel ? "fall" : floatPick();
        if (k !== "fall") { floatStart(vx, vy, k); emit("release", { vx: Math.round(vx), vy: Math.round(vy), speed: Math.round(Math.hypot(vx, vy)) }); return; }
        B.vx = vx * 0.5; B.vy = vy * 0.5; B.w = 0; setSt("thrown"); emit("drop", {}); emit("release", { vx: Math.round(vx), vy: Math.round(vy), speed: Math.round(Math.hypot(vx, vy)) }); return; }
      B.vx = vx; B.vy = vy; B.w = clamp(vx / (49 * S.Z.unit) * 0.35 + (S.grab ? -S.grab.oy * vx + S.grab.ox * vy : 0) * 0.00002, -26, 26);
      ctx.flick.ms = 0; ctx.flick.speed = Math.round(Math.hypot(vx, vy)); S.flicks.push(now);
      const j = Math.min(1.5, (Math.abs(vx) / S.Z.icon / SLV - 1) * 0.9); if (j > 0) slKick(Math.sign(vx) * j, 0);
      S.hard = Math.hypot(vx, vy) >= TUNE.hardThrow * (S.Z.small ? 0.8 : 1) ? { t: now, hit: 0 } : null; engage(0.1);
      setSt("thrown"); want("throw", { react: true, force: true }); emit("flick", { vx: Math.round(vx), vy: Math.round(vy), speed: ctx.flick.speed }); emit("release", { vx: Math.round(vx), vy: Math.round(vy), speed: ctx.flick.speed });
      tossArm(vx, vy, false);
      return;
    }
    stopTag("squish"); stopTag("push-off");
    const back = S.dock ? "dock" : "follow"; S.prevSt = null; if (S.dock) dockTouch();
    if (P.fromFloat) { const Fl = Object.assign(P.fromFloat, { phase: "stay", ax: S.B.x, ay: S.B.y, t0: S.now, ts: S.now, sy0: scrollY, chk: 0 }); setSt("float"); S.flt = Fl; ctx.float = { phase: "stay", x: S.B.x, y: S.B.y, ms: 0, style: Fl.style }; emit("float", { phase: "stay", x: Math.round(S.B.x), y: Math.round(S.B.y), ms: Math.round(Fl.stayMs) }); }
    else setSt(back);
    const amt = P.phase === "push" ? 0.42 : 0.3; kickStrain(-amt, P.axis || 0, 36);
    for (let i = 0; i < 8; i++) stirVel(i, (hash(i, 21) - 0.5) * 20, (hash(i, 22) - 0.5) * 20 - 8, (hash(i, 23) - 0.5) * 0.5);
    if (held < TUNE.tapMs) { engage(0.12); want("boop", { react: true, force: true }); emit("boop", { x: P.x, y: P.y }); emit("poke", { x: P.x, y: P.y }); }
    else if (P.phase === "push") { engage(0.04); want("relief", { react: true, force: true }); emit("relief", { ms: Math.round(held) }); }
    else { engage(0.04); want("pop", { react: true, force: true }); emit("pop", { ms: Math.round(held) }); }
  }
  function pressStep(now, h) {
    const P = S.press, B = S.B; if (!P) { setSt("follow"); return; } const held = now - P.t0;
    if (P.phase === "squish" && held > TUNE.pushMs) { P.phase = "push"; engage(0.04); stopTag("squish"); want("push-off", { react: true, force: true }); emit("push", { ms: Math.round(held) }); }
    if (P.phase === "push" && held > TUNE.freeMs) {
      P.phase = "free"; try { S.hit.releasePointerCapture(S.pressId); } catch (er) {} S.pressId = null; S.press = null; stopTag("push-off");
      if (S.dock) { const q = dockSpot() || [B.x, B.y]; kickStrain(-0.3, P.axis || 0, 40); travelTo(q[0], q[1], { h: 30, ms: 420, pre: 60, then: "dock", track: () => dockSpot() }); want("wriggle-free", { react: true, force: true }); emit("free", { ms: Math.round(held), dock: true }); return; }
      const Rb = 49 * S.Z.unit, ax = -(P.nx || 0), ay = -(P.ny || -1), W = innerWidth, H = innerHeight;
      let dy = (Math.abs(ay) > 0.2 ? Math.sign(ay) : (B.y > H / 2 ? -1 : 1)) * Rb * 3.2; if (B.y + dy < Rb * 2 || B.y + dy > H - Rb * 2) dy = -dy;
      const tx = clamp(B.x + ax * Rb * 1.2, Rb + 8, W - Rb - 8), ty = clamp(B.y + dy, Rb + 8, H - Rb - 30); kickStrain(-0.3, P.axis || 0, 40);
      travelTo(tx, ty, { h: 46, ms: 520, pre: 60, then: "follow" }); S.dodgeY = (S.dodgeY || 0) + ty - S.home.y; S.dodgeUntil = now + 5000; want("wriggle-free", { react: true, force: true }); emit("free", { ms: Math.round(held) }); return;
    }
    const depth = P.phase === "squish" ? 0.3 * sm(held / 150) + 0.04 * sm((held - 150) / 350) : 0.34;
    S.pressDepth = depth; let tx = P.bx, ty = P.by;
    if (P.phase === "push") {
      const u = (held - TUNE.pushMs) / 1000, Rb = 49 * S.Z.unit, away = Rb * (0.18 + 0.1 * Math.sin(u * 3.1)), wig = Math.sin(u * 31) * Rb * 0.06;
      let shove = 0; if (now > P.shove) { P.shove = now + rr(520, 900); P.shoveT = now; } if (P.shoveT && now - P.shoveT < 200) shove = Math.sin(Math.PI * (now - P.shoveT) / 200) * Rb * 0.32;
      tx = P.bx - (P.nx || 0) * (away - shove) + (P.ny || -1) * wig; ty = P.by - (P.ny || -1) * (away - shove) - (P.nx || 0) * wig;
      if (S.rand2 === undefined || now > S.rand2) { S.rand2 = now + 90; for (let i = 0; i < 8; i++) stirVel(i, (hash(i, now | 0) - 0.5) * 9, (hash(i + 9, now | 0) - 0.5) * 9, (hash(i + 3, now | 0) - 0.5) * 0.3); }
    }
    sprB(tx, ty, TAU * 6, 0.6, h);
    B.rot += ((P.phase === "push" ? -(P.nx || 0) * 0.22 + Math.sin(now / 47) * 0.07 : 0) - B.rot) * (1 - Math.exp(-h * 10));
  }



  const visible = r => r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
  function sense(now, dt) {
    const L = S.lay, H = innerHeight, sy = scrollY, y0 = 0.4 * H, line = sy + y0, slow = Math.abs(S.scr.vy) < 900;

    const C = L.h2 || []; let k = -1; for (let i = 0; i < C.length; i++) { if (C[i].t <= line) k = i; else break; }
    if (S.chapK === undefined) S.chapK = k;
    else if (k !== S.chapK) { const down = k > S.chapK, c = down ? C[k] : C[S.chapK]; S.chapK = k; if (c) { emit("chapter", { id: c.id, index: c.index, title: c.title, dir: down ? "down" : "up" }); if (down) S.chapPend = { index: c.index, t: now }; } }
    const cur = k >= 0 ? C[k] : null; if (!cur) ctx.chapter = null; else if (!ctx.chapter || ctx.chapter.id !== cur.id) ctx.chapter = { id: cur.id, index: cur.index };

    const docH = L.docH || document.documentElement.scrollHeight;
    if (sy + H >= docH - 8) { if (!S.ended) { S.ended = true; emit("end", {}); } } else if (S.ended && sy + H < docH - 1.5 * H) S.ended = false;

    let zt = null, bd = 1e9; for (const x of L.texts || []) { const t = x.t - sy, b = x.b - sy; if (b < y0 - 40 || t > y0 + 40) continue; const d = Math.abs((t + b) / 2 - y0); if (d < bd) { bd = d; zt = x; } }
    let zf = null; for (const f of L.figs) { if (!f.id) continue; if (f.t - sy <= y0 + 60 && f.b - sy >= y0 - 60) { zf = f; break; } }
    const Zf = S.zf; if (zf) { if (!Zf.f || Zf.f.el !== zf.el) { Zf.f = zf; Zf.ms = 0; Zf.fired = false; } if (slow) Zf.ms += dt; Zf.gone = 0; const inner = zt && zf.el.contains(zt.el) && zt.t - sy <= y0 && zt.b - sy >= y0 && !(S.zt.x && S.zt.x.el === zt.el && S.zt.fired);
      if (!Zf.fired && Zf.ms >= TUNE.readMs && !inner) { Zf.fired = true; if (seen(zf.el)) figureRead(zf, Zf.ms, "read"); } }
    else if (Zf.f) { Zf.gone += dt; if (Zf.gone > 2000) { Zf.f = null; Zf.ms = 0; Zf.fired = false; } }
    if (S.figEl && !S.touch && S.ptr.fig === S.figEl && now - S.figT >= TUNE.restMs && S.figRestT !== S.figT) { S.figRestT = S.figT; const f = L.figs.find(q => q.el === S.figEl);
      if (f && f.id && now - (S.readOf.get(f.el) || -1e9) > 20000) { S.readOf.set(f.el, now); figureRead(f, now - S.figT, "pointer"); } }

    const Zt = S.zt; if (zt) { if (!Zt.x || Zt.x.el !== zt.el) { Zt.x = zt; Zt.ms = 0; Zt.fired = false; } if (slow) Zt.ms += dt; Zt.gone = 0; if (!Zt.fired && Zt.ms >= TUNE.readMs) { Zt.fired = true; if (seen(zt.el)) textRead(zt, Zt.ms, "read"); } }
    else if (Zt.x) { Zt.gone += dt; if (Zt.gone > 2000) { Zt.x = null; Zt.ms = 0; Zt.fired = false; } }
    if (S.txEl && !S.touch && now - S.txT >= TUNE.restMs && S.txRestT !== S.txT) { S.txRestT = S.txT; const x = (L.texts || []).find(q => q.el === S.txEl);
      if (x && now - (S.readOf.get(x.el) || -1e9) > 20000) { S.readOf.set(x.el, now); textRead(x, now - S.txT, "pointer"); } }
    fixTry(now);
  }
  function seen(el) {
    const r = el.getBoundingClientRect(), t = Math.max(0, r.top), b = Math.min(innerHeight, r.bottom), l = Math.max(0, r.left), rt = Math.min(innerWidth, r.right); if (b - t < 8 || rt - l < 8) return false;
    const pe = S.hit ? S.hit.style.pointerEvents : ""; if (S.hit) S.hit.style.pointerEvents = "none"; let ok = false;
    try { for (const [fx, fy] of [[0.5, 0.5], [0.25, 0.3], [0.75, 0.7], [0.5, 0.15], [0.5, 0.85]]) { const e = document.elementFromPoint(l + (rt - l) * fx, t + (b - t) * fy); if (e && (e === el || el.contains(e))) { ok = true; break; } } } catch (er) { ok = false; }
    if (S.hit) S.hit.style.pointerEvents = pe; return ok; }
  function figureRead(f, ms, how) { const r = f.el.getBoundingClientRect(); emit("figure-read", { id: f.id, ms: Math.round(ms), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), how }); maybeMimic("figure", f, r, how); }
  function textRead(x, ms, how) { const r = x.el.getBoundingClientRect(); emit("text-read", { kind: x.kind, id: x.id, ms: Math.round(ms), x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), how }); maybeMimic("text", x, r, how); }
  const boxGap = (x, y, r) => { const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0, dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0; return Math.hypot(dx, dy); };
  function spotBeside(r, py) {
    const u = S.Z.unit, Rb = 49 * u, reach = Math.max(Rb + 8, 2.3 * 45 * u + 6), W = innerWidth, H = innerHeight, sf = S.safe, toc = S.lay.toc;
    const cy = clamp(py != null ? py : (Math.max(r.top, 0) + Math.min(r.bottom, H)) / 2, Rb + 20, H - Rb - 20), cx = clamp(r.right - Rb, Rb + 8, W - Rb - 8);
    const free = (x, y) => x - Rb >= 2 && x + Rb <= W - sf.right - 2 && y - Rb >= sf.top + 6 && y + Rb <= H - sf.bottom - 6 && boxGap(x, y, r) >= reach && !(toc && boxGap(x, y, { left: toc.l, top: toc.t, right: toc.r, bottom: toc.b }) < Rb + 8);
    const L = [[r.right + Math.max(reach, Math.min((W - r.right) / 2, Rb + 34)), cy], [r.left - Math.max(reach, Math.min(r.left / 2, Rb + 34)), cy], [cx, r.bottom + reach], [cx, r.top - reach]];
    for (const q of L) if (free(q[0], q[1])) return q;
    return null;
  }
  function maybeMimic(type, it, r, how) {
    if (!S || S.st !== "follow" || S.reduced || S.fix || S.sb2 || held()) return false; const now = S.now; if (now - (S.mimicT || -1e9) < TUNE.mimicCooldown) return false;
    const key = type === "figure" ? it.id : it.kind, pred = type === "figure" ? d => d.figs.includes(key) : d => d.texts.includes(key);
    const keepF = ctx.figure, keepT = ctx.text;
    if (type === "figure") ctx.figure = { x: r.right - 40, y: 0.4 * innerHeight, left: r.left, top: r.top, right: r.right, bottom: r.bottom, w: r.width, h: r.height, id: it.id, visit: false, mimic: "", ms: 0 }; else ctx.text = { kind: it.kind, id: it.id, x: r.left, y: r.top, w: r.width, h: r.height };
    const d = want(null, { pred, react: true, fresh: true, dry: true }); ctx.figure = keepF; ctx.text = keepT; if (!d) return false;
    const pt = [clamp(r.right - 40, r.left + 10, innerWidth - 10), clamp(0.4 * innerHeight, Math.max(r.top, 0) + 20, Math.min(r.bottom, innerHeight) - 20)];
    if (S.hidMode || rnd() > (key === "figM" ? TUNE.mimicChanceM : TUNE.mimicChance) * ans()) { S.glance = { x: pt[0], y: pt[1], until: now + 1300 }; return false; }
    S.mimicT = now; S.visit = { el: it.el, x: pt[0], y: pt[1], t0: now, morphAt: Infinity, morphed: true, mimic: d.name, type, kind: type === "text" ? it.kind : null, id: type === "figure" ? it.id : it.id };
    const sp = visitSpot(); if (!sp) { S.visit = null; S.glance = { x: pt[0], y: pt[1], until: now + 1300 }; return false; }
    travelTo(sp[0], sp[1], { then: "visit", h: 40, track: () => visitSpot() }); emit("figure", { phase: "visit", id: S.visit.id, mimic: d.name, type }); return true;
  }
  function visitSpot() {
    const V = S.visit; if (!V) return null; if (V.present) return presentSpot(V); if (!V.mimic) return S.figEl === V.el ? figSpot() : null;
    const r = V.el.getBoundingClientRect(); if (!visible(r)) return null; return spotBeside(r, V.type === "figure" ? clamp(0.4 * innerHeight, r.top + 30, r.bottom - 30) : null);
  }



  function dockRect() { const D = S && S.dock; if (!D) return null; if (D.el) { if (!D.el.isConnected) return null; const r = D.el.getBoundingClientRect(); return r.width > 8 && r.height > 8 ? r : null; }
    const b = D.box; return b ? { left: b.x, top: b.y, right: b.x + b.w, bottom: b.y + b.h, width: b.w, height: b.h } : null; }
  function dockSpot() { const r = dockRect(); return r ? [(r.left + r.right) / 2, r.top + r.height * 0.57] : null; }
  function dockZ(r) { const base = sizeClass(), icon = Math.round(clamp(Math.min(r.width, r.height) * TUNE.dockFill, 40, 240)); return Object.assign({}, base, { icon, unit: icon / 128, CS: Math.round(icon * 1.85), hitR: Math.max(22, Math.round(icon * 0.42)), dprMax: 3 }); }
  function setZoomZ(Z) { const old = S.Z.icon; S.Z = Z; buildCanvas(); S.zoom = S.reduced ? null : { k0: old / Z.icon, t0: S.now, D: 360 }; ctx.size.unit = Z.unit; }
  function dockLayer(on) {
    const lay = S && S.lay0; if (!lay) return; const D = S.dock;
    if (on && D && D.dlg && D.dlg.open) { if (lay.parentNode !== D.dlg) { let tf = "none"; try { tf = getComputedStyle(D.dlg).transform; } catch (e) {} if (tf && tf !== "none") return; if (S.top) topLeave(); D.dlg.appendChild(lay); } }
    else if (lay.parentNode !== document.body) document.body.appendChild(lay);
  }
  function dockTouch() { const D = S && S.dock; if (!D) return; D.lastInt = S.now; D.boredAt = rr(TUNE.dockBoredMin, TUNE.dockBoredMax); }
  function dockGo() { const q = dockSpot(); if (!q || S.reduced) return false; travelTo(q[0], q[1], { then: "dock", h: 34, track: () => dockSpot() }); return true; }
  function arriveDock(instant) {
    const D = S.dock; if (!D) return; const r = dockRect(); if (!r) { undock("gone"); return; }
    if (!D.zoomed) { D.zoomed = true; setZoomZ(dockZ(r)); }
    if (instant) { const q = dockSpot(); S.B.x = q[0]; S.B.y = q[1]; S.B.vx = S.B.vy = 0; }
    setSt("dock"); D.inT = S.now; dockTouch(); D.nextIdle = S.now + rr(TUNE.dockIdleMin * 0.85, TUNE.dockIdleMax * 0.7); emit("dock", { phase: "in", key: D.key == null ? null : D.key, icon: S.Z.icon });
    if (!S.reduced) dockMood("happy");
  }
  function dockMood(m) { const D = S.dock; if (!D) return null; D.mood = m; D.moodT = S.now; if (ctx.dock) ctx.dock.mood = m; emit("dock", { phase: "mood", mood: m });
    return want("dock-" + m, { react: true, force: true }) || want("dock-" + m + "-fb", { react: true, force: true }); }
  function dockTick(now) {
    const D = S.dock; if (!D) return;
    if (D.dlg && !D.dlg.open) { undock("close"); return; }
    const r = dockRect(); if (!r) { if (!D.goneT) D.goneT = now; else if (now - D.goneT > 250) { undock("gone"); return; } } else D.goneT = 0;
    if (D.dlg && S.lay0 && S.lay0.parentNode !== D.dlg) dockLayer(true);
    if (r) ctx.dock = { mood: D.mood, x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), ms: Math.round(now - D.t0), idleMs: Math.round(now - D.lastInt), tile: D.tile ? D.tile.getAttribute("data-key") || "" : "" };
    const Pt = S.ptr; if (D.tiles && Pt.t > 0 && now - Pt.moved < 1500) { let t = null; try { const e = document.elementFromPoint(Pt.x, Pt.y); t = e && e.closest ? e.closest(D.tiles) : null; } catch (er) {} if (t !== D.tile) { D.tile = t; D.tileT = now; if (t) dockTouch(); } }
    if (S.st !== "dock" || S.reduced) return;
    const body = anyIn("body");
    if (D.happyAt && now >= D.happyAt && !body) { D.happyAt = 0; dockMood("happy"); D.nextIdle = now + rr(TUNE.dockIdleMin, TUNE.dockIdleMax); return; }
    const near = Pt.t > 0 && now - Pt.moved < 1200 && !S.press && Math.hypot(Pt.x - S.B.x, Pt.y - S.B.y) < 49 * S.Z.unit * 2.4;
    if (near && now - (D.curT || -1e9) > TUNE.dockCurious && !body) { D.curT = now; dockTouch(); dockMood("curious"); D.nextIdle = now + rr(TUNE.dockIdleMin, TUNE.dockIdleMax); return; }
    if (now - D.lastInt > D.boredAt && !body) { D.lastInt = now; D.boredAt = rr(TUNE.dockBoredMin, TUNE.dockBoredMax); dockMood("bored"); D.nextIdle = now + rr(TUNE.dockIdleMin, TUNE.dockIdleMax); return; }
    if (now >= D.nextIdle && !body) { D.nextIdle = now + rr(TUNE.dockIdleMin, TUNE.dockIdleMax); dockMood("idle"); }
  }
  function dock(box, opts) {
    opts = opts || {}; const el = box && box.nodeType === 1 ? box : null;
    const b = !el && box && fin(+box.x) && fin(+box.y) && +box.w > 8 && +box.h > 8 ? { x: +box.x, y: +box.y, w: +box.w, h: +box.h } : null; if (!el && !b) return false;
    if (S && S.dock) { S.dock.el = el; S.dock.box = b; S.dock.key = opts.key; if (typeof opts.tiles === "string") S.dock.tiles = opts.tiles; if (S.dock.zoomed && dockRect()) setZoomZ(dockZ(dockRect())); return true; }
    let wasOff = false; if (!S || !S.on || S.homing || S.st === "home") { wasOff = !S || !S.on || !!S.homing; if (!start("pet", { from: "menu" }) || !S) return false; }
    const dlg = (el && el.closest && el.closest("dialog[open]")) || modalOpen(), now = S.now;
    if (S.hidMode || ENG < 0.45) engage(Math.max(0.1, 0.45 - ENG)); else engage(0.04); activity();
    S.dock = { el, box: b, dlg, tiles: typeof opts.tiles === "string" ? opts.tiles : ".gsm-t", key: opts.key, wasOff, t0: now, mood: "in", moodT: now, lastInt: now, boredAt: rr(TUNE.dockBoredMin, TUNE.dockBoredMax), nextIdle: now + 1e9, curT: -1e9, happyAt: 0, tile: null, tileT: 0, look: null, lookT: 0, zoomed: false, goneT: 0, mo: null };
    if (dlg) { try { const D = S.dock; D.mo = new MutationObserver(() => { if (S && S.dock === D && !dlg.open) undock("close"); }); D.mo.observe(dlg, { attributes: true, attributeFilter: ["open"] }); } catch (e) {} }
    fixEnd("gone"); S.sb2 = null; stopTag("slider"); S.toss = null; if (S.visit) { if (S.visit.it && S.visit.it.out < 0) beginOut(S.visit.it); S.visit = null; } if (S.st === "sleep") wakeUp();
    dockLayer(true); emit("dock", { phase: "start", key: opts.key == null ? null : opts.key, from: wasOff ? "hole" : "page" });
    if (S.reduced) { arriveDock(true); return true; }
    if (!["press", "held", "thrown", "cling", "slide", "dizzy", "recover", "floor", "home", "enter"].includes(S.st) && !(S.st === "travel" && S.tr && S.tr.pop)) { S.tr = null; setSt("follow"); dockGo(); }
    return true;
  }
  function undock(why) {
    if (!S || !S.dock) return false; const D = S.dock; S.dock = null; ctx.dock = null; try { if (D.mo) D.mo.disconnect(); } catch (e) {}
    dockLayer(false); if (D.zoomed) setZoomZ(sizeClass());
    if (S.pressId != null) { try { S.hit.releasePointerCapture(S.pressId); } catch (e) {} S.pressId = null; S.press = null; }
    emit("dock", { phase: "out", why: why || "undock" });
    if (D.wasOff && why !== "home") { goHome("menu"); return true; }
    if (["dock", "press", "held", "calm"].includes(S.st) || (S.st === "travel" && S.tr && S.tr.then === "dock")) { S.tr = null; setSt(S.reduced ? "calm" : "follow"); }
    return true;
  }



  const modalOpen = () => { try { const d = document.querySelector("dialog[open]"); return d && d.matches(":modal") ? d : null; } catch (e) { return null; } };
  function presentBox(V) { const d = V.dlg && V.dlg.open ? V.dlg : null; if (d) { const r = d.getBoundingClientRect(); if (r.width && r.height) return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height }; }
    const b = V.box; return b ? { left: b.x, top: b.y, right: b.x + b.w, bottom: b.y + b.h, width: b.w, height: b.h } : null; }
  function presentSpot(V) {
    const u = S.Z.unit, Rb = 49 * u, g = Rb + 10, W = innerWidth, H = innerHeight, sf = S.safe, r = presentBox(V), mid = [W / 2, H / 2];
    if (!r || r.width * r.height > 0.92 * W * H) { V.mid = true; return mid; }
    const cy = clamp((Math.max(r.top, 0) + Math.min(r.bottom, H)) / 2, Rb + 20, H - Rb - 20), cx = clamp(r.right - Rb, Rb + 8, W - Rb - 8);
    const free = (x, y) => x - Rb >= 2 && x + Rb <= W - sf.right - 2 && y - Rb >= sf.top + 6 && y + Rb <= H - sf.bottom - 6 && boxGap(x, y, r) >= g;
    const L = [[r.right + Math.max(g, Math.min((W - r.right) / 2, Rb + 34)), cy], [r.left - Math.max(g, Math.min(r.left / 2, Rb + 34)), cy], [cx, r.bottom + g], [cx, r.top - g]];
    for (const q of L) if (free(q[0], q[1])) { V.mid = false; return q; }
    V.mid = true; return mid;
  }
  function present(box, opts) {
    if (!S || !S.on) return false; opts = Object.assign({}, opts || {}); const tag = typeof opts.tag === "string" && opts.tag ? opts.tag : "present";
    if (S.dock) {
      engage(0.1); activity(); dockTouch(); ctx.present = opts; emit("present", { tag, slot: opts.slot || null, id: opts.id == null ? null : opts.id, on: opts.on !== false, dock: true });
      if (S.reduced) { S.flare = Math.max(S.flare, 0.65); return false; }
      const it = ["dock", "press"].includes(S.st) ? want(tag, { react: true, force: true }) : null; S.dock.happyAt = S.now + (it ? Math.max(200, it.d.dur - 250) : 120); return false; }
    const b = box && fin(+box.x) && fin(+box.y) && +box.w > 0 && +box.h > 0 ? { x: +box.x, y: +box.y, w: +box.w, h: +box.h } : null;
    if (S.hidMode || ENG < 0.45) engage(Math.max(0.1, 0.45 - ENG)); else engage(0.1); activity();
    ctx.present = opts; emit("present", { tag, slot: opts.slot || null, id: opts.id == null ? null : opts.id, on: opts.on !== false });
    const st = S.st, busy = ["press", "held", "thrown", "home"].includes(st);
    const at = b ? [b.x + b.w / 2, b.y + b.h / 2] : null;
    if (busy || S.reduced || held()) { if (!busy) want(tag, { react: true, force: true }); if (at) S.override = { x: at[0], y: at[1], until: S.now + 1800 }; return false; }
    if (st === "sleep") wakeUp();
    if (S.visit && S.visit.it && S.visit.it.out < 0 && !S.visit.present) beginOut(S.visit.it); S.tr = null; fixEnd("present"); S.sb2 = null; stopTag("slider");
    const now = S.now, dlg = modalOpen();
    S.visit = { present: opts, tag, box: b, dlg, el: dlg, x: at ? at[0] : innerWidth / 2, y: at ? at[1] : innerHeight / 2, t0: now, morphAt: Infinity, morphed: true, mimic: "", type: "present", id: opts.id };
    const sp = visitSpot(); setSt("follow"); travelTo(sp[0], sp[1], { then: "visit", h: 40, track: () => visitSpot() }); emit("figure", { phase: "present", tag }); return true;
  }
  function topLeave() {
    const lay = S && S.lay0; if (!lay || !S.top) return; try { lay.hidePopover(); } catch (e) {} lay.removeAttribute("popover");
    ["margin", "border", "padding", "background", "width", "height", "color", "inset", "clipPath"].forEach(k => { lay.style[k] = ""; }); S.hit.style.pointerEvents = S.top.pe || ""; S.top = null; emit("present-layer", { top: false }); }
  function topTick() {
    const lay = S.lay0; if (!lay) return; const V = S.visit, d = V && V.present && S.st !== "home" && !S.dock ? modalOpen() : null, can = typeof lay.showPopover === "function";
    if (d && can && !S.top) { try { lay.setAttribute("popover", "manual"); Object.assign(lay.style, { margin: "0", border: "0", padding: "0", background: "transparent", width: "auto", height: "auto", color: "inherit", inset: "0" }); lay.showPopover(); S.top = { pe: S.hit.style.pointerEvents }; S.hit.style.pointerEvents = "none"; emit("present-layer", { top: true }); } catch (e) { S.top = null; lay.removeAttribute("popover"); } }
    else if (!d && S.top) topLeave();
    if (S.top && d) { const r = d.getBoundingClientRect(), W = innerWidth, H = innerHeight, k = v => Math.round(v * 10) / 10;
      lay.style.clipPath = V.mid ? "" : "path(evenodd, \"M0 0H" + W + "V" + H + "H0Z M" + k(r.left) + " " + k(r.top) + "H" + k(r.right) + "V" + k(r.bottom) + "H" + k(r.left) + "Z\")"; }
  }



  const bandOf = sp => sp >= TUNE.band4 ? 4 : sp >= TUNE.band3 ? 3 : sp >= TUNE.band2 ? 2 : sp >= TUNE.band1 ? 1 : 0;
  function scrollBands(now) {
    const v = S.scr.vy, sp = Math.abs(v), b = bandOf(sp), Q = S.sb;
    if (!Q) { if (b >= 1) S.sb = { band: b, peak: sp, dir: v > 0 ? "down" : "up", up: now, low: 0, told: false }; }
    else { if (b > Q.band) { Q.band = b; Q.up = now; } if (sp > Q.peak) { Q.peak = sp; Q.dir = v > 0 ? "down" : "up"; }
      if (!Q.told && (Q.band >= 4 || now - Q.up > 180)) { Q.told = true; scrollFast(Q, now); }
      if (sp < TUNE.band1 * 0.6) { if (!Q.low) Q.low = now; else if (now - Q.low > 160) { if (!Q.told) scrollFast(Q, now); S.sb = null; } } else Q.low = 0; }
    if (ctx.scrollBand && now > S.sbUntil) ctx.scrollBand = null;
  }
  function scrollFast(Q, now) {
    if (S.st === "visit" && S.visit && Q.band >= 1) { const V = S.visit; if (V.it && V.it.out < 0) beginOut(V.it); S.visit = null; setSt("follow"); }
    const st = S.st; ctx.scrollBand = { band: Q.band, dir: Q.dir }; S.sbUntil = now + 1500;
    emit("scroll-fast", { band: Q.band, dir: Q.dir, speed: Math.round(Q.peak) });
    if ((st === "follow" || st === "travel") && !S.sb2 && !S.hidMode && rnd() < ans() && now - (S.scrClipT || -1e9) > TUNE.scrollEvery) {
      const it = want(null, { pred: d => d.bands.includes(Q.band), react: true, force: true }) || (Q.band >= 2 ? want("scroll", { react: true }) : null); if (it) S.scrClipT = now; }
  }



  function fidFeed(x, y, now, type) {
    if (!S || S.reduced || !S.on) return; const st = S.st; if (!(st === "follow" || st === "press" || st === "visit" || st === "fixit" || st === "sbar" || st === "travel")) return;
    const Rb = 49 * S.Z.unit, Q = S.fq, rx = x - S.B.x, ry = y - S.B.y, d = Math.hypot(rx, ry);
    if (d > Rb * 2.6 || Q.px == null || now - Q.pt > 360) { Q.px = d > Rb * 2.6 ? null : x; Q.py = y; Q.pt = now; Q.ax = Q.ay = 0; Q.sx = Q.sy = 0; Q.tx = Q.ty = now; return; }
    const dx = x - Q.px, dy = y - Q.py; Q.px = x; Q.py = y; Q.pt = now; if (Math.abs(dx) + Math.abs(dy) < 1.2) return;
    const need = type === "press" ? 5 : 10;
    for (let a = 0; a < 2; a++) { const v = a ? dy : dx, sg = v > 0 ? 1 : v < 0 ? -1 : 0; if (!sg) continue; const kS = a ? "sy" : "sx", kA = a ? "ay" : "ax", kT = a ? "ty" : "tx";
      if (Q[kS] && sg !== Q[kS]) { const trav = Math.abs(Q[kA]); if (trav >= need) fidRev(now, trav, trav / Math.max(0.03, (now - Q[kT]) / 1000), a, sg, rx, ry); Q[kA] = 0; Q[kT] = now; }
      Q[kS] = sg; Q[kA] += v; }
  }
  function fidRev(now, trav, speed, axis, sg, rx, ry) {
    const Q = S.fq; Q.rev.push([now, trav, speed]); while (Q.rev.length && now - Q.rev[0][0] > 1500) Q.rev.shift();
    const rate = +(Q.rev.length / 1.5).toFixed(2), amp = Math.round(Q.rev.reduce((a, q) => a + q[1], 0) / Q.rev.length / 2), F0 = S.fid;
    if (!F0 && Q.rev.length >= 3) { engage(0.15); S.fid = { t0: now, last: now, n: 0, peak: 0 }; ctx.fidget = { phase: "start", rate, amplitude: amp, spin: 0 }; emit("fidget", { phase: "start", rate, amplitude: amp }); want("fidget", { react: true }); }
    if (!S.fid) return; const Fd = S.fid; Fd.last = now; Fd.n++; Fd.rate = rate; Fd.amp = amp; Fd.peak = Math.max(Fd.peak, speed);
    if (F0) { engage(0.02); const first = ctx.fidget.phase !== "swing"; ctx.fidget.phase = "swing"; ctx.fidget.rate = rate; ctx.fidget.amplitude = amp; emit("fidget", { phase: "swing", rate, amplitude: amp }); if (first) want("fidget", { react: true }); }
    const k = clamp(speed / 600, 0.35, 2.2) * S.Z.gentle, ux = axis ? 0 : sg, uy = axis ? sg : 0;
    for (let i = 0; i < 8; i++) stirVel(i, ux * (9 + 9 * hash(i, 41)) * k, uy * (9 + 9 * hash(i, 42)) * k, (hash(i, 43) - 0.5) * 0.5 * k);
    if (!axis) slKick(sg * Math.min(0.55, 0.12 * k), 0);
    const turn = rx * (axis ? sg : 0) - ry * (axis ? 0 : sg); if (!Fd.dir) Fd.dir = Math.sign(turn || sg) || 1; S.fw += Fd.dir * clamp(speed / 200, 0.8, 6); S.fset = null;
    S.fw = clamp(S.fw, -26, 26); S.joy = 1;
  }
  function fidStep(now, h) {
    if (S.fw || S.fa) { const n = Math.max(1, Math.ceil(h / 0.008)), d = h / n;
      if (S.fset == null && Math.abs(S.fw) < 2.2) S.fset = (S.fw >= 0 ? Math.ceil(S.fa / TAU - 0.02) : Math.floor(S.fa / TAU + 0.02)) * TAU;
      for (let q = 0; q < n; q++) { if (S.fset != null) S.fw += d * (-((TAU * 0.8) ** 2) * (S.fa - S.fset) - 2 * 0.55 * TAU * 0.8 * S.fw); else S.fw *= Math.exp(-d / 1.9); S.fa += S.fw * d; }
      if (S.fset != null && Math.abs(S.fw) < 0.02 && Math.abs(S.fa - S.fset) < 0.002) { S.fa = 0; S.fw = 0; S.fset = null; } }
    S.joy *= Math.exp(-h / 0.9); if (S.joy < 0.01) S.joy = 0;
    if (S.fid && (now - S.fid.last > 700 || S.st === "held" || S.st === "thrown")) { const Fd = S.fid; S.fid = null; S.fq.rev = []; if (ctx.fidget) ctx.fidget.phase = "end"; S.fidEnd = now; emit("fidget", { phase: "end", rate: Fd.rate || 0, amplitude: Fd.amp || 0, swings: Fd.n, ms: Math.round(now - Fd.t0) }); if (S.st === "follow" || S.st === "press") want("fidget", { react: true }); }
    if (ctx.fidget) { ctx.fidget.spin = +S.fw.toFixed(2); if (!S.fid && now - (S.fidEnd || 0) > 1200 && !S.fw) ctx.fidget = null; }
  }



  function thumb() {
    const H = innerHeight, sh = S.lay.docH || document.documentElement.scrollHeight; if (sh <= H + 2) return null;
    const th = Math.max(32, H * H / sh), top = clamp(scrollY / Math.max(1, sh - H), 0, 1) * (H - th), w = S.Z.small ? 8 : 12;
    return { top, bottom: top + th, y: top + th / 2, x: innerWidth - w, w };
  }
  function sbSet(phase, sp, T) { const Q = ctx.scrollbar || (ctx.scrollbar = { phase: "", speed: 0, y: 0, top: 0, bottom: 0, x: 0, w: 0 }); Q.phase = phase; Q.speed = Math.round(sp); if (T) { Q.y = T.y; Q.top = T.top; Q.bottom = T.bottom; Q.x = T.x; Q.w = T.w; } }
  function sbPhase(phase, sp, T) { const X = S.sb2; if (X) X.phase = phase; sbSet(phase, sp, T); emit("scrollbar", { phase, speed: Math.round(sp) }); if (!(X && X.quiet)) want("scrollbar", { react: true, force: true }); }
  function scrollbarStep(now, dt) {
    const T = thumb(), X = S.sb2, Rb = 49 * S.Z.unit, B = S.B, sp = Math.abs(S.scr.vy), moving = now - S.scr.t < 160, hm = S.home;
    if (!X) {
      if (!T || S.reduced || S.st !== "follow" || S.fix || S.visit || !hm || held()) { if (ctx.scrollbar && now - (S.sbEnd || 0) > 1500) ctx.scrollbar = null; return; }
      const reach = B.x + Rb * 0.95 >= T.x - 6, gap = B.y - Rb > T.bottom ? B.y - Rb - T.bottom : T.top > B.y + Rb ? T.top - B.y - Rb : 0;
      const side = T.y < B.y ? 1 : -1, nearing = gap === 0 || (S.scr.vy > 0) === (side > 0);
      const run = now - (S.scr.t0 || now), fastNow = sp > 1800 || !!(S.sb && S.sb.peak > 1800), calm = now < (S.sbQuiet || 0) && !fastNow;
      if (reach && moving && nearing && run > 160 && !calm && gap < (fastNow ? 120 : 46)) {
        const play = !fastNow && !S.hidMode && sp < 900 && now - (S.sbPlayT || -1e9) > 60000 && now - S.t0 > 20000 && rnd() < 0.4 * act();
        S.sb2 = { t0: now, phase: "near", side, kind: S.hidMode ? "hide" : fastNow ? "dodge" : play ? "play" : rnd() < 0.5 ? "hide" : "duck", clearT: 0, lastMove: now, quiet: !!S.hidMode }; sbPhase("near", sp, T); const K = S.sb2;
        if (K.kind === "dodge") { K.ty = clamp(side > 0 ? T.top - Rb * 1.5 : T.bottom + Rb * 1.5, Rb + 12, innerHeight - Rb - 12); sbPhase("dodge", sp, T); travelTo(B.x - Rb * 0.3, K.ty, { h: 46, ms: 380, pre: 70, then: "sbar" }); }
        else { if (play) S.sbPlayT = now; setSt("sbar"); sbPhase(K.kind, sp, T); }
        return; }
      return; }
    if (T) sbSet(X.phase, sp, T); if (moving) X.lastMove = now;

    const passed = !T || (X.side > 0 ? T.top > hm.y + Rb + 8 : T.bottom < hm.y - Rb - 8), back = T && (X.side > 0 ? T.bottom < hm.y - Rb - 90 : T.top > hm.y + Rb + 90);
    if (passed || back) { if (!X.clearT) X.clearT = now; } else X.clearT = 0;
    const done = X.kind === "play" ? (!T || now - X.t0 > 6000 || (now - X.lastMove > 2400 && now - X.t0 > 2500)) : (X.clearT && now - X.clearT > 700) || now - X.lastMove > 1500 || now - X.t0 > 9000;
    if (done || S.st === "press" || S.st === "held" || S.st === "thrown") { S.sb2 = null; S.sbEnd = now; S.sbQuiet = now + 6000; if (S.st === "sbar" || (S.st === "travel" && S.tr && S.tr.then === "sbar")) { sbSet("back", sp, T); emit("scrollbar", { phase: "back", speed: Math.round(sp) }); if (!X.quiet) want("scrollbar", { react: true, force: true }); setSt("follow"); } }
  }
  function sbarSpot() {
    const X = S.sb2, T = thumb(), Rb = 49 * S.Z.unit, W = innerWidth, H = innerHeight; if (!X || !T) return null; const hm = S.home;
    if (X.kind === "hide") return [W + Rb * 0.9, hm.y];
    if (X.kind === "duck") { const above = hm.y < T.y; return [Math.min(hm.x, W - Rb * 0.75), clamp(above ? T.top - Rb - 6 : T.bottom + Rb + 6, Rb + 6, H - Rb - 6)]; }
    if (X.kind === "play") return [W - T.w - Rb - 6, clamp(T.y, Rb + 6, H - Rb - 6)];
    return [hm.x, X.ty != null ? X.ty : hm.y];
  }



  let BEST = null, KEEP = null;
  function bestGet() { if (KEEP) { let v = 0; try { v = +KEEP.get(); } catch (e) { v = 0; } return fin(v) && v > 0 ? Math.floor(v) : 0; } if (BEST == null) { let v = 0; try { v = parseInt(localStorage.getItem("companion-best") || "0", 10); } catch (e) { v = 0; } BEST = fin(v) && v > 0 ? v : 0; } return BEST; }
  function bestSet(n) { if (KEEP) { try { KEEP.set(n); } catch (e) { fail("keepBest", e); } return; } BEST = n; try { localStorage.setItem("companion-best", String(n)); } catch (e) {} }
  function keepBest(o) {
    if (o === null) { KEEP = null; BEST = null; ctx.best = bestGet(); return true; } if (!o || typeof o.get !== "function" || typeof o.set !== "function") return false;
    let old = 0; try { old = parseInt(localStorage.getItem("companion-best") || "0", 10) || 0; } catch (e) { old = 0; }
    KEEP = o; if (old > bestGet()) { try { o.set(old); } catch (e) { fail("keepBest", e); } } try { localStorage.removeItem("companion-best"); } catch (e) {} BEST = null; ctx.best = bestGet(); return true; }
  function tossArm(vx, vy, self) { if (!(vy < -TUNE.tossVy)) { S.toss = null; return false; } S.toss = { t: S.now, y0: S.B.y, top: S.B.y, self: !!self }; emit("toss", { vx: Math.round(vx), vy: Math.round(vy), self: !!self }); return true; }
  function tryCatch(now) {
    if (!(S.st === "thrown" && S.toss && !S.B.ground && !S.landed)) return false; const T = S.toss; S.toss = null; S.hard = null; S.streak++; let best = bestGet(), nb = false; if (S.streak > best) { best = S.streak; bestSet(best); nb = true; }
    ctx.streak = S.streak; ctx.best = best; emit("catch", { streak: S.streak, best, airMs: Math.round(now - T.t), height: Math.round(Math.max(0, T.y0 - T.top)) }); if (nb) emit("best", { best }); S.caught = { t: now, nb: nb && best >= 2 }; return true; }
  function landEnd() { S.toss = null; if (S.streak >= 1) { const n = S.streak; S.streak = 0; ctx.streak = 0; emit("drop", { streak: n }); S.dropAsk = S.now; } }
  function hardEnd(now) {
    const X = S.hard; S.hard = null; if (!X || !X.hit) return; S.hardL = S.hardL.filter(t => now - t < TUNE.hardWindow); S.hardL.push(now); if (S.hardL.length >= TUNE.hardCount) { S.hardL = []; S.sulk = now; } }



  let FIX_LAST = -1e12; const SLH = { n: 0, t: -1e12 };


  let ENG = 0.45, ENG_SET = false, HELLO_N = 0, TOUCHED = false;
  const HOLDS = new Set(), held = () => HOLDS.size > 0;
  const act = () => sm(clamp((ENG - 0.1) / 0.8, 0, 1)), ans = () => TOUCHED ? 1 : act(), hid = () => 1 - sm(clamp((ENG - 0.12) / 0.3, 0, 1));
  function engage(k, soft) { if (k > 0 && !soft) TOUCHED = true; ENG = clamp(ENG + k, 0, 1); ctx.engage = +ENG.toFixed(3); if (S) S.engT = S.now; }
  function periodRect(p) {
    const w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let last = null; while (w.nextNode()) { if (w.currentNode.nodeValue.trim()) last = w.currentNode; }
    if (!last) return null; const s = last.nodeValue, i = s.replace(/\s+$/, "").length - 1; if (i < 0 || s[i] !== ".") return null;
    const r = document.createRange(); r.setStart(last, i); r.setEnd(last, i + 1); const b = r.getBoundingClientRect(); return b && b.width > 0 && b.height > 0 ? b : null;
  }
  function fixSpots(kind) {
    const H = innerHeight, W = innerWidth, Rb = 49 * S.Z.unit, out = [];
    if (kind !== "pixel") for (const b of S.lay.blocks) { if (b.k !== "p" || !b.el || b.el.closest("figure, .fig, .plate, dialog, nav, details:not([open]), .gsp-layer")) continue; const t = b.t - scrollY, bt = b.b - scrollY; if (t < 0.12 * H || bt > 0.8 * H) continue;
      const r = periodRect(b.el); if (!r || r.right + 2.7 * Rb > W - 6 || r.top < 0.12 * H) continue; out.push({ kind: "period", el: b.el, x: r.left + r.width / 2, y: r.top + r.height * 0.78, h: r.height }); if (out.length >= 6) break; }
    if (kind !== "period") for (const f of S.lay.figs) { const t = f.t - scrollY; if (t < 0.12 * H || t > 0.72 * H) continue; let rad = 0; try { rad = parseFloat(getComputedStyle(f.el).borderTopRightRadius) || 0; } catch (e) { rad = 0; }
      const inset = 3 + 0.3 * rad, x = f.r - scrollX - inset, y = t + inset; if (x > W - 6 || x < 6) continue; out.push({ kind: "pixel", el: f.el, x, y, h: 0 }); }
    return out;
  }
  function fixTry(now) {
    if (S.fix || S.st !== "follow" || S.reduced || document.hidden || S.sb2 || S.visit || held()) return; if (now - S.t0 < TUNE.fixAfter || now - FIX_LAST < TUNE.fixEvery) return;
    if (now - S.scr.t < 2500 || S.press || S.sl || anyIn("body") || (!S.touch && now - S.ptr.moved < 1200)) return;
    if (ENG < 0.35 || rnd() > TUNE.fixRate * 0.2 * act()) return; fixStart(null);
  }
  function fixStart(kind) {
    if (!S || !S.on || S.fix) return false; const L = fixSpots(kind); if (!L.length) return false; const sp = L[Math.floor(rnd() * L.length)], now = S.now;
    const mark = document.createElement("i"), d = sp.kind === "period" ? clamp(sp.h * 0.17, 2.2, 3.4) : 2; mark.className = "gsp-mark" + (sp.kind === "pixel" ? " gsp-px" : ""); mark.setAttribute("aria-hidden", "true"); mark.style.width = mark.style.height = d.toFixed(2) + "px"; S.lay0.appendChild(mark);
    const off = sp.kind === "period" ? [2.4, -3.4] : [0, 0];
    S.fix = { kind: sp.kind, el: sp.el, px: sp.x + scrollX, py: sp.y + scrollY, ox: off[0], oy: off[1], o0: off, d, mark, t0: now, phase: "spot", clip: null, fixAt: 0, fixedT: 0, snapT: 0 };
    FIX_LAST = now; ctx.fixit = { kind: sp.kind, x: sp.x + off[0], y: sp.y + off[1], phase: "spot" }; fixPlace(now);
    emit("fixit", { phase: "spot", kind: sp.kind, x: Math.round(ctx.fixit.x), y: Math.round(ctx.fixit.y) });
    S.override = { x: ctx.fixit.x, y: ctx.fixit.y, until: now + 1100 }; S.fixGo = now + 700; want("notice", { react: true }); return true;
  }
  function fixPlace(now) {
    const X = S.fix; if (!X) return; if (X.snapT) { const u = clamp((now - X.snapT) / 170, 0, 1), e = ease.back(u, 1.2); X.ox = X.o0[0] * (1 - e); X.oy = X.o0[1] * (1 - e); }
    const x = X.px - scrollX + X.ox - X.d / 2, y = X.py - scrollY + X.oy - X.d / 2; X.mark.style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0)";
    if (ctx.fixit) { ctx.fixit.x = X.px - scrollX + X.ox; ctx.fixit.y = X.py - scrollY + X.oy; }
  }
  function fixSpot() {
    const X = S.fix; if (!X) return null; const Rb = 49 * S.Z.unit, W = innerWidth, H = innerHeight, wx = X.px - scrollX, wy = X.py - scrollY;
    let x = wx + Rb * 1.3 + 6, y = wy - Rb * (X.kind === "pixel" ? 1.05 : 0.45); if (x > W - Rb * 0.8) x = wx - Rb * 1.3 - 6;
    return [clamp(x, Rb * 0.8, W - Rb * 0.8), clamp(y, Rb + 6, H - Rb - 6)];
  }
  function fixSnap(why) {
    const X = S && S.fix; if (!X || X.phase === "fixed" || X.phase === "spot") return false; const now = S.now; X.phase = "fixed"; X.snapT = now; X.fixedT = now; if (ctx.fixit) ctx.fixit.phase = "fixed";
    const wx = X.px - scrollX, wy = X.py - scrollY; fx("ring", { x: wx - S.B.x, y: wy - S.B.y, n: 1, size: 0.32, life: 300 }); fx("spark", { x: wx - S.B.x, y: wy - S.B.y, n: 3, speed: 55, size: 0.5, life: 360 });
    try { X.mark.animate([{ opacity: 1 }, { opacity: 1, offset: 0.55 }, { opacity: 0 }], { duration: 480, fill: "forwards" }); } catch (e) {}
    emit("fixit", { phase: "fixed", kind: X.kind, x: Math.round(wx), y: Math.round(wy), by: why }); return true;
  }
  function fixEnd(why) {
    const X = S && S.fix; if (!X) return; S.fix = null; ctx.fixit = null; const m = X.mark; if (why === "gone") { m.remove(); emit("fixit", { phase: "gone", kind: X.kind, x: Math.round(X.px - scrollX), y: Math.round(X.py - scrollY) }); } else setTimeout(() => m.remove(), 400);
    if (S.st === "fixit") setSt("follow");
  }
  function fixStep(now) {
    const X = S.fix; if (!X) return; fixPlace(now); const wy = X.py - scrollY, st = S.st;
    if (X.phase !== "fixed" && (wy < -4 || wy > innerHeight + 4 || now - X.t0 > TUNE.fixMax || st === "press" || st === "held" || st === "thrown" || st === "sleep" || st === "home" || st === "calm")) { fixEnd("gone"); return; }
    if (X.phase === "spot" && now > S.fixGo) { if (st !== "follow" && st !== "travel") { fixEnd("gone"); return; } X.phase = "go"; ctx.fixit.phase = "go"; const q = fixSpot(); travelTo(q[0], q[1], { then: "fixit", h: 30, track: () => fixSpot() }); }
    else if (X.phase === "go" && st === "fixit") { X.phase = "fix"; ctx.fixit.phase = "fix"; X.clip = want("fixit", { react: true, force: true }); X.fixAt = X.clip ? 0 : now + 750; X.aimT = now; }
    else if (X.phase === "fix") { const on = X.clip && S.active.includes(X.clip) && X.clip.out < 0; if ((X.fixAt && now > X.fixAt) || (X.clip && !on)) fixSnap("end"); }
    else if (X.phase === "fixed") { const on = X.clip && S.active.includes(X.clip) && X.clip.out < 0; if (!on && now - X.fixedT > 380) { if (!X.happy) { X.happy = true; if (!X.clip) want("happy", { react: true }); } if (now - X.fixedT > 900) fixEnd("done"); } }
  }



  const host = (k, a) => { try { const H = window.GSPetHost; return H && typeof H[k] === "function" ? H[k](a) : null; } catch (e) { fail("host " + k, e); return null; } };
  function holeRect() { const now = S ? S.now : 0; if (S && S.holeR !== undefined && now - S.holeRT < 120 && S.holeRY === scrollY) return S.holeR; const r = host("hole"); const o = r && fin(r.x) && r.w > 0 ? { x: r.x, y: r.y, w: r.w, h: r.h } : null; if (S) { S.holeR = o; S.holeRT = now; S.holeRY = scrollY; } return o; }
  const holeIn = r => !!r && r.y + r.h > 0 && r.y < innerHeight && r.x + r.w > 0 && r.x < innerWidth;
  function overHole(px, py) { const r = holeRect(); if (!holeIn(r)) return false; const cx = r.x + r.w / 2, cy = r.y + r.h / 2, R = TUNE.holeDrop * r.w; return Math.hypot(S.B.x - cx, S.B.y - cy) < R || (px != null && Math.hypot(px - cx, py - cy) < R); }
  function goHome(why) {
    if (!S || !S.on) return false; if (S.dock) undock("home"); if (S.st === "home" || S.st === "travel" && S.tr && S.tr.then === "home") return true; why = ["drop", "hole", "throws", "menu"].includes(why) ? why : "menu";
    emit("home", { why }); fixEnd("gone"); S.visit = null; S.sb2 = null; stopTag("slider"); S.toss = null;
    if (S.pressId != null) { try { S.hit.releasePointerCapture(S.pressId); } catch (e) {} S.pressId = null; S.press = null; }
    if (why === "throws") want("sulk", { react: true, force: true }); else want("home", { react: true });
    const r = holeRect(); S.homing = { why, t0: S.now, inView: holeIn(r), k0: 0 };
    if (S.reduced || !r) { S.homing.fade = S.now; setSt("home"); return true; }
    const up = !S.homing.inView, aim = () => { const q = holeRect(); if (!q) return null; return [q.x + q.w / 2, holeIn(q) ? q.y + q.h / 2 : -Math.max(90, q.h)]; }, q = aim();
    travelTo(q[0], q[1], { then: "home", h: up ? 30 : clamp(Math.hypot(q[0] - S.B.x, q[1] - S.B.y) * 0.18, 26, 90), ms: why === "throws" ? 1150 : null, pre: why === "throws" ? 240 : 150, track: aim });
    return true;
  }
  function homeDone() { const H = S && S.homing; const why = H ? H.why : "menu", wob = !!(H && H.inView && !S.reduced); host("back", { wobble: wob, why }); stop(true); }



  let MOOD = 0.5, FLT_LAST = { style: -1, bow: 1 }, FLT_NEXT = null, fseed = 0x2f6b4c1d;
  const frnd = () => { fseed = (fseed + 0x6D2B79F5) >>> 0; let t = fseed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, frr = (a, b) => a + (b - a) * frnd();
  function floatPick() {
    MOOD = clamp(MOOD + frr(-0.22, 0.22), 0.05, 0.95);
    if (FLT_NEXT) { const k = FLT_NEXT; FLT_NEXT = null; return k; }
    if (S.streak >= 1) return "fall";
    if (frnd() < 0.27 - 0.14 * MOOD) return "fall";
    return frnd() < 0.3 + 0.4 * MOOD ? "stay" : "home";
  }
  function floatStart(vx, vy, kind) {
    const now = S.now, B = S.B; let style = Math.floor(frnd() * 4); if (style === FLT_LAST.style) style = (style + 1 + Math.floor(frnd() * 3)) % 4;
    const bow = -Math.sign(FLT_LAST.bow || 1) * frr(16, 44);
    S.flt = { t0: now, phase: "hang", style, stay: kind === "stay", ax: B.x + vx * 0.08, ay: B.y + vy * 0.08, amp: frr(2.2, 4.4), f: frr(0.36, 0.7), ph: frnd() * TAU, ph2: frnd() * TAU, sw: frr(1.5, 4.5), tilt: frr(0.03, 0.09) * (frnd() < 0.5 ? -1 : 1),
      hang: frr(2000, 4200), stayMs: frr(14000, 40000), bow, lift: frr(8, 26), sy0: scrollY, kind: "", to: null };
    FLT_LAST = { style, bow };
    B.vx = vx * 0.4; B.vy = vy * 0.4 + frr(70, 130); B.w = 0; B.ground = false;
    setSt("float"); ctx.float = { phase: "hang", x: B.x, y: B.y, ms: 0, style };
    emit("float", { phase: "start", x: Math.round(B.x), y: Math.round(B.y), style, outcome: kind }); want("float", { react: true });
  }
  function floatCovers(x, y) {
    const R = 49 * S.Z.unit + 4, sx = scrollX, sy = scrollY, L = S.lay, H = innerHeight, on = (l, t, r, b) => boxGap(x, y, { left: l, top: t, right: r, bottom: b }) < R;
    for (const f of L.figs) { if (f.b - sy < -60 || f.t - sy > H + 60) continue; if (on(f.l - sx, f.t - sy, f.r - sx, f.b - sy)) return true; }
    for (const b of L.blocks) { if (b.b - sy < -60 || b.t - sy > H + 60) continue; if (on(b.l - sx, b.t - sy, b.r - sx, b.b - sy)) return true; }
    return !!(L.toc && on(L.toc.l, L.toc.t, L.toc.r, L.toc.b));
  }
  function floatHover(kind, to) {
    const Fl = S.flt, B = S.B; if (!Fl) return; Fl.phase = "hover"; Fl.kind = kind; Fl.to = to || null; Fl.tp = S.now; Fl.x0 = B.x; Fl.y0 = B.y;
    const tg = to || [S.home.x, S.home.y], d = Math.hypot(tg[0] - B.x, tg[1] - B.y); Fl.D = clamp(1000 + d * 1.7, 1400, 3200) * frr(0.9, 1.15);
    ctx.float.phase = kind; emit("float", { phase: kind, x: Math.round(tg[0]), y: Math.round(tg[1]), ms: Math.round(Fl.D) }); want(kind === "home" ? "float-home" : "float-stay", { react: true });
  }
  function floatAside() {
    const H = innerHeight, Rb = 49 * S.Z.unit, y = clamp(S.B.y, S.safe.top + Rb + 12, H - S.safe.bottom - 61.5 * S.Z.unit - 10), x = S.home.x;
    if (!S.home.peek && Math.abs(x - S.B.x) > 4 && !floatCovers(x, y)) floatHover("aside", [x, y]); else floatHover("home");
  }
  function floatDecide(now) { const Fl = S.flt; if (floatCovers(S.B.x, S.B.y)) { floatAside(); return; }
    if (Fl.stay) { Fl.phase = "stay"; Fl.ts = now; ctx.float.phase = "stay"; emit("float", { phase: "stay", x: Math.round(S.B.x), y: Math.round(S.B.y), ms: Math.round(Fl.stayMs) }); want("float-stay", { react: true }); } else floatHover("home"); }


  function brain(now, dt) {
    const st = S.st, Pt = S.ptr, B = S.B;
    ctx.idleMs = now - S.lastAct;

    ENG = Math.max(0, ENG - dt / 1000 * TUNE.engageFall * TUNE.engageClock); ctx.engage = +ENG.toFixed(3);
    topTick();
    { const hm = !S.reduced && hid() > 0.5; if (hm !== !!S.hidMode) { S.hidMode = hm; S.driftT = now; if (hm) S.hidSince = now; emit("engage", { level: +ENG.toFixed(3), hidden: hm }); } }
    if (S.hello && now - S.hello.t0 > 4500) S.hello = null;
    if (S.hidMode && !S.hello && HELLO_N < TUNE.helloMax && st === "follow" && !S.press && now - S.scr.t > 2500 && !anyIn("body") && (now - S.hidSince) * TUNE.engageClock > TUNE.helloAfter && (now - (S.helloT || -1e12)) * TUNE.engageClock > TUNE.helloEvery) {
      HELLO_N++; S.helloT = now; S.hello = { t0: now }; emit("hello", { n: HELLO_N }); if (!want("hello", { react: true, force: true })) want("greet", { react: true, force: true }); }
    S.readBlock = (now - (S.readT || 0) > 220) ? (S.readT = now, readTarget()) : S.readBlock;
    const rb = S.readBlock; S.readY = rb ? clamp(0.4 * innerHeight, rb.t - scrollY, rb.b - scrollY) : null;
    if (rb && rb !== S.lastRead) { S.lastRead = rb; S.rs = { x0: rb.l - scrollX + 10, x1: rb.l - scrollX + Math.min(rb.r - rb.l - 20, 420), step: 0, t: now }; emit("read", { kind: rb.k || "p" }); }
    if (S.rs && now - S.rs.t > rr(260, 420)) { S.rs.t = now; S.rs.step = (S.rs.step + 1) % 6; }

    let fk = "none", fx0 = B.x - 120, fy0 = B.y;
    const ptrFresh = Pt.t > 0 && now - Pt.moved < 1500 && !S.touch && Pt.x >= 0;
    if (S.override && now < S.override.until) { fk = "clip"; fx0 = S.override.x; fy0 = S.override.y; }
    else if (st === "press" && S.press) { fk = "press"; fx0 = S.press.x; fy0 = S.press.y; }
    else if (st === "held") { fk = "flight"; fx0 = B.x + B.vx * 0.3; fy0 = B.y + B.vy * 0.3 + 40; }
    else if (st === "thrown" || st === "slide" || st === "cling") { fk = "flight"; fx0 = B.x + B.vx * 0.25; fy0 = B.y + B.vy * 0.25; }
    else if (st === "assist" && S.sl) { fk = "slider"; fx0 = S.sl.tx; fy0 = S.sl.ty; }
    else if (st === "assist") { fk = "slider"; fx0 = B.x + 40 * (S.slDirLast || 1); fy0 = B.y + 30; }
    else if (st === "visit" && S.visit) { fk = "figure"; fx0 = S.figEl === S.visit.el ? S.figX : S.visit.x; fy0 = S.figEl === S.visit.el ? S.figY : S.visit.y; }
    else if (S.fix && ctx.fixit) { fk = "fixit"; fx0 = ctx.fixit.x; fy0 = ctx.fixit.y; }
    else if (S.sb2 && ctx.scrollbar) { fk = "scrollbar"; fx0 = ctx.scrollbar.x + ctx.scrollbar.w / 2; fy0 = ctx.scrollbar.y; }
    else if (S.glance && now < S.glance.until) { fk = "touch"; fx0 = S.glance.x; fy0 = S.glance.y; }
    else if (st === "dock" && S.dock && S.dock.tile && ptrFresh && S.dock.tile.isConnected) { fk = "tile"; const q = S.dock.tile.getBoundingClientRect(); fx0 = q.left + q.width / 2; fy0 = q.top + q.height / 2; }
    else if (ptrFresh && Math.hypot(Pt.x - B.x, Pt.y - B.y) < 520) { fk = "pointer"; fx0 = Pt.x; fy0 = Pt.y; }
    else if (st === "dock" && S.dock) { const D = S.dock; if (!D.look || now > D.lookT) { D.lookT = now + rr(1600, 3600); const T = D.dlg && D.tiles ? [...D.dlg.querySelectorAll(D.tiles)].filter(t => t.getBoundingClientRect().width > 0) : []; const t = T.length && rnd() < 0.7 ? T[Math.floor(rnd() * T.length)] : null, q = t ? t.getBoundingClientRect() : null;
      D.look = q ? [q.left + q.width / 2, q.top + q.height / 2] : [B.x + rr(-90, 90), B.y + rr(-40, 30)]; } fk = "around"; fx0 = D.look[0]; fy0 = D.look[1]; }
    else if (S.tap && now - S.tap.t < 1700) { fk = "touch"; fx0 = S.tap.x; fy0 = S.tap.y; }
    else if (S.sl) { fk = "slider"; fx0 = S.sl.tx; fy0 = S.sl.ty; }
    else if (rb && S.rs) { fk = "read"; const f = S.rs.step / 5; fx0 = lerp(S.rs.x0, S.rs.x1, f); fy0 = S.readY + (S.rs.step === 0 ? 0 : 0); }
    if (fk !== S.fk) { S.fk = fk; S.fkT = now; if (fk === "pointer" && st === "follow") { const near = Math.hypot(Pt.x - B.x, Pt.y - B.y); if (near < 220 && now - (S.noticeT || 0) > 7000) { S.noticeT = now; if (rnd() < 0.3 + 0.7 * act()) want("notice", { react: true }); emit("near", { d: Math.round(near) }); } } }
    S.atX = fx0; S.atY = fy0;
    const Fc = ctx.focus; Fc.kind = fk; Fc.x = fx0; Fc.y = fy0; Fc.dx = fx0 - B.x; Fc.dy = fy0 - B.y; Fc.d = Math.hypot(Fc.dx, Fc.dy);

    if (Pt.x >= 0 && !S.touch && Pt.over === "control" && now - Pt.moved < 400 && Math.hypot(Pt.x - B.x, Pt.y - B.y) < S.Z.icon * 1.5 && now > S.dodgeUntil - 1200 && st === "follow") dodge(Pt.x, Pt.y);

    const busy = anyIn("body") || fk === "pointer" && Fc.d < 260 || st !== "follow";
    S.emerge += ((busy ? 1 : 0) - S.emerge) * (1 - Math.exp(-dt / (busy ? 260 : 900)));

    const Sc = S.scr; if (now - Sc.t > 140) Sc.vy *= Math.exp(-dt / 90);
    const fast = Math.abs(Sc.vy) > 2600; ctx.scroll.vy = Math.round(Sc.vy); ctx.scroll.ms = now - Sc.t; ctx.scroll.fast = fast;
    { const tgt = clamp(-Sc.vy * (fast ? 0.06 : 0.025), -0.22 * innerHeight, 0.22 * innerHeight) * S.Z.gentle, om = TAU * 1.3, z = 0.65, so = S.scrOff, n = Math.max(1, Math.ceil(dt / 8)), d = dt / 1000 / n; for (let k = 0; k < n; k++) { so[1] += d * (om * om * (tgt - so[0]) - 2 * z * om * so[1]); so[0] += d * so[1]; } }
    if (fast && now - (S.fastT || 0) > 2500 && st === "follow") { S.fastT = now; emit("scroll", { vy: Math.round(Sc.vy) }); }
    scrollBands(now); scrollbarStep(now, dt);

    if (now - (S.senseT || 0) >= 200) { const d = S.senseT ? now - S.senseT : 200; S.senseT = now; sense(now, Math.min(d, 400)); }
    fixStep(now);
    if (S.chapPend) { const cp = S.chapPend; if (now - cp.t > 3000) S.chapPend = null;
      else if (Math.abs(Sc.vy) < 600 && now - Sc.t > 120) { S.chapPend = null; if (S.st === "follow" && !S.fix && !S.sb2 && !S.hidMode && !held() && now - (S.chapClipT || -1e9) > TUNE.chapterEvery && rnd() < TUNE.chapterChance * ans()) { if (want(null, { pred: d => d.chaps.includes(cp.index), react: true, fresh: true })) S.chapClipT = now; } } }
    if (S.dock) dockTick(now);
    if (S.dance) { const busyD = !(S.st === "follow" || S.st === "calm" || S.st === "dock") || !!S.fix || !!S.sb2 || anyIn("body") || held();
      if (now - S.dance.t > 10000) S.dance = null; else if (!busyD) { S.dance = null; S.danceT = now; const it = want(null, { pred: d => d.tags.includes("dance") && d.name !== S.lastDance, react: true, force: true }); if (it) S.lastDance = it.d.name; } }

    if (st === "follow" && ctx.idleMs > TUNE.napAfter && !S.reduced) goSleep(false);
    if (S.wantStir) { S.wantStir = false; if (S.st === "follow" && now - (S.stirClipT || 0) > 5000) { S.stirClipT = now; want("stirred", { react: true }); } }
    maybeVisit(now);

    if (now - (S.baseT || 0) > 400) { S.baseT = now; for (const it of S.active) { if (it.out >= 0 || !it.d.when || !it.d.loop) continue; let ok = true; try { ok = !!it.d.when(ctx); } catch (e) { ok = false; } if (!ok) beginOut(it); } }
    if (!anyIn("base")) want("base", { react: true, force: true });
    if (now > S.nextBlink) { S.nextBlink = now + rr(2200, 6200) * (st === "sleep" ? 9 : 1); if (st !== "sleep" && !anyIn("eye")) { if (!want("blink", { layer: "eye", react: true, force: true })) S.autoBlink = now; } }
    if (now > S.nextAct && (st === "follow" || st === "calm" || st === "float") && !anyIn("body")) {
      const A = act(); S.nextAct = now + rr(TUNE.idleMin, TUNE.idleMax) * (1 + 3 * (1 - A));
      if (rnd() > 0.25 + 0.75 * A) { if (!anyIn("eye")) want("idle", { layer: "eye" }); return; }
      let tag = "idle"; const r = rnd();
      if (ctx.idleMs > 45000 && r < 0.5) tag = "bored"; else if (fk === "read" && r < 0.35) tag = "read"; else if (S.bias && r < 0.45) { const ks = Object.keys(S.bias).filter(k => S.bias[k] > 0); if (ks.length) tag = ks[Math.floor(rnd() * ks.length)]; }
      if (A < 0.4 && rnd() < 0.7) tag = "quiet";
      if (!want(tag) && tag !== "idle") want("idle");
      if (rnd() < 0.3 && !anyIn("eye")) want("idle", { layer: "eye" });
    }
  }


  function compose(now, dt) {
    clearF(); S.formW = 0; S.form = null;
    const B = S.B, h = dt / 1000, Z = S.Z;
    if (S.still) { F.x = B.x; F.y = B.y; S.eyeX = S.eyeY = 0; hv.fill(0); sl.fill(0); slMov = false; S.stirOn = false; S.sp.fill(0); return; }
    runClips(now); F.x = clamp(F.x, -400, 400); F.y = clamp(F.y, -400, 400);

    const Gm = S.G0 || Mt(B.x, B.y), Gi = Minv(Gm), tb = Mp(Gi, S.atX, S.atY), ec = ICON.eye, gdx = tb[0] - ec[0], gdy = tb[1] - ec[1], gl = Math.hypot(gdx, gdy) || 1;
    const amp = { pointer: 0.95, touch: 0.95, slider: 1, figure: 1, press: 1, flight: 0.8, read: 0.62, clip: 1, fixit: 1, scrollbar: 0.9, tile: 1, around: 0.7, none: 0.3 }[S.fk] || 0.5;
    let gx = gdx / gl * amp * clamp(gl / 60, 0.3, 1), gy = gdy / gl * amp * clamp(gl / 60, 0.3, 1);
    if (now > S.msT) { S.msT = now + rr(500, 1500); S.ms = [rr(-0.09, 0.09), rr(-0.07, 0.07)]; }
    gx += S.ms[0]; gy += S.ms[1];
    spr2(S.gz, gx, gy, TAU * 7.5, 0.7, h);
    const gaze = clamp(1 + F.eye.gaze, 0, 1);
    S.eyeX = clamp(S.gz[0] * gaze + F.eye.x, -1.3, 1.3); S.eyeY = clamp(S.gz[1] * gaze + F.eye.y, -1.3, 1.3);

    S.flare *= Math.exp(-h / 0.55); S.flinch *= Math.exp(-h / 0.35);
    const fk = S.fk, st = S.st;
    let gw = S.flare, nw = 0, dr = 0;
    if (fk === "pointer" && ctx.focus.d < 240) gw += 0.25; if (fk === "slider" || fk === "figure" || fk === "fixit") { gw += 0.45; nw += 0.32; }
    if (st === "press") { gw += S.press && S.press.phase === "push" ? 0.75 : 0.1; nw += S.press && S.press.phase === "push" ? 0.75 : 0.45; }
    if (st === "sleep") { gw -= 0.75; dr += 0.6; } else if (ctx.idleMs > 60000) { gw -= 0.35; dr += 0.35; }
    nw += S.flinch * 0.6;
    S.glowA += (gw - S.glowA) * (1 - Math.exp(-h / 0.18)); S.narA += (nw - S.narA) * (1 - Math.exp(-h / 0.12)); S.droopA += (dr - S.droopA) * (1 - Math.exp(-h / 0.6));

    let lidAuto = 0; if (S.autoBlink) { const u = (now - S.autoBlink) / 170; if (u >= 1) S.autoBlink = 0; else lidAuto = Math.sin(Math.PI * u); }
    if (st === "sleep") lidAuto = Math.max(lidAuto, 0.92 * sm((now - S.stT) / 900));

    { const dvx = (B.vx - S.lvx) / Z.unit, dvy = (B.vy - S.lvy) / Z.unit; S.lvx = B.vx; S.lvy = B.vy;
      const c = Math.cos(-B.rot), s = Math.sin(-B.rot), bx = (c * dvx - s * dvy), by = (s * dvx + c * dvy), mag = Math.hypot(bx, by);
      if (mag > 0.5 && mag < 2e4 && !S.reduced) { const g = Z.gentle; for (let i = 0; i < 8; i++) { const P = HV[i], o = 6 * i, om = TAU * P[7], vm = 1.2 * P[5] * S.capx * om; hv[o + 3] = clamp(hv[o + 3] - LAGB[i] * bx * g, -vm, vm); hv[o + 4] = clamp(hv[o + 4] - LAGB[i] * by * g, -vm, vm); if (i < 2) hv[o + 5] = clamp(hv[o + 5] + (i === 0 ? 1 : -1) * LAGB[i] * bx * 0.012 * g, -2, 2); } S.stirOn = true; } }
    stirStep(h); slStep(h);

    { const sp = S.sp; let tp = 0, tq = 0, om = TAU * 5.5, z = 0.28;
      if (st === "press" && S.press) { const pq = sqpq(S.pressDepth || 0, S.press.axis || 0); tp = pq[0]; tq = pq[1]; om = TAU * 6; z = 0.6; }
      if (S.crouch > 0) { const pq = sqpq(0.18 * S.crouch, Math.PI / 2); tp += pq[0]; tq += pq[1]; }
      spr2(sp, tp, tq, om, z, h);
      if (Math.abs(sp[0]) + Math.abs(sp[1]) + Math.abs(sp[2]) + Math.abs(sp[3]) < 1e-5) sp.fill(0); }

    const spd = Math.hypot(B.vx, B.vy), fly = st === "thrown" || st === "travel" || st === "held" || st === "slide";
    const vs = fly ? clamp(spd * 0.00016, 0, 0.3) * Z.gentle : 0, va = Math.atan2(B.vx, B.vy);
    const leanT = st === "follow" || st === "travel" || st === "assist" || st === "visit" ? clamp(B.ax * 0.00011, -0.32, 0.32) * Z.gentle : 0; S.lean += (leanT - S.lean) * (1 - Math.exp(-h / 0.09));

    F.x += B.x; F.y += B.y; F.rot += B.rot; F.tilt += S.lean;
    FS.group[0] += S.sp[0] + vs * Math.cos(2 * va); FS.group[1] += S.sp[1] + vs * Math.sin(2 * va);
    F.eye.glow += S.glowA; F.eye.narrow += S.narA; F.eye.droop += S.droopA; F.eye.lid += lidAuto;
    if (st === "sleep") { F.eye.glow -= 0; }
    F.turn += sl[0] - TAU * Math.round(sl[0] / TAU);


    { const P = S.ptr, near = P.x >= 0 && !S.touch && now - P.moved < 1500 && Math.hypot(P.x - B.x, P.y - B.y) < 170, sbQuiet = S.st === "sbar" && S.sb2 && S.sb2.quiet;
      const busy = (S.st !== "follow" && S.st !== "calm" && S.st !== "sleep" && !sbQuiet) || !!S.hello || !!S.press || near || S.active.some(it => it.out < 0 && !it.d.ambient && (it.d.layer === "body" || it.d.layer === "over"));
      const H = S.hidMode ? hid() : 0, wave = S.reduced ? 0.5 : 0.5 + 0.5 * Math.sin(TAU * now / 12000), tgt = busy ? 1 : 1 - H * (0.42 + 0.2 * wave);
      S.vis += (tgt - S.vis) * (1 - Math.exp(-h / (tgt > S.vis ? 0.25 : 0.9))); }
    if (!S.reduced) fidStep(now, h); if (S.fa) { F.orbit.rot += S.fa; F.lower.spin -= S.fa; }
    if (S.joy > 0.01) { F.eye.glow += 0.5 * S.joy; F.eye.narrow -= 0.35 * S.joy; F.eye.size += 0.08 * S.joy; }
    if (S.holeK > 0.001) F.scale += S.holeK * S.holeLn;
    if (S.st === "home" && S.homing && S.homing.fade) F.alpha -= sm((now - S.homing.fade) / 320);
    if (S.portalT && now - S.portalT < 240) { const u = (now - S.portalT) / 240, p = Math.sin(Math.PI * u); F.scale -= 0.35 * p; F.eye.glow += 0.9 * p; }
    if (S.fix && S.fix.phase === "spot") { const u = sm((now - S.fix.t0) / 320), dx = ctx.fixit ? ctx.fixit.x - B.x : 0; F.tilt += 0.13 * u * Math.sign(dx); F.eye.narrow += 0.22 * u; F.eye.glow += 0.25 * u; }
    if (S.fix && S.fix.phase === "fix" && !S.fix.clip && ctx.fixit) { const u = sm((now - S.fix.aimT) / 260); F.aimX += (ctx.fixit.x - B.x) * u; F.aimY += (ctx.fixit.y - B.y) * u; F.top.aim += 0.9 * u; F.top.tip += 0.6 * u; }
    if (S.reduced) { F.x = B.x; F.y = B.y; F.rot = 0; F.tilt = 0; F.scale = 0; F.turn = 0; F.spread = 0; F.morph = 0; FS.group[0] = FS.group[1] = 0; for (const p of PARTS) { const o = F[p]; o.x = o.y = o.rot = o.scale = 0; o.melt = 0; FS[p][0] = FS[p][1] = 0; if ("len" in o) { o.len = 0; o.bend = 0; } if ("spin" in o) o.spin = 0; if ("open" in o) o.open = 0; if ("drop" in o) o.drop = 0; } F.reach.len = 0; F.eye.spin = 0; F.eye.fire = 0; }
    clampF();
    if (Z.small) { F.x = B.x + (F.x - B.x) * Z.gentle; F.y = B.y + (F.y - B.y) * Z.gentle; }
  }


  const KCOL = { key: "", ink: "", disc: "", line: "", core0: "", core1: "", core2: "", heat: x => rgba(heatAt(fin(+x) ? +x : 0)) };
  const KACC = { t: 0, theme: "light", cvd: "", colors: KCOL, small: false, motion: 1, front: true, size: 76, unit: 0.594,
    band: { cx: 0.69, cy: -1.17, rx: 55.53, ry: 23.28, rot: 0.048, a0: 0, a1: Math.PI, spin: 0 }, orbit: { cx: 0, cy: 0, rx: 47, ry: 23, rot: 0, a0: 0, a1: TAU, full: true }, pole: { len: 15, tip: 0 }, body: { x: 0, y: 0, vx: 0, vy: 0 } };
  function accK(front) {
    if (KCOL.key !== COL.key) { KCOL.key = COL.key; KCOL.ink = rgba(COL.ink); KCOL.disc = rgba(COL.disc); KCOL.line = rgba(COL.line); KCOL.core0 = rgba(COL.core[0]); KCOL.core1 = rgba(COL.core[1]); KCOL.core2 = rgba(COL.core[2]); }
    KACC.t = (S ? S.now : performance.now()) / 1000; KACC.theme = COL.dark ? "dark" : "light"; KACC.cvd = COL.cvd; KACC.small = !!(S && S.Z && S.Z.small); KACC.motion = S && S.reduced ? 0 : 1; KACC.front = front !== false;
    if (S && S.Z) { KACC.size = S.Z.icon; KACC.unit = S.Z.unit; const b = KACC.body; b.x = S.B.x; b.y = S.B.y; b.vx = S.B.vx; b.vy = S.B.vy; } return KACC;
  }
  function ellOf(A, out) {
    const a = A[0], b = A[1], c = A[2], d = A[3], E = (a + d) / 2, Fq = (a - d) / 2, Gq = (b + c) / 2, Hq = (b - c) / 2, Q = Math.hypot(E, Hq), R = Math.hypot(Fq, Gq), a1 = Math.atan2(Gq, Fq), a2 = Math.atan2(Hq, E), sy = Q - R;
    out.cx = A[4]; out.cy = A[5]; out.rx = Q + R; out.ry = Math.abs(sy); out.rot = (a2 + a1) / 2; out.ph = (a2 - a1) / 2; out.mir = sy < 0; return out; }
  function ellFront(R, E) {
    const cz = Math.atan2(R.z2, R.z1), s0 = cz - Math.PI / 2, s1 = cz + Math.PI / 2;
    if (E.mir) { E.a0 = -(s1 + E.ph); E.a1 = -(s0 + E.ph); } else { E.a0 = s0 + E.ph; E.a1 = s1 + E.ph; } }


  function buildGrads(g) {
    const o = g.createLinearGradient(-23, 47, 23, -47); COL.heat.forEach(([s, c]) => o.addColorStop(s, rgba(c)));
    const l = g.createLinearGradient(-49, 14.1, 50, -3); COL.heat.forEach(([s, c]) => l.addColorStop(s, rgba(c)));
    grads = { orbit: o, line: l, key: COL.key };
  }
  const R3 = {
    ry: (v, a) => { const c = Math.cos(a), s = Math.sin(a); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; },
    rz: (v, a) => { const c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; },
    rx: (v, a) => { const c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; }
  };
  function partM(p, piv, extraRot) {
    const key = p + ":" + piv[0].toFixed(3) + ":" + piv[1].toFixed(3) + ":" + (extraRot || 0); const hit = S.PMc[key]; if (hit) return hit;
    return (S.PMc[key] = partM0(p, piv, extraRot)); }
  function partM0(p, piv, extraRot) {
    const o = F[p], u = S.Z.unit, spr = SPREAD[p] || [0, 0], sv = F.spread, j = S.partJ[p];
    let m = Mt(piv[0], piv[1]); m = Mm(m, Mr((o.rot || 0) + (j ? j.a : 0) + (extraRot || 0))); m = Mm(m, Mq(FS[p][0] + (j ? j.s1 : 0), FS[p][1] + (j ? j.s2 : 0))); const sc = Math.exp(o.scale || 0); m = Mm(m, Ms(sc, sc)); m = Mm(m, Mt(-piv[0], -piv[1]));
    return Mm(Mt(o.x / u + spr[0] * sv + (j ? j.x : 0), o.y / u + spr[1] * sv + (j ? j.y : 0)), m);
  }
  function partJiggle() {
    const J = S.partJ, X = S.capx;
    for (let i = 0; i < 8; i++) { const P = HV[i], o = 6 * i, x = hv[o], y = hv[o + 1], l = Math.hypot(x, y), cap = P[5] * X, k = l > 1e-9 ? cap * Math.tanh(l / cap) / l : 1, capT = Math.max(1e-6, P[6] * X), a = P[6] ? capT * Math.tanh(hv[o + 2] / capT) : 0;
      const so = 2 + 12 * i, cp = (v, m) => m > 0 ? m * Math.tanh(v / m) : 0, u = cp(sl[so + 2], 1.4 * SPA[i][2]), v = cp(sl[so + 4], 1.4 * SPA[i][2]), ta = cp(sl[so + 6], 1.7 * STI[i][1]), s1 = cp(sl[so + 8], 1.7 * SSQ[i][1]), s2 = cp(sl[so + 10], 1.7 * SSQ[i][1]);
      const q = { x: x * k + u, y: y * k + v, a: a + ta, s1, s2, lag: SLG[i][0] ? sl[so] : 0 }; J[HP[i]] = q; if (HP[i] === "lower") J.line = q; }
  }
  function draw(now) {
    const g = S.g, cv = S.cv, dpr = S.dpr, CS = S.Z.CS, half = CS / 2, Z = S.Z, u = Z.unit, th = Z.thick;
    if (!grads || grads.key !== COL.key) buildGrads(g);
    const bx = F.x, by = F.y, L = Math.round(bx) - half, T = Math.round(by) - half;
    if (L !== S.cvL || T !== S.cvT) { cv.style.transform = "translate3d(" + L + "px," + T + "px,0)"; S.cvL = L; S.cvT = T; }
    const hr = Math.round(Z.hitR * (S.toss && S.st === "thrown" ? (Z.coarse ? TUNE.catchGrowTouch : TUNE.catchGrow) : 1)); if (hr !== S.hR) { S.hit.style.width = S.hit.style.height = 2 * hr + "px"; S.hR = hr; S.hL = null; }
    const hl = Math.round(bx) - hr, ht = Math.round(by) - hr; if (hl !== S.hL || ht !== S.hT) { S.hit.style.transform = "translate3d(" + hl + "px," + ht + "px,0)"; S.hL = hl; S.hT = ht; }
    const hitOff = S.st === "assist" || S.st === "visit" || S.st === "sbar" || !!S.sb2 || (S.st === "travel" && S.tr && (S.tr.then === "assist" || S.tr.then === "visit" || S.tr.then === "sbar"));
    const pe = hitOff ? "none" : "auto"; if (S.hitPE !== pe) { S.hit.style.pointerEvents = pe; S.hitPE = pe; }
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height);
    const zk = S.zoom ? (now - S.zoom.t0 >= S.zoom.D ? (S.zoom = null, 1) : S.zoom.k0 + (1 - S.zoom.k0) * backInOut(clamp((now - S.zoom.t0) / S.zoom.D, 0, 1), 0.3)) : 1;
    const ox = bx - L, oy = by - T, sc = u * Math.exp(F.scale) * zk, foot = ICON.foot * sc;
    let G = Mt(ox, oy); G = Mm(G, Mab(Mr(F.tilt), 0, foot)); G = Mm(G, Mr(F.rot)); G = Mm(G, Mq(FS.group[0], FS.group[1])); G = Mm(G, Ms(sc, sc));
    if (S.B.ground && (S.st === "thrown" || S.st === "dizzy" || S.st === "recover" || S.st === "floor")) { const lo = Math.max(49 * Math.hypot(G[1], G[3]), Mp(G, 0, ICON.foot)[1] - oy); G[5] += foot - lo; }
    S.G0 = Mm(Mt(L, T), G);
    const set = m => g.setTransform(m[0] * dpr, m[1] * dpr, m[2] * dpr, m[3] * dpr, m[4] * dpr, m[5] * dpr);
    const alpha = clamp(1 + F.alpha, 0, 1) * S.fade * S.vis; if (alpha <= 0.003) { S.drawn = 0; return; }
    g.globalAlpha = alpha; g.lineCap = "round"; g.lineJoin = "round";
    partJiggle(); S.PMc = {};
    const morph = F.morph, mAll = sm(morph / 0.3), meltOf = p => Math.max(F[p].melt, mAll), shapeA = p => (1 - sm(meltOf(p) / 0.45)) * clamp(1 + F[p].alpha, 0, 1);

    const turnOf = p => F.turn + (S.partJ[p] ? S.partJ[p].lag : 0);
    const behind = th0 => sm((0.25 - Math.cos(th0)) / 0.5);

    { const fl = innerHeight - S.safe.bottom - by; if (fl < half + 4) { const k = clamp(1 - (fl - foot) / (half * 1.2), 0, 1); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = rgba(COL.dark ? [0, 0, 0] : [20, 24, 31], 0.22 * k * alpha); g.beginPath(); g.ellipse(ox, oy + fl - 2, 22 * sc / u * u * (0.6 + 0.4 * k), 3.2, 0, 0, TAU); g.fill(); g.globalAlpha = alpha; } }

    const ring = {};
    { const o = F.orbit, j = S.partJ.orbit, tz = turnOf("orbit"), tau = ICON.orbit.tau + (o.spin || 0), roll = ICON.orbit.roll;
      let e1 = [Math.cos(tau), 0, -Math.sin(tau)], e2 = [0, 1, 0]; e1 = R3.ry(R3.rz(e1, roll), tz); e2 = R3.ry(R3.rz(e2, roll), tz);
      const M = partM("orbit", [0, 0]), A = Mm(M, [e1[0] * 47, e1[1] * 47, e2[0] * 47, e2[1] * 47, 0, 0]);
      ring.orbit = { A, M: Mm(M, Mr(roll)), z1: e1[2], z2: e2[2], turned: Math.abs(wrapA(tz)) + Math.abs(o.spin || 0) > 0.02 }; }
    { const o = F.lower, tz = turnOf("lower"), lid = F.eye.lid, tiltL = -0.38 * F.eye.lidTilt, sel = clamp(ICON.lower.sel * (1 + o.open) - 0.47 * lid, -0.95, 0.95), cel = Math.sqrt(1 - sel * sel), roll = ICON.lower.roll + tiltL;
      let e1 = R3.ry(R3.rz([1, 0, 0], roll), tz), e2 = R3.ry(R3.rz([0, sel, cel], roll), tz);
      const cx = ICON.lower.cx, cy = ICON.lower.cy - 3.5 * lid, M = partM("lower", [cx, cy]), A = Mm(M, [e1[0] * ICON.lower.r, e1[1] * ICON.lower.r, e2[0] * ICON.lower.r, e2[1] * ICON.lower.r, cx, cy]);
      ring.lower = { A, M, z1: e1[2], z2: e2[2], spin: o.spin || 0, sel };
      const k = sel / ICON.lower.sel, lc = [cx + ICON.line.dx, cy + ICON.line.dy * k], M2 = partM("line", lc), lsel = clamp(ICON.line.sel * k, -0.95, 0.95), lcel = Math.sqrt(1 - lsel * lsel);
      let f1 = R3.ry(R3.rz([1, 0, 0], ICON.line.roll + tiltL), tz), f2 = R3.ry(R3.rz([0, lsel, lcel], ICON.line.roll + tiltL), tz);
      ring.line = { A: Mm(M2, [f1[0] * ICON.line.r, f1[1] * ICON.line.r, f2[0] * ICON.line.r, f2[1] * ICON.line.r, lc[0], lc[1]]), M: M2, z1: f1[2], z2: f2[2], lc, roll: ICON.line.roll + tiltL }; }

    const coreG = [];
    { const E = F.eye, ex = S.eyeX, ey = S.eyeY, el = Math.hypot(ex, ey), ea = Math.atan2(ex, ey), shut = clamp(E.lid, 0, 1), droop = E.droop;
      for (let i = 0; i < 3; i++) { const c = ICON.cores[i], p = "core" + i, tz = turnOf(p), cz = Math.cos(tz), szt = Math.sin(tz), z0 = ICON.depth[i];
        const X0 = c[0] * cz + z0 * szt, Zr = -c[0] * szt + z0 * cz, kp = (SLF - z0) / (SLF - Zr);
        const spin = E.spin || 0, ecx = ICON.eye[0], ecy = ICON.eye[1], rx0 = X0 - ecx, ry0 = c[1] - ecy, cs = Math.cos(spin), sn = Math.sin(spin);
        const lidY = -4.67 - c[1], px = ecx + (rx0 * cs - ry0 * sn) + ex * ICON.par[i], py = ecy + (rx0 * sn + ry0 * cs) + ey * ICON.par[i] + droop * 6 + lidY * 0.75 * sm(shut);
        const rxT = Math.sqrt(Math.max(1e-4, (c[2] * cz) ** 2 + (ICON.ell[i] * szt) ** 2)) / c[2], szk = Math.exp(E.size - 0.08 * droop);
        const st2 = sqpq(0.16 * el, ea), nar = 0.5 * E.narrow;
        let m = Mt(px, py); m = Mm(m, Ms(kp * rxT * (1 + 0.1 * shut), kp * (1 - 0.82 * shut))); m = Mm(m, Mq(st2[0] + nar, st2[1])); m = Mm(m, Mr(c[4] * (1 - 0.3 * el) + spin)); m = Mm(m, Ms(szk, szk));
        const M = partM(p, [px, py]); coreG.push({ M: Mm(M, m), c: c, b: behind(tz), da: Zr < 0 ? 1 - 0.5 * sm(-Zr / 24) : 1, i }); } }

    const aimPt = (() => { const ax = F.aimX, ay = F.aimY; const Gi = Minv(S.G0); if (Math.abs(ax) + Math.abs(ay) > 0.5) { const p = Mp(Gi, F.x + ax, F.y + ay); return p; } return Mp(Gi, S.atX, S.atY); })();
    const aimA = Math.atan2(aimPt[1], aimPt[0]);
    const poleG = p => { const o = F[p], j = S.partJ[p], rest = p === "top" ? -Math.PI / 2 : Math.PI / 2, aim = clamp(o.aim, 0, 1);
      const root = lerpA(rest + (o.root || 0), aimA, aim), dir = lerpA(root + (o.rot || 0) + (j ? j.a : 0), aimA, aim);
      const len = 15 * (1 + (o.len || 0) + 0.7 * aim), r0 = 42, sc2 = Math.exp(o.scale || 0), off = [o.x / u + (j ? j.x : 0) + (SPREAD[p][0] * F.spread), o.y / u + (j ? j.y : 0) + (SPREAD[p][1] * F.spread)];
      const ax = off[0] + r0 * Math.cos(root), ay = off[1] + r0 * Math.sin(root), tx = ax + Math.cos(dir) * (len + 3) * sc2, ty = ay + Math.sin(dir) * (len + 3) * sc2;
      const bend = (o.bend || 0) * 0.4 * len, cx = (ax + tx) / 2 - Math.sin(dir) * bend, cy = (ay + ty) / 2 + Math.cos(dir) * bend;
      return { ax, ay, tx, ty, cx, cy, tip: clamp(o.tip, 0, 1), w: ICON.pole * th * sc2, a: shapeA(p) }; };
    const PT = poleG("top"), PB = poleG("bottom");

    const strokeRing = (R, a0, a1, w, style, al) => { if (al <= 0.003) return; set(Mm(G, R.A)); g.beginPath(); g.arc(0, 0, 1, a0, a1); set(Mm(G, R.M || Mt(0, 0))); g.lineWidth = w; g.strokeStyle = style; g.globalAlpha = alpha * al; g.stroke(); g.globalAlpha = alpha; };
    const splitArc = (R, a0, a1, w, style, al, back) => {
      const deep = Math.hypot(R.z1, R.z2); if (deep < 1e-3) { if (!back) strokeRing(R, a0, a1, w, style, al); return; }
      const c = Math.atan2(R.z2, R.z1), off = back ? Math.PI : 0;
      for (let k = -2; k <= 2; k++) { const s0 = Math.max(a0, c + off - Math.PI / 2 + k * TAU), s1 = Math.min(a1, c + off + Math.PI / 2 + k * TAU); if (s1 > s0 + 1e-4) strokeRing(R, s0, s1, w, style, al); } };
    const ink = rgba(S.holeK > 0.01 && COL.dark ? mixc(COL.line, COL.ink, S.holeK) : COL.line), blobsOf = p => meltOf(p) > 0.001;

    const lowA = shapeA("lower"), lineA = shapeA("line");
    const LA0 = ICON.lower.a0 + ring.lower.spin, LA1 = ICON.lower.a1 + ring.lower.spin, NA0 = ICON.line.a0 + ring.lower.spin, NA1 = ICON.line.a1 + ring.lower.spin;
    splitArc(ring.lower, LA0, LA1, ICON.band * th, ink, lowA * 0.9, true);

    const anyAcc = !!(WEAR.hat || WEAR.belt || WEAR.ring || WEAR.blob); let Mhat = null; S.accMs = 0;
    const accDraw = (slot, front, M, al) => { const id = WEAR[slot]; if (!id || !M) return; const a = ACC.get(id); if (!a || a.bad > 2 || !(al > 0.003)) return; if (front ? a.layer === "back" : a.layer === "front") return;
      const k = accK(front), t0 = performance.now(); g.save(); g.globalAlpha = alpha * Math.min(1, al); set(M); g.lineCap = "round"; g.lineJoin = "round";
      try { a.def.draw(g, k); } catch (e) { a.bad++; fail("accessory " + id, e); }
      g.restore(); const w = performance.now() - t0; a.ms += (w - a.ms) * 0.1; S.accMs += w; };
    if (anyAcc) {
      if (WEAR.belt) { ellOf(ring.lower.A, KACC.band); ellFront(ring.lower, KACC.band); KACC.band.spin = ring.lower.spin; }
      if (WEAR.ring) { const E = ellOf(ring.orbit.A, KACC.orbit); E.full = !ring.orbit.turned; if (E.full) { E.a0 = 0; E.a1 = TAU; } else ellFront(ring.orbit, E); }
      if (WEAR.hat) { const a = Math.atan2(PT.ty - PT.cy, PT.tx - PT.cx); Mhat = Mm(G, Mm(Mt(PT.tx, PT.ty), Mr(a + Math.PI / 2))); KACC.pole.len = Math.hypot(PT.tx - PT.ax, PT.ty - PT.ay); KACC.pole.tip = PT.tip; }
      accDraw("belt", false, G, lowA); }

    const anyBack = coreG.some(c => c.b > 0) || (ring.orbit.turned && behind(turnOf("orbit")) > 0);
    const drawOrbit = (al, which) => { const R = ring.orbit; if (!R.turned) { if (which !== "back") strokeRing(R, 0, TAU, ICON.orbitW * th, grads.orbit, al); return; }
      if (which === "back" || which === "all") splitArc(R, 0, TAU, ICON.orbitW * th, grads.orbit, al * (which === "all" ? 0.45 : 1), true);
      if (which === "front" || which === "all") splitArc(R, 0, TAU, ICON.orbitW * th, grads.orbit, al, false); };
    const drawCores = (wf, glowOn) => { const E = F.eye, gl = E.glow; for (const c of coreG) { const a = wf(c) * shapeA("core" + c.i) * c.da; if (a <= 0.003) continue; let col = COL.core[c.i]; if (gl > 0) col = mixc(col, [255, 250, 235], clamp(0.2 * gl, 0, 0.35)); else if (gl < 0) col = mixc(col, COL.disc, clamp(-0.55 * gl, 0, 0.7));
        set(Mm(G, c.M)); g.fillStyle = rgba(col, 1); g.globalAlpha = alpha * a; g.beginPath();
        if (E.fire > 0.01) { const n = 22, rx = c.c[2], ry = c.c[3]; for (let k = 0; k <= n; k++) { const ph = TAU * k / n, rr2 = 1 + E.fire * 0.16 * (Math.sin(3 * ph + now / 90 + c.i * 2) * 0.6 + Math.sin(5 * ph - now / 130 + c.i) * 0.4); const X = rx * rr2 * Math.cos(ph), Y = ry * rr2 * Math.sin(ph); if (k) g.lineTo(X, Y); else g.moveTo(X, Y); } }
        else g.ellipse(0, 0, c.c[2], c.c[3], 0, 0, TAU);
        g.fill(); } g.globalAlpha = alpha; };
    if (anyBack) { drawOrbit(shapeA("orbit"), "back"); drawCores(c => c.b > 0 ? Math.min(1, 4 * c.b) : 0); }
    if (anyAcc) { accDraw("ring", false, G, shapeA("orbit")); accDraw("blob", false, G, shapeA("disc")); accDraw("hat", false, Mhat, PT.a); }

    for (const P of [PT, PB]) { if (P.a <= 0.003) continue; set(G); g.globalAlpha = alpha * P.a; g.strokeStyle = ink; g.lineWidth = P.w; g.beginPath(); g.moveTo(P.ax, P.ay); g.quadraticCurveTo(P.cx, P.cy, P.tx, P.ty); g.stroke(); g.globalAlpha = alpha; }

    const dA = shapeA("disc");
    if (dA > 0.003) { const Md = partM("disc", [0, 0]); set(Mm(G, Md)); g.globalAlpha = alpha * dA; g.beginPath(); const dp = F.disc.drop || 0;
      if (Math.abs(dp) > 0.01) { const n = 48, m = 1.3 * Math.abs(dp), sg = dp > 0 ? 1 : -1; for (let k = 0; k <= n; k++) { const t = TAU * k / n, x = 45 * Math.sin(t) * Math.pow(Math.abs(Math.sin(t / 2)), m), y = sg * (-45 * Math.cos(t) - 14 * Math.abs(dp) * Math.max(0, Math.cos(t)) ** 2); if (k) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); }
      else g.arc(0, 0, 45, 0, TAU);
      g.fillStyle = rgba(COL.disc); g.fill(); g.lineWidth = ICON.rim * th; g.strokeStyle = ink; g.stroke(); g.globalAlpha = alpha; }

    const discEarly = mAll <= 0.001 && F.disc.melt > 0.001 && S.blobs.length > 0;
    if (discEarly) drawBlobs(g, dpr, G, ring, coreG, PT, PB, now, alpha, mAll, sc, "disc");

    if (F.eye.glow > 0.02 && coreG.length) { const c0 = coreG[0], p0 = Mp(Mm(G, c0.M), 0, 0), r = 30 * sc * (1 + 0.35 * F.eye.glow); g.setTransform(dpr, 0, 0, dpr, 0, 0); const gr = g.createRadialGradient(p0[0], p0[1], 0, p0[0], p0[1], r), a0 = clamp((COL.dark ? 0.5 : 0.3) * F.eye.glow, 0, 0.75);
      gr.addColorStop(0, rgba(COL.core[1], a0)); gr.addColorStop(0.5, rgba(COL.core[0], a0 * 0.45)); gr.addColorStop(1, rgba(COL.core[0], 0)); g.fillStyle = gr; g.globalCompositeOperation = COL.dark ? "lighter" : "source-over"; g.beginPath(); g.arc(p0[0], p0[1], r, 0, TAU); g.fill(); g.globalCompositeOperation = "source-over"; }

    drawOrbit(shapeA("orbit"), anyBack ? "front" : "all");
    if (anyAcc) accDraw("ring", true, G, shapeA("orbit"));
    drawCores(c => 1 - (c.b > 0 ? c.b : 0));
    if (anyBack) drawCores(c => c.b > 0 ? 0.45 * c.b : 0);
    splitArc(ring.lower, LA0, LA1, ICON.band * th, ink, lowA, false);
    splitArc(ring.line, NA0, NA1, ICON.lineW * th, grads.line, lineA, false);
    if (anyAcc) accDraw("belt", true, G, lowA);

    for (const P of [PT, PB]) if (P.tip > 0.01) { const p = Mp(G, P.tx, P.ty); blob(g, dpr, p[0], p[1], 6.5 * sc * (1 + 0.6 * P.tip) * (1 + 0.12 * Math.sin(now / 70)), 6.5 * sc * (1 + 0.6 * P.tip), 0, mixc(COL.core[2], COL.core[1], 0.3), 0.35, alpha * P.tip); }
    if (anyAcc) { accDraw("hat", true, Mhat, PT.a); accDraw("blob", true, G, shapeA("disc")); }

    if (F.reach.len > 0.01) { const n = Z.small ? 5 : 7, L2 = F.reach.len * clamp(Math.hypot(aimPt[0], aimPt[1]) - 50, 10, 110), wd = Math.exp(F.reach.width);
      for (let k = 0; k < n; k++) { const f = (k + 1) / n, rad = 44 + L2 * f, wob = Math.sin(now / 120 + k) * 2.5 * f, px = Math.cos(aimA) * rad - Math.sin(aimA) * wob, py = Math.sin(aimA) * rad + Math.cos(aimA) * wob, p = Mp(G, px, py), rs = (9 - 4 * f) * sc * wd;
        blob(g, dpr, p[0], p[1], rs, rs, 0, mixc(COL.disc, COL.core[f > 0.7 ? 2 : 1], sm(f)), 0.5, alpha * sm(F.reach.len * 3 - f * 0.5)); } }

    if (S.blobs.length && (mAll > 0.001 || PARTS.some(p => F[p].melt > 0.001))) drawBlobs(g, dpr, G, ring, coreG, PT, PB, now, alpha, mAll, sc, discEarly ? "rest" : null);
    drawFx(g, dpr, ox, oy, now, alpha);
    S.drawn = 1; S.lastBox = [L, T, CS];
  }
  function blob(g, dpr, X, Y, rx, ry, ang, c, h, al) {
    if (al <= 0.004 || !(rx > 0.05) || !(ry > 0.05)) return; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.translate(X, Y); g.rotate(ang); g.scale(rx, ry);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1); for (let j = 0; j <= 4; j++) { const r = j / 4 * 0.98; gr.addColorStop(r, rgba(c, al * (h + (1 - h) * Math.exp(-4.5 * r * r)))); } gr.addColorStop(1, rgba(c, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill();
  }
  function blobHome(b, G, ring, coreG, PT, PB) {
    const sc = Math.hypot(G[0], G[1]);
    if (b.p === "disc") { const M = Mm(G, partM("disc", [0, 0])); const p = Mp(M, b.x, b.y); return [p[0], p[1], b.rx * sc, b.ry * sc, (b.a || 0) + Math.atan2(G[1], G[0])]; }
    if (b.p === "orbit" || b.p === "lower" || b.p === "line") { const R = ring[b.p], s = b.s + (b.p === "orbit" ? 0 : ring.lower.spin), M = Mm(G, R.A), p = Mp(M, Math.cos(s), Math.sin(s)), q = Mp(M, Math.cos(s + 0.01), Math.sin(s + 0.01)); return [p[0], p[1], b.rx * sc, b.ry * sc, Math.atan2(q[1] - p[1], q[0] - p[0])]; }
    if (b.p === "top" || b.p === "bottom") { const P = b.p === "top" ? PT : PB, t = b.s, a = 1 - t, x = a * a * P.ax + 2 * a * t * P.cx + t * t * P.tx, y = a * a * P.ay + 2 * a * t * P.cy + t * t * P.ty, p = Mp(G, x, y); return [p[0], p[1], b.rx * sc, b.ry * sc, Math.atan2(P.ty - P.ay, P.tx - P.ax) + Math.atan2(G[1], G[0])]; }
    const c = coreG[+b.p[4]]; const M = Mm(G, c.M), p = Mp(M, 0, 0), q = Mp(M, 1, 0), r2 = Mp(M, 0, 1); return [p[0], p[1], b.rx * Math.hypot(q[0] - p[0], q[1] - p[1]), b.ry * Math.hypot(r2[0] - p[0], r2[1] - p[1]), Math.atan2(q[1] - p[1], q[0] - p[0])];
  }
  function blobCol(b) { if (b.c === "orbitheat") { const x = 23 * Math.cos(b.s), y = 47 * Math.sin(b.s); return heatAt(((x + 23) / 46 - (y + 47) / 94 + 1) / 2); } if (b.c === "lineheat") { const x = 54.33 * Math.cos(b.s) + 3.6, y = 21.96 * Math.sin(b.s) - 7.8; return heatAt(((x + 49) / 99 - (y + 3) / 17.13 + 1) / 2); } if (b.c === "line") return COL.line; if (b.c === "disc") return COL.disc; return COL.core[+b.c[4]] || COL.disc; }
  function drawBlobs(g, dpr, G, ring, coreG, PT, PB, now, alpha, mAll, sc, only) {
    const fm = S.form && forms.get(S.form) || forms.get("cloud"), N = S.blobs.length, Rb = 45 * sc, t = now / 1000;
    if (mAll > 0.001 && fm && (S.slotsFor !== S.form || S.slotsN !== N)) { const sl2 = []; for (let j = 0; j < N; j++) { let q = null; try { q = fm.place(j, N, 0, ctx); } catch (e) { q = null; } sl2.push([j, q && fin(q[0]) ? q[0] : 0]); }
      const bs = S.blobs.map((b, j) => [j, S.blobsRest[j] ? S.blobsRest[j].x + 0.01 * S.blobsRest[j].y : 0]); bs.sort((a, b) => a[1] - b[1]); sl2.sort((a, b) => a[1] - b[1]); S.slotOf = new Array(N); bs.forEach((b, k) => { S.slotOf[b[0]] = sl2[k][0]; }); S.slotsFor = S.form; S.slotsN = N; }
    const ox = G[4], oy = G[5], fxs = clamp(Math.min(innerWidth - F.x, F.x) / (2.25 * Rb), 0.45, 1);
    for (let j = 0; j < N; j++) { const b = S.blobs[j], m = Math.max(F[b.p].melt, mAll); if (m <= 0.001) continue; if (only && (only === "disc") !== (b.p === "disc")) continue;
      const hm = blobHome(b, G, ring, coreG, PT, PB); let x = hm[0], y = hm[1], rx = hm[2], ry = hm[3], ang = hm[4]; const own = blobCol(b); let col = own;
      const jig = m * 1.6 * sc; x += Math.sin(t * 2.3 + b.ph) * jig; y += Math.cos(t * 1.9 + b.ph * 1.3) * jig;
      const roundness = sm(m / 0.8), r0 = Math.sqrt(rx * ry); rx = lerp(rx, r0 * 1.15, roundness); ry = lerp(ry, r0 * 1.15, roundness);
      if (mAll > 0.001 && fm) { let q = null; try { q = fm.place(S.slotOf ? S.slotOf[j] : j, N, t, ctx); } catch (e) { q = null; fail("form " + S.form, e); }
        if (q && fin(q[0]) && fin(q[1])) { const d = 0.35 * (j % 7) / 6, e = io(clamp((F.morph - d) / 0.65, 0, 1)), tx = ox + q[0] * Rb * fxs, ty = oy + q[1] * Rb, tr = Math.max(0.3, (fin(q[2]) ? q[2] : 0.25) * Rb), bow = Math.sin(Math.PI * e) * 0.22 * Math.hypot(tx - x, ty - y) * b.side;
          const dx = tx - x, dy = ty - y, dl = Math.hypot(dx, dy) || 1; x = lerp(x, tx, e) - dy / dl * bow; y = lerp(y, ty, e) + dx / dl * bow; rx = lerp(rx, tr, e); ry = lerp(ry, tr, e); col = mixc(own, colKey(q[3], own), sm(e / 0.6)); } }
      blob(g, dpr, x, y, rx, ry, ang, col, 1 - sm(m / 0.8), alpha * sm(m / 0.12)); }
  }


  form("cloud", { place: (j, n, t) => { const r = 1.3 * Math.sqrt((j + 0.5) / n), a = j * 2.39996 + t * 0.35; return [r * Math.cos(a), r * Math.sin(a) * 0.9, 0.26, "own"]; } });
  form("bump", { place: (j, n) => { const x = -1.9 + 3.8 * (j + 0.5) / n, hgt = Math.exp(-x * x / (2 * 0.5 * 0.5)); return [x, 0.9 - 1.95 * hgt, 0.14 + 0.14 * hgt, "out"]; } });
  form("gabor", { place: (j, n, t) => { const x = -2.1 + 4.2 * (j + 0.5) / n, env = Math.exp(-x * x / (2 * 0.8 * 0.8)), y = -1.1 * env * Math.cos(TAU * x / 1.05 - t * 3); return [x, y, 0.12 + 0.11 * env, y < 0 ? "out" : "in"]; } });
  form("bar", { place: (j, n, t) => { const c = j % 2, k = Math.floor(j / 2), m = Math.ceil(n / 2), hgt = 0.86 + 0.08 * Math.sin(t * 2.2), f = (k + 0.5) / m; return [c ? 0.24 : -0.24, 1.25 - 2.5 * hgt * f, 0.2, "heat:" + (0.3 + 0.7 * f).toFixed(3)]; } });
  form("ring", { place: (j, n, t) => { const a = TAU * j / n + t * 0.6; return [1.25 * Math.cos(a), 1.25 * Math.sin(a), 0.16, "heat:" + ((j / n) % 1).toFixed(3)]; } });
  form("heart", { place: (j, n) => { const a = TAU * j / n, x = 16 * Math.pow(Math.sin(a), 3), y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); return [x / 13, y / 13 - 0.1, 0.17, "core0"]; } });


  const FXK = { puff: 1, spark: 1, ember: 1, blob: 1, heart: 1, star: 1, ring: 1, drop: 1, question: 1, exclaim: 1, note: 1 };
  function fx(kind, o) {
    if (!S || !S.on || S.reduced || !FXK[kind]) return false; const u = S.Z.unit, n = clamp(Math.round(o.n || (kind === "puff" ? 4 : kind === "spark" ? 6 : 1)), 1, 12);
    for (let i = 0; i < n; i++) { if (S.fx.length >= 40) S.fx.shift(); const dir = o.dir != null ? o.dir + (rnd() - 0.5) * (o.spread == null ? 1.2 : o.spread) : (kind === "puff" ? (i % 2 ? 0 : Math.PI) + (rnd() - 0.5) * 0.6 : kind === "ember" || kind === "heart" || kind === "note" || kind === "question" || kind === "exclaim" ? -Math.PI / 2 + (rnd() - 0.5) * 0.7 : rnd() * TAU);
      const sp = (o.speed || ({ puff: 40, spark: 160, ember: 22, blob: 70, heart: 34, star: 0, ring: 0, drop: 30, question: 26, exclaim: 30, note: 34 })[kind]) * (0.7 + 0.6 * rnd());
      S.fx.push({ k: kind, x: S.B.x + (o.x || 0) + (kind === "puff" ? (i - (n - 1) / 2) * 9 : 0), y: S.B.y + (o.y != null ? o.y : kind === "question" || kind === "exclaim" || kind === "note" || kind === "heart" ? -62 * u : 0), vx: Math.cos(dir) * sp, vy: Math.sin(dir) * sp, life: o.life || ({ puff: 520, spark: 420, ember: 1600, blob: 700, heart: 1300, star: 1700, ring: 380, drop: 900, question: 1100, exclaim: 900, note: 1300 })[kind], age: 0, r: (o.size || 1) * ({ puff: 7, spark: 3, ember: 2, blob: 5, heart: 5, star: 4, ring: 30, drop: 3, question: 7, exclaim: 7, note: 6 })[kind] * u / 0.594, ph: rnd() * TAU, i, n, c: o.color || null }); }
    kick(); return true;
  }
  function drawFx(g, dpr, ox, oy, now, alpha) {
    if (!S.fx.length) return; const dt = S.dt, Lx = S.cvL, Ty = S.cvT;
    for (let i = S.fx.length - 1; i >= 0; i--) { const p = S.fx[i]; p.age += dt; if (p.age >= p.life) { S.fx.splice(i, 1); continue; } const f = p.age / p.life, h = dt / 1000;
      if (p.k === "star") { const a = p.ph + now / 260 + p.i * TAU / p.n; p.x = S.B.x + Math.cos(a) * 30 * S.Z.unit / 0.594; p.y = S.B.y - 40 * S.Z.unit / 0.594 + Math.sin(a) * 7; } else { p.x += p.vx * h; p.y += p.vy * h; if (p.k === "spark" || p.k === "drop") p.vy += 600 * h; p.vx *= Math.exp(-h * 2); p.vy *= p.k === "spark" || p.k === "drop" ? 1 : Math.exp(-h * 1.5); }
      const X = p.x - Lx, Y = p.y - Ty, a = alpha * (1 - sm((f - 0.6) / 0.4)) * sm(f / 0.08); if (a <= 0.003) continue; g.setTransform(dpr, 0, 0, dpr, 0, 0); g.globalAlpha = a;
      const c = p.c ? colKey(p.c) : null;
      if (p.k === "puff") { g.fillStyle = rgba(COL.dark ? [150, 160, 175] : [160, 168, 180], 0.5); g.beginPath(); g.arc(X, Y, p.r * (0.6 + f), 0, TAU); g.fill(); }
      else if (p.k === "spark" || p.k === "star") { const s = p.r * (p.k === "star" ? 1 : 1 - f * 0.5); g.fillStyle = rgba(c || (p.k === "star" ? COL.core[2] : COL.core[p.i % 3]), 1); g.beginPath(); for (let k = 0; k < 8; k++) { const r = k % 2 ? s * 0.38 : s, an = k * Math.PI / 4 + p.ph; if (k) g.lineTo(X + Math.cos(an) * r, Y + Math.sin(an) * r); else g.moveTo(X + Math.cos(an) * r, Y + Math.sin(an) * r); } g.closePath(); g.fill(); }
      else if (p.k === "ember" || p.k === "blob") blob(g, dpr, X, Y, p.r * (1 - 0.3 * f), p.r * (1 - 0.3 * f), 0, c || COL.core[p.i % 3], 0.3, a);
      else if (p.k === "ring") { g.strokeStyle = rgba(c || COL.core[1], 0.8); g.lineWidth = 2; g.beginPath(); g.arc(X, Y, p.r * (0.3 + 0.9 * f), 0, TAU); g.stroke(); }
      else if (p.k === "heart") { const s = p.r * (0.8 + 0.4 * sm(f / 0.2)); g.fillStyle = rgba(c || COL.core[0], 1); g.beginPath(); g.moveTo(X, Y + s * 0.9); g.bezierCurveTo(X - s * 1.6, Y - s * 0.2, X - s * 0.6, Y - s * 1.3, X, Y - s * 0.45); g.bezierCurveTo(X + s * 0.6, Y - s * 1.3, X + s * 1.6, Y - s * 0.2, X, Y + s * 0.9); g.fill(); }
      else if (p.k === "drop") { g.fillStyle = rgba(c || [120, 190, 240], 0.9); g.beginPath(); g.moveTo(X, Y - p.r * 1.6); g.quadraticCurveTo(X + p.r, Y, X, Y + p.r); g.quadraticCurveTo(X - p.r, Y, X, Y - p.r * 1.6); g.fill(); }
      else if (p.k === "question" || p.k === "exclaim" || p.k === "note") { const s = p.r, pop = 1 + 0.25 * Math.sin(Math.min(1, f * 4) * Math.PI); g.strokeStyle = rgba(c || COL.text, 0.95); g.fillStyle = g.strokeStyle; g.lineWidth = Math.max(1.6, s * 0.28); g.beginPath();
        if (p.k === "question") { g.arc(X, Y - s * 0.45 * pop, s * 0.42 * pop, Math.PI * 1.05, Math.PI * 2.3); g.lineTo(X, Y + s * 0.15 * pop); g.stroke(); g.beginPath(); g.arc(X, Y + s * 0.62 * pop, g.lineWidth * 0.55, 0, TAU); g.fill(); }
        else if (p.k === "exclaim") { g.moveTo(X, Y - s * 0.9 * pop); g.lineTo(X, Y + s * 0.2 * pop); g.stroke(); g.beginPath(); g.arc(X, Y + s * 0.62 * pop, g.lineWidth * 0.55, 0, TAU); g.fill(); }
        else { g.moveTo(X + s * 0.35, Y + s * 0.5); g.lineTo(X + s * 0.35, Y - s * 0.8); g.lineTo(X + s * 0.85, Y - s * 0.55); g.stroke(); g.beginPath(); g.ellipse(X, Y + s * 0.55, s * 0.4, s * 0.3, -0.4, 0, TAU); g.fill(); } } }
    g.globalAlpha = alpha;
  }


  function buildCanvas() {
    const Z = S.Z, dpr = Math.min(Z.dprMax, Math.max(1, window.devicePixelRatio || 1)); S.dpr = dpr;
    S.cv.style.width = S.cv.style.height = Z.CS + "px"; S.cv.width = S.cv.height = Math.round(Z.CS * dpr); S.cvL = S.cvT = null;
    S.hit.style.width = S.hit.style.height = 2 * Z.hitR + "px"; S.hR = Z.hitR; S.hL = S.hT = null;
    S.blobs = makeBlobs(Z.blobs); S.capx = Z.small ? 1.7 : 2.2;
    S.blobsRest = S.blobs.map(b => { const part = b.p; let x = b.x, y = b.y; if (part === "orbit") { const tau = ICON.orbit.tau, r = ICON.orbit.roll, X = 47 * Math.cos(tau) * Math.cos(b.s), Y = 47 * Math.sin(b.s); x = X * Math.cos(r) - Y * Math.sin(r); y = X * Math.sin(r) + Y * Math.cos(r); } else if (part === "lower" || part === "line") { const I = part === "lower" ? ICON.lower : ICON.line, cx = part === "lower" ? I.cx : ICON.lower.cx + I.dx, cy = part === "lower" ? I.cy : ICON.lower.cy + I.dy, X = I.r * Math.cos(b.s), Y = I.r * I.sel * Math.sin(b.s); x = cx + X * Math.cos(I.roll) - Y * Math.sin(I.roll); y = cy + X * Math.sin(I.roll) + Y * Math.cos(I.roll); } else if (part === "top" || part === "bottom") { x = 0; y = (part === "top" ? -1 : 1) * (45 + 15 * b.s); } return { part, x, y, rx: b.rx, ry: b.ry }; });
    S.slotsFor = null;
    ctx.size.unit = Z.unit; ctx.size.r = 49 * Z.unit; ctx.size.icon = Z.icon; ctx.small = Z.small;
  }
  function mountDom() {
    const lay = document.createElement("div"); lay.className = "gsp-layer"; lay.setAttribute("aria-hidden", "true");
    const cv = document.createElement("canvas"); cv.className = "gsp-cv"; cv.setAttribute("aria-hidden", "true");
    const hit = document.createElement("div"); hit.className = "gsp-hit"; hit.setAttribute("aria-hidden", "true");
    const pr = document.createElement("div"); pr.className = "gsp-safe";
    lay.append(cv, hit, pr); document.body.appendChild(lay);
    S.lay0 = lay; S.cv = cv; S.hit = hit; S.safeProbe = pr; S.g = cv.getContext("2d");
    hit.addEventListener("pointerdown", onPress); hit.addEventListener("pointermove", onPressMove);
    hit.addEventListener("pointerup", e => onPressUp(e, false)); hit.addEventListener("pointercancel", e => onPressUp(e, true)); hit.addEventListener("lostpointercapture", e => { if (S && S.pressId === e.pointerId) onPressUp(e, true); });
    hit.addEventListener("contextmenu", e => { try { e.preventDefault(); } catch (er) {} });
    hit.addEventListener("dragstart", e => { try { e.preventDefault(); } catch (er) {} });
  }


  function kick() { if (!S || !S.on || S.raf || S.inFrame || document.hidden) return; S.last = performance.now() - 16.7; S.raf = requestAnimationFrame(frame); }
  function frame(now) {
    S.raf = 0; if (!S || !S.on) return; const s0 = S, t0 = performance.now(); S.inFrame = true;
    let dt = now - S.last; S.last = now; if (!(dt > 0.5)) dt = 16.7; if (dt > 50) dt = 50; S.now = now; S.dt = dt; S.frames++;
    if (S.intv.length > 600) S.intv.shift(); S.intv.push(dt);
    try {
      if (S.lay.dirty && now - S.lay.t > 350) measure();
      if (now - (S.underT || 0) > 1500) { S.underT = now; checkUnder(); }
      updCtx(now, dt);
      if (!S.still) { physics(now, dt); if (S !== s0 || !S.on) return; brain(now, dt); } compose(now, dt); draw(now);
      if (S.handoff && S.drawn) { S.handoff = false; host("handoff"); }
    } catch (e) { fail("frame", e); if (S === s0 && ++S.bad > 20) { stop(); return; } }
    if (S !== s0 || !S.on) return; S.inFrame = false; const w = performance.now() - t0; if (S.work.length > 600) S.work.shift(); S.work.push(w);
    if (S.still && S.drawn) { S.parked = true; return; }
    if (S.st === "sleep" && !S.nap && S.sleepSettle && now - S.sleepSettle > 2600 && !S.stirOn && !slMov && !S.fx.length && !S.active.some(it => it.d.layer !== "base" && it.out < 0)) { S.parked = true; emit("rest", {}); return; }
    if (S.st === "sleep" && S.nap && now - (S.sleepSettle || now) > 2600 && !S.stirOn && !slMov && !S.fx.length && !S.active.some(it => it.d.layer !== "base" && it.out < 0)) { S.parked = true; return; }
    S.parked = false; S.raf = requestAnimationFrame(frame);
  }
  function boxOf(el, now, key) {
    const c = S.boxes[key]; if (c && c.el === el && now - c.t < 300) return c.r; const r = el.getBoundingClientRect(); S.boxes[key] = { el, t: now, r }; return r; }
  function updCtx(now, dt) {
    const B = S.B, P = S.ptr; ctx.now = now; ctx.dt = dt; ctx.t = (now - S.t0) / 1000; ctx.mode = "pet"; ctx.state = S.st; ctx.stateMs = now - S.stT; ctx.small = S.Z.small; ctx.reduced = S.reduced; ctx.touch = !!S.touch;
    ctx.theme = COL.dark ? "dark" : "light"; ctx.cvd = COL.cvd; ctx.view.w = innerWidth; ctx.view.h = innerHeight;
    const cb = ctx.body; cb.x = B.x; cb.y = B.y; cb.vx = B.vx; cb.vy = B.vy; cb.speed = Math.hypot(B.vx, B.vy); cb.rot = B.rot; cb.ground = !!B.ground; cb.peek = !!(S.home && S.home.peek); if (S.home) { cb.home.x = S.home.x; cb.home.y = S.home.y; }
    cb.wall = S.st === "cling" || S.st === "slide" ? S.cling.side : (S.impT && now - S.impT < 250 ? ctx.impact.side : null);
    const cp = ctx.pointer; cp.x = P.x; cp.y = P.y; cp.vx = P.vx; cp.vy = P.vy; cp.speed = Math.hypot(P.vx, P.vy); cp.type = P.type; cp.down = !!P.down; cp.idleMs = P.t ? now - P.moved : 1e9; cp.near = P.x >= 0 ? Math.hypot(P.x - B.x, P.y - B.y) : 1e9; cp.over = P.over || "none"; cp.on = cp.near < 49 * S.Z.unit;
    ctx.press = S.press && S.press.phase !== "grab" ? { x: S.press.x, y: S.press.y, ms: now - S.press.t0, phase: S.press.phase, dx: S.press.nx || 0, dy: S.press.ny || -1 } : null;
    ctx.slider = S.sl ? { x: S.sl.tx, y: S.sl.ty, dir: S.sl.dir, vertical: S.sl.vert, active: true, ms: now - S.sl.t0 } : null;

    const V = S.visit, fe = V && V.type !== "text" ? V.el : S.figEl;
    if (fe) { const r = boxOf(fe, now, "fig"), own = fe === S.figEl && !(V && V.mimic); ctx.figure = { x: own ? S.figX : V.x, y: own ? S.figY : V.y, left: r.left, top: r.top, right: r.right, bottom: r.bottom, w: r.width, h: r.height, id: fe.id || "", visit: !!V, mimic: V && V.mimic ? V.mimic : "", ms: own ? now - S.figT : now - V.t0 }; } else ctx.figure = null;
    if (V && V.type === "text") { const r = boxOf(V.el, now, "txt"); ctx.text = { kind: V.kind, id: V.id, x: r.left, y: r.top, w: r.width, h: r.height }; } else ctx.text = null;
    ctx.read = S.readBlock ? { x: S.fk === "read" ? S.atX : S.readBlock.l - scrollX, y: S.readY, kind: S.readBlock.k || "p" } : null;
    ctx.flick.ms = S.flicks.length ? now - S.flicks[S.flicks.length - 1] : 1e9; S.flicks = S.flicks.filter(t => now - t < 20000); ctx.flick.count = S.flicks.length; ctx.flick.dizzy = clamp(S.dizzy, 0, 2) / 2;
    ctx.impact.ms = S.impT ? now - S.impT : 1e9;
    ctx.game = null; ctx.streak = S.streak;
  }



  function start(mode, opts) {
    opts = opts || {}; const from = opts.from === "header" || opts.from === "load" ? opts.from : "menu";
    if (S && S.on) { if (S.st === "home" || S.homing) { S.homing = null; S.tr = null; setSt("follow"); host("out"); emit("wake", { from }); } if (S.st === "sleep") wakeUp(); kick(); return true; }
    if (!document.body) return false;
    const now = performance.now();
    S = { on: true, mode: "pet", from, t0: now, now, last: now, dt: 16, raf: 0, frames: 0, work: [], intv: [], bad: 0, Z: sizeClass(), fade: 1,
      B: { x: 0, y: 0, vx: 0, vy: 0, ax: 0, ay: 0, pvx: 0, pvy: 0, rot: 0, w: 0, ground: false }, sp: [0, 0, 0, 0], lean: 0, crouch: 0,
      st: "enter", stT: now, stD: {}, tr: null, active: [], lastIn: {}, lastClip: "", nextAct: now + 2200, nextBlink: now + 1400, autoBlink: 0,
      ptr: { x: -1, y: -1, vx: 0, vy: 0, t: 0, moved: 0, type: "", el: null, over: "none", fig: null, down: false }, tch: { x: 0, y: 0, t: 0 }, scr: { y: scrollY, vy: 0, t: 0 }, scrOff: [0, 0],
      lay: { dirty: true, t: -1e9, blocks: [], figs: [], colR: innerWidth - 16, toc: null, h2: [], texts: [], docH: 0 }, safe: { top: 0, right: 0, bottom: 0, left: 0 },
      gz: [0, 0, 0, 0], ms: [0, 0], msT: 0, eyeX: 0, eyeY: 0, glowA: 0, narA: 0, droopA: 0, flare: 0, flinch: 0, emerge: 1,
      fk: "none", fkT: now, atX: 0, atY: 0, readBlock: null, readY: null, rs: null, dodgeY: 0, dodgeUntil: 0, lastAct: now,
      sl: null, figEl: null, figT: 0, figX: 0, figY: 0, visit: null, press: null, pressId: null, grab: null, flicks: [], hits: [], dizzy: 0,
      partJ: {}, PMc: {}, stirOn: false, fx: [], blobs: [], reduced: matchMedia("(prefers-reduced-motion: reduce)").matches, touch: false,
      game: null, gstate: null, bias: null, gameT: now, lvx: 0, lvy: 0,
      streak: 0, toss: null, hard: null, hardL: [], sulk: 0, zf: { f: null, ms: 0, fired: false, gone: 0 }, zt: { x: null, ms: 0, fired: false, gone: 0 }, readOf: new Map(), boxes: {}, holeK: 0, holeLn: 0, calmAt: null, accMs: 0,
      fq: { px: null, py: 0, pt: 0, rev: [], ax: 0, ay: 0, sx: 0, sy: 0, tx: 0, ty: 0 }, fid: null, fa: 0, fw: 0, joy: 0, vis: 1, hidMode: false, hidSince: 0, hello: null, driftT: -1e9 };
    hv.fill(0); sl.fill(0); spend[0] = spend[1] = 0; slMov = false;
    readColours(); mountDom(); buildCanvas(); readSafe();
    try { measure(); } catch (e) { fail("measure", e); }
    if (from === "header" || from === "menu") TOUCHED = true; ENG = from === "header" ? Math.max(ENG, 0.7) : from === "menu" ? Math.max(ENG, 0.65) : ENG_SET ? ENG : 0.45; ENG_SET = true; ctx.engage = +ENG.toFixed(3);
    ctx.streak = 0; ctx.best = bestGet(); ctx.from = from; ctx.fixit = null; ctx.text = null; ctx.scrollBand = null; ctx.scrollbar = null; ctx.chapter = null; SLOTS.forEach(k => { ctx.wear[k] = WEAR[k]; });
    S.home = home(); const W = innerWidth, Z = S.Z, hr = holeRect(), g = opts.grab;
    host("out");
    if (hr) S.holeLn = Math.log(Math.max(20, hr.w) / Z.icon);
    if (from === "header" && g && fin(+g.x) && fin(+g.y)) {
      const ox = fin(+g.ox) ? +g.ox : 0, oy = fin(+g.oy) ? +g.oy : 0; S.B.x = +g.x - ox; S.B.y = +g.y - oy; S.ptr.x = +g.x; S.ptr.y = +g.y; S.ptr.type = g.type || "mouse"; S.ptr.t = now; S.ptr.moved = now; S.touch = g.type === "touch";
      S.holeK = hr ? 0.6 : 0;
      if (!g.up) { S.pressId = g.id; S.press = { x0: +g.x, y0: +g.y, x: +g.x, y: +g.y, t0: now, type: g.type || "mouse", phase: "grab", bx: S.B.x, by: S.B.y, shove: now + 700, samples: Array.isArray(g.samples) ? g.samples.slice(-8) : [[now, +g.x, +g.y]] };
        S.grab = { ox, oy }; S.st = "held"; S.stT = now; S.handoff = true; let lost = false; try { S.hit.setPointerCapture(g.id); } catch (e) { lost = true; }
        if (lost) { S.pressId = null; S.press = null; S.grab = null; S.st = "thrown"; S.stT = now; } }
      else { const vx = +g.vx || 0, vy = +g.vy || 0, sp = Math.hypot(vx, vy); S.handoff = true;
        if (S.reduced) { S.calmAt = [S.B.x, S.B.y]; S.st = "calm"; }
        else { S.B.vx = sp > TUNE.throwMin ? vx : vx * 0.5; S.B.vy = sp > TUNE.throwMin ? vy : vy * 0.5; S.st = "thrown"; S.stT = now; if (sp > TUNE.throwMin) tossArm(vx, vy, false); } }

      S.droopA = 0.5; S.glowA = -0.35; S.flare = 1.05; S.autoBlink = now + 140;
      if (!S.reduced) { const dx = S.ptr.x - (hr ? hr.x + hr.w / 2 : S.B.x), dy = S.ptr.y - (hr ? hr.y + hr.h / 2 : S.B.y - 40); kickStrain(0.3, Math.atan2(dx, dy), 26); for (let i = 0; i < 8; i++) stirVel(i, -dx / (Math.hypot(dx, dy) || 1) * (10 + 10 * hash(i, 31)), -dy / (Math.hypot(dx, dy) || 1) * (10 + 10 * hash(i, 32)), (hash(i, 33) - 0.5) * 0.8); } }
    else if (S.reduced) { S.B.x = S.safe.left + 49 * Z.unit + 14; S.B.y = innerHeight - S.safe.bottom - 61.5 * Z.unit - 12; S.st = "calm"; }
    else if (holeIn(hr)) { S.B.x = hr.x + hr.w / 2; S.B.y = hr.y + hr.h / 2; S.holeK = 1; travelTo(S.home.x, S.home.y, { h: 70, ms: 820, pre: 200, track: () => { const q = S.home; return [q.x, q.y]; } }); S.tr.pop = true; }
    else { S.B.x = W + 70 * Z.unit; S.B.y = S.home.y - 30; travelTo(S.home.x, S.home.y, { h: 60, ms: 900, track: () => { const q = S.home; return [q.x, q.y]; } }); }
    S.ro = new ResizeObserver(() => { if (S) S.lay.dirty = true; }); S.ro.observe(document.body);
    S.mo = new MutationObserver(() => { if (!S) return; const k = COL.key; readColours(); if (COL.key !== k) { want("theme", { react: true }); emit("theme", { theme: COL.dark ? "dark" : "light", cvd: COL.cvd }); kick(); } }); S.mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-cvd"] });
    S.mqD = matchMedia("(prefers-color-scheme: dark)"); S.onD = () => { if (!S) return; readColours(); want("theme", { react: true }); kick(); }; S.mqD.addEventListener("change", S.onD);
    S.mqR = matchMedia("(prefers-reduced-motion: reduce)"); S.onR = e => { if (!S) return; S.reduced = e.matches;
      if (S.reduced) { S.active.forEach(it => { if (it.d.layer === "body" || it.d.layer === "over") beginOut(it); }); fixEnd("gone"); S.sb2 = null; S.visit = null; S.tr = null;
        if (S.homing) { S.homing.fade = S.now; setSt("home"); } else if (S.st !== "held") { if (S.st === "press" && S.press) S.press.phase = "calm"; else setSt("calm"); } }
      else if (S.st !== "held" && S.st !== "home") setSt("follow"); kick(); }; S.mqR.addEventListener("change", S.onR);
    sensors(true);
    emit("start", { mode: "pet", from }); emit("appear", {}); emit("wake", { from });
    if (S.st === "held") want("grab", { react: true, force: true }); else if (from !== "header") setTimeout(() => { if (S && S.on && S.st !== "held" && S.st !== "press") want("greet", { react: true, force: true }); }, S.reduced ? 100 : 950);
    kick(); return true;
  }
  function stop(fromHome) {
    if (!S) return; const s = S; s.on = false; if (s.raf) cancelAnimationFrame(s.raf); s.raf = 0; sensors(false);
    try { s.ro && s.ro.disconnect(); s.mo && s.mo.disconnect(); s.mqD && s.mqD.removeEventListener("change", s.onD); s.mqR && s.mqR.removeEventListener("change", s.onR); } catch (e) {}
    if (s.pressId != null) { try { s.hit.releasePointerCapture(s.pressId); } catch (e) {} }
    if (s.fix && s.fix.mark) s.fix.mark.remove(); if (s.lay0) s.lay0.remove(); try { if (s.dock && s.dock.mo) s.dock.mo.disconnect(); } catch (e) {} s.dock = null; ctx.dock = null;
    S = null; ctx.fixit = null; ctx.scrollbar = null; ctx.scrollBand = null; ctx.text = null; ctx.figure = null; ctx.streak = 0;
    if (!fromHome) host("back", { wobble: false, why: "stop" });
    emit("stop", {});
  }


  api.game = {
    register: mod => mod === null || (!!mod && typeof mod === "object"),
    state: () => null,
    save: () => false,
    bias: obj => { if (!S) return; S.bias = obj && typeof obj === "object" ? Object.assign({}, obj) : null; },
    active: () => false,
    reset: () => {}
  };


  const stat = a => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); return { n: s.length, median: +s[s.length >> 1].toFixed(3), p95: +s[Math.min(s.length - 1, Math.floor(s.length * 0.95))].toFixed(3), max: +s[s.length - 1].toFixed(3) }; };
  const poseCopy = () => JSON.parse(JSON.stringify({ g: Object.assign({}, ...GK.map(k => ({ [k]: F[k] }))), eye: F.eye, reach: F.reach, parts: Object.fromEntries(PARTS.map(p => [p, F[p]])), strain: FS }));
  api.debug = {
    state: () => S ? { on: S.on, mode: S.mode, state: S.st, x: +S.B.x.toFixed(1), y: +S.B.y.toFixed(1), vx: Math.round(S.B.vx), vy: Math.round(S.B.vy), rot: +S.B.rot.toFixed(3), home: S.home, focus: { kind: S.fk, x: Math.round(S.atX), y: Math.round(S.atY) }, eye: [+S.eyeX.toFixed(3), +S.eyeY.toFixed(3)],
      active: S.active.map(it => ({ name: it.d.name, layer: it.d.layer, w: +it.w.toFixed(3), t: +it.t.toFixed(3), out: it.out >= 0 })), small: S.Z.small, icon: S.Z.icon, canvas: S.Z.CS, dpr: S.dpr, hitR: S.Z.hitR, reduced: S.reduced, parked: !!S.parked, raf: !!S.raf, stir: S.stirOn, slosh: slMov, turn: +(sl[0] - TAU * Math.round(sl[0] / TAU)).toFixed(3), press: S.press ? S.press.phase : null, emerge: +S.emerge.toFixed(3), strain: +Math.hypot(FS.group[0], FS.group[1]).toFixed(4), frames: S.frames, morph: +F.morph.toFixed(3), form: S.form, game: false,
      from: S.from, streak: S.streak, best: ctx.best, toss: !!S.toss, landed: !!S.landed, hardThrows: S.hardL.length, sulk: !!S.sulk, wear: Object.assign({}, WEAR), acc: +S.accMs.toFixed(3), holeK: +S.holeK.toFixed(3), homing: S.homing ? S.homing.why : null,
      engage: +ENG.toFixed(3), act: +act().toFixed(3), touched: TOUCHED, hidden: !!S.hidMode, vis: +S.vis.toFixed(3), hellos: HELLO_N, mood: +MOOD.toFixed(3),
      float: S.flt ? { phase: S.flt.phase, kind: S.flt.kind, stay: S.flt.stay, style: S.flt.style, hang: Math.round(S.flt.hang), stayMs: Math.round(S.flt.stayMs), D: Math.round(S.flt.D || 0) } : null,
      visit: S.visit ? { id: S.visit.id, mimic: S.visit.mimic || "", type: S.visit.type || "figure" } : null, flare: +S.flare.toFixed(3), dancePending: !!S.dance, danceAgo: S.danceT ? Math.round(S.now - S.danceT) : null,
      dock: S.dock ? { mood: S.dock.mood, zoomed: S.dock.zoomed, inDialog: !!(S.lay0 && S.dock.dlg && S.lay0.parentNode === S.dock.dlg), wasOff: S.dock.wasOff, tile: S.dock.tile ? S.dock.tile.getAttribute("data-key") || "?" : null } : null, layerIn: S.lay0 && S.lay0.parentNode ? S.lay0.parentNode.nodeName.toLowerCase() : null, fix: S.fix ? { kind: S.fix.kind, phase: S.fix.phase } : null, sbar: S.sb2 ? { kind: S.sb2.kind, phase: S.sb2.phase } : null, chapter: ctx.chapter, ended: !!S.ended, calmAt: S.calmAt } : { on: false },
    pose: () => S ? poseCopy() : null,
    ctx: () => JSON.parse(JSON.stringify(ctx)),
    frames: () => S ? { work: stat(S.work), interval: stat(S.intv) } : null,
    resetFrames: () => { if (S) { S.work = []; S.intv = []; } },
    events: () => evlog.slice(),
    errors: () => errs.slice(),
    tune: o => { if (o && typeof o === "object") for (const k in o) if (k in TUNE && fin(+o[k])) TUNE[k] = +o[k]; return Object.assign({}, TUNE); },
    seed: n => { seed0 = (+n || 1) >>> 0; fseed = ((+n || 1) * 2654435761) >>> 0; MOOD = 0.5; FLT_LAST = { style: -1, bow: 1 }; },
    flick: (vx, vy, self) => { if (!S || !S.on || S.reduced) return false; const B = S.B; B.vx = +vx || 0; B.vy = +vy || 0; B.w = clamp(B.vx / (49 * S.Z.unit) * 0.35, -26, 26); B.ground = false; S.landed = false; S.clung = false; S.hits = []; S.tr = null; S.flicks.push(S.now); setSt("thrown"); want("throw", { react: true, force: true }); S.hard = null; tossArm(B.vx, B.vy, !!self); emit("flick", { vx: Math.round(B.vx), vy: Math.round(B.vy), speed: Math.round(Math.hypot(B.vx, B.vy)) }); kick(); return true; },
    gust: v => { if (!S) return false; slKick(+v || 0, 0); kick(); return true; },
    place: (x, y) => { if (!S) return; S.B.x = +x; S.B.y = +y; S.tr = null; setSt("follow"); },
    still: on => { if (!S) return; S.still = !!on; S.parked = false; if (!on) kick(); else { S.drawn = 0; kick(); } },
    box: () => S && S.lastBox ? { left: S.lastBox[0], top: S.lastBox[1], size: S.lastBox[2], x: +F.x.toFixed(1), y: +F.y.toFixed(1), hit: S.hit.getBoundingClientRect().toJSON(), pe: S.hitPE } : null,

    run: name => { const d = clips.get(name); if (!d) return { name, ok: false, error: "no such clip" }; const r = blank(); let worst = 0, nan = 0, err = null, frames = 0; const info = { seed: 0.37, side: 1, play: 1, ms: 0, dur: d.dur, loops: 0, weight: 1, opts: {} };
      const n = Math.max(2, Math.ceil(d.dur / 16.7)); const scan = (o, f) => { for (const k in o) { const v = o[k]; if (v && typeof v === "object") scan(v, f); else f(v); } };
      for (let i = 0; i <= n; i++) { const t = i / n; zero(r); info.ms = t * d.dur; try { d.update(Math.min(t, d.loop ? 0.9999 : 1), r, ctx, info); } catch (e) { err = String(e && e.message || e).slice(0, 160); break; } frames++; scan(r, v => { if (typeof v === "number" && !fin(v)) nan++; }); }
      let end = 0; if (!err) { zero(r); try { d.update(d.loop ? 0 : 1, r, ctx, info); } catch (e) { err = String(e); } scan(r, v => { if (typeof v === "number" && fin(v) && Math.abs(v) > end) end = Math.abs(v); }); }
      let seam = 0; if (!err && d.loop) { const a = blank(), b = blank(); try { d.update(0, a, ctx, info); d.update(0.99999, b, ctx, info); } catch (e) {} const fa = [], fb = []; scan(a, v => fa.push(v)); scan(b, v => fb.push(v)); fa.forEach((v, i) => { if (fin(v) && fin(fb[i])) seam = Math.max(seam, Math.abs(v - fb[i])); }); }
      return { name, ok: !err && !nan, error: err, frames, nan, end: +end.toFixed(4), seam: +seam.toFixed(4), loop: d.loop, layer: d.layer, tags: d.tags, principles: d.principles.length }; },
    runAll: () => [...clips.keys()].map(n => api.debug.run(n)),
    rest: () => { if (!S) return null; let m = 0; const chk = (o, base) => { for (const k in o) { const v = o[k]; if (v && typeof v === "object") chk(v, k); else if (typeof v === "number") { if (base === "" && (k === "x" || k === "y" || k === "rot" || k === "tilt")) continue; m = Math.max(m, Math.abs(v)); } } };
      const live = S.active.filter(it => it.d.layer !== "base"); return { clipsLeft: live.map(it => it.d.name), springs: S.stirOn || slMov, strain: +Math.hypot(S.sp[0], S.sp[1]).toFixed(4) }; },
    lint: () => { const out = []; for (const d of clips.values()) { const r = api.debug.run(d.name), issues = []; if (!d.tags.length) issues.push("no tags"); if (!d.principles.length) issues.push("no principles"); if (d.principles.some(p => !PRINCIPLES[p])) issues.push("unknown principle"); if (!r.ok) issues.push("error or not a number"); if (!d.loop && r.end > 0.02) issues.push("does not end at rest (" + r.end + ")"); if (d.loop && r.seam > 0.05) issues.push("loop seam " + r.seam); if (issues.length) out.push({ name: d.name, pack: d.pack, issues }); } return out; },
    setPack: n => { packName = String(n || ""); },

    fixit: kind => !!(S && S.on && fixStart(kind === "period" || kind === "pixel" ? kind : null)),
    thumb: () => S ? thumb() : null,
    hole: () => S ? holeRect() : (window.GSPetHost && GSPetHost.hole ? GSPetHost.hole() : null),
    layout: () => S ? { h2: S.lay.h2.map(c => ({ id: c.id, index: c.index, title: c.title, y: Math.round(c.t) })), texts: S.lay.texts.map(x => ({ kind: x.kind, id: x.id, y: Math.round(x.t), h: Math.round(x.b - x.t) })), figs: S.lay.figs.map(f => ({ id: f.id, y: Math.round(f.t), h: Math.round(f.b - f.t) })), docH: S.lay.docH } : null,
    accessory: id => { const a = ACC.get(id); return a ? { id: a.id, slot: a.slot, layer: a.layer, ms: +a.ms.toFixed(4), bad: a.bad, pack: a.pack } : null; },

    mimic: (name, el) => { if (!S || !S.on || !el || !clips.get(name) || ["press", "held", "thrown", "home"].includes(S.st)) return false; const fig = el.matches && el.matches("figure, .fig"), tx = fig ? null : (S.lay.texts || []).find(q => q.el === el || q.el.contains(el));
      if (!fig && !tx) return false; const r = el.getBoundingClientRect(); if (!visible(r)) return false; const pt = [clamp(r.right - 40, r.left + 10, innerWidth - 10), clamp(0.4 * innerHeight, Math.max(r.top, 0) + 20, Math.min(r.bottom, innerHeight) - 20)];
      S.mimicT = S.now; S.visit = { el: fig ? el : tx.el, x: pt[0], y: pt[1], t0: S.now, morphAt: Infinity, morphed: true, mimic: name, type: fig ? "figure" : "text", kind: fig ? null : tx.kind, id: fig ? el.id || "" : tx.id };
      const sp = visitSpot(); if (!sp) { S.visit = null; return false; } S.tr = null; setSt("follow"); travelTo(sp[0], sp[1], { then: "visit", h: 40, track: () => visitSpot() }); emit("figure", { phase: "visit", id: S.visit.id, mimic: name, type: S.visit.type }); return true; },
    only: list => { ONLY = Array.isArray(list) ? new Set(list.map(String)) : null; return ONLY ? [...ONLY] : null; },
    nextFloat: k => { FLT_NEXT = k === "fall" || k === "stay" || k === "home" ? k : null; return FLT_NEXT; },
    engage: (v, touched) => { if (fin(+v)) { ENG = clamp(+v, 0, 1); ENG_SET = true; ctx.engage = +ENG.toFixed(3); TOUCHED = touched != null ? !!touched : ENG >= 0.35; } return +ENG.toFixed(3); },
    colour: k => S && COL ? (typeof k === "string" && k.startsWith("--") ? cssVar(k) : colKey(k, null)) : null,
    palette: () => S && COL ? { ink: COL.ink, disc: COL.disc, line: COL.line, core: COL.core.slice(), key: COL.key } : null
  };


  on("x-fixit-fix", () => { fixSnap("clip"); });
  on("x-award", d => { if (!S || !S.on) return; const now = S.now;
    if (S.dance) { S.dance.t = now; S.dance.n++; return; }
    if (now - (S.danceT || -1e9) < 6000) return;
    if ((d && (d.first || d.hidden)) || rnd() < 0.5) S.dance = { t: now, id: d && d.id, n: 1 }; });

  { const U = util, side = (c, i) => { const p = c && c.pointer, b = S && S.B; return p && b && p.x >= 0 ? (p.x < b.x ? -1 : 1) : i.side; };
    clip("dock-fb-idle", { tags: ["dock-idle-fb"], dur: 2600, cooldown: 0, principles: ["slow-in-out", "secondary-action", "appeal"],
      update(t, r, c, i) { const e = U.hold(t, 0, 0.2, 0.8, 1), w = Math.sin(Math.PI * 2 * t) * e, lk = U.hold(t, 0.1, 0.25, 0.75, 0.9); r.x = 3 * i.side * w; r.rot = 0.045 * i.side * w; r.tilt = 0.03 * i.side * w; r.top.rot = -0.08 * i.side * w; r.y = -1.5 * U.pulse(t, 0.3, 0.7);
        r.eye.gaze = -0.35 * lk; r.eye.x = 0.6 * i.side * Math.sin(Math.PI * 2 * (t - 0.1)) * lk; r.eye.y = 0.12 * lk; r.eye.glow = 0.2 * U.pulse(t, 0.3, 0.75); } });
    clip("dock-fb-happy", { tags: ["dock-happy-fb"], dur: 1300, cooldown: 0, principles: ["anticipation", "squash-stretch", "arcs", "appeal"],
      update(t, r) { const up = U.pulse(t, 0.16, 0.58), h = U.hold(t, 0.1, 0.25, 0.75, 1); r.y = -9 * up; r.sq = 0.1 * U.pulse(t, 0, 0.18) - 0.09 * U.pulse(t, 0.16, 0.42) + 0.07 * U.pulse(t, 0.56, 0.72); r.eye.glow = 0.75 * h; r.eye.narrow = -0.3 * h; r.top.rot = 0.12 * U.pulse(t, 0.5, 0.85); } });
    clip("dock-fb-bored", { tags: ["dock-bored-fb"], dur: 3400, cooldown: 0, principles: ["timing", "staging", "secondary-action", "appeal"],
      update(t, r) { const yawn = U.hold(t, 0.06, 0.2, 0.36, 0.48), sink = U.hold(t, 0.46, 0.58, 0.82, 0.98), look = U.hold(t, 0.55, 0.62, 0.86, 0.96);
        r.sq = 0.08 * yawn - 0.04 * sink; r.eye.lid = 0.6 * yawn + 0.35 * sink; r.y = 2.5 * sink; r.scale = -0.03 * sink; r.eye.gaze = -look; r.eye.x = 0.8 * Math.sin(Math.PI * 2 * 1.4 * (t - 0.55)) * look; r.eye.y = 0.15 * look; r.poles.rot = 0.05 * U.pulse(t, 0.5, 0.75); } });
    clip("dock-fb-curious", { tags: ["dock-curious-fb"], dur: 1500, cooldown: 0, principles: ["anticipation", "staging", "appeal"],
      update(t, r, c, i) { const sd = side(c, i), h = U.hold(t, 0.05, 0.22, 0.7, 0.95); r.tilt = 0.09 * sd * h; r.x = 3 * sd * h; r.eye.size = 0.15 * h; r.eye.glow = 0.3 * h; r.top.rot = 0.1 * sd * h; r.sq = -0.04 * U.pulse(t, 0, 0.2); } }); }
  window.GSPet = api;
})();
} catch (e) { console.error("companion engine", e); }

try { if (window.GSPet) GSPet.debug.setPack("mod-help");


(function modHelp() {
  "use strict";
  const G = typeof GSPet === "object" && GSPet ? GSPet : null;
  if (!G || G.help) return;
  const D = document, $ = s => D.querySelector(s), QA = s => D.querySelectorAll(s), KEY = "companion-help", SKEY = "companion-help-s", FILE = "companion_help.js", KINDS = ["q", "bang", "dots"];
  const T = { daHoldMs: 350, daReach: 44, daThrow: 280, daMax: 8, firstMs: 40000, gapMs: 90000, capMs: 900000, dwellMs: 8000, calmMs: 1500, chance: 0.5, graceMs: 6000, lifeMin: 25000, lifeMax: 60000, tickMs: 1500, stopAfter: 3, days: 7, markMs: 1800, stuckMs: 45000 };
  const NOUN = { ch: "chapter", fig: "figure", fold: "part", eq: "equation", term: "term", num: "number", tbl: "table" };
  const EQ = ["gk", "field", "flux", "linear", "kappa", "gauss", "alpha", "readout"];
  let on = false, onAt = 0, C = null, loading = null, R = null, P = null, LOOP = null, css = null, optOk = false, TI = null, AM = new WeakMap(), HOLD = false;
  const B = { gap: T.gapMs, ignored: 0, last: -1e12, offered: new Set(), seen: {}, topic: null, dwellT: 0, dwellY: 0, rolled: false, offer: null, life: 0, log: [] };
  const TM = new Set(), lastOf = {}, AN = new Map();
  const now = () => performance.now(), rnd = (a, b) => a + Math.random() * (b - a), em = d => { G.emit("help", d); holdSync(); };
  const note = (e, d) => { B.log.push({ e, d, t: Math.round(now()) }); if (B.log.length > 160) B.log.shift(); };
  const later = (fn, ms) => { const h = setTimeout(() => { TM.delete(h); try { fn(); } catch (e) { note("error", String(e && e.message || e)); } }, ms); TM.add(h); return h; };
  const unlater = h => { if (h) { clearTimeout(h); TM.delete(h); } };
  const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} return null; };
  const day = () => Math.floor(Date.now() / 864e5), calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const est = () => { try { return G.debug.state(); } catch (e) { return { on: false }; } };
  const ectx = () => { try { return G.debug.ctx(); } catch (e) { return null; } };
  const body = () => { try { const s = G.body ? G.body() : est(); return !s || s.on === false ? null : { x: s.x, y: s.y, r: Math.max(s.r || 0, (s.icon || 76) / 2), small: !!s.small }; } catch (e) { return null; } };
  const firstAt = () => Math.max(T.firstMs, onAt + T.firstMs), recent = id => B.seen[id] != null && day() - B.seen[id] < T.days;
  const popup = () => { const f = D.getElementById("ftip"); return !!($("dialog[open], nav.toc.open") || (f && !f.hidden)); };

  const prune = () => { const d = day(); for (const k in B.seen) if (!(d - B.seen[k] < T.days)) delete B.seen[k]; };
  function readS() { try { const o = JSON.parse(ls(SKEY) || "null"); if (o && o.seen && typeof o.seen === "object") B.seen = o.seen; if (o && o.g > 0) B.gap = Math.min(T.capMs, Math.max(T.gapMs, o.g * 1000)); } catch (e) {} prune(); }
  function save() { prune(); const seen = Object.assign({}, B.seen); let s; for (;;) { s = JSON.stringify({ g: Math.round(B.gap / 1000), seen }); const k = Object.keys(seen); if (s.length < 1500 || !k.length) break; delete seen[k.reduce((a, x) => seen[x] < seen[a] ? x : a)]; } ls(SKEY, s); }


  const GR = { "\u03b4": "delta", "\u03c6": "phi", "\u03ba": "kappa", "\u03bc": "mu", "\u03c8": "psi", "\u03b1": "alpha", "\u03b8": "theta", "\u03c3": "sigma", "\u03b5": "epsilon", "\u2225": "par" };
  const slug = s => String(s || "").toLowerCase().replace(/\u00d7/g, "x").replace(/[\u03b4\u03c6\u03ba\u03bc\u03c8\u03b1\u03b8\u03c3\u03b5\u2225]/g, c => "-" + GR[c] + "-").normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const cands = e => { const o = [], b = e.querySelector(":scope > b"); if (b) o.push(slug(b.textContent));
    for (const s of e.tagName === "TR" ? [...e.cells].slice(0, 2).map(c => c.textContent) : [e.textContent]) { const a = slug(s); o.push(a, slug(s.replace(/^\s*the\s+/i, "")), a.replace(/s$/, "")); }
    if (e.matches(".moC-sizes")) o.push("sizebar", "size-bar", "sizes", "file-sizes"); if (e.matches(".moC-keep")) o.push("keep", "precision"); return o.filter(Boolean); };
  const eqKey = e => { const s = (e.getAttribute("aria-label") || "") + " " + e.textContent; return e.classList.contains("gk-eq") ? "gk" : /D\(k\)/.test(s) ? "field" : /^\s*Q\(k/.test(e.textContent) ? "flux" : /A\s*ij/.test(s) ? "linear"
    : /kappa|\u03ba\s*=/.test(s) ? "kappa" : /L\s*\u2212\s*1/.test(s) ? "gauss" : /\u03b1/.test(s) ? "alpha" : /\u03a8\s*\(/.test(s) ? "readout" : null; };
  function index() {
    AM = new WeakMap(); AN.clear(); if (!C) return;
    const put = (el, id) => { if (!el || AM.has(el) || !C.topics[id]) return; AM.set(el, id); if (!AN.has(id)) AN.set(id, []); AN.get(id).push(el); };


    const tx = e => (e.textContent || "").replace(/\s+/g, " ").trim(), sq = x => x.replace(/\s+/g, ""), low = x => x.toLowerCase();
    put($(".moC-sizes"), "num:size-bar");


    QA(".pinchip[data-pin], .pinref[data-pin]").forEach(e => put(e, "fold:" + e.dataset.pin));
    QA("#figM figure.moC-zqF, #figM figure.moC-zmF").forEach(e => put(e, "num:tiles"));
    QA("#figGS .gsv-row > div").forEach(d => { const t = d.querySelector(".panel-t"); if (!t) return; ["num:gs-1d", "num:gs-fit", "num:gs-2d"].forEach(id => { if (C.topics[id] && tx(t).indexOf(C.topics[id].at) === 0) put(d, id); }); });
    const rows = Array.from(QA("main table.symtbl tbody tr")), tips = Array.from(QA(".mtip, .bal")).filter(e => !e.closest(".gsh-p, dialog, nav")), nums = Array.from(QA("#figM p, #figM span, #figM b, #figM div, #figM button, #mo-C p, #mo-C span, #mo-C b, #mo-C div, #mo-C button")), eqs = Array.from(QA("main .eq, main math"));
    for (const id in C.topics) { const at = C.topics[id].at; if (typeof at === "string" && at && id.indexOf("num:") === 0) nums.forEach(e => { if ((e.getAttribute("aria-label") || "").indexOf(at) >= 0) put(e, id); }); }
    for (const id in C.topics) { const at = C.topics[id].at; if (typeof at !== "string" || !at) continue; const k = id.slice(0, id.indexOf(":"));
      if (k === "term") { rows.forEach(r => { const c = r.cells && r.cells[0]; if (c && tx(c) === at) put(r, id); }); tips.forEach(e => { const v = low(tx(e)); if (v === low(at) || (e.classList.contains("bal") && v.indexOf(low(at)) === 0)) put(e, id); }); }
      else if (k === "num") nums.forEach(e => { const has = x => tx(x).indexOf(at) >= 0; if ((has(e) && !Array.from(e.children).some(has)) || (e.getAttribute("aria-label") || "").indexOf(at) >= 0) put(e, id); });
      else if (k === "eq") { const q = sq(at), e = eqs.find(x => sq(x.textContent || "").indexOf(q) >= 0); if (e) put(e, id); }
      else try { QA(at).forEach(e => put(e, id)); } catch (e) {} }
    QA("main .eq, main math[display=block]").forEach((e, i) => put(e, "eq:" + (eqKey(e) || EQ[i])));
    QA("main span.mtip, main table.symtbl tbody tr, #figM .moC-big, #figM .moC-keep, #figM .moC-sizes").forEach(e => { if (AM.has(e)) return;
      const pre = e.matches("span, tr") ? "term:" : "num:", c = cands(e).find(c => C.topics[pre + c]); if (c) put(e, pre + c); });
  }
  const link = id => { const L = C && C.links[id]; if (!L || typeof L.url !== "string") return null;
    return L.url[0] === "#" ? (D.getElementById(L.url.slice(1)) ? L : null) : /^https?:\/\//.test(L.url) ? L : null; };
  const target = to => { if (typeof to !== "string" || !to) return null; let e = D.getElementById(to); if (!e && to.indexOf(":") > 0) { const a = AN.get(to); e = a && a[0]; } return e && !e.closest("[hidden]") ? e : null; };
  function opts(id) {
    const t = C && C.topics[id], o = []; if (!t) return o;
    if (typeof t.explain === "string" && t.explain.trim()) o.push({ k: "explain" });
    const s = (Array.isArray(t.show) ? t.show : []).find(x => x && target(x.to)); if (s) o.push({ k: "show", to: s.to, label: s.label });
    for (const k of ["deeper", "outside"]) { const l = (Array.isArray(t[k]) ? t[k] : []).find(link); if (l) o.push({ k, id: l }); }
    return o; }
  const has = id => !!(C && C.topics[id] && opts(id).length >= 2);
  const rank = id => { if (!id) return -1; const k = id.slice(0, id.indexOf(":")); return k === "ch" ? 0 : k === "fig" ? 1 : k === "fold" ? 2 : 3; };
  function chap(y) { let id = null; for (const h of QA("main h2")) { if (h.getBoundingClientRect().top <= y) id = h.id; else break; } return id && has("ch:" + id) ? "ch:" + id : null; }
  function resolve(e, y) {
    if (!C || !e || !e.closest || e.closest(".gsp-layer, .gsh-p, dialog, nav.toc, #ftip")) return null;
    const best = [null, null, null, null];
    for (let n = e; n && n !== D.body; n = n.parentElement) {
      const a = AM.get(n); if (a && has(a)) { const r = rank(a); if (r && !best[r]) best[r] = a; }
      const f = n.id && (n.tagName === "TABLE" ? ["tbl", 3] : n.tagName === "DETAILS" ? ["fold", 2] : n.tagName === "FIGURE" ? ["fig", 1] : null); if (f && !best[f[1]] && has(f[0] + ":" + n.id)) best[f[1]] = f[0] + ":" + n.id;
    }
    return best[3] || best[2] || best[1] || chap(y);
  }
  let colW = -1, colX = 0;
  const lineX = () => { if (colW !== innerWidth) { colW = innerWidth; const p = $("main p"), r = p && p.getBoundingClientRect(); colX = r && r.width ? r.left + r.width / 2 : innerWidth / 2; } return colX; };
  function watch(c) {
    const y = innerHeight * 0.4; let pt = [lineX(), y], e = D.elementFromPoint(pt[0], y), id = resolve(e, y);
    const p = c && c.pointer;
    if (p && p.type === "mouse" && !p.down && !p.on && p.idleMs > 1200 && p.x >= 0 && p.x < innerWidth && p.y >= 0 && p.y < innerHeight) {
      const e2 = D.elementFromPoint(p.x, p.y), i2 = resolve(e2, y); if (rank(i2) > rank(id)) { id = i2; e = e2; pt = [p.x, p.y]; } }
    return [id, e, pt];
  }
  function topicNow(fb) { if (!C) return null; return watch(ectx())[0] || (fb && Object.keys(C.topics).find(k => k.startsWith("ch:") && has(k))) || null; }


  function tags() { const n = G.clips(); if (TI && TI.n === n.length) return TI.m; const m = {};
    for (const name of n) { const i = G.clipInfo(name); if (i) for (const t of i.tags) if (t.startsWith("help-")) (m[t] = m[t] || []).push(i); } TI = { n: n.length, m }; return m; }
  function pick(tag) {
    const red = calm(); let L = (tags()[tag] || []).filter(i => i.weight > 0 && (!red || i.calm === true || i.layer === "eye" || i.layer === "base" || (i.calm === undefined && tag === "help-sign-calm")));
    if (L.length > 1) L = L.filter(i => i.name !== lastOf[tag]); if (!L.length) return null;
    let x = Math.random() * L.reduce((a, i) => a + i.weight, 0), z = L[L.length - 1]; for (const i of L) { x -= i.weight; if (x <= 0) { z = i; break; } }
    lastOf[tag] = z.name; return z; }
  function beat(tag, then) { const i = pick(tag), ok = !!(i && G.play(i.name)); if (ok) note("clip", i.name); if (then) later(then, ok && !i.loop ? i.dur + 60 : 0); return ok ? i : null; }
  function loopOn(tag) { loopOff(); const i = beat(tag); if (i && i.loop) LOOP = i.name; }
  function loopOff() { if (LOOP) { try { G.stopClip(LOOP); } catch (e) {} LOOP = null; } }


  function holdSync() { const want = !!(on && (B.offer || P)); if (want === HOLD) return; HOLD = want; try { if (typeof G.hold === "function") G.hold("help", want); } catch (e) {} }
  function tick() {
    holdSync();
    if (!R || D.hidden || !C) return;
    const t = now(), s = est(); if (!s.on) return;
    const c = ectx(), sy = scrollY; if (Math.abs(sy - R.sy) > 1) { R.sy = sy; R.scT = t; }
    const still = Math.min(t - R.scT, c && c.scroll ? c.scroll.ms : 1e9) >= T.calmMs, w = watch(c), id = w[0]; R.el = w[1]; R.pt = w[2];
    if (id !== B.topic || Math.abs(sy - B.dwellY) > innerHeight * 0.5) { if (id !== B.topic) note("topic", id); B.topic = id; B.dwellT = t; B.dwellY = sy; B.rolled = false; }


    const eg = typeof s.engage === "number" ? s.engage : 1, hid = !!s.hidden && s.hidden !== 0 && !(s.hidden < 0.5), ek = 1 + 2 * (1 - Math.min(1, Math.max(0, eg) / 0.6)), dwell = hid ? Math.max(T.stuckMs, T.dwellMs) : T.dwellMs;
    if (P || B.offer || !(s.state === "follow" || s.state === "calm") || (s.active || []).some(a => a.layer === "body" && !a.out)) return;
    if (id && !B.rolled && B.ignored < T.stopAfter && t >= firstAt() && t >= B.last + B.gap * ek && t - B.dwellT >= dwell && still && !(c && c.pointer && c.pointer.down) && !popup() && !B.offered.has(id) && !recent(id)) {
      B.rolled = true; note("roll", id); if (Math.random() < T.chance && sign(id)) return; }
    if (t >= B.life) { B.life = t + rnd(T.lifeMin, T.lifeMax) * ek; if (!hid) beat("help-life"); }
  }
  const guess = id => { const t = C.topics[id], o = opts(id).map(x => x.k); return KINDS.includes(t.sign) ? t.sign : o[0] === "explain" ? "q" : o.includes("show") || o.includes("outside") ? "bang" : "dots"; };
  function sign(id, kind) {
    let k = calm() ? "calm" : kind || guess(id), si = null;
    for (const x of k === "calm" ? ["calm"] : [k].concat(KINDS)) if ((si = pick("help-sign-" + x))) { k = x; break; }
    if (!si) return false;
    const o = B.offer = { topic: id, kind: k, clip: si.name, on: 0, end: 0, grace: 0, press: false, h: 0 };
    B.offered.add(id); B.last = now(); note("sign", k + " " + id); em({ phase: "sign", kind: k, topic: id });
    if (R && R.pt) G.focus(R.pt[0], R.pt[1], 1300);
    const go = () => { if (B.offer !== o) return; if (!G.play(si.name)) { B.offer = null; return; } o.on = now(); o.h = later(() => signEnd(o), si.dur + 900); };
    const n = beat("help-notice"); if (n) later(go, Math.max(150, n.dur - 80)); else go();
    return true;
  }
  function signEnd(o) {
    if (B.offer !== o || o.end) return; unlater(o.h); o.end = now(); o.grace = o.end + T.graceMs; if (!o.press) beat("help-ignored");
    o.h = later(() => { if (B.offer !== o) return; B.offer = null; B.ignored++; B.gap = Math.min(T.capMs, B.gap * 2); save(); note("ignored", o.topic); em({ phase: "ignored" }); }, T.graceMs + 30);
  }
  function tap() { const o = B.offer; if (!o || (o.grace && now() > o.grace)) return; unlater(o.h); B.offer = null; B.ignored = 0; note("tap", o.topic); open(o.topic, "tap"); }
  function calmTap(d) {
    const hit = $(".gsp-hit"); if (!hit) return; const t0 = now(), x0 = +d.x || 0, y0 = +d.y || 0;
    const up = e => { hit.removeEventListener("pointerup", up); hit.removeEventListener("pointercancel", up); if (e.type === "pointerup" && now() - t0 < 600 && Math.hypot(e.clientX - x0, e.clientY - y0) < 12) tap(); };
    hit.addEventListener("pointerup", up); hit.addEventListener("pointercancel", up); }
  const credit = (id, ms) => { if (id && id === B.topic) B.dwellT = Math.min(B.dwellT, now() - (+ms || 0)); };
  const HS = { start: () => { load(); run(true); }, stop: () => run(false), home: () => close("button", true), boop: () => tap(),
    squish: d => { const o = B.offer; if (o) { o.press = true; if (calm()) calmTap(d || {}); } },
    clipend: d => { const o = B.offer; if (o && o.on && d && d.name === o.clip) signEnd(o); },
    "figure-read": d => { if (d) credit("fig:" + d.id, d.ms); }, "text-read": d => { const e = d && d.id && D.getElementById(d.id); if (e) credit(resolve(e, innerHeight * 0.4), d.ms); } };
  const hook = v => { for (const k in HS) try { (v ? G.on : G.off)(k, HS[k]); } catch (e) {} };
  function run(v) {
    if (v && on && !R) { const t = now(); R = { iv: setInterval(tick, T.tickMs), sy: scrollY, scT: t, el: null, pt: null }; B.dwellT = t; B.dwellY = scrollY; B.life = t + rnd(T.lifeMin, T.lifeMax); note("run", 1); }
    else if (!v && R) { clearInterval(R.iv); R = null; if (B.offer) { unlater(B.offer.h); B.offer = null; } close("button", true); loopOff(); note("run", 0); }
  }


  const svg = (d, n) => `<svg viewBox="0 0 16 16" width="${n || 16}" height="${n || 16}" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = { explain: `<rect x="2.2" y="2.6" width="11.6" height="10.8" rx="2.4"/><path d="M5 6.2h6M5 8.6h6M5 11h3.4"/>`,
    show: `<circle cx="8" cy="8" r="4.4"/><circle cx="8" cy="8" r="1.3" fill="currentColor" stroke="none"/><path d="M8 1.4v2.1M8 12.5v2.1M1.4 8h2.1M12.5 8h2.1"/>`,
    deeper: `<path d="M2.4 3.6c2-.9 3.9-.7 5.6.6 1.7-1.3 3.6-1.5 5.6-.6v8.9c-2-.9-3.9-.7-5.6.6-1.7-1.3-3.6-1.5-5.6-.6zM8 4.2v8.9"/>`,
    outside: `<path d="M9.4 2.6h4v4M13.4 2.6 7.6 8.4M12 9.6v3c0 .5-.4.9-.9.9H3.5c-.5 0-.9-.4-.9-.9V4.9c0-.5.4-.9.9-.9h3"/>`,
    x: `<path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/>`, back: `<path d="M9.8 3.6 5.4 8l4.4 4.4"/>`, arrow: `<path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"/>` };
  const AC = "color-mix(in srgb,var(--accent) 55%,transparent)";
  const CSS = `.gsh-p{position:fixed;z-index:22;left:0;top:0;box-sizing:border-box;width:min(21rem,calc(100vw - 24px));max-height:min(72vh,34rem);display:flex;flex-direction:column;margin:0;background:var(--plate);color:var(--ink);border:1px solid var(--axis);border-radius:12px;box-shadow:0 10px 40px rgb(0 0 0/.3);font:400 .9rem/1.4 var(--font-display);overflow:hidden;outline:none}
.gsh-sheet{top:auto;bottom:0;max-height:60vh;border-radius:14px 14px 0 0;border-bottom:0;padding-bottom:env(safe-area-inset-bottom,0px)}
.gsh-poi{position:absolute;z-index:21;box-sizing:border-box;width:24px;height:24px;margin:-12px 0 0 -12px;display:grid;place-items:center;border-radius:50%;background:var(--plate);color:var(--accent);border:1.5px solid var(--accent);box-shadow:0 2px 10px rgb(0 0 0/.2);font:700 .8rem/1 var(--font-display);pointer-events:none;animation:gshPoi .2s ease-out both;transition:transform .14s ease,background-color .14s ease,color .14s ease}
.gsh-poi-on{transform:scale(1.6);background:var(--accent);color:var(--plate)}
.gsh-poi-at{width:64px;height:64px;margin:-32px 0 0 -32px;border:2px solid color-mix(in srgb,var(--accent) 55%,transparent);background:color-mix(in srgb,var(--accent) 10%,transparent);box-shadow:none;color:transparent;transform:none}
@keyframes gshPoi{from{opacity:0;transform:scale(.5)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.gsh-poi{animation:none;transition:none}}
.gsh-h{display:flex;align-items:center;gap:.6rem;padding:.65rem .65rem .55rem 1rem;border-bottom:1px solid var(--line)}
.gsh-t{flex:1;min-width:0;margin:0;font:600 1rem/1.3 var(--font-display)}
.gsh-x{flex:none;display:grid;place-items:center;width:1.75rem;height:1.75rem;padding:0;border:1px solid var(--line);border-radius:50%;background:none;color:var(--ink-2);cursor:pointer}
.gsh-x:hover{color:var(--ink);border-color:var(--axis)}
.gsh-b{min-height:0;overflow:auto;overscroll-behavior:contain;padding:.35rem .45rem .55rem}
.gsh-o{display:flex;align-items:center;gap:.65rem;box-sizing:border-box;width:100%;min-height:42px;margin:0;padding:.45rem .6rem;border:0;border-radius:8px;background:none;color:inherit;font:inherit;text-align:left;text-decoration:none;cursor:pointer}
.gsh-o:hover{background:var(--wash)}
.gsh-o:focus-visible,.gsh-x:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.gsh-o>svg{flex:none;color:var(--accent)}
.gsh-l{flex:1;min-width:0;overflow-wrap:anywhere}
.gsh-l small{display:block;margin-top:.1rem;font-size:.78rem;line-height:1.35;color:var(--ink-2)}
.gsh-l .gsh-u{color:var(--muted)}
.gsh-u svg{vertical-align:-1px;margin-left:.25rem}
.gsh-e{margin:.4rem .6rem .55rem;font:400 .95rem/1.55 var(--font-body);outline:none}
.gsh-k{min-height:36px;color:var(--ink-2)}
.gsh-k>svg{color:inherit}
@media (pointer:coarse){.gsh-o{min-height:44px}.gsh-x{width:2.75rem;height:2.75rem}}
.gsh-mark{outline:2px solid var(--accent);outline:2px solid ${AC};outline-offset:5px;border-radius:6px;animation:gshM ${T.markMs}ms ease forwards}
@keyframes gshM{0%,70%{outline-color:${AC}}100%{outline-color:transparent}}
@media (prefers-reduced-motion:reduce){.gsh-mark{animation:none}}`;
  const mk = (tag, cls, par, txt) => { const e = D.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; if (par) par.appendChild(e); return e; };
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
  function style(v) { if (v && !css) { css = mk("style", "gsh-style", D.head); css.textContent = CSS; } else if (!v && css) { css.remove(); css = null; } }
  function row(o) {
    const L = o.id ? link(o.id) : null, a = mk(L ? "a" : "button", "gsh-o" + (o.k === "back" ? " gsh-k" : ""), P.bd); a.dataset.k = o.k; a.innerHTML = svg(IC[o.k]);
    const s = mk("span", "gsh-l", a, o.k === "explain" ? "Explain this " + (P.id.indexOf("num:") === 0 && !/\d/.test((C.topics[P.id] && C.topics[P.id].at) || "") ? "part" : NOUN[P.id.slice(0, P.id.indexOf(":"))] || "part") : o.k === "back" ? "Back" : o.k === "show" ? o.label || "Show it on the page" : L.title || host(L.url));
    if (!L) { a.type = "button"; return; }
    a.href = L.url; a.dataset.id = o.id; if (L.why) mk("small", "", s, L.why);
    if (L.url[0] === "#") { mk("small", "gsh-u", s, "On this page"); return; }
    a.target = "_blank"; a.rel = "noopener noreferrer";
    mk("small", "gsh-u", s, [L.by ? L.by + (L.year ? ", " + L.year : "") : L.year ? String(L.year) : "", L.out ? "outside" : "", host(L.url)].filter(Boolean).join(", ")).insertAdjacentHTML("beforeend", svg(IC.arrow, 11));
  }
  function render() {
    P.bd.textContent = "";
    if (P.view === "explain") { mk("p", "gsh-e", P.bd, C.topics[P.id].explain).tabIndex = -1; row({ k: "back" }); }
    for (const o of P.ops) if (P.view !== "explain" || o.k !== "explain") row(o);
  }
  function place() {
    if (!P) return; const el = P.el, W = innerWidth, H = innerHeight, b = body(), sheet = W < 600 || !!(b && b.small);
    el.classList.toggle("gsh-sheet", sheet); el.style.cssText = "";
    if (sheet) {
      let L = 0, Rr = W, mh = H * 0.6; el.style.width = W + "px"; el.style.maxHeight = mh + "px"; const h = el.offsetHeight;
      if (b && b.y + b.r + 8 > H - h && b.x + b.r > 0 && b.x - b.r < W) { if (b.x - b.r - 8 > W * 0.55) Rr = b.x - b.r - 8; else if (b.x + b.r + 8 < W * 0.45) L = b.x + b.r + 8; else mh = Math.max(160, b.y - b.r - 8); }
      el.style.left = Math.round(L) + "px"; el.style.width = Math.round(Rr - L) + "px"; el.style.maxHeight = Math.round(mh) + "px"; return; }
    const w = el.offsetWidth, h = el.offsetHeight; let x = W - w - 16, y = H - h - 80;
    if (b) { x = b.x > W / 2 ? b.x - b.r - 14 - w : b.x + b.r + 14; y = b.y - h * 0.4; }
    el.style.left = Math.round(Math.max(12, Math.min(x, W - w - 12))) + "px"; el.style.top = Math.round(Math.max(12, Math.min(y, H - h - 12))) + "px";
  }
  const lsn = v => { const f = v ? "addEventListener" : "removeEventListener"; D[f]("keydown", onKey, true); D[f]("pointerdown", onDown, true); D[f]("pointerup", onUp, true); window[f]("resize", place); };
  function open(id, how) {
    if (!C || !id || !C.topics[id]) return false; const ops = opts(id).slice(0, 4); if (ops.length < 2) return false;
    if (P) close("button", true);
    style(true); const prev = D.activeElement, el = mk("div", "gsh-p", D.body);
    el.setAttribute("role", "dialog"); el.setAttribute("aria-labelledby", "gsh-t"); el.tabIndex = -1;
    const hd = mk("div", "gsh-h", el); mk("p", "gsh-t", hd, C.topics[id].t || "").id = "gsh-t";
    const x = mk("button", "gsh-x", hd); x.type = "button"; x.dataset.k = "x"; x.setAttribute("aria-label", "Close"); x.innerHTML = svg(IC.x);
    P = { id, el, bd: mk("div", "gsh-b", el), prev, ops, view: "list", picked: false, down: null };
    render(); place(); el.addEventListener("click", onClick); lsn(true);
    ((how === "tap" ? null : el.querySelector(".gsh-o")) || el).focus({ preventScroll: true });
    if (el.animate) el.animate(calm() ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: "translateY(6px) scale(0.98)" }, { opacity: 1, transform: "none" }], { duration: 170, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)" });
    B.seen[id] = day(); save(); note("open", id + " " + how); em({ phase: "open", topic: id, n: ops.length });
    const r = el.getBoundingClientRect(); try { G.focus(r.left + r.width / 2, r.top + 24, 1e9); } catch (e) {}
    beat("help-offer", () => { if (P && P.id === id && !LOOP) loopOn(P.view === "explain" ? "help-read" : "help-wait"); });
    return true;
  }
  function chose(k) { P.picked = true; B.gap = T.gapMs; save(); note("pick", k); em({ phase: "pick", kind: k, topic: P.id }); }
  function onClick(e) {
    const b = e.target.closest && e.target.closest("[data-k]"); if (!b || !P) return; const k = b.dataset.k;
    if (k === "x") return close("button");
    if (k === "explain" || k === "back") { const x = k === "explain"; P.view = x ? "explain" : "list"; if (x) chose(k); render(); place(); const f = P.el.querySelector(x ? ".gsh-e" : ".gsh-o"); if (f) f.focus({ preventScroll: true });
      if (x) beat("help-nod"); loopOn(x ? "help-read" : "help-wait"); return; }
    if (k === "show") { const o = P.ops.find(o => o.k === "show"); chose(k); close("pick"); return showEl(target(o.to)); }
    const L = link(b.dataset.id); if (!L) return; chose(k);
    if (L.url[0] === "#") { e.preventDefault(); close("pick"); return showEl(D.getElementById(L.url.slice(1))); }
    const rr = b.getBoundingClientRect(); later(() => { close("pick"); try { G.focus(rr.left + rr.width / 2, rr.top + rr.height / 2, 1500); } catch (er) {} }, 0);
    beat("help-send", () => beat("help-thanks"));
  }
  function showEl(el) {
    if (!el) return; for (let d = el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) d.open = true;
    { const f = el.closest("figure"), b = f && f.querySelector(".fig-head > button[aria-expanded=\"false\"][aria-controls]"); if (b) b.click(); }
    const r = el.getBoundingClientRect(), H = innerHeight, off = r.height < H * 0.7 ? Math.max(16, (H - r.height) * 0.3) : H * 0.12;
    const top = Math.max(0, Math.min(scrollY + r.top - off, D.documentElement.scrollHeight - H)), fy = r.top - (top - scrollY);
    scrollTo({ top, behavior: calm() ? "auto" : "smooth" });
    el.classList.remove("gsh-mark"); void el.offsetWidth; el.classList.add("gsh-mark"); later(() => el.classList.remove("gsh-mark"), T.markMs);
    try { G.focus(r.left + Math.min(r.width / 2, 240), fy + Math.min(r.height / 2, 60), 2600); } catch (e) {}
    beat("help-point", () => beat("help-thanks"));
  }
  function onKey(e) {
    if (!P) return;
    if (e.key === "Escape" || e.key === "Esc") { e.stopPropagation(); e.preventDefault(); close("escape"); return; }
    if (e.key !== "Tab") return;
    const f = [...P.el.querySelectorAll("button, a[href]")].filter(x => x.getClientRects().length), i = f.indexOf(D.activeElement); if (!f.length) return;
    if (e.shiftKey ? i <= 0 : i < 0 || i === f.length - 1) { e.preventDefault(); (e.shiftKey ? f[f.length - 1] : f[0]).focus(); }
  }
  function onDown(e) { if (!P) return; P.down = null; if (P.el.contains(e.target)) return; if (e.pointerType === "touch") P.down = [e.clientX, e.clientY, now()]; else close("outside"); }
  function onUp(e) { const d = P && P.down; if (!d) return; P.down = null; if (!P.el.contains(e.target) && Math.hypot(e.clientX - d[0], e.clientY - d[1]) < 12 && now() - d[2] < 600) close("outside"); }
  function close(why, quiet) {
    const p = P; if (!p) return; P = null;
    p.el.removeEventListener("click", onClick); lsn(false); p.el.remove(); loopOff(); try { G.focus(null); } catch (e) {}
    if (p.prev && p.prev.isConnected && p.prev !== D.body && p.prev.focus) try { p.prev.focus({ preventScroll: true }); } catch (e) {}
    note("close", why); em({ phase: "close", why }); if (DA.mark) daClear();
    if (!quiet) { if (!p.picked) { B.gap = Math.min(T.capMs, B.gap * 1.5); save(); beat("help-dismiss"); } else if (why !== "pick") beat("help-thanks"); }
    if (!on) style(false);
  }



  const DA = { h: 0, f: 0, ms: [], snap: null, x: 0, y: 0, mark: null, act: false };
  const AKEY = "companion-ask";
  const daOk = () => ls(AKEY) !== "off" && !!G.mode && G.mode() !== "off" && !popup();
  const glyph = id => { const t = C.topics[id], k = KINDS.includes(t.sign) ? t.sign : guess(id); return k === "bang" ? "!" : k === "dots" ? "…" : "?"; };
  function daGrab(d) {
    if (!daOk() || P || DA.mark) return; daClear(); DA.act = true; DA.x = d && isFinite(+d.x) ? +d.x : 0; DA.y = d && isFinite(+d.y) ? +d.y : 0;
    D.addEventListener("pointermove", daMove, true); D.addEventListener("pointerup", daUp, true); D.addEventListener("pointercancel", daUp, true);
    DA.h = setTimeout(() => { if (DA.act) load().then(() => { if (DA.act && C) daShow(); }); }, T.daHoldMs);
  }
  function daMove(e) {
    DA.x = e.clientX; DA.y = e.clientY; if (!DA.ms.length) return; const dist = m => { const r = m.el.getBoundingClientRect(); return Math.hypot(r.left + r.width / 2 - DA.x, r.top + r.height / 2 - DA.y); };
    if (DA.snap) { const ds = dist(DA.snap); for (const m of DA.ms) if (m !== DA.snap && dist(m) < Math.min(T.daReach, ds)) { daUnsnap(); daSnap(m); return; } if (ds <= T.daReach * 2.2) return; daUnsnap(); }
    let best = null, bd = T.daReach; for (const m of DA.ms) { const d = dist(m); if (d < bd) { bd = d; best = m; } } if (best) daSnap(best);
  }
  function daSnap(m) {
    DA.snap = m; m.el.classList.add("gsh-poi-at"); let ok = false; try { ok = !!G.dock(m.el, { key: "help" }); } catch (e) {}
    if (!ok) { m.el.classList.remove("gsh-poi-at"); m.el.classList.add("gsh-poi-on"); } em({ phase: "mark", topic: m.id });
  }
  function daUnsnap() { const m = DA.snap; DA.snap = null; if (!m) return; m.el.classList.remove("gsh-poi-at", "gsh-poi-on"); try { if (G.docked && G.docked()) G.undock(); } catch (e) {} }
  function daUp() { clearTimeout(DA.f); DA.f = setTimeout(() => { if (DA.act) daRelease({ speed: 0, late: true }); }, 250); }
  function daOff() { DA.act = false; clearTimeout(DA.h); clearTimeout(DA.f); D.removeEventListener("pointermove", daMove, true); D.removeEventListener("pointerup", daUp, true); D.removeEventListener("pointercancel", daUp, true); }
  function daRelease(d) {
    if (!DA.act) return; daOff(); const m = DA.snap;
    if (m && C && C.topics[m.id]) daDrop(m); else daClear();
  }
  function daDrop(m) {
    DA.ms.forEach(x => { if (x !== m) x.el.remove(); }); DA.ms = [m]; DA.mark = m; DA.snap = null; m.el.classList.remove("gsh-poi-on"); m.el.classList.add("gsh-poi-at");
    let ok = false; try { ok = !!(G.docked && G.docked()) || !!G.dock(m.el, { key: "help" }); } catch (e) {}
    const t = C.topics[m.id], k = calm() ? "calm" : KINDS.includes(t.sign) ? t.sign : guess(m.id);
    if (ok) later(() => { if (DA.mark === m) try { G.present(null, { tag: "help-sign-" + k, id: m.id }); } catch (e) {} }, 380);
    later(() => { if (DA.mark === m && !open(m.id, "drop")) daClear(); }, ok ? 1100 : 200);
    note("drop", m.id); em({ phase: "drop", topic: m.id });
  }
  function daClear() {
    if (DA.mark || DA.snap) { DA.mark = null; DA.snap = null; try { if (G.docked && G.docked()) G.undock(); } catch (e) {} }
    DA.ms.forEach(x => x.el.remove()); DA.ms = []; if (!on && !P) style(false);
  }
  function daShow() {
    index(); style(true); const W = innerWidth, H = innerHeight, cand = [], BIG = ["fig", "fold", "tbl", "ch"];
    const spot = (id, el) => { const r = el.getBoundingClientRect(); if (r.width < 2 || r.bottom < 12 || r.top > H - 12 || r.right < 12 || r.left > W - 12) return;
      const big = BIG.includes(id.slice(0, id.indexOf(":"))), x = Math.max(16, Math.min(big ? r.right - 20 : r.right + 8, W - 20)), y = Math.max(16, Math.min(big ? r.top + 20 : r.top + Math.min(r.height / 2, 11), H - 16));
      cand.push({ id, x, y, d: Math.hypot(x - DA.x, y - DA.y) }); };
    for (const [id, els] of AN) if (has(id)) for (const el of els) if (!el.closest || !el.closest(".gsh-p, dialog, nav.toc")) spot(id, el);
    for (const id in C.topics) { const k = id.slice(0, id.indexOf(":")); if (!BIG.includes(k) || !has(id)) continue; const el = D.getElementById(id.slice(k.length + 1)); if (el) spot(id, el); }
    cand.sort((a, b) => a.d - b.d); const pick = [];
    for (const c of cand) { if (pick.length >= T.daMax) break; if (pick.some(p => p.id === c.id || Math.hypot(p.x - c.x, p.y - c.y) < 52)) continue; pick.push(c); }
    for (const c of pick) { const el = mk("div", "gsh-poi", D.body, glyph(c.id)); el.setAttribute("aria-hidden", "true"); el.style.left = Math.round(c.x + scrollX) + "px"; el.style.top = Math.round(c.y + scrollY) + "px"; DA.ms.push({ id: c.id, el }); }
    note("marks", pick.length); em({ phase: "marks", n: pick.length });
  }


  function load() {
    if (C) return Promise.resolve(C); if (loading) return loading;
    const tag = () => new Promise((res, rej) => { const el = D.createElement("script"); el.src = FILE; el.async = true; el.onload = () => { el.remove(); res(C); }; el.onerror = () => { el.remove(); rej(new Error("not loaded")); }; D.head.appendChild(el); });
    const inline = () => fetch(FILE).then(r => { if (!r.ok) throw new Error("http " + r.status); return r.text(); }).then(t => { const el = D.createElement("script"); el.textContent = t; D.head.appendChild(el); el.remove(); return C; });
    loading = tag().catch(inline).catch(() => { loading = null; note("error", "no " + FILE); return null; });
    return loading;
  }
  function content(o) {
    if (!o || typeof o !== "object" || !o.topics || typeof o.topics !== "object") return false;
    C = C || { topics: {}, links: {} }; Object.assign(C.topics, o.topics); if (o.links && typeof o.links === "object") Object.assign(C.links, o.links); C.v = o.v; C.checked = o.checked;
    index(); note("content", Object.keys(C.topics).length); return true;
  }
  function begin() { readS(); hook(true); style(true); if (G.mode() !== "off") { load(); run(true); } }
  function end() { on = false; run(false); close("button", true); hook(false); TM.forEach(clearTimeout); TM.clear(); B.offer = null; loopOff(); QA(".gsh-mark").forEach(e => e.classList.remove("gsh-mark")); style(false); }
  function set(v) {
    v = !!v; if (v === on) return on;
    if (v) { ls(KEY, "on"); ls(AKEY, null); on = true; onAt = now(); note("set", 1); begin(); }
    else { ls(KEY, "off"); ls(AKEY, "off"); note("set", 0); try { em({ phase: "off" }); } catch (e) {} if (R) beat("help-nod"); end(); }
    return on;
  }
  function ask() {
    const go = () => { const id = topicNow(true); return id ? open(id, "ask") : false; };
    const then = () => { if (C) return go(); loopOn("help-think"); load().then(() => { loopOff(); go(); }); return true; };
    if ($("dialog[open]")) { try { if (window.PP && PP.close) PP.close(); } catch (e) {} let n = 0; const w = () => { if (!$("dialog[open]") || ++n > 15) then(); else later(w, 60); }; later(w, 60); return true; }
    return then();
  }
  const state = () => { const t = now(), o = B.offer; return { on, loaded: !!C, run: !!R, topic: B.topic, sign: o ? o.kind : null, offer: o ? o.topic : null, grace: o && o.end ? Math.max(0, Math.round(o.grace - t)) : 0,
    open: P ? P.id : null, view: P ? P.view : null, gap: Math.round(B.gap), ignored: B.ignored, nextAt: Math.round(Math.max(firstAt(), B.last + B.gap)), now: Math.round(t), dwell: B.topic ? Math.round(t - B.dwellT) : 0,
    seen: Object.assign({}, B.seen), offered: [...B.offered], loop: LOOP, timers: TM.size }; };
  G.help = { version: "1.0", on: () => on, set, content, ask, topic: () => (C ? watch(ectx())[0] : null), state,
    debug: {
      force: (kind, id) => { if (!C) return false; id = id || B.topic || topicNow(true); if (!id || !C.topics[id]) return false; if (B.offer) { unlater(B.offer.h); B.offer = null; } close("button", true); return sign(id, kind); },
      open: id => open(id || topicNow(true), "debug"), close: () => close("button"),
      tune: o => { if (o && typeof o === "object") for (const k in o) if (k in T && isFinite(+o[k])) { T[k] = +o[k]; if (k === "gapMs") B.gap = T[k]; if (k === "lifeMin" || k === "lifeMax") B.life = now() + T.lifeMin; if (k === "tickMs" && R) { clearInterval(R.iv); R.iv = setInterval(tick, T.tickMs); } } return Object.assign({}, T); },
      reset: () => { note("reset", 1); ls(SKEY, null); B.gap = T.gapMs; B.ignored = 0; B.last = -1e12; B.offered.clear(); B.seen = {}; B.rolled = false; B.dwellT = now(); if (B.offer) { unlater(B.offer.h); B.offer = null; } return true; },
      coverage: () => { const out = {}; if (!C) return out; index(); for (const id in C.topics) { const p = id.slice(0, id.indexOf(":")), a = AN.get(id); out[id] = { at: a ? a.length : ["ch", "fig", "fold", "tbl"].includes(p) && D.getElementById(id.slice(p.length + 1)) ? 1 : 0, n: opts(id).length }; } return out; },
      watch: () => { const w = watch(ectx()), e = w[1]; return { id: w[0], el: e ? e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") : null, x: Math.round(w[2][0]), y: Math.round(w[2][1]) }; },
      log: () => B.log.slice() } };

  const OPT = { id: "help", label: "Helper", line: "Now and then it forms a small sign when it can help with the part you read. Tap it while the sign shows.", get: () => on, set: v => set(v),
    button: { label: "Ask about this part", when: () => on && !!(G.help && typeof G.help.ask === "function"), run: () => { try { G.help.ask(); } catch (e) {} } } };
  const addOpt = () => { if (optOk) return; try { if (G.meta && typeof G.meta.addOption === "function") optOk = !!G.meta.addOption(OPT); } catch (e) {} if (optOk) G.off("start", addOpt); };
  G.on("start", addOpt); Promise.resolve().then(addOpt);
  G.on("grab", daGrab); G.on("release", daRelease);
  if (ls(KEY) === "on" || (ls(KEY) === null && ls(AKEY) !== "off")) { on = true; begin(); }
})();
} catch (e) { console.warn("companion module help", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("mod-meta");


(function modMeta() {
  "use strict";
  const G = typeof GSPet === "object" && GSPet ? GSPet : null;
  if (!G || G.meta) return;
  const VER = "1.0", KEY = "companion-meta", MAXLEN = 8000, SLOTS = ["hat", "belt", "ring", "blob", "color"], TAU = Math.PI * 2;
  const SLOT_NAME = { hat: "Hat", belt: "Belt", ring: "Ring", blob: "Blob", color: "Colour" };
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const fin = v => typeof v === "number" && v === v && v !== Infinity && v !== -Infinity;
  const errs = [], warned = new Set();
  const fail = (what, e) => { errs.push({ what, error: String(e && e.message || e).slice(0, 200), t: Math.round(performance.now()) }); if (errs.length > 40) errs.shift(); if (!warned.has(what)) { warned.add(what); try { console.warn("companion meta:", what, e); } catch (er) {} } };



  const ACH = [
    ["boop", "play", "First boop", "Give it a gentle tap."],
    ["boops", "play", "Many boops", "Tap it twenty-five times."],
    ["squish", "play", "Squish", "Press on it and hold for a moment."],
    ["free", "play", "Wriggled free", "Keep holding on until it gets away."],
    ["stir", "play", "Stirred", "Sweep quickly across it."],
    ["fidget", "play", "Spin it", "Swing back and forth over it, quickly."],
    ["wall", "play", "Wallflower", "Throw it at a side of the window."],
    ["dizzy", "play", "Seeing stars", "Bounce it around until it is dizzy."],
    ["nap", "play", "Nap time", "Leave it alone for a few minutes."],
    ["helper", "play", "Helping hand", "Drag a slider and see who comes."],
    ["visit", "play", "Gallery visit", "Stay with a figure and it may come over."],
    ["mimic", "play", "Copycat", "Read a figure and it may copy the plot."],
    ["dress", "play", "Dressed up", "Put on something from Unlocks."],
    ["outfit", "play", "Full outfit", "Wear something in every slot."],
    ["toss", "catch", "Up it goes", "Throw it straight up."],
    ["catch", "catch", "Good catch", "Throw it up and catch it before it lands."],
    ["s3", "catch", "Three in a row", "Catch it three times without a landing."],
    ["s5", "catch", "Five in a row", "Catch it five times without a landing."],
    ["s10", "catch", "Ten in a row", "Catch it ten times without a landing."],
    ["high", "catch", "Sky high", "Catch it after a very high throw."],
    ["catches", "catch", "Fifty catches", "Catch it fifty times in all."],
    ["fig", "read", "A closer look", "Read a figure for a few seconds."],
    ["figs5", "read", "Five figures", "Read five different figures."],
    ["figsall", "read", "Every figure", "Read every figure of the blog post."],
    ["text", "read", "Small details", "Rest on an equation, a table or a list."],
    ["chapter", "read", "Chapter one", "Read past the first chapter title."],
    ["chapters", "read", "Cover to cover", "Read past the title of every chapter."],
    ["refs", "read", "Well sourced", "Read on to the references."],
    ["end", "read", "The very end", "Scroll all the way down."],
    ["time5", "read", "Settled in", "Read for five minutes with it nearby."],
    ["time20", "read", "Good company", "Read for twenty minutes with it nearby."],
    ["fling", "read", "Speed reader", "Scroll as fast as you can."],
    ["again", "hidden", "Home and back", "Put it back in its hole and wake it again.", 1],
    ["sulk", "hidden", "Had enough", "Three hard throws, so it went home.", 1],
    ["hole", "hidden", "Hole in one", "Dropped it right into its hole.", 1],
    ["portal", "hidden", "Thinking with holes", "In one side, out the other.", 1],
    ["night", "hidden", "Night owl", "Read here late at night.", 1],
    ["cvd", "hidden", "True colours", "Read with a colour vision option.", 1],
    ["egg", "hidden", "Five clicks", "Found the small secret by the logos.", 1],
    ["lights", "hidden", "Lights out", "Sent it to bed with the Escape key.", 1],
    ["texts", "hidden", "Noticed everything", "Rested on every kind of detail.", 1]
  ];


  const DONE = { boop: "You gave it a gentle tap.", boops: "You tapped it twenty-five times.", squish: "You pressed on it and held.", free: "You held on until it wriggled away.",
    stir: "You swept quickly across it.", fidget: "You swung back and forth over it until it spun.", wall: "It hit a side of the window and clung there.", dizzy: "It bounced around until it saw stars.",
    nap: "You left it alone long enough for a nap.", helper: "It came over to help with a slider.", visit: "It came over to look at a figure with you.", mimic: "It copied a figure while you read it.",
    dress: "You put something on it from Unlocks.", outfit: "It wore something in every slot.", toss: "You threw it straight up.", catch: "You caught it before it landed.",
    s3: "You caught it three times without a landing.", s5: "You caught it five times without a landing.", s10: "You caught it ten times without a landing.", high: "You caught it after a very high throw.",
    catches: "You caught it fifty times in all.", fig: "You read a figure for a few seconds.", figs5: "You read five different figures.", figsall: "You read every figure of the blog post.",
    text: "You rested on an equation, a table or a list.", chapter: "You read past the first chapter title.", chapters: "You read past the title of every chapter.", refs: "You read on to the references.",
    end: "You scrolled all the way down.", time5: "You read for five minutes with it nearby.", time20: "You read for twenty minutes with it nearby.", fling: "You scrolled as fast as you could." };
  const GROUPS = [["play", "Playing"], ["catch", "Catching"], ["read", "Reading"], ["hidden", "Hidden"]];

  const ITEMS = { "hat-top": ["hat", "Top hat"], "hat-beret": ["hat", "Beret"], "hat-party": ["hat", "Party hat"], "hat-grad": ["hat", "Mortarboard"], "hat-cap": ["hat", "Flat cap"], "hat-sprout": ["hat", "Sprout"], "hat-crown": ["hat", "Crown", 1], "hat-halo": ["hat", "Halo", 1], "hat-flame": ["hat", "Flame", 1],
    "belt-buckle": ["belt", "Buckle"], "belt-sash": ["belt", "Sash"], "belt-bowtie": ["belt", "Bow tie"], "belt-beads": ["belt", "Beads"], "belt-stars": ["belt", "Star belt", 1],
    "ring-gem": ["ring", "Gem"], "ring-moons": ["ring", "Two moons"], "ring-band": ["ring", "Gold band"], "ring-saturn": ["ring", "Outer ring"], "ring-comet": ["ring", "Comet", 1], "ring-twotone": ["ring", "Two-tone ring", 1],
    "blob-splat": ["blob", "Splat"], "blob-pair": ["blob", "Splat pair"], "blob-trail": ["blob", "Three splats"], "blob-firefly": ["blob", "Firefly"], "blob-gabor": ["blob", "Gabor splat", 1],
    "color-night": ["color", "Night"], "color-sunrise": ["color", "Sunrise"], "color-ice": ["color", "Ice"], "color-mono": ["color", "Ink"], "color-plasma": ["color", "Plasma"], "color-gold": ["color", "Gold", 1], "color-aurora": ["color", "Aurora", 1] };
  const UNLOCK = { boop: "hat-sprout", time5: "hat-beret", end: "hat-party", chapters: "hat-grad", helper: "hat-top", squish: "hat-cap",
    toss: "belt-buckle", s5: "belt-sash", visit: "belt-bowtie", catches: "belt-beads",
    s3: "ring-gem", dizzy: "ring-moons", s10: "ring-band", stir: "ring-saturn",
    fig: "blob-splat", mimic: "blob-pair", chapter: "blob-trail", catch: "blob-firefly",
    nap: "color-night", time20: "color-sunrise", fling: "color-ice", refs: "color-mono", figsall: "color-plasma",
    again: "hat-crown", lights: "hat-halo", night: "hat-flame", texts: "belt-stars", sulk: "ring-comet", portal: "ring-twotone", egg: "blob-gabor", hole: "color-gold", cvd: "color-aurora" };
  const BY = {}, OF = {};
  ACH.forEach(([id, group, name, hint, hidden]) => { BY[id] = { id, group, name, hint, hidden: !!hidden, item: UNLOCK[id] || null }; if (UNLOCK[id]) OF[UNLOCK[id]] = id; });
  const FIGS = ["figM", "fig1", "fig2", "figS2", "figS1", "figSum", "fig3", "figG1", "figG5", "fig5", "fig4", "fig7", "fig6", "figSt", "fig11", "fig9", "fig10", "fig12", "fig13", "fig14"];
  const TEXTK = ["equation", "table", "number", "list", "sizebar"];



  const KK = { bp: 1e6, ct: 1e6, fg: 1048575, tx: 31, ch: 1023, s: 1e8, hm: 1 }, BITS = { fg: 1, tx: 1, ch: 1 };
  const TABS = [["o", "Options"], ["a", "Achievements"], ["w", "Unlocks"]];
  const minute = () => Math.round(Date.now() / 60000);
  const REVEAL = 5;
  const blank = () => ({ v: 1, n: 0, a: {}, k: {}, w: {}, x: {}, o: { i: 1, a: 1 }, b: 0, q: 0, sl: [], r2: 1, nw: [], ni: [] });
  const idOk = s => typeof s === "string" && s.length <= 48 && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);
  function tidy(m) {
    const o = blank(); if (!m || typeof m !== "object") return o;
    if (m.a && typeof m.a === "object") for (const id in m.a) if (BY[id] && fin(+m.a[id])) o.a[id] = Math.round(+m.a[id]);
    if (m.k && typeof m.k === "object") for (const key in KK) if (fin(+m.k[key])) o.k[key] = clamp(Math.round(+m.k[key]), 0, KK[key]);
    if (m.w && typeof m.w === "object") for (const sl of SLOTS) if (idOk(m.w[sl])) o.w[sl] = m.w[sl];
    if (m.x && typeof m.x === "object") for (const sl of SLOTS) if (m.x[sl]) o.x[sl] = 1;
    if (m.o && typeof m.o === "object") { o.o.a = m.o.a === 0 ? 0 : 1; }
    o.b = fin(+m.b) ? clamp(Math.round(+m.b), 0, 9999) : 0;
    if (Array.isArray(m.nw)) o.nw = m.nw.filter((id, i, L) => BY[id] && o.a[id] != null && L.indexOf(id) === i).slice(0, ACH.length);
    if (Array.isArray(m.sl)) o.sl = m.sl.filter((id, i, L) => BY[id] && o.a[id] != null && L.indexOf(id) === i).slice(0, ACH.length);
    if (TABS.some(t => t[0] === m.t)) o.t = m.t;
    if (!m.mw) for (const sl of SLOTS) if (o.w[sl] && !o.x[sl]) delete o.w[sl];
    o.mw = 1;
    o.n = Object.keys(o.a).length;
    if (m.r2) o.q = m.q ? 1 : 0;
    else { o.q = o.n >= REVEAL ? 1 : 0; o.sl = []; }
    if (Array.isArray(m.ni)) o.ni = m.ni.filter((id, i, L) => ITEMS[id] && OF[id] && o.a[OF[id]] != null && L.indexOf(id) === i).slice(0, 40);
    if (o.q) o.sl = []; else { o.nw = []; o.ni = []; }
    o.r2 = 1; o.o.i = 1; o.icon = o.q ? 1 : 0; return o;
  }
  const readStore = () => { try { const t = localStorage.getItem(KEY); return t && t.length <= 64000 ? JSON.parse(t) : null; } catch (e) { return null; } };
  function merge(m, s) {
    if (!s) return m; for (const id in s.a) if (m.a[id] == null || s.a[id] < m.a[id]) m.a[id] = s.a[id];
    for (const key in s.k) m.k[key] = BITS[key] ? ((m.k[key] || 0) | s.k[key]) : Math.max(m.k[key] || 0, s.k[key]);
    m.b = Math.max(m.b, s.b); m.q = Math.max(m.q, s.q); m.n = Object.keys(m.a).length;
    if (m.q) m.sl = []; else for (const id of s.sl || []) if (!m.sl.includes(id) && m.a[id] != null) m.sl.push(id);
    return m;
  }
  let M = null, saveT = 0, saveAt = 0, wrote = 0;
  function write() {
    if (saveT) clearTimeout(saveT); saveT = 0; saveAt = 0; if (!M) return false;
    merge(M, tidy(readStore())); M.n = Object.keys(M.a).length; M.icon = M.q ? 1 : 0;
    let txt = JSON.stringify(M);
    if (txt.length > MAXLEN) { M = tidy(M); delete M.t; txt = JSON.stringify(M); }
    if (txt.length > MAXLEN) { fail("size", txt.length); return false; }
    try { localStorage.setItem(KEY, txt); wrote++; return true; } catch (e) { fail("store", e); return false; }
  }
  function saveSoon(ms) {
    const at = performance.now() + (ms || 0); if (!ms) { write(); return; }
    if (saveT && saveAt <= at) return; if (saveT) clearTimeout(saveT); saveAt = at; saveT = setTimeout(write, ms);
  }
  function takeOver() {
    let b = 0;
    try { const t = localStorage.getItem("companion-best"); if (t != null) { const v = +t; b = fin(v) ? v : +((JSON.parse(t) || {}).best) || 0; } } catch (e) {}
    try { const g = JSON.parse(localStorage.getItem("companion-game") || "null"); if (g && g.s && fin(+g.s.best)) b = Math.max(b, +g.s.best); } catch (e) {}
    b = clamp(Math.round(b) || 0, 0, 9999); if (b > M.b) { M.b = b; write(); }
  }
  M = tidy(readStore()); takeOver();
  if (typeof G.keepBest === "function") { try { G.keepBest({ get: () => M ? M.b : 0, set: n => { n = Math.round(+n); if (fin(n) && n > M.b) { M.b = clamp(n, 0, 9999); saveSoon(1200); } } }); } catch (e) { fail("keepBest", e); } }
  addEventListener("pagehide", () => { if (saveT) write(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden && saveT) write(); });


  const REG = new Map();
  if (typeof G.accessory === "function") {
    const orig = G.accessory;
    G.accessory = function (id, def) { const r = orig.apply(this, arguments); try { if (r !== false && idOk(id) && def && SLOTS.includes(def.slot)) REG.set(id, { slot: def.slot, name: String(def.name || id).slice(0, 40), hidden: !!def.hidden, def }); } catch (e) {} return r; };
  }
  function item(id) {
    const t = ITEMS[id]; if (!t && !REG.has(id)) return null; const r = REG.get(id);
    return { id, slot: r ? r.slot : t[0], name: r && r.name ? r.name : t[1], hidden: t ? !!t[2] : !!(r && r.hidden), def: r ? r.def : null, reg: !!r };
  }
  const shown = aid => M.a[aid] != null && !M.sl.includes(aid);
  const owned = id => !!(OF[id] && shown(OF[id]));


  const mk = (tag, cls, parent, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; };
  const calm = () => { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } };
  const wide = () => { try { return matchMedia("(min-width: 1500px)").matches; } catch (e) { return false; } };
  const darkPage = () => { try { return typeof isDark === "function" ? isDark() : matchMedia("(prefers-color-scheme: dark)").matches; } catch (e) { return false; } };
  const cssv = n => { try { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); } catch (e) { return ""; } };
  const ach = () => !!(M && M.o.a);
  const count = () => Object.keys(M.a).length;
  const countShown = () => Object.keys(M.a).filter(id => !M.sl.includes(id)).length;
  const dateOf = mi => { try { return new Date(mi * 60000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return ""; } };
  let liveEl = null;
  const say = text => { if (!document.body) return; if (!liveEl || !liveEl.isConnected) { liveEl = mk("div", "gsm-live", document.body); liveEl.setAttribute("aria-live", "polite"); liveEl.setAttribute("aria-atomic", "true"); } liveEl.textContent = ""; setTimeout(() => { if (liveEl) liveEl.textContent = text; }, 60); };


  function award(id) {
    if (!M || !ach()) return false; const A = BY[id]; if (!A || M.a[id] != null) return false;
    M.a[id] = minute(); M.n = count();
    if (!M.q) {
      if (!M.sl.includes(id)) M.sl.push(id); write();
      if (count() >= REVEAL) reveal(); else refresh();
      return true;
    }
    if (!M.nw.includes(id)) M.nw.push(id); if (A.item && !M.ni.includes(A.item)) M.ni.push(A.item); write(); announce([id]); ensureIcon(false); refresh(); return true;
  }
  function reveal() {
    const ids = M.sl.splice(0); M.q = 1; ids.forEach(id => { if (!M.nw.includes(id)) M.nw.push(id); const it = BY[id] && BY[id].item; if (it && !M.ni.includes(it)) M.ni.push(it); }); write();
    ensureIcon(true); if (ids.length) flush(ids, true); refresh();
  }


  const BT = { ids: [], timer: 0, cool: 0, ms: 20000 };
  function announce(ids) {
    for (const id of ids) if (!BT.ids.includes(id)) BT.ids.push(id);
    if (BT.timer) return; const now = performance.now();
    BT.timer = setTimeout(() => { BT.timer = 0; const L = BT.ids.splice(0); if (L.length) flush(L, false); }, now < BT.cool ? BT.cool - now : 500);
  }
  function flush(ids, isReveal) {
    BT.cool = performance.now() + BT.ms; const list = ids.map(id => BY[id]).filter(Boolean); if (!list.length || !ach()) return;
    const last = list[list.length - 1];
    if (!calm()) { try { G.emit("award", { id: last.id, ids: list.map(a => a.id), hidden: list.some(a => a.hidden), first: !!isReveal, item: last.item, worn: false, n: count(), of: ACH.length, batch: list.length > 1 }); } catch (e) {} }
    NLOG.push({ kind: isReveal ? "reveal" : list.length > 1 ? "batch" : "single", ids: list.map(a => a.id), t: Math.round(performance.now()) }); if (NLOG.length > 20) NLOG.shift();
    note({ list, reveal: !!isReveal });
  }
  const worn = () => { try { return typeof G.wearing === "function" ? G.wearing() || {} : {}; } catch (e) { return {}; } };
  function wear(slot, id, byReader) {
    if (!SLOTS.includes(slot) || (id && !(owned(id) && item(id)))) return false;
    let ok = true; try { if (typeof G.wear === "function") ok = G.wear(slot, id || null) !== false; } catch (e) { fail("wear", e); ok = false; }
    if (id) M.w[slot] = id; else delete M.w[slot]; if (byReader) { M.x[slot] = 1; if (id) { const k = M.ni.indexOf(id); if (k >= 0) { M.ni.splice(k, 1); markNew(); } } } write();
    if (byReader && id && ach()) { award("dress"); if (SLOTS.every(s => M.w[s])) award("outfit"); }
    return ok;
  }


  function pick(slot, id, on) {
    try { G.emit("wear-pick", { id, slot, on: !!on }); } catch (e) {}
    const d = document.querySelector("dialog.pp[open]"), r = d ? d.getBoundingClientRect() : null, box = r && r.width ? { x: r.left, y: r.top, w: r.width, h: r.height } : null;
    if (calm()) { glow(slot); if (DOCK && typeof G.present === "function") { try { G.present(box, { slot, id, on: !!on, tag: "present-wear" }); } catch (e) { fail("present", e); } } return; }
    if (G.mode() === "off") return;
    try {
      if (typeof G.present === "function") { G.present(box, { slot, id, on: !!on, tag: "present-wear" }); return; }
      G.emit("present-wear", { slot, id: id || null, on: !!on });
      if (box) G.focus(box.x + box.w / 2, box.y + box.h / 2, 1800);
    } catch (e) { fail("present", e); }
  }
  function glow(slot) { const t = document.querySelector("dialog.pp .gsm-t[aria-pressed=true][data-key^=\"w-" + slot + "\"], dialog.pp .gsm-pv"); if (!t) return; t.classList.remove("gsm-glow"); void t.offsetWidth; t.classList.add("gsm-glow"); setTimeout(() => t.classList.remove("gsm-glow"), 1300); }
  function applyWear() { if (typeof G.wear !== "function") return; for (const sl of SLOTS) { const id = M.w[sl]; if (id && owned(id) && ITEMS[id]) { try { G.wear(sl, id); } catch (e) { fail("wear", e); } } } }


  function bodyAt() {
    try { if (typeof G.body === "function") { const w = G.body(); return w && fin(w.x) && fin(w.y) ? { x: w.x, y: w.y, r: fin(w.r) ? w.r : 29, small: !!w.small } : null; }
      const s = G.debug && G.debug.state(); if (!s || !s.on) return null; return { x: s.x, y: s.y, r: 49 * (s.icon || 76) / 128 }; } catch (e) { return null; }
  }
  let OB = null;
  function obstacles() {
    const now = performance.now(); if (OB && now - OB.t < 1200 && OB.w === innerWidth && OB.h === innerHeight) return OB;
    let l = 1e9, r = -1e9; const H = innerHeight;
    for (const p of document.querySelectorAll("main section.col > p")) { const b = p.getBoundingClientRect(); if (b.width < 160 || b.bottom < -H || b.top > 2 * H) continue; if (b.left < l) l = b.left; if (b.right > r) r = b.right; }
    if (!(l < r)) { l = innerWidth * 0.18; r = innerWidth * 0.82; }
    let toc = null; const n = document.querySelector("nav.toc"); if (n && !wide()) { const b = n.getBoundingClientRect(); if (b.width && b.height) toc = { l: b.left - 6, t: b.top - 6, r: b.right + 6, b: b.bottom + 6 }; }
    OB = { t: now, w: innerWidth, h: innerHeight, l, r, toc }; return OB;
  }
  const ov = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
  function place(w, h, B, avoid, touchUp, clear) {
    const W = innerWidth, H = innerHeight, m = 10, ob = obstacles(), cl = B ? Math.max(clear || 0, B.r + 14) : 0;
    const C = B ? [[B.x + cl, B.y - h / 2, 0], [B.x - cl - w, B.y - h / 2, 0], [B.x - w / 2, B.y - cl - h, 0], [B.x - w / 2, B.y + cl, touchUp ? 1 : 0]] : [[W - w - m - 6, H - h - 64, 0]];
    let best = null, bs = Infinity;
    for (const c of C) {
      const x = clamp(c[0], m, Math.max(m, W - m - w)), y = clamp(c[1], m, Math.max(m, H - m - h));
      let s = Math.hypot(x - c[0], y - c[1]) * 30 + c[2] * 6000 + ov(x, x + w, ob.l, ob.r) * h * 0.6;
      if (B) { const nx = clamp(B.x, x, x + w), ny = clamp(B.y, y, y + h), dd = Math.hypot(nx - B.x, ny - B.y); if (dd < B.r * 0.92) s += 1e7; else if (dd < cl - 8) s += (cl - 8 - dd) * 400; }
      const rs = (avoid || []).slice(); if (ob.toc) rs.push(ob.toc); for (const r of rs) s += ov(x, x + w, r.l, r.r) * ov(y, y + h, r.t, r.b) * 40;
      if (s < bs) { bs = s; best = [Math.round(x), Math.round(y)]; }
    }
    return best;
  }
  const boxOf = el => { if (!el || !el.isConnected) return null; const r = el.getBoundingClientRect(); return r.width ? { l: r.left - 6, t: r.top - 6, r: r.right + 6, b: r.bottom + 6 } : null; };
  let touchLast = false; const isTouch = () => { try { return touchLast || matchMedia("(pointer: coarse)").matches; } catch (e) { return touchLast; } };
  const danceClear = B => B ? Math.max(B.r * 2.45, 60) : 0;


  const NQ = []; let N1 = null;
  const NLOG = [];
  const WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
  const finds = n => (WORDS[n] || String(n)) + (n === 1 ? " find" : " finds");
  const andList = L => L.length < 2 ? L.join("") : L.slice(0, -1).join(", ") + " and " + L[L.length - 1];
  function note(spec) { NQ.push(spec); if (NQ.length > 5) NQ.splice(1, NQ.length - 5); if (!N1) setTimeout(nextNote, spec.reveal ? 800 : 650); }
  const popOpen = () => { const d = document.querySelector("dialog.pp"); return d && d.open ? d.dataset.kind || "x" : ""; };
  function words(q) {
    const L = q.list, one = L.length === 1 && !q.reveal ? L[0] : null;
    if (one) { const it = one.item ? item(one.item) : null; return { one, k: one.hidden ? "Found a hidden one" : "Found", b: one.name, l: it ? it.name + " is waiting in Unlocks." : "" }; }
    const its = L.map(a => a.item && item(a.item)).filter(Boolean).map(it => it.name);
    const l = q.reveal ? "There is more to find. " + (!wide() ? "The new round button at the bottom right keeps the list." : "The Sections list keeps them, entry Companion.")
      : its.length ? andList(its) + (its.length > 1 ? " wait in Unlocks." : " waits in Unlocks.") : "";
    return { one: null, k: q.reveal ? "It found something" : "Found", b: finds(L.length), l };
  }
  function nextNote() {
    if (N1) return; const q = NQ[0]; if (!q) return;
    if (!ach()) { NQ.length = 0; return; }
    const pk = popOpen(); if (pk === "pet") { NQ.splice(0).forEach(x => { const w = words(x); say(w.k + ". " + (w.one ? w.b : w.b + ": " + x.list.map(a => a.name).join(", ")) + ". " + w.l); }); return; } if (pk) { setTimeout(nextNote, 700); return; }
    if (CT.el && CT.el.classList.contains("on")) { setTimeout(nextNote, 800); return; }
    NQ.shift(); css(); const w = words(q), L = q.list;
    const el = mk("div", "gsm-note" + (w.one ? "" : " gsm-batch") + (q.reveal ? " gsm-first" : ""), document.body); el.setAttribute("aria-hidden", "true");
    if (w.one) { const it = w.one.item ? item(w.one.item) : null, ic = mk("span", "gsm-ni", el); if (it && it.def) { const cv = mk("canvas", "", ic); paint(cv, [it], VIEW[it.slot], 40); } else ic.innerHTML = SV(MO[AICON[w.one.id] || "tap"]); }
    const tx = mk("span", "gsm-nt", el); mk("span", "gsm-nk", tx, w.k); mk("b", "", tx, w.b);
    if (!w.one) { const row = mk("span", "gsm-nr", tx); L.slice(0, 6).forEach(a => { const c = mk("span", "gsm-nc", row), bd = mk("span", "gsm-b", c); bd.innerHTML = SV(MO[AICON[a.id] || "tap"]); mk("span", "", c, a.name); }); if (L.length > 6) mk("span", "gsm-nc gsm-more", row, "and " + (L.length - 6) + " more"); }
    if (w.l) mk("span", "gsm-nl", tx, w.l);
    N1 = { el, B: bodyAt(), x: 0, y: 0, t0: performance.now(), dur: q.reveal ? 9000 : w.one ? 4200 : 6500, timer: 0, follow: 0 };
    say(w.k + ". " + (w.one ? w.b : w.b + ": " + L.map(a => a.name).join(", ")) + ". " + w.l);
    putNote(true);
    requestAnimationFrame(() => { requestAnimationFrame(() => { if (N1 && N1.el === el) { el.classList.add("on"); putNote(false); } }); });
    N1.follow = setInterval(() => { if (!N1) return; const B = bodyAt(); if (B && N1.B && Math.hypot(B.x - N1.B.x, B.y - N1.B.y) > 50) { N1.B = B; putNote(false); } }, 300);
    N1.timer = setTimeout(() => endNote(el), N1.dur);
  }
  function putNote(enter) {
    const n = N1; if (!n) return; const w = n.el.offsetWidth, h = n.el.offsetHeight, B = n.B || bodyAt(); n.B = B;
    const av = []; const cb = CT.el && CT.el.classList.contains("on") ? boxOf(CT.el) : null; if (cb) av.push(cb);
    const ic = document.querySelector("nav.toc > .toc-ic.gsm-ic"); const p = place(w, h, B || (ic ? iconBody(ic) : null), av, isTouch(), danceClear(B));
    if (!p) return; n.x = p[0]; n.y = p[1]; jump(n.el, "translate3d(" + p[0] + "px," + (p[1] + (enter && !calm() ? 8 : 0)) + "px,0)", enter);
  }
  const jump = (el, tf, now) => { if (!now) { el.style.transform = tf; return; } el.style.transition = "none"; el.style.transform = tf; void el.offsetWidth; el.style.transition = ""; };
  const iconBody = ic => { const r = ic.getBoundingClientRect(); return r.width ? { x: r.left + r.width / 2, y: r.top - 30, r: 20 } : null; };
  function endNote(el) { if (!N1 || N1.el !== el) return; clearInterval(N1.follow); clearTimeout(N1.timer); el.classList.remove("on"); N1 = null; setTimeout(() => el.remove(), 320); setTimeout(nextNote, 380); }
  function clearNotes() { NQ.length = 0; if (N1) { clearInterval(N1.follow); clearTimeout(N1.timer); N1.el.remove(); N1 = null; } document.querySelectorAll(".gsm-note").forEach(e => e.remove()); }


  const CT = { el: null, num: null, lab: null, sub: null, n: 0, nb: false, pend: 0, hideT: 0, B: null };
  function ctrEl() {
    if (CT.el && CT.el.isConnected) return CT.el; css(); const e = mk("div", "gsm-ctr", document.body); e.setAttribute("aria-hidden", "true");
    CT.num = mk("b", "gsm-cn", e); CT.lab = mk("span", "gsm-cl", e); CT.sub = mk("span", "gsm-cb", e); CT.el = e; return e;
  }
  function ctrPut(force) {
    const e = CT.el; if (!e) return; const B = bodyAt(); if (!B) return;
    if (!force && CT.B && Math.hypot(B.x - CT.B.x, B.y - CT.B.y) < 90) return; CT.B = B;
    const nb = N1 ? boxOf(N1.el) : null, p = place(e.offsetWidth, e.offsetHeight, B, nb ? [nb] : [], isTouch()); if (p) jump(e, "translate3d(" + p[0] + "px," + p[1] + "px,0)", !e.classList.contains("on"));
  }
  function ctrCatch(d) {
    const n = Math.max(1, Math.round(+d.streak || 1)), e = ctrEl(), was = e.classList.contains("on");
    if (n === 1 || !was) { CT.nb = false; e.classList.remove("gsm-nb"); }
    CT.n = n; if (CT.pend && CT.pend === n && n >= 2) CT.nb = true; CT.pend = 0;
    CT.num.textContent = String(n); CT.lab.textContent = n === 1 ? "catch" : "in a row";
    const best = Math.max(M.b, +d.best || 0); CT.sub.textContent = CT.nb ? "new best" : best > 1 ? "best " + best : "";
    e.classList.toggle("gsm-nb", CT.nb); e.classList.remove("gsm-end");
    ctrPut(!was); if (!was) { e.classList.add("on"); } else if (!calm()) { CT.num.classList.remove("pop"); void CT.num.offsetWidth; CT.num.classList.add("pop"); }
    clearTimeout(CT.hideT); CT.hideT = setTimeout(ctrHide, 9000);
    say(n === 1 ? "One catch" : n + " in a row");
  }
  function ctrBest(d) {
    const b = Math.round(+d.best || 0); if (b < 2) return;
    if (!CT.el || !CT.el.classList.contains("on") || CT.n !== b) { CT.pend = b; return; }
    if (CT.nb) return; CT.nb = true; CT.sub.textContent = "new best"; CT.el.classList.add("gsm-nb");
    if (!calm()) { CT.el.classList.remove("gsm-ring"); void CT.el.offsetWidth; CT.el.classList.add("gsm-ring"); }
    say("New best, " + b + " in a row");
  }
  function ctrEnd(d) {
    const e = CT.el; if (!e || !e.classList.contains("on")) return;
    CT.lab.textContent = "landed"; e.classList.add("gsm-end"); clearTimeout(CT.hideT); CT.hideT = setTimeout(ctrHide, 1900);
  }
  function ctrHide() { clearTimeout(CT.hideT); const e = CT.el; if (!e) return; e.classList.remove("on"); CT.B = null; setTimeout(() => { if (e.classList.contains("on")) return; e.remove(); if (CT.el === e) CT.el = null; }, 360); }


  const ICON = `<svg class="symic gsm-sv" viewBox="0 0 30 20" width="27" height="18" aria-hidden="true" focusable="false"><path d="M12.6 1.7v2.4M12.6 16.6v1.9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="12.6" cy="10.3" r="6.3" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4.1 10.6c.3 2.9 4.3 4.6 8.7 4.6s8.4-1.7 8.4-4.8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="13.3" cy="9.5" rx="2.8" ry="2.2" fill="currentColor"/><path d="M25.3 1.6l.95 2.65 2.65.95-2.65.95-.95 2.65-.95-2.65-2.65-.95 2.65-.95z" fill="currentColor"/><circle cx="26.4" cy="13.6" r="1.15" fill="currentColor" opacity="0.6"/></svg>`;
  const STAR = `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" focusable="false"><path d="M10 2.2l1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z" fill="currentColor"/></svg>`;
  const svgEl = html => { const t = document.createElement("template"); t.innerHTML = html; return t.content.firstElementChild; };
  function ensureIcon(first) {
    if (!M || !document.body || !window.PP || typeof PP.open !== "function") return false;
    const nav = document.querySelector("nav.toc"), tb = nav && nav.querySelector(".toc-btn"); if (!nav || !tb) return false;
    css(); kind();
    const ol = nav.querySelector("ol");
    if (ol && !ol.querySelector("[data-pp=pet]") && typeof PP.entry === "function") { PP.entry("pet", "Companion", svgEl(ICON)); const e = ol.querySelector("[data-pp=pet]"); if (e) e.classList.add("gsm-ent"); }
    let b = nav.querySelector(":scope > button.toc-ic[data-pp=pet]");
    if (!M.q) { if (b) b.hidden = true; markNew(); return true; }
    if (b) b.hidden = false;
    if (!b) {
      b = mk("button", "toc-ic mtip nou gsm-ic"); b.type = "button"; b.dataset.pp = "pet"; b.setAttribute("aria-label", "Companion"); b.setAttribute("data-tip", "Companion"); b.setAttribute("aria-haspopup", "dialog"); b.appendChild(svgEl(ICON));
      b.addEventListener("click", () => { if (nav.classList.contains("open")) { nav.classList.remove("open"); tb.setAttribute("aria-expanded", "false"); } PP.open("pet", b); });
      const sym = nav.querySelector(":scope > button.toc-ic[data-pp=sym]"); nav.insertBefore(b, sym || tb); wireStir(b);
      if (first) { if (calm()) b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 }); else { b.animate([{ opacity: 0, transform: "scale(0.4)" }, { opacity: 1, transform: "scale(1.12)", offset: 0.6 }, { opacity: 1, transform: "none" }], { duration: 560, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }); b.classList.add("gsm-hi"); setTimeout(() => b.classList.remove("gsm-hi"), 4200); } }
    }
    markNew(); return true;
  }
  function wireStir(b) {
    const FINE = matchMedia("(hover: hover) and (pointer: fine)"), A = [0, 1, -0.35, 0.1, 0], O = [0, 0.26, 0.58, 0.82, 1]; let last = 0;
    const part = sel => b.querySelector("svg.gsm-sv " + sel);
    const go = (el, f, dl) => { if (!el) return; el.getAnimations().forEach(x => { if (x.id === "gsm-stir") x.cancel(); }); el.animate(A.map((a, j) => Object.assign({ offset: O[j], easing: "ease-in-out" }, f(a))), { duration: 460, delay: dl || 0, id: "gsm-stir" }); };
    const stir = s => { if (calm() || b.closest(".toc.open")) return; const t = performance.now(); if (t - last < 650) return; last = t;
      const star = part("path:nth-of-type(3)"); if (star) { star.style.transformBox = "view-box"; star.style.transformOrigin = "25.3px 5.25px"; }
      go(part("ellipse"), a => ({ translate: (1.1 * s * a).toFixed(3) + "px 0px" }));
      go(part("path:nth-of-type(2)"), a => ({ translate: "0px " + (0.55 * a).toFixed(3) + "px" }), 60);
      go(star, a => ({ scale: (1 + 0.35 * a).toFixed(3) }), 120);
      go(part("circle:nth-of-type(2)"), a => ({ translate: "0px " + (-0.9 * a).toFixed(3) + "px" }), 170); };
    b.addEventListener("pointerover", e => { if (e.pointerType === "touch" || !FINE.matches || (e.relatedTarget && b.contains(e.relatedTarget))) return; const r = b.getBoundingClientRect(); stir(e.movementX ? Math.sign(e.movementX) : (e.clientX < r.left + r.width / 2 ? 1 : -1)); });
    b.addEventListener("focusin", () => { if (b.matches(":focus-visible")) stir(1); });
    b.addEventListener("pointerdown", () => { if (calm()) return; const sv = b.querySelector("svg.gsm-sv"); if (sv) sv.animate([{ scale: "1" }, { scale: "0.86", offset: 0.35 }, { scale: "1.05", offset: 0.75 }, { scale: "1" }], { duration: 300, easing: "ease-out", id: "gsm-press" }); });
  }
  function markNew() { document.querySelectorAll("nav.toc .gsm-ic, nav.toc .gsm-ent").forEach(e => { if (M.q && (M.nw.length || M.ni.length)) e.setAttribute("data-new", ""); else e.removeAttribute("data-new"); }); markTab(); }


  let POP = null, askTab = "";
  function kind() { if (!window.PP || PP.kinds.pet) return; PP.kinds.pet = { title: "Companion", body: popBody, opened: popOpened }; }
  function popBody() {
    css(); const root = mk("div", "gsm-p"), tl = mk("div", "gsm-tabs", root); tl.setAttribute("role", "tablist"); tl.setAttribute("aria-label", "Companion");
    const P = { root, tabs: {}, pans: {}, cur: askTab || "o", fresh: new Set(M.nw) }; askTab = "";
    for (const [k, name] of TABS) { const b = mk("button", "gsm-tab", tl); b.innerHTML = SV(TICON[k]); b.appendChild(document.createTextNode(name)); b.type = "button"; b.id = "gsm-tb-" + k; b.dataset.k = k; b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "gsm-pn-" + k); b.addEventListener("click", () => select(k, true)); P.tabs[k] = b; }
    tl.addEventListener("keydown", e => { const i = TABS.findIndex(t => t[0] === P.cur); let j = -1; if (e.key === "ArrowRight") j = (i + 1) % TABS.length; else if (e.key === "ArrowLeft") j = (i + TABS.length - 1) % TABS.length; else if (e.key === "Home") j = 0; else if (e.key === "End") j = TABS.length - 1; if (j < 0) return; e.preventDefault(); select(TABS[j][0], true); });
    for (const [k] of TABS) { const p = mk("div", "gsm-pan", root); p.id = "gsm-pn-" + k; p.setAttribute("role", "tabpanel"); p.setAttribute("aria-labelledby", "gsm-tb-" + k); if (k === "a") p.tabIndex = 0; P.pans[k] = p; }
    POP = P; select(P.cur, false); markTab(); return root;
  }
  function markTab() {
    if (!POP) return;
    for (const [k, on, label] of [["a", !!(M.q && M.nw.length), "Achievements, new finds"], ["w", !!(M.q && M.ni.length), "Unlocks, new items"]]) {
      const t = POP.tabs[k]; if (!t) continue; t.toggleAttribute("data-new", on); if (on) t.setAttribute("aria-label", label); else t.removeAttribute("aria-label"); }
  }
  function popOpened(dlg) {
    if (!dlg.gsmOnce) { dlg.gsmOnce = 1; dlg.addEventListener("close", () => { undock(); if (dlg.dataset.kind === "pet" || POP) { POP = null; markNew(); } }); }
    if (POP && POP.tabs[POP.cur]) POP.tabs[POP.cur].focus({ preventScroll: true }); requestAnimationFrame(fitHead);
    try { if (typeof FTIP === "object" && FTIP.hide) setTimeout(() => FTIP.hide(), 0); } catch (e) {}
  }


  let DOCK = null, DW = 0, STAGE = null, DOCKING = false, DOCKOUT = 0;

  const canDock = () => typeof G.dock === "function" && typeof G.undock === "function";
  function dockTo(el) {
    if (!el.isConnected || !POP || POP.cur !== "w") return true; const r = el.getBoundingClientRect(); if (!r.width) return true;
    let ok; DOCKING = true; try { ok = G.dock(el, { tiles: ".gsm-t", key: "unlocks" }); } catch (e) { DOCKING = false; fail("dock", e); return false; } DOCKING = false;
    if (ok === false) return false; DOCK = el;
    if (!DW) DW = setInterval(() => { const d = document.querySelector("dialog.pp"); if (!DOCK || !DOCK.isConnected || !POP || POP.cur !== "w" || !d || !d.open || d.dataset.kind !== "pet") undock(); }, 500);
    return true;
  }
  function undock() { if (DW) { clearInterval(DW); DW = 0; } if (!DOCK) return; DOCK = null; try { if (typeof G.undock === "function") G.undock(); } catch (e) { fail("undock", e); } }
  function select(k, focus) {
    if (k !== "w") undock();
    const P = POP; if (!P || !P.tabs[k]) return; P.cur = k; if (M.t !== k) { M.t = k; saveSoon(3000); }
    for (const [t] of TABS) { const on = t === k; P.tabs[t].setAttribute("aria-selected", String(on)); P.tabs[t].tabIndex = on ? 0 : -1; P.pans[t].hidden = !on; }
    render(k); if (focus) P.tabs[k].focus({ preventScroll: true }); fitHead();
  }
  function fitHead() {
    const P = POP; if (!P || !P.root.isConnected) return; const tl = P.root.querySelector(".gsm-tabs"), body = P.root.closest(".pp-b"); if (!tl) return;
    P.root.style.setProperty("--gsm-th", tl.offsetHeight + "px"); const wt = P.cur === "w" ? P.pans.w.querySelector(".gsm-wt") : null;
    if (body) body.style.scrollPaddingTop = (tl.offsetHeight + (wt ? wt.offsetHeight : 0) + 8) + "px";
    if (!fitHead.on) { fitHead.on = true; addEventListener("resize", () => requestAnimationFrame(fitHead)); }
  }
  function render(k) {
    const P = POP; if (!P) return; const p = P.pans[k]; p.textContent = "";
    try { if (k === "o") panOptions(p); else if (k === "a") panAch(p); else panWard(p); } catch (e) { fail("panel " + k, e); }
  }
  function refresh() {
    const P = POP, d = document.querySelector("dialog.pp"); if (!P || !d || !d.open || d.dataset.kind !== "pet" || !P.root.isConnected) { POP = P && P.root.isConnected ? P : null; return; }
    const a = document.activeElement, key = a && P.pans[P.cur].contains(a) ? a.getAttribute("data-key") : null;
    render(P.cur); if (key) { const e = P.pans[P.cur].querySelector("[data-key=\"" + key + "\"]"); if (e) e.focus({ preventScroll: true }); } fitHead();
  }
  function sw(p, id, label, on, pick, line, icon, words) {
    const w = mk("div", "gsm-row gsm-rt", p), l = mk("p", "gsm-l", w, label); l.id = "gsm-l-" + id;
    if (icon) { const i = mk("span", "gsm-li"); i.innerHTML = SV(icon); l.prepend(i); }
    const W = words || ["On", "Off"], b = mk("button", "gsm-sw", w); b.type = "button"; b.setAttribute("role", "switch"); b.setAttribute("aria-labelledby", l.id); b.setAttribute("data-key", id + "-sw");
    const v = mk("span", "gsm-swv", b), t = mk("span", "gsm-swt", b); v.setAttribute("aria-hidden", "true"); t.setAttribute("aria-hidden", "true");
    const show = x => { b.setAttribute("aria-checked", String(!!x)); v.textContent = x ? W[0] : W[1]; }; show(on);
    b.addEventListener("click", () => { const want = b.getAttribute("aria-checked") !== "true"; show(want); pick(want); });
    if (line) { const s = mk("p", "gsm-s", w, line); s.id = "gsm-s-" + id; b.setAttribute("aria-describedby", s.id); }
    return w;
  }
  function panOptions(p) {
    sw(p, "out", "Companion", G.mode() !== "off", on => { if (on) wakeMenu(); else homeMenu(); }, "It lives in the header icon. When it is on, it is out and reads along with you.", OICON.out);
    sw(p, "ach", "Achievements", !!M.o.a, on => { M.o.a = on ? 1 : 0; if (!M.o.a) clearNotes(); write(); refresh(); }, "When off, it finds nothing new and shows no notes. What it found stays.", OICON.ach);
    panExtra(p);
  }


  const OPTS = [];
  const QUOTES = new RegExp("[" + String.fromCharCode(39, 8217) + ";]", "g");
  const plain = (s, n) => String(s == null ? "" : s).replace(QUOTES, "").replace(/\s+/g, " ").trim().slice(0, n);
  function addOption(o) {
    if (!o || !idOk(o.id) || typeof o.get !== "function" || typeof o.set !== "function") return false;
    const bt = o.button && typeof o.button === "object" && typeof o.button.run === "function" && plain(o.button.label, 40) ? { label: plain(o.button.label, 40), run: o.button.run, when: typeof o.button.when === "function" ? o.button.when : null } : null;
    const x = { id: o.id, label: plain(o.label || o.id, 40), line: plain(o.line, 180), on: plain(o.onLabel || "On", 20), off: plain(o.offLabel || "Off", 20), get: o.get, set: o.set, button: bt, icon: typeof o.icon === "string" && o.icon.length < 1500 && !/<script/i.test(o.icon) ? o.icon : null };
    if (/score/i.test(x.label + x.line + x.on + x.off + (bt ? bt.label : ""))) return false;
    const i = OPTS.findIndex(q => q.id === o.id); if (i >= 0) OPTS[i] = x; else OPTS.push(x); refresh(); return true;
  }
  function panExtra(p) {
    for (const x of OPTS) { let on = false; try { on = !!x.get(); } catch (e) { fail("option " + x.id, e); }
      const row = sw(p, "o-" + x.id, x.label, on, want => { try { x.set(want); } catch (e) { fail("option " + x.id, e); } try { G.emit("option", { id: x.id, on: want }); } catch (e) {} refresh(); }, x.line, x.icon || (x.id === "help" ? OICON.help : null), [x.on, x.off]);
      let show = on && !!x.button; if (show && x.button.when) { try { show = !!x.button.when(); } catch (e) { show = false; } }
      if (show) { const b = mk("button", "btn gsm-btn", row, x.button.label); b.type = "button"; b.setAttribute("data-key", "o-" + x.id + "-btn"); b.addEventListener("click", () => { try { x.button.run(); } catch (e) { fail("option button " + x.id, e); } }); } }
  }
  const helpAsk = () => G.help && typeof G.help.ask === "function" ? G.help : null;
  addOption({ id: "help", label: "Helper", line: "Now and then it offers a short explanation or a link.",
    get: () => { try { const v = localStorage.getItem("companion-help"); return v === "on" || (v === null && localStorage.getItem("companion-ask") !== "off"); } catch (e) { return true; } },
    set: on => { try { localStorage.setItem("companion-help", on ? "on" : "off"); if (on) localStorage.removeItem("companion-ask"); else localStorage.setItem("companion-ask", "off"); } catch (e) {} },
    button: { label: "Ask about this part", when: () => !!helpAsk(), run: () => { const h = helpAsk(); if (h) h.ask(); } } });
  function wakeMenu() { try { G.start("pet", { from: "menu" }); } catch (e) { fail("wake", e); } setTimeout(refresh, 60); }
  function homeMenu() { try { if (typeof G.home === "function") G.home("menu"); else G.stop(); } catch (e) { fail("home", e); } setTimeout(refresh, 60); }
  function panAch(p) {
    if (!M.q && !countShown()) { const q = mk("div", "gsm-quiet", p); q.innerHTML = SV(MO.s3); mk("p", "", q, "Nothing to show yet. Keep reading."); return; }
    const n = countShown(), N = ACH.length, fresh = POP ? POP.fresh : new Set(); M.nw.forEach(id => fresh.add(id));
    const s = mk("p", "gsm-sum", p); mk("b", "", s, String(n)); mk("span", "", s, "of " + N + " found");
    const bar = mk("div", "gsm-bar", p); bar.setAttribute("aria-hidden", "true"); mk("i", "", bar).style.width = (100 * n / N).toFixed(1) + "%";
    for (const [g, gname] of GROUPS) {
      mk("h3", "gsm-gh", p, gname); const ul = mk("ul", "gsm-list", p);
      for (const [id] of ACH) { const A = BY[id]; if (A.group !== g) continue; const got = shown(id), hid = A.hidden && !got;
        const li = mk("li", "gsm-a" + (got ? " on" : "") + (hid ? " hid" : ""), ul); li.dataset.id = id;
        const bd = mk("span", "gsm-b", li); bd.setAttribute("aria-hidden", "true"); bd.innerHTML = SV(MO[hid ? "lock" : AICON[id] || "tap"]); if (got) bd.insertAdjacentHTML("beforeend", `<i class="gsm-ck">${CHECK}</i>`);
        const t = mk("span", "gsm-at", li), nm = mk("b", "", t, hid ? "Hidden" : A.name);
        if (got && fresh.has(id)) mk("span", "gsm-new", nm, "new");
        if (got) { const d = mk("span", "", t); mk("span", "gsm-sr", d, "Found on "); d.appendChild(document.createTextNode(dateOf(M.a[id]))); mk("span", "gsm-hl", t, A.hidden ? A.hint : DONE[id] || A.hint); }
        else if (!hid) { mk("span", "", t, A.hint); } else { mk("span", "", t, "Keep looking."); }
        const it = A.item ? item(A.item) : null;
        if (it && !hid) { const c = mk("span", "gsm-ai", li); mk("span", "gsm-sr", c, got ? "Brought " : "Brings "); if (it.def) { const cv = mk("canvas", "", c); cv.setAttribute("aria-hidden", "true"); paint(cv, [it], VIEW[it.slot], 26); } mk("span", "", c, it.name); }
      }
    }
    if (M.q && M.nw.length) { M.nw = []; write(); markNew(); markTab(); }
  }



  const SV = b => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
  const MO = {
    tap: `<circle cx="12" cy="13" r="3.2" fill="currentColor" stroke="none"/><path d="M6.6 8.6a7 7 0 0 1 10.8 0M4.4 6.2a10 10 0 0 1 15.2 0"/>`,
    taps: `<circle cx="8.5" cy="14" r="2.4" fill="currentColor" stroke="none"/><circle cx="15.5" cy="14" r="2.4" fill="currentColor" stroke="none"/><path d="M5 9.2a7.5 7.5 0 0 1 14 0"/>`,
    press: `<ellipse cx="12" cy="15" rx="7" ry="3.6"/><path d="M12 4v5.5M9.6 7.4 12 9.8l2.4-2.4"/>`,
    free: `<ellipse cx="12" cy="15.5" rx="5" ry="3"/><path d="M5 9.5 3.5 7M19 9.5l1.5-2.5M12 8V4.5"/>`,
    swirl: `<path d="M12 12a2 2 0 1 1 2-2 4 4 0 1 1-4-4 6 6 0 1 1-6 6"/>`,
    spin: `<ellipse cx="12" cy="12" rx="8.5" ry="3.4" transform="rotate(-25 12 12)"/><circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none"/><path d="M19.5 5.5l1.5-1M3 19l1.5-1"/>`,
    wall: `<path d="M4 3.5v17"/><circle cx="9.5" cy="12" r="4.2"/>`,
    stars: `<path d="M12 4.5l1.4 3.1 3.1 1.4-3.1 1.4L12 13.5l-1.4-3.1L7.5 9l3.1-1.4z"/><circle cx="12" cy="17.5" r="2.4"/>`,
    moon: `<path d="M15.5 4.5a7.5 7.5 0 1 0 4 12.6 6 6 0 0 1-4-12.6z"/>`,
    slider: `<path d="M3.5 12h17"/><circle cx="14" cy="12" r="3.2" fill="currentColor" stroke="none"/>`,
    frame: `<rect x="4" y="5" width="16" height="14" rx="2.2"/><path d="M7 15.5l3.2-3.6 2.6 2.4L17 9.5"/>`,
    mimic: `<rect x="3.5" y="5" width="9" height="14" rx="2"/><path d="M5.5 15l2-2.4 1.6 1.4 1.8-2.6"/><circle cx="17.5" cy="12" r="3.2"/>`,
    hat: `<path d="M5 17.5h14M8 17.5V9.5c0-2 1.8-3.5 4-3.5s4 1.5 4 3.5v8"/><path d="M8 13h8"/>`,
    outfit: `<path d="M8 8.5V6.5c0-1.4 1.8-2.5 4-2.5s4 1.1 4 2.5v2"/><circle cx="12" cy="14" r="5"/><path d="M6.6 14.8c1.6 1 9.2 1 10.8 0"/>`,
    toss: `<path d="M5 19c2-9 12-9 14 0"/><circle cx="12" cy="7" r="2.4" fill="currentColor" stroke="none"/>`,
    catch: `<path d="M5 13.5c0 3.6 3.1 6 7 6s7-2.4 7-6"/><circle cx="12" cy="8" r="3" fill="currentColor" stroke="none"/>`,
    s3: `<circle cx="6.5" cy="12" r="2.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/><circle cx="17.5" cy="12" r="2.2" fill="currentColor" stroke="none"/>`,
    s5: `<circle cx="12" cy="5.5" r="1.9" fill="currentColor" stroke="none"/><circle cx="18.2" cy="10" r="1.9" fill="currentColor" stroke="none"/><circle cx="15.8" cy="17.4" r="1.9" fill="currentColor" stroke="none"/><circle cx="8.2" cy="17.4" r="1.9" fill="currentColor" stroke="none"/><circle cx="5.8" cy="10" r="1.9" fill="currentColor" stroke="none"/>`,
    s10: `<circle cx="12" cy="12" r="7.5" stroke-dasharray="1.2 3.5"/><circle cx="12" cy="12" r="2.6" fill="currentColor" stroke="none"/>`,
    high: `<path d="M12 20V5M7.5 9.5 12 5l4.5 4.5M6 20h12"/>`,
    many: `<path d="M5 18c1.5-6 5.5-6 7 0M12 18c1.5-6 5.5-6 7 0"/><circle cx="8.5" cy="9" r="1.9" fill="currentColor" stroke="none"/><circle cx="15.5" cy="9" r="1.9" fill="currentColor" stroke="none"/>`,
    look: `<rect x="4" y="5" width="16" height="14" rx="2.2"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>`,
    figs: `<rect x="3.5" y="7" width="12" height="11" rx="1.8"/><path d="M7.5 7V5h12v11h-4"/>`,
    figsall: `<rect x="3.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4" fill="currentColor" stroke="none"/>`,
    eq: `<path d="M5 9h5M5 14h5M15 6.5l-1.5 11M18.5 6.5 17 17.5M13 10h7M12.5 14h7"/>`,
    page: `<path d="M7 3.5h7.5l3.5 3.5v13.5H7z"/><path d="M10 11h5M10 14.5h5"/>`,
    book: `<path d="M12 6.5c-2-1.5-5-2-8-1.5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5V19.5"/>`,
    refs: `<path d="M6 5h12M6 9.5h12M6 14h8"/><path d="M15.5 17.5l2 2 3.5-4"/>`,
    end: `<path d="M12 4v12M7.5 11.5 12 16l4.5-4.5M6 20h12"/>`,
    clock: `<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>`,
    clock2: `<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l-3.5 2.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/>`,
    fast: `<path d="M9 7h11M5 12h15M9 17h11"/>`,
    hole: `<ellipse cx="12" cy="16.5" rx="7.5" ry="2.8"/><path d="M12 4.5v7M9.5 9 12 11.5 14.5 9"/>`,
    sulk: `<ellipse cx="12" cy="17" rx="7.5" ry="2.8"/><path d="M8.5 11.5c1-1.6 6-1.6 7 0M9 7.5h.01M15 7.5h.01"/>`,
    holein: `<ellipse cx="12" cy="17" rx="7.5" ry="2.8"/><circle cx="12" cy="9" r="3" fill="currentColor" stroke="none"/>`,
    portal: `<ellipse cx="7.5" cy="12" rx="3" ry="7"/><ellipse cx="16.5" cy="12" rx="3" ry="7"/><path d="M10.5 12h3"/>`,
    owl: `<circle cx="8.5" cy="11" r="3"/><circle cx="15.5" cy="11" r="3"/><path d="M12 15.5l-1 1.5h2zM19.5 4.5a3 3 0 1 0 1.5 3.6 2.4 2.4 0 0 1-1.5-3.6z"/>`,
    eye: `<path d="M3 12c2.4-4 5.4-6 9-6s6.6 2 9 6c-2.4 4-5.4 6-9 6s-6.6-2-9-6z"/><circle cx="12" cy="12" r="3.2"/><path d="M12 8.8a3.2 3.2 0 0 1 0 6.4z" fill="currentColor"/>`,
    egg: `<path d="M12 3.5c3.4 0 6 5 6 9.2A6 6 0 0 1 12 19a6 6 0 0 1-6-6.3C6 8.5 8.6 3.5 12 3.5z"/><path d="M8 12.5l2-1.5 2 1.5 2-1.5 2 1.5"/>`,
    lights: `<path d="M9 17.5h6M10 20.5h4M12 3.5a5.5 5.5 0 0 0-3.3 9.9c.7.6 1.3 1.6 1.3 2.6h4c0-1 .6-2 1.3-2.6A5.5 5.5 0 0 0 12 3.5z"/>`,
    texts: `<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M8 10.5h5"/>`,
    lock: `<rect x="7" y="11" width="10" height="8" rx="1.8"/><path d="M9.5 11V8.5a2.5 2.5 0 0 1 5 0V11"/>`
  };
  const AICON = { boop: "tap", boops: "taps", squish: "press", free: "free", stir: "swirl", fidget: "spin", wall: "wall", dizzy: "stars", nap: "moon", helper: "slider", visit: "frame", mimic: "mimic", dress: "hat", outfit: "outfit",
    toss: "toss", catch: "catch", s3: "s3", s5: "s5", s10: "s10", high: "high", catches: "many", fig: "look", figs5: "figs", figsall: "figsall", text: "eq", chapter: "page", chapters: "book", refs: "refs", end: "end", time5: "clock", time20: "clock2", fling: "fast",
    again: "hole", sulk: "sulk", hole: "holein", portal: "portal", night: "owl", cvd: "eye", egg: "egg", lights: "lights", texts: "texts" };
  const TICON = { o: `<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h8M16 17h4"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="14" cy="17" r="2"/>`,
    a: `<circle cx="12" cy="9.5" r="5.5"/><circle cx="12" cy="9.5" r="2" fill="currentColor" stroke="none"/><path d="M8.7 13.9 7.2 20.5l4.8-2.6 4.8 2.6-1.5-6.6"/>`,
    w: `<path d="M4.5 18h15M7.5 18v-7.6c0-2.5 2-4.2 4.5-4.2s4.5 1.7 4.5 4.2V18M7.5 14h9"/>` };
  const OICON = { out: `<circle cx="12" cy="12" r="6"/><path d="M12 3.5V6M12 18v2.5"/><circle cx="12.6" cy="11.4" r="2" fill="currentColor" stroke="none"/><path d="M5 12.6c.4 2 3.2 3.2 7 3.2s6.6-1.2 7-3.4"/>`,
    ach: `<path d="M8 4.5h8v4.5a4 4 0 0 1-8 0zM12 13v3.5M8.5 19.5h7M16 6h2.5a2 2 0 0 1-2.5 3M8 6H5.5A2 2 0 0 0 8 9"/>`,
    help: `<path d="M5 6.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-6l-4 3.5v-3.5H7a2 2 0 0 1-2-2z"/><path d="M10.4 8.8a1.7 1.7 0 1 1 2.2 1.6c-.4.2-.6.6-.6 1v.4M12 13.6h.01"/>` };
  const CHECK = `<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true" focusable="false"><path d="M2.4 6.3l2.3 2.3 4.9-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const LOCK = `<svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><rect x="3.2" y="7" width="9.6" height="6.8" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`;
  function panWard(p) {
    const fresh = [], top = mk("div", "gsm-wt", p), on = worn(), cur0 = s => (on[s] !== undefined ? on[s] : M.w[s]) || "", list = SLOTS.map(s => cur0(s) && item(cur0(s)) ? item(cur0(s)) : null).filter(Boolean);
    const still = () => { const cv = mk("canvas", "gsm-pv"); cv.setAttribute("aria-hidden", "true"); paint(cv, list, VIEW.all, 104); return cv; };
    if (canDock()) {
      const st = STAGE || (STAGE = mk("div", "gsm-stage")); if (!st.firstChild) { st.setAttribute("aria-hidden", "true"); mk("i", "gsm-floor", st); } top.appendChild(st);
      if (DOCK !== st) requestAnimationFrame(() => { if (DOCK === st) return; if (!dockTo(st) && st.isConnected) st.replaceWith(still()); });
    } else top.appendChild(still());
    const bs = mk("div", "gsm-best", top); if (M.b > 0) { mk("b", "", bs, String(M.b)); mk("span", "", bs, "best catch streak"); } else mk("span", "", bs, "No catch streak yet. Throw it up and catch it before it lands.");
    for (const sl of SLOTS) {
      const w = mk("div", "gsm-slot", p), l = mk("p", "gsm-l", w, SLOT_NAME[sl]); l.id = "gsm-sl-" + sl;
      const g = mk("div", "gsm-tiles", w); g.setAttribute("role", "group"); g.setAttribute("aria-labelledby", l.id);
      const hint = mk("p", "gsm-hint", w); hint.id = "gsm-h-" + sl;
      const cur = cur0(sl);
      const tile = (id, it) => { const b = mk("button", "gsm-t", g); b.type = "button"; b.setAttribute("data-key", "w-" + (id || sl + "-none")); return b; };
      const none = tile("", null); none.setAttribute("aria-pressed", String(!cur)); mk("span", "gsm-lk gsm-none", none).innerHTML = NONE; mk("span", "", none, "None"); none.addEventListener("click", () => { const was = cur0(sl); if (!was) return; wear(sl, null, true); refresh(); pick(sl, was, false); });
      for (const id in ITEMS) { if (ITEMS[id][0] !== sl || !OF[id]) continue; const it = item(id), A = BY[OF[id]], got = owned(id), b = tile(id, it);
        if (got) { b.setAttribute("aria-pressed", String(cur === id)); if (it.def) { const c = mk("canvas", "", b); c.setAttribute("aria-hidden", "true"); paint(c, [it], VIEW[sl], 36); } else mk("span", "gsm-lk", b).innerHTML = STAR; mk("span", "", b, it.name);
          if (M.ni.includes(id)) { b.dataset.item = id; mk("span", "gsm-new gsm-tnew", b, "new"); fresh.push(b); }
          if (!it.reg) { b.setAttribute("aria-disabled", "true"); b.classList.add("gsm-lock"); } else b.addEventListener("click", () => { if (cur0(sl) === id) return; wear(sl, id, true); refresh(); pick(sl, id, true); }); }
        else { const hid = it.hidden || A.hidden; b.classList.add("gsm-lock"); if (hid) b.classList.add("gsm-q"); b.setAttribute("aria-disabled", "true"); b.setAttribute("aria-describedby", hint.id);
          mk("span", "gsm-lk", b).innerHTML = hid ? "?" : LOCK; mk("span", "", b, hid ? "Hidden" : it.name);
          const msg = hid ? "Hidden until it is found." : it.name + " comes with " + A.name + ".";
          const showHint = () => { hint.textContent = msg; }; b.addEventListener("mouseenter", showHint); b.addEventListener("focus", showHint); b.addEventListener("click", showHint); }
      }
    }
    watchSeen(fresh);
  }
  let SEEN = null; const SEENT = new Map();
  function watchSeen(tiles) {
    if (SEEN) SEEN.disconnect(); SEEN = null; SEENT.forEach(t => clearTimeout(t)); SEENT.clear();
    if (!tiles.length || typeof IntersectionObserver !== "function") return;
    SEEN = new IntersectionObserver(es => { for (const e of es) { const id = e.target.dataset.item; if (!id) continue;
      if (e.isIntersecting && e.intersectionRatio >= 0.6) { if (!SEENT.has(id)) SEENT.set(id, setTimeout(() => { SEENT.delete(id); seenItem(id); }, 1000)); }
      else if (SEENT.has(id)) { clearTimeout(SEENT.get(id)); SEENT.delete(id); } } }, { threshold: [0, 0.6, 1] });
    tiles.forEach(t => SEEN.observe(t));
  }
  function seenItem(id) { const d = document.querySelector("dialog.pp"); if (!POP || POP.cur !== "w" || !d || !d.open || d.dataset.kind !== "pet") return; const k = M.ni.indexOf(id); if (k < 0) return; M.ni.splice(k, 1); write(); markNew(); }
  const NONE = `<svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="2.2 1.7"/></svg>`;


  const VIEW = { all: [0, -12, 172], hat: [0, -64, 64], belt: [0, 6, 138], ring: [0, 0, 140], blob: [0, 0, 152], color: [0, 0, 134] };
  const DEF = { ink: "#0B2238", disc: "#3A1C71", heat: [[0, "#6B2A7B"], [0.38, "#E0452B"], [0.72, "#F7931E"], [1, "#FFD23F"]], core: ["#E0452B", "#F7931E", "#FFD23F"] };
  const rgbOf = s => { s = String(s || "").trim(); if (s[0] === "#") { if (s.length === 4) s = "#" + s[1] + s[1] + s[2] + s[2] + s[3] + s[3]; const v = [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); return v.every(fin) ? v : null; } const m = s.match(/rgba?\(([^)]+)\)/); if (m) { const q = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat); if (q.length >= 3) return q.slice(0, 3); } return null; };
  const mixHex = (a, b, w) => { const A = rgbOf(a), B = rgbOf(b); if (!A || !B) return a; return "rgb(" + A.map((v, i) => Math.round(v + (B[i] - v) * w)).join(",") + ")"; };
  let PATH = null; const paths = () => PATH || (PATH = { lower: new Path2D("M13 52C-1 67 26 84 61 86C96 88 125 76 119 64"), line: new Path2D("M15 61C20 70 40 77 63 78C86 79 105 74 114 68") });
  function palette(colorItem) {
    let ic = null; try { ic = typeof cvdIcon === "function" ? cvdIcon() : null; } catch (e) { ic = null; } if (!ic || !ic.ink) ic = DEF;
    const dark = darkPage(), txt = cssv("--ink") || (dark ? "#E5EAF0" : "#111A24");
    const P = { ink: ic.ink, disc: ic.disc, line: dark ? mixHex(ic.ink, txt, 0.4) : ic.ink, core0: ic.core[0], core1: ic.core[1], core2: ic.core[2], heat: ic.heat };
    if (colorItem && colorItem.def && typeof colorItem.def.colors === "function") { try { const c = colorItem.def.colors(kOf(P, true)); if (c && typeof c === "object") { for (const key of ["ink", "disc", "line", "core0", "core1", "core2"]) if (typeof c[key] === "string" && rgbOf(c[key])) P[key] = c[key]; if (!(typeof c.line === "string" && rgbOf(c.line)) && typeof c.ink === "string" && rgbOf(c.ink)) P.line = dark ? mixHex(c.ink, txt, 0.4) : c.ink; if (Array.isArray(c.heat) && c.heat.length >= 2) P.heat = c.heat.filter(h => Array.isArray(h) && rgbOf(h[1])).map(h => [clamp(+h[0] || 0, 0, 1), h[1]]).sort((a, b) => a[0] - b[0]); } } catch (e) { fail("colors " + colorItem.id, e); } }
    return P;
  }
  const heatAt = (H, x) => { x = clamp(+x || 0, 0, 1); let j = 0; while (j < H.length - 2 && x > H[j + 1][0]) j++; const a = H[j], b = H[j + 1] || H[j]; return mixHex(a[1], b[1], (x - a[0]) / Math.max(1e-6, b[0] - a[0])); };
  function kOf(P, front) {
    return { t: 0, theme: darkPage() ? "dark" : "light", cvd: document.documentElement.getAttribute("data-cvd") || "", small: false, motion: 0, front: !!front,
      colors: { ink: P.ink, disc: P.disc, line: P.line, core0: P.core0, core1: P.core1, core2: P.core2, heat: x => heatAt(P.heat, x) },
      size: 76, unit: 0.59375, pole: { len: 18, tip: 0 },
      band: { cx: 0.69, cy: -1.17, rx: 55.53, ry: 23.28, rot: 0.048, a0: 0, a1: Math.PI, ph: 0, mir: false }, orbit: { cx: 0, cy: 0, rx: 47, ry: 23, rot: -0.904, a0: 0, a1: TAU, full: true, ph: Math.PI / 2, mir: false } };
  }
  function drawIcon(g, P, stage) {
    const grad = (x0, y0, x1, y1) => { const q = g.createLinearGradient(x0, y0, x1, y1); for (const [s, c] of P.heat) q.addColorStop(clamp(s, 0, 1), c); return q; };
    g.save(); g.translate(-64, -64); g.lineCap = "round"; g.lineJoin = "round";
    if (stage === 1) {
      g.strokeStyle = P.line; g.lineWidth = 9; g.beginPath(); g.moveTo(64, 7); g.lineTo(64, 22); g.moveTo(64, 106); g.lineTo(64, 121); g.stroke();
      g.beginPath(); g.arc(64, 64, 45, 0, TAU); g.fillStyle = P.disc; g.fill(); g.lineWidth = 8; g.stroke();
      g.save(); g.translate(64, 64); g.rotate(38 * Math.PI / 180); g.beginPath(); g.ellipse(0, 0, 23, 47, 0, 0, TAU); g.lineWidth = 7; g.strokeStyle = grad(-23, 47, 23, -47); g.stroke(); g.restore();
    } else {
      const core = (x, y, rx, ry, a, c) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, TAU); g.fillStyle = c; g.fill(); };
      core(64, 64, 21, 15, -28 * Math.PI / 180, P.core0); core(67, 61, 14, 11, -28 * Math.PI / 180, P.core1); core(71, 57, 7, 6, 0, P.core2);
      const pt = paths(); g.lineWidth = 10; g.strokeStyle = P.line; g.stroke(pt.lower); g.lineWidth = 5; g.strokeStyle = grad(15, 78.2, 114, 61); g.stroke(pt.line);
    }
    g.restore();
  }
  function paint(cv, list, view, size) {
    try {
      const dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1)), px = Math.round(size * dpr);
      if (cv.width !== px) { cv.width = cv.height = px; } cv.style.width = cv.style.height = size + "px";
      const g = cv.getContext("2d"); if (!g) return; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, px, px);
      const s = px / view[2], base = [s, 0, 0, s, px / 2 - view[0] * s, px / 2 - view[1] * s];
      const col = list.find(it => it && it.slot === "color"), P = palette(col);
      const layer = it => { const l = it.def && it.def.layer; return l === "back" || l === "both" || l === "front" ? l : it.slot === "belt" || it.slot === "ring" ? "both" : "front"; };
      const call = (it, front) => { const d = it && it.def; if (!d || typeof d.draw !== "function") return; const L = layer(it); if (front ? L === "back" : L === "front") return;
        g.save(); g.setTransform(base[0], base[1], base[2], base[3], base[4], base[5]); if (it.slot === "hat") g.translate(0, -60); g.lineCap = "round"; g.lineJoin = "round";
        try { d.draw(g, kOf(P, front)); } catch (e) { fail("draw " + it.id, e); } g.restore(); };
      const of = sl => list.find(it => it && it.slot === sl), Bt = of("belt"), Rg = of("ring"), Ht = of("hat"), Bl = of("blob"), home = () => g.setTransform(base[0], base[1], base[2], base[3], base[4], base[5]);
      call(Bt, false); call(Rg, false); call(Bl, false); call(Ht, false);
      home(); drawIcon(g, P, 1); call(Rg, true); home(); drawIcon(g, P, 2); call(Bt, true); call(Ht, true); call(Bl, true);
    } catch (e) { fail("paint", e); }
  }


  const HD = {};
  const hook = (evt, fn) => { HD[evt] = fn; G.on(evt, d => { try { fn(d || {}); } catch (e) { fail("on " + evt, e); } }); };
  const add = (key, n) => { M.k[key] = clamp((M.k[key] || 0) + n, 0, KK[key]); saveSoon(5000); return M.k[key]; };
  const bit = (key, i) => { const v = ((M.k[key] || 0) | (1 << i)) >>> 0; if (v !== M.k[key]) { M.k[key] = v; saveSoon(5000); } return v; };
  const bits = v => { let n = 0; v = v >>> 0; while (v) { n += v & 1; v >>>= 1; } return n; };
  const MIM = new Map();
  const mimic = name => { if (MIM.has(name)) return MIM.get(name); let v = false; try { const i = G.clipInfo(name); if (i) v = "mimic" in i ? !!i.mimic : (i.tags || []).includes("mimic"); } catch (e) {} MIM.set(name, v); return v; };
  let helpOpenT = -1e9;
  hook("x-help", d => { if (d.phase === "open") helpOpenT = performance.now(); });
  hook("boop", () => {
    if (!ach()) return; const t = performance.now();
    setTimeout(() => { if (helpOpenT >= t - 40 && helpOpenT <= t + 100) return; if (!ach()) return; award("boop"); if (add("bp", 1) >= 25) award("boops"); }, 110);
  });
  hook("push", () => { if (ach()) award("squish"); });
  hook("free", () => { if (ach()) award("free"); });
  hook("gust", () => { if (ach()) award("stir"); });
  hook("stir", d => { if (ach() && d.fast) award("stir"); if (d.type === "touch") touchLast = true; else if (d.type === "mouse") touchLast = false; });
  hook("cling", () => { if (ach()) award("wall"); });
  hook("fidget", d => { if (ach() && (d.phase === "start" || d.phase === "end")) award("fidget"); });
  hook("dizzy", () => { if (ach()) award("dizzy"); });
  let escT = -1e9;
  const onEsc = e => { if ((e.key === "Escape" || e.key === "Esc") && document.querySelector("dialog[open], nav.toc.open")) escT = performance.now(); };
  hook("sleep", d => { if (!ach()) return; if (!d.explicit) award("nap"); else if (performance.now() - escT > 600) award("lights"); });
  hook("state", d => { if (!ach()) return; if (d.state === "assist") award("helper"); else if (d.state === "visit") award("visit"); });
  hook("figure", d => { if (ach() && d.phase === "visit") { award("visit"); if (d.mimic) award("mimic"); } });
  hook("slider", d => { if (ach() && d.phase === "start" && d.help) award("helper"); });
  hook("clip", d => { if (ach() && d.name && mimic(d.name)) award("mimic"); });
  hook("toss", d => { if (ach() && !d.self) award("toss"); });
  hook("catch", d => {
    keepBest(d.best, d.streak); ctrCatch(d); if (!ach()) return;
    award("catch"); const s = +d.streak || 0; if (s >= 3) award("s3"); if (s >= 5) award("s5"); if (s >= 10) award("s10");
    if (+d.height >= 0.55 * innerHeight) award("high"); if (add("ct", 1) >= 50) award("catches");
  });
  hook("drop", d => { if (typeof d.streak === "number" && d.streak >= 1) ctrEnd(d); });
  hook("best", d => { keepBest(d.best); ctrBest(d); });
  const figsShown = () => FIGS.filter(id => { const e = document.getElementById(id); return e && !e.closest("[hidden]"); });
  hook("figure-read", d => { if (!ach()) return; award("fig"); const i = FIGS.indexOf(d.id); if (i < 0) return; const v = bit("fg", i); if (bits(v) >= 5) award("figs5"); const need = figsShown(); if (need.length && need.every(id => v & (1 << FIGS.indexOf(id)))) award("figsall"); });
  hook("text-read", d => { if (!ach()) return; const i = TEXTK.indexOf(d.kind); if (i < 0) return; award("text"); if (bits(bit("tx", i)) >= TEXTK.length) award("texts"); });


  let chCur = null;
  const chStart = () => { const h = document.getElementById("sec-0") || document.querySelector("main h2"); chCur = h && h.getBoundingClientRect().top > innerHeight * 0.4 ? -1 : null; };
  hook("chapter", d => {
    if (!ach()) return; const i = Math.round(+d.index); if (!(i >= 0 && i <= 9)) return;
    if (d.dir === "up") { chCur = i - 1; return; }
    const from = chCur != null && chCur < i ? chCur + 1 : i; chCur = i; let v = 0; for (let j = from; j <= i; j++) v = bit("ch", j);
    if (i >= 1) award("chapter"); if ((v & 127) === 127) award("chapters"); if (i === 9) award("refs");
  });
  const refsSeen = () => { const h = document.getElementById("sec-9"); if (!h) return false; const r = h.getBoundingClientRect(); return r.top < innerHeight * 0.85 && r.bottom > 0; };
  hook("end", () => { if (!ach()) return; award("end"); if (refsSeen()) award("refs"); });
  hook("scroll-fast", d => { if (ach() && +d.band >= 4) award("fling"); });
  hook("home", d => { ctrHide(); if (DOCKOUT && d.why === "menu") return;
    M.k.hm = 1; write(); if (!ach()) return; if (d.why === "throws") award("sulk"); else if (d.why === "drop") award("hole"); });
  hook("wake", d => { if (!DOCKING && (d.from === "header" || d.from === "menu") && ach() && M.k.hm) award("again"); setTimeout(refresh, 30); });
  hook("dock", d => { if (d.phase !== "out") return; DOCK = null; if (DW) { clearInterval(DW); DW = 0; }
    if (d.why !== "home") { DOCKOUT = 1; setTimeout(() => { DOCKOUT = 0; }, 0); } });
  hook("portal", () => { if (ach()) award("portal"); });
  hook("wear", d => { if (!SLOTS.includes(d.slot)) return; const had = M.w[d.slot] || null; if (d.id && owned(d.id) && M.x[d.slot]) M.w[d.slot] = d.id; else if (!d.id) delete M.w[d.slot]; if ((M.w[d.slot] || null) !== had) { saveSoon(1500); refresh(); } });
  hook("theme", d => { if (ach() && d.cvd) award("cvd"); });
  hook("start", () => { if (!M.q && ach() && count() >= REVEAL) reveal(); checks(); chStart(); startTick(); ensureIcon(false); addEventListener("keydown", onEsc, true); setTimeout(refresh, 30); });
  hook("stop", () => { stopTick(); ctrHide(); removeEventListener("keydown", onEsc, true); if (saveT) write(); setTimeout(refresh, 30); });
  function keepBest() { let b = M.b; for (const x of arguments) if (fin(+x) && +x > b) b = Math.round(+x); b = clamp(b, 0, 9999); if (b !== M.b) { M.b = b; saveSoon(1500); } }
  function checks() { if (!ach()) return; try { if (localStorage.getItem("cvd-egg") === "1") award("egg"); } catch (e) {} if (document.documentElement.getAttribute("data-cvd")) award("cvd"); }


  let TK = 0, visit = 0;
  function startTick() { if (!TK) TK = setInterval(() => tick(5), 5000); }
  function stopTick() { if (TK) clearInterval(TK); TK = 0; }
  function tick(sec) {
    if (!M || G.mode() === "off" || document.hidden || !ach()) return false;
    let idle = 0; try { idle = +G.debug.ctx().idleMs || 0; } catch (e) { idle = 0; } if (idle > 90000) return false;
    visit += sec; const s = add("s", sec); if (s >= 300) award("time5"); if (s >= 1200) award("time20");
    const h = new Date().getHours(); if ((h >= 23 || h < 5) && visit >= 120) award("night");
    checks(); return true;
  }


  let cssDone = false;
  function css() {
    if (cssDone || !document.head) return; cssDone = true; const st = mk("style"); st.id = "gsm-css"; st.textContent = CSS; document.head.appendChild(st);
  }
  const CSS = `
nav.toc > .toc-ic.gsm-ic { position: relative; }
nav.toc > .toc-ic.gsm-ic[hidden] { display: none; }
.gsm-ic[data-new]::after { content: ""; position: absolute; top: -1px; right: -1px; width: 8px; height: 8px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 0 2px var(--plate); }
.toc .toc-pp.gsm-ent[data-new]::after { content: ""; flex: none; align-self: center; width: 7px; height: 7px; margin-left: auto; border-radius: 50%; background: var(--accent); }
.gsm-ic.gsm-hi { animation: gsmHi 1.4s ease 0.5s 2; }
@keyframes gsmHi { 0%, 100% { box-shadow: 0 2px 10px rgb(0 0 0 / 0.18); } 45% { box-shadow: 0 0 0 6px color-mix(in srgb, var(--accent) 28%, transparent), 0 2px 10px rgb(0 0 0 / 0.18); } }
dialog.pp[data-kind="pet"] { width: min(35rem, calc(100vw - 24px)); }
.gsm-p { font-family: var(--font-display); }
.gsm-tabs { display: flex; gap: 0.15rem; margin: -0.15rem 0 0.95rem; border-bottom: 1px solid var(--line); }
.gsm-tab { flex: 0 1 auto; display: inline-flex; align-items: center; gap: 0.32rem; min-width: 0; margin: 0 0 -1px; padding: 0.42rem 0.55rem 0.5rem; font: 600 0.82rem var(--font-display); color: var(--ink-2); background: none; border: 0; border-bottom: 2px solid transparent; border-radius: 6px 6px 0 0; cursor: pointer; white-space: nowrap; }
.gsm-tab svg { flex: none; width: 1rem; height: 1rem; }
.gsm-tab:hover { color: var(--ink); }
.gsm-tab[aria-selected="true"] { color: var(--ink); border-bottom-color: var(--accent); }
.gsm-tab[data-new]::after { content: ""; flex: none; width: 6px; height: 6px; margin: 0 0 0.45rem 0.05rem; border-radius: 50%; background: var(--accent); }
@media (max-width: 400px) { .gsm-tab { gap: 0.25rem; padding-left: 0.38rem; padding-right: 0.38rem; font-size: 0.78rem; } .gsm-tab svg { width: 0.92rem; height: 0.92rem; } }
.gsm-tab:focus-visible { outline: 2px solid var(--accent); outline-offset: -2px; }
.gsm-pan:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 4px; }
.gsm-row { margin: 0 0 1.05rem; }
.gsm-l { margin: 0 0 0.4rem; font: 600 0.8rem var(--font-display); color: var(--ink-2); }
.gsm-s { margin: 0.4rem 0 0; font: 0.76rem/1.45 var(--font-display); color: var(--ink-2); }
.gsm-row > .gsm-btn { margin-top: 0.55rem; }
.gsm-row > .gsm-btn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.gsm-rt { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; column-gap: 0.75rem; }
.gsm-rt > .gsm-l { margin: 0; }
.gsm-rt > .gsm-s, .gsm-rt > .gsm-btn { grid-column: 1 / -1; justify-self: start; }
.gsm-sw { display: inline-flex; align-items: center; gap: 0.5rem; margin: 0; padding: 0.25rem 0.1rem 0.25rem 0.45rem; border: 0; border-radius: 999px; background: none; color: var(--ink-2); font: 500 0.78rem var(--font-display); cursor: pointer; -webkit-tap-highlight-color: transparent; }
.gsm-swv { min-width: 1.7rem; text-align: right; }
.gsm-swt { position: relative; flex: none; width: 2.3rem; height: 1.3rem; border-radius: 999px; background: var(--line); box-shadow: inset 0 0 0 1px var(--axis); transition: background-color 0.18s, box-shadow 0.18s; }
.gsm-swt::after { content: ""; position: absolute; top: 0.15rem; left: 0.15rem; width: 1rem; height: 1rem; border-radius: 50%; background: #fff; box-shadow: 0 1px 2px rgb(0 0 0 / 0.3); transition: transform 0.18s; }
.gsm-sw[aria-checked="true"] { color: var(--ink); }
.gsm-sw[aria-checked="true"] .gsm-swt { background: var(--accent); box-shadow: inset 0 0 0 1px var(--accent); }
.gsm-sw[aria-checked="true"] .gsm-swt::after { transform: translateX(1rem); }
.gsm-sw:hover .gsm-swt { box-shadow: inset 0 0 0 1px var(--ink-2); }
.gsm-sw[aria-checked="true"]:hover .gsm-swt { box-shadow: inset 0 0 0 1px var(--ink-2); }
.gsm-sw:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { .gsm-swt, .gsm-swt::after { transition: none; } }
.gsm-sum { display: flex; align-items: baseline; gap: 0.45rem; margin: 0 0 0.4rem; font: 0.82rem var(--font-display); color: var(--ink-2); }
.gsm-sum b { font: 650 1.3rem/1 var(--font-display); color: var(--ink); font-variant-numeric: tabular-nums; }
.gsm-bar { height: 4px; margin: 0 0 0.6rem; border-radius: 2px; background: var(--line); overflow: hidden; }
.gsm-bar > i { display: block; height: 100%; border-radius: 2px; background: var(--accent); }
.gsm-gh { margin: 0.95rem 0 0.2rem; font: 600 0.7rem/1.3 var(--font-display); letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
.gsm-list { list-style: none; margin: 0; padding: 0; }
.gsm-a { display: grid; grid-template-columns: 2.1rem minmax(0, 1fr) auto; align-items: center; column-gap: 0.65rem; padding: 0.42rem 0; border-top: 1px solid var(--line); }
.gsm-a:first-child { border-top: 0; }
.gsm-b { position: relative; display: grid; place-items: center; box-sizing: border-box; width: 2.1rem; height: 2.1rem; border-radius: 50%; border: 1.5px solid var(--line); color: var(--axis); background: var(--plate); }
.gsm-b svg { width: 1.15rem; height: 1.15rem; }
.gsm-a.on .gsm-b { border-color: transparent; background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--accent) 78%, var(--plate)), var(--accent)); color: var(--plate); box-shadow: 0 0 0 3px var(--accent-wash), 0 2px 6px rgb(0 0 0 / 0.12); }
.gsm-a.hid .gsm-b { border-style: dashed; color: var(--line); }
.gsm-a.hid .gsm-b svg { width: 0.95rem; height: 0.95rem; }
.gsm-ck { position: absolute; right: -0.2rem; bottom: -0.2rem; display: grid; place-items: center; width: 0.9rem; height: 0.9rem; border-radius: 50%; background: var(--plate); color: var(--accent); box-shadow: 0 0 0 1.5px var(--accent); font-style: normal; }
.gsm-ck svg { width: 0.6rem; height: 0.6rem; }
.gsm-l { display: flex; align-items: center; gap: 0.4rem; }
.gsm-li { display: inline-grid; place-items: center; width: 1.25rem; height: 1.25rem; color: var(--accent); }
.gsm-li svg { width: 1.1rem; height: 1.1rem; }
.gsm-at { min-width: 0; }
.gsm-at > b { display: block; font: 600 0.86rem/1.3 var(--font-display); color: var(--ink); }
.gsm-at > span { display: block; font: 0.76rem/1.4 var(--font-display); color: var(--ink-2); }
.gsm-at > span.gsm-hl { color: var(--muted); }
.gsm-a:not(.on) .gsm-at > b { font-weight: 500; color: var(--ink-2); }
.gsm-a.hid .gsm-at > b, .gsm-a.hid .gsm-at > span { color: var(--muted); }
.gsm-tnew { position: absolute; top: 2px; right: 2px; margin: 0 !important; font-size: 0.6rem !important; line-height: 1.45 !important; }
.gsm-new { display: inline-block; margin-left: 0.4rem; padding: 0 0.4rem; border-radius: 999px; font: 600 0.66rem/1.55 var(--font-display); color: var(--accent); background: var(--accent-wash); vertical-align: 0.08em; }
.gsm-ai { display: inline-flex; align-items: center; gap: 0.35rem; max-width: 9rem; font: 500 0.74rem/1.2 var(--font-display); color: var(--ink-2); }
.gsm-a:not(.on) .gsm-ai { opacity: 0.6; }
.gsm-ai canvas { flex: none; border-radius: 6px; background: var(--wash); }
.gsm-wt { display: flex; align-items: center; gap: 1rem; margin: 0 0 0.9rem; }
.gsm-pv { flex: none; border-radius: 12px; background: var(--wash); }
.gsm-stage { position: relative; flex: none; width: 150px; height: 150px; border-radius: 16px; background: radial-gradient(ellipse 70% 60% at 50% 46%, color-mix(in srgb, var(--accent) 9%, var(--wash)), var(--wash) 72%); box-shadow: inset 0 0 0 1px var(--line); overflow: hidden; }
.gsm-floor { position: absolute; left: 24%; right: 24%; bottom: 12px; height: 10px; border-radius: 50%; background: radial-gradient(closest-side, rgb(0 0 0 / 0.16), transparent); }
.gsm-best { min-width: 0; font: 0.8rem/1.35 var(--font-display); color: var(--ink-2); }
.gsm-best b { display: block; margin-bottom: 0.15rem; font: 650 1.8rem/1 var(--font-display); color: var(--ink); font-variant-numeric: tabular-nums; }
.gsm-slot { margin: 0 0 0.55rem; }
.gsm-tiles { display: flex; flex-wrap: wrap; gap: 0.35rem; }
.gsm-t { position: relative; display: inline-flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 0.12rem; box-sizing: border-box; width: 4.6rem; min-height: 4.25rem; padding: 0.3rem 0.2rem 0.35rem; border: 1px solid var(--line); border-radius: 9px; background: transparent; color: var(--ink-2); font: 500 0.68rem/1.2 var(--font-display); text-align: center; cursor: pointer; overflow-wrap: break-word; hyphens: auto; }
.gsm-t canvas { flex: none; }
.gsm-t:not(.gsm-lock):hover { border-color: var(--axis); color: var(--ink); }
.gsm-t[aria-pressed="true"] { border-color: var(--accent); background: var(--accent-wash); color: var(--ink); }
.gsm-t:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.gsm-t.gsm-lock { border-style: dashed; color: var(--muted); cursor: default; }
.gsm-lk { display: grid; place-items: center; width: 36px; height: 36px; color: var(--axis); font: 650 1rem/1 var(--font-display); }
.gsm-lk.gsm-none { color: var(--muted); }
.gsm-glow { animation: gsmGlow 1.2s ease; }
@keyframes gsmGlow { 0%, 100% { box-shadow: 0 0 0 0 transparent; } 35% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--accent) 35%, transparent); } }
.gsm-hint { min-height: 1.1rem; margin: 0.25rem 0 0; font: 0.74rem/1.45 var(--font-display); color: var(--ink-2); }
.gsm-note { position: fixed; left: 0; top: 0; z-index: 19; display: flex; align-items: center; gap: 0.6rem; box-sizing: border-box; max-width: min(17rem, calc(100vw - 20px)); padding: 0.55rem 0.85rem 0.6rem 0.55rem; border: 1px solid var(--line); border-radius: 12px; background: var(--plate); color: var(--ink-2); box-shadow: 0 8px 28px rgb(0 0 0 / 0.16); font: 0.76rem/1.4 var(--font-display); pointer-events: none; opacity: 0; transition: opacity 0.26s ease, transform 0.42s cubic-bezier(0.2, 0.8, 0.3, 1); }
.gsm-note.on { opacity: 1; }
.gsm-note.gsm-first { border-color: color-mix(in srgb, var(--accent) 45%, var(--line)); box-shadow: 0 8px 30px rgb(0 0 0 / 0.18), 0 0 0 3px color-mix(in srgb, var(--accent) 12%, transparent); }
.gsm-ni { flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 10px; background: var(--wash); color: var(--accent); overflow: hidden; }
.gsm-nt { min-width: 0; }
.gsm-nk { display: block; font: 600 0.64rem/1.3 var(--font-display); letter-spacing: 0.06em; text-transform: uppercase; color: var(--accent); }
.gsm-nt > b { display: block; font: 600 0.9rem/1.3 var(--font-display); color: var(--ink); }
.gsm-nl { display: block; margin-top: 0.1rem; }
.gsm-note.gsm-batch { max-width: min(19rem, calc(100vw - 20px)); padding-left: 0.85rem; }
.gsm-nr { display: flex; flex-wrap: wrap; gap: 0.3rem 0.55rem; margin: 0.35rem 0 0.15rem; }
.gsm-nc { display: inline-flex; align-items: center; gap: 0.3rem; font: 500 0.74rem/1.25 var(--font-display); color: var(--ink); }
.gsm-nc .gsm-b { width: 1.35rem; height: 1.35rem; border: 0; color: var(--plate); background: radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--accent) 78%, var(--plate)), var(--accent)); box-shadow: 0 0 0 2px var(--accent-wash); }
.gsm-nc .gsm-b svg { width: 0.8rem; height: 0.8rem; }
.gsm-nc.gsm-more { color: var(--ink-2); }
.gsm-ni svg { width: 1.4rem; height: 1.4rem; }
.gsm-quiet { display: grid; justify-items: center; gap: 0.5rem; padding: 2.2rem 0 1.8rem; color: var(--axis); text-align: center; }
.gsm-quiet svg { width: 1.6rem; height: 1.6rem; }
.gsm-quiet p { margin: 0; font: 0.86rem/1.5 var(--font-display); color: var(--ink-2); }
.gsm-ctr { position: fixed; left: 0; top: 0; z-index: 19; display: flex; flex-direction: column; align-items: center; box-sizing: border-box; min-width: 4.6rem; padding: 0.42rem 0.75rem 0.45rem; border: 1px solid var(--line); border-radius: 14px; background: var(--plate); box-shadow: 0 8px 26px rgb(0 0 0 / 0.16); font-family: var(--font-display); text-align: center; pointer-events: none; opacity: 0; transition: opacity 0.2s ease, transform 0.32s cubic-bezier(0.2, 0.8, 0.3, 1), border-color 0.3s ease; }
.gsm-ctr.on { opacity: 1; }
.gsm-cn { display: block; font: 700 2.15rem/1 var(--font-display); color: var(--ink); font-variant-numeric: tabular-nums; }
.gsm-cn.pop { animation: gsmPop 0.34s cubic-bezier(0.2, 0.8, 0.3, 1); }
@keyframes gsmPop { from { transform: scale(1.32); } }
.gsm-cl { margin-top: 0.12rem; font: 600 0.7rem/1.2 var(--font-display); color: var(--ink-2); }
.gsm-cb { min-height: 0.8rem; font: 500 0.68rem/1.2 var(--font-display); color: var(--muted); }
.gsm-cb:empty { display: none; }
.gsm-ctr.gsm-nb { border-color: var(--accent); }
.gsm-ctr.gsm-nb .gsm-cb { color: var(--accent); font-weight: 650; }
.gsm-ctr.gsm-end .gsm-cn { color: var(--ink-2); }
.gsm-ctr.gsm-ring::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; border: 2px solid var(--accent); animation: gsmRing 0.9s ease-out forwards; }
@keyframes gsmRing { from { opacity: 0.85; transform: scale(1); } to { opacity: 0; transform: scale(1.3); } }
@media (max-width: 599px) { .gsm-cn { font-size: 1.8rem; } .gsm-ctr { min-width: 4rem; } }
@media (max-width: 480px) { .gsm-stage { width: 124px; height: 124px; } .gsm-a { grid-template-columns: 2.1rem minmax(0, 1fr); } .gsm-ai { grid-column: 2; margin-top: 0.25rem; max-width: none; } .gsm-t { width: calc((100% - 1.05rem) / 4); min-width: 3.6rem; padding-left: 0.1rem; padding-right: 0.1rem; font-size: 0.64rem; } }
@media (prefers-reduced-motion: reduce) { .gsm-note, .gsm-ctr { transition: opacity 0.2s ease; } .gsm-cn.pop, .gsm-ctr.gsm-ring::after, .gsm-ic.gsm-hi { animation: none; } }
.gsm-live, .gsm-sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0; }
.gsm-tabs { position: sticky; top: 0; z-index: 3; background: var(--plate); margin-left: -1rem; margin-right: -1rem; padding-left: 1rem; padding-right: 1rem; }
#gsm-pn-w > .gsm-wt { position: sticky; top: var(--gsm-th, 2.4rem); z-index: 2; background: var(--plate); margin: -0.5rem -1rem 0.7rem; padding: 0.5rem 1rem 0.7rem; border-bottom: 1px solid var(--line); }
@media (max-height: 640px) { #gsm-pn-w .gsm-stage { width: 104px; height: 104px; } #gsm-pn-w .gsm-best b { font-size: 1.4rem; } }
`;


  G.meta = {
    version: VER,
    addOption,
    options: () => OPTS.map(x => { let on = false; try { on = !!x.get(); } catch (e) {} return { id: x.id, label: x.label, on }; }),
    list: () => ACH.map(([id]) => { const A = BY[id]; return { id, group: A.group, name: A.name, hint: A.hint, hidden: A.hidden, item: A.item, found: M.a[id] != null ? M.a[id] : null, shown: shown(id) }; }),
    revealed: () => !!(M && M.q),
    items: () => Object.keys(ITEMS).map(id => { const it = item(id); return { id, slot: it.slot, name: it.name, hidden: it.hidden, from: OF[id] || null, owned: owned(id), registered: it.reg }; }),
    unmapped: () => [...REG.keys()].filter(id => !OF[id]),
    state: () => JSON.parse(JSON.stringify(M)),
    found: () => count(),
    best: () => M.b,
    open: tab => { if (!ensureIcon(false) && !(window.PP && PP.kinds.pet)) kind(); askTab = tab && TABS.some(t => t[0] === tab) ? tab : ""; const b = document.querySelector("nav.toc > .toc-ic.gsm-ic") || document.querySelector("nav.toc .toc-btn"); if (window.PP && PP.kinds.pet) { PP.open("pet", b); return true; } return false; },
    debug: {
      fire: (evt, data) => { const f = HD[evt]; if (!f) return false; try { f(data || {}); } catch (e) { fail("fire " + evt, e); return false; } return true; },
      award: id => award(id),
      tick: sec => tick(+sec || 5),
      reset: opts => { clearNotes(); ctrHide(); clearTimeout(BT.timer); BT.timer = 0; BT.ids.length = 0; BT.cool = 0; M = blank(); if (opts && opts.revealed) M.q = 1; try { localStorage.removeItem(KEY); } catch (e) {} document.querySelectorAll("nav.toc > .toc-ic.gsm-ic, nav.toc li:has(> .gsm-ent)").forEach(e => e.remove()); if (opts && opts.revealed) write(); ensureIcon(false); refresh(); return true; },
      batchMs: ms => { if (fin(+ms) && +ms >= 0) BT.ms = +ms; return BT.ms; },
      load: () => { M = tidy(readStore()); takeOver(); ensureIcon(false); return JSON.parse(JSON.stringify(M)); },
      size: () => JSON.stringify(M).length,
      write: () => write(),
      notes: () => ({ shown: N1 ? { text: N1.el.textContent, box: N1.el.getBoundingClientRect().toJSON(), on: N1.el.classList.contains("on") } : null, queued: NQ.length, waiting: BT.ids.slice(), log: NLOG.slice() }),
      counter: () => CT.el ? { on: CT.el.classList.contains("on"), n: CT.n, text: CT.el.textContent, best: CT.nb, box: CT.el.getBoundingClientRect().toJSON() } : null,
      place: (w, h, x, y, r) => place(w, h, { x, y, r }),
      errors: () => errs.slice(),
      wrote: () => wrote
    }
  };

  applyWear();
  const boot = () => { ensureIcon(false); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", boot, { once: true }); else boot();
})();
} catch (e) { console.warn("companion module meta", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("chapter");


(function packChapter() {
  const P = typeof GSPet === "object" ? GSPet : null; if (!P) return;
  const E = P.ease, U = P.util, TAU = Math.PI * 2, clamp = U.clamp;
  const fin = v => typeof v === "number" && v === v && v !== Infinity && v !== -Infinity;
  const sgn = v => v < 0 ? -1 : 1;
  const air = (t, a, b, h) => t > a && t < b ? U.arc((t - a) / (b - a), h) : 0;
  const toward = c => sgn(c.focus.dx || -1);
  let C = null;
  const see = c => { if (c && c !== C && c.view && c.body && c.focus) C = c; return c; };
  const live = () => C || (P.debug && P.debug.ctx ? P.debug.ctx() : null);
  const CH = ["chapter"];


  const engK = c => c && fin(c.engage) ? 0.55 + 0.45 * clamp(c.engage, 0, 1) : 1;
  const chClip = (name, def) => { const u = def.update; def.update = function (t, r, c, i) { u(t, r, c, i); const k = engK(c); if (k < 0.999) { r.x *= k; r.y *= k; r.tilt *= k; r.sq *= k; r.scale *= k; r.spread *= k; } }; return P.clip(name, def); };


  const SV_X = [[0, 0], [0.1, -0.9, "out"], [0.3, 0, "inOut"], [0.5, 0.9, "inOut"], [0.65, 0.2, "inOut"], [0.8, 0, "inOut"]];
  const SV_Y = [[0, 0], [0.1, -0.7, "out"], [0.3, -0.95, "inOut"], [0.5, -0.6, "inOut"], [0.65, 0.6, "inOut"], [0.8, 0, "inOut"]];
  chClip("ch-survey", { tags: CH, chapters: [0], dur: 2600, cooldown: 30000, principles: ["staging", "pose-to-pose", "anticipation", "slow-in-out", "appeal"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0.04, 0.14, 0.78, 0.92), up = U.hold(t, 0.05, 0.2, 0.6, 0.75), nod = U.hold(t, 0.76, 0.8, 0.9, 0.98);
      r.eye.gaze = -h; r.eye.x = U.keys(t, SV_X) * s; r.eye.y = U.keys(t, SV_Y); r.eye.glow = 0.35 * h; r.eye.narrow = -0.2 * h;
      r.y = -4 * up; r.sq = 0.08 * up - 0.05 * U.pulse(t, 0, 0.08); r.bottom.len = 0.3 * up; r.top.len = 0.25 * up; r.top.rot = 0.12 * s * U.decay(U.lag(t, 0.12), 2, 4);
      r.tilt = 0.07 * Math.sin(TAU * 2 * clamp((t - 0.76) / 0.22, 0, 1)) * nod; r.eye.lid = 0.3 * U.pulse(t, 0.8, 0.9); } });


  const SQZ = [[0, 0], [0.12, 0.05], [0.2, -0.25, "out"], [0.26, -0.18], [0.34, -0.45, "out"], [0.4, -0.38], [0.48, -0.6, "out"], [0.56, -0.62], [0.62, 0.12, "out"], [0.72, -0.03, "inOut"], [0.8, 0, "inOut"]];
  chClip("ch-squeeze", { tags: CH, chapters: [1], dur: 3000, cooldown: 30000, principles: ["anticipation", "squash-stretch", "exaggeration", "timing", "follow-through", "appeal"],
    cues: [[0.6, (c, api) => api.fx("puff", { n: 4 })]],
    update(t, r, c, i) { const s = i.side, look = U.hold(t, 0, 0.06, 0.12, 0.16), sq = U.hold(t, 0.14, 0.24, 0.56, 0.62), pop = U.pulse(t, 0.58, 0.72), bew = U.hold(t, 0.7, 0.76, 0.9, 0.98);
      const arms = U.hold(t, 0.74, 0.8, 0.88, 0.95), up = U.pulse(t, 0.78, 0.9);
      r.scale = U.keys(t, SQZ); r.sq = 0.12 * Math.sin(TAU * 6 * t) * sq; r.poles.len = -0.65 * sq; r.eye.fire = 0.4 * sq; r.eye.lid = 0.25 * sq + 0.8 * (U.pulse(t, 0.8, 0.86) + U.pulse(t, 0.88, 0.94));
      r.eye.narrow = 0.6 * sq - 0.9 * pop - 0.3 * bew; r.eye.size = 0.25 * pop; r.spread = 0.45 * pop;
      r.eye.gaze = -clamp(look + bew, 0, 1); r.eye.y = 0.7 * look; r.eye.x = 0.3 * s * look; r.eye.lidTilt = 0.35 * s * bew;
      r.top.root = (-1.571 + 0.45 * up) * arms; r.bottom.root = (-1.571 - 0.45 * up) * arms; } });


  chClip("cx-chapter-tiny-box", { tags: CH, chapters: [1], dur: 2800, cooldown: 30000, fadeIn: 100, fadeOut: 160, principles: ["anticipation", "squash-stretch", "follow-through", "timing", "exaggeration", "appeal"],
    update(t, r, c, i) { const peek = U.pulse(t, 0, 0.25), squeeze = U.hold(t, 0.16, 0.38, 0.53, 0.65), pop = U.pulse(t, 0.59, 0.8), tail = U.decay(U.lag(t, 0.73), 2, 5);
      r.eye.y = 0.55 * peek; r.eye.narrow = 0.7 * squeeze - 0.65 * pop; r.scale = -0.65 * squeeze + 0.12 * pop; r.sq = -0.28 * squeeze + 0.22 * pop - 0.08 * tail; r.y = 7 * squeeze - 12 * pop;
      r.top.len = -0.5 * squeeze; r.bottom.len = -0.4 * squeeze; r.top.rot = i.side * 0.4 * tail; r.orbit.spin = -0.35 * squeeze + 0.3 * tail; } });


  const EXK = [[0.5, 0], [0.56, 0.09], [0.64, -0.05], [0.71, 0.02], [0.77, 0]], EXO = [[0.52, 0], [0.6, -0.06], [0.68, 0.03], [0.74, -0.01], [0.8, 0]];
  chClip("ch-exact", { tags: CH, chapters: [3], dur: 3000, cooldown: 30000, principles: ["overlapping", "secondary-action", "pose-to-pose", "timing", "staging", "appeal"],
    cues: [[0.82, (c, api) => api.fx("ring", { n: 1, color: "core2" })]],
    update(t, r, c, i) { const g = Math.exp(-((t - 0.24) * (t - 0.24)) / 0.008), w = TAU * 7 * t, ex = U.hold(t, 0.5, 0.58, 0.86, 0.96), click = U.pulse(t, 0.8, 0.88);
      r.tilt = 0.16 * i.side * Math.sin(w) * g; r.orbit.y = 5 * Math.sin(w - 1) * g; r.cores.y = 4 * Math.sin(w - 2) * g; r.lower.y = 3.5 * Math.sin(w - 0.5) * g;
      r.top.rot = 0.4 * Math.sin(w - 2.5) * g + U.keys(t, EXK); r.bottom.rot = -0.32 * Math.sin(w - 3) * g; r.orbit.rot = U.keys(t, EXO);
      r.eye.glow = 0.3 * g + 0.6 * click; r.eye.narrow = 0.55 * ex; r.eye.gaze = -0.7 * ex; r.eye.y = 0.25 * ex; r.sq = 0.06 * ex;
      r.scale = 0.03 * click; r.top.tip = 0.4 * click; r.eye.lid = 0.5 * U.pulse(t, 0.86, 0.96); } });


  const MX = [[0.1, 0], [0.18, -0.9, "out"], [0.28, -0.9], [0.36, 0.9, "inOut"], [0.44, 0.9]], MY = [[0.5, 0], [0.56, -0.9, "out"], [0.64, -0.9], [0.72, 0.9, "inOut"], [0.8, 0.9]];
  chClip("ch-measure", { tags: CH, chapters: [4], dur: 3000, cooldown: 30000, principles: ["staging", "pose-to-pose", "timing", "secondary-action", "appeal"],
    update(t, r, c, i) { const s = i.side, A = U.hold(t, 0.06, 0.18, 0.42, 0.5), B = U.hold(t, 0.48, 0.56, 0.76, 0.84), n = U.hold(t, 0.82, 0.86, 0.94, 1), k1 = U.pulse(t, 0.2, 0.28), k2 = U.pulse(t, 0.36, 0.44);
      r.top.root = -1.571 * A; r.bottom.root = -1.571 * A; r.poles.len = 0.35 * A + 0.5 * B;
      r.eye.gaze = -clamp(A + B, 0, 1); r.eye.x = U.keys(t, MX) * s * A; r.eye.y = U.keys(t, MY) * B; r.eye.narrow = 0.4 * clamp(A + B, 0, 1);
      r.top.tip = 0.7 * (s > 0 ? k1 : k2) + 0.7 * U.pulse(t, 0.56, 0.64); r.bottom.tip = 0.7 * (s > 0 ? k2 : k1) + 0.7 * U.pulse(t, 0.72, 0.8);
      r.sq = 0.05 * B; r.tilt = 0.06 * Math.sin(TAU * 2 * clamp((t - 0.82) / 0.18, 0, 1)) * n; r.eye.glow = 0.4 * U.pulse(t, 0.8, 1); r.eye.lid = 0.4 * U.pulse(t, 0.84, 0.94); } });


  chClip("ch-heat-glow", { tags: CH, chapters: [5], dur: 2800, cooldown: 30000, principles: ["secondary-action", "overlapping", "timing", "squash-stretch", "appeal"],
    cues: [[0.2, (c, api, i) => api.fx("ember", { n: 1, x: 6 * i.side, y: -c.size.r * 0.3, color: "core2" })], [0.42, (c, api) => api.fx("ember", { n: 2, y: -c.size.r * 0.4, color: "core1" })],
      [0.6, (c, api) => api.fx("ring", { n: 1, color: "core0" })], [0.64, (c, api) => api.fx("ember", { n: 2, y: -c.size.r * 0.5, color: "core0" })]],
    update(t, r) { const h = U.hold(t, 0.05, 0.2, 0.75, 0.95), w1 = U.pulse(t, 0.12, 0.42), w2 = U.pulse(t, 0.32, 0.62), w3 = U.pulse(t, 0.52, 0.82);
      r.core2.scale = 0.3 * w1; r.core1.scale = 0.22 * w2; r.core0.scale = 0.16 * w3; r.orbit.scale = 0.1 * w3; r.spread = 0.12 * w3;
      r.eye.glow = 1.1 * h; r.eye.fire = 0.45 * h; r.eye.narrow = -0.2 * h; r.sq = 0.04 * Math.sin(TAU * 3 * t) * h; r.top.tip = 0.4 * w3; r.bottom.tip = 0.3 * w3; } });


  chClip("ch-nod-shrug", { tags: CH, chapters: [6], dur: 2400, cooldown: 30000, principles: ["timing", "slow-in-out", "pose-to-pose", "appeal"],
    update(t, r, c, i) { const s = i.side, nod = U.hold(t, 0.04, 0.12, 0.42, 0.5), arms = U.hold(t, 0.5, 0.58, 0.82, 0.92), up = U.pulse(t, 0.56, 0.7);
      r.tilt = 0.06 * Math.sin(TAU * 2 * clamp((t - 0.04) / 0.42, 0, 1)) * nod; r.eye.lid = 0.35 * nod; r.y = 1.5 * nod;
      r.top.root = (-1.571 + 0.45 * up) * arms; r.bottom.root = (-1.571 - 0.45 * up) * arms; r.eye.lidTilt = 0.3 * s * arms; r.eye.gaze = -arms; r.eye.narrow = -0.15 * arms; r.y += -2 * up;
      r.eye.glow = 0.3 * U.pulse(t, 0.82, 1); } });


  chClip("ch-links", { tags: CH, chapters: [7], dur: 2200, cooldown: 30000, principles: ["anticipation", "staging", "follow-through", "appeal"],
    update(t, r, c) { const s = toward(c), pre = U.pulse(t, 0, 0.14), pt = U.hold(t, 0.1, 0.28, 0.62, 0.8), back = U.hold(t, 0.45, 0.52, 0.72, 0.82);
      r.x = -2 * s * pre + 4 * s * pt; r.tilt = 0.1 * s * pt; r.top.aim = pt; r.top.len = 0.5 * pt; r.top.tip = pt; r.top.bend = 0.2 * U.decay(U.lag(t, 0.28), 1.5, 3);
      r.eye.gaze = -back; r.eye.narrow = 0.3 * pt * (1 - back) - 0.3 * back; r.eye.glow = 0.3 * pt + 0.2 * back;
      r.y = -5 * air(t, 0.8, 0.94, 1); r.sq = -0.06 * U.pulse(t, 0.76, 0.82) + 0.08 * U.pulse(t, 0.8, 0.88) - 0.08 * U.pulse(t, 0.92, 1); } });


  chClip("ch-read-list", { tags: CH, chapters: [9], dur: 3600, cooldown: 30000, principles: ["staging", "timing", "secondary-action", "slow-in-out", "appeal"],
    update(t, r, c, i) { const s = toward(c), h = U.hold(t, 0.03, 0.1, 0.8, 0.88), u = clamp((t - 0.06) / 0.72, 0, 1) * 7, k = Math.min(6, Math.floor(u)), f = u - k, end = U.hold(t, 0.8, 0.84, 0.92, 1);
      const sweep = f < 0.75 ? U.smooth(f / 0.75) : 1 - U.smooth((f - 0.75) / 0.25), line = k + (f < 0.75 ? 0 : U.smooth((f - 0.75) / 0.25));
      r.eye.gaze = -h; r.eye.x = (-0.7 + 1.4 * sweep) * s * h; r.eye.y = (-0.55 + 0.17 * line) * h; r.eye.narrow = 0.3 * h - 0.2 * end;
      r.aimX = s * 60 * h; r.aimY = (-22 + 7 * line) * h; r.top.aim = 0.5 * h; r.top.tip = 0.3 * h; r.tilt = 0.06 * s * h;
      r.eye.lid = 0.8 * (U.pulse(t, 0.82, 0.87) + U.pulse(t, 0.89, 0.94)); r.eye.droop = 0.2 * end; r.sq = -0.08 * U.pulse(t, 0.84, 0.94) + 0.05 * U.pulse(t, 0.92, 1); r.eye.glow = 0.3 * U.pulse(t, 0.9, 1); } });


  let dirL = 1, forceDir = 0;
  const latch = c => { const b = c && c.scrollBand ? c.scrollBand.dir : ""; dirL = b === "up" ? -1 : b === "down" ? 1 : forceDir || (c && c.scroll && c.scroll.vy < 0 ? -1 : 1); };
  P.on("x-speed-dir", d => { forceDir = d && d.dir === "up" ? -1 : d && d.dir === "down" ? 1 : 0; });
  P.on("x-speed-report", () => P.emit("speed-state", { dir: dirL, forceDir }));
  const SB = ["scroll-band", "windy"];


  P.clip("speed-brisk", { tags: SB, scroll: [1], dur: 1300, cooldown: 2500, fadeIn: 90, principles: ["anticipation", "exaggeration", "straight-ahead", "secondary-action", "follow-through"],
    start: c => latch(c),
    update(t, r, c, i) { const d = dirL, s = i.side, n0 = 5 + Math.floor(i.seed * 30), pre = U.pulse(t, 0, 0.14), g = U.hold(t, 0.06, 0.18, 0.62, 0.9), rel = U.decay(U.lag(t, 0.66), 2, 4);
      r.tilt = 0.14 * s * g - 0.04 * s * pre; r.sq = -0.13 * g + 0.06 * pre; r.y = -2.5 * d * g;
      r.x = 1.2 * U.noise(t * 30, n0) * g; r.rot = 0.035 * U.noise(t * 30, n0 + 1) * g;
      r.top.root = -1.571 * g; r.bottom.root = -1.571 * g; r.top.bend = 0.6 * d * g + 0.25 * d * rel; r.bottom.bend = -0.6 * d * g - 0.25 * d * rel; r.top.rot = 0.22 * d * g; r.bottom.rot = -0.22 * d * g;
      r.orbit.y = -2.2 * d * g; r.cores.y = -1.6 * d * g; r.orbit.rot = 0.12 * s * rel;
      r.eye.narrow = 0.55 * g; r.eye.lid = 0.45 * g; r.eye.y = 0.35 * d * g; r.eye.fire = 0.2 * g; } });

  const SWEEP = [[0, 0], [0.08, -0.12, "inOut"], [0.28, 1, "out"], [0.5, 0.8], [0.8, 0, "inOut"]];
  P.clip("speed-swept", { tags: SB, scroll: [2], dur: 1400, cooldown: 2500, fadeIn: 80, principles: ["follow-through", "overlapping", "squash-stretch", "timing", "exaggeration"],
    start: c => latch(c),
    update(t, r, c, i) { const d = dirL, s = i.side, w = U.keys(t, SWEEP), l1 = U.keys(t - 0.05, SWEEP), l2 = U.keys(t - 0.09, SWEEP), l3 = U.keys(t - 0.13, SWEEP), fl = Math.sin(TAU * 5 * t);
      r.y = -10 * d * w; r.sq = 0.16 * w; r.tilt = 0.06 * s * w; r.spread = 0.08 * l2;
      r.orbit.y = 4 * d * l1; r.lower.y = 3.2 * d * l2; r.cores.y = 5 * d * l2; r.core2.y = 2 * d * l3;
      r.top.len = d < 0 ? 0.5 * l2 : -0.2 * w; r.bottom.len = d > 0 ? 0.5 * l2 : -0.2 * w; r.top.rot = 0.18 * s * fl * l1; r.bottom.rot = -0.15 * s * fl * l2;
      r.eye.narrow = -0.45 * w; r.eye.size = 0.15 * w; r.eye.gaze = -0.6 * w; r.eye.y = -0.6 * d * w; } });

  P.clip("speed-spin", { tags: SB, scroll: [3], dur: 1500, cooldown: 2500, fadeIn: 60, principles: ["exaggeration", "arcs", "follow-through", "overlapping", "timing"],
    start: c => latch(c),
    cues: [[0.8, (c, api) => api.fx("star", { n: 2, life: 900 })]],
    update(t, r, c, i) { const d = dirL, s = i.side, sp = d * s, e = U.pulse(t, 0.06, 0.74);
      r.rot = t > 0.08 && t < 0.7 ? sp * TAU * E.inOut((t - 0.08) / 0.62) : 0; r.y = -14 * d * U.arc(clamp((t - 0.04) / 0.74, 0, 1), 1);
      r.spread = 0.26 * e; r.poles.len = 0.4 * e; r.top.rot = 0.35 * sp * e; r.bottom.rot = 0.35 * sp * e; r.orbit.spin = 0.4 * e;
      r.eye.spin = t > 0.14 && t < 0.82 ? sp * TAU * E.inOut((t - 0.14) / 0.68) : 0; r.eye.narrow = -0.45 * U.pulse(t, 0.02, 0.35) + 0.35 * U.hold(t, 0.38, 0.5, 0.72, 0.88);
      r.tilt = 0.12 * s * U.decay(U.lag(t, 0.7), 2, 4); r.eye.lid = 0.6 * U.pulse(t, 0.78, 0.92); r.sq = -0.1 * U.pulse(t, 0.68, 0.8); } });

  const TUM = [[0, 0], [0.05, -0.14, "out"], [0.44, 2 * TAU - 0.32, "linear"], [0.5, 2 * TAU + 0.26, "out"], [0.6, 2 * TAU - 0.07, "inOut"], [0.7, 2 * TAU, "inOut"]];
  P.clip("speed-fling", { tags: SB, scroll: [4], dur: 2000, cooldown: 2500, fadeIn: 50, principles: ["exaggeration", "anticipation", "follow-through", "squash-stretch", "timing", "appeal"],
    start: c => latch(c),
    cues: [[0.47, (c, api) => api.fx("puff", { n: 2 })], [0.76, (c, api, i) => api.fx("drop", { n: 1, x: c.size.r * 0.9 * i.side, y: -c.size.r * 0.8, dir: -Math.PI / 2 + 0.6 * i.side })]],
    update(t, r, c, i) { const d = dirL, s = i.side, sp = d * s, tum = U.hold(t, 0.05, 0.1, 0.42, 0.48), grab = U.hold(t, 0.44, 0.5, 0.66, 0.82), relief = U.hold(t, 0.66, 0.74, 0.86, 0.98);
      r.rot = t < 0.7 ? sp * U.keys(t, TUM) : 0; r.y = -18 * d * U.arc(clamp((t - 0.04) / 0.5, 0, 1), 1) + 3 * d * U.pulse(t, 0.5, 0.66);
      r.spread = 0.34 * U.pulse(t, 0.08, 0.5); r.top.rot = 0.55 * Math.sin(TAU * 5 * t) * tum; r.bottom.rot = -0.5 * Math.sin(TAU * 5 * t + 1.3) * tum;
      r.top.root = -1.571 * grab; r.bottom.root = -1.571 * grab; r.poles.len = 0.5 * grab; r.poles.tip = 0.5 * U.pulse(t, 0.46, 0.62);
      r.sq = -0.06 * U.pulse(t, 0, 0.06) + 0.12 * U.pulse(t, 0.06, 0.4) - 0.22 * U.pulse(t, 0.44, 0.56) + 0.05 * U.decay(U.lag(t, 0.56), 2, 4);
      r.eye.narrow = -0.5 * tum + 0.6 * U.pulse(t, 0.44, 0.6) - 0.2 * relief; r.eye.size = 0.2 * tum; r.eye.lid = 0.85 * U.pulse(t, 0.68, 0.82); r.eye.glow = 0.4 * relief; r.eye.gaze = -relief;
      r.tilt = 0.1 * s * U.decay(U.lag(t, 0.62), 2, 4); } });


  let sbPh = "", sbT = -1e9;
  let sbKeep = 1500, fakeBox = null, nearFxT = -1e9;
  P.on("scrollbar", d => { const c = live(); sbPh = d && typeof d.phase === "string" ? d.phase : ""; sbT = c ? c.now : 0; sbKeep = 1500; });
  P.on("stop", () => { sbPh = ""; sbT = -1e9; C = null; fakeBox = null; });

  P.on("x-sb-phase", d => { const c = live(); sbPh = d && typeof d.phase === "string" ? d.phase : ""; sbT = c ? c.now : 0; sbKeep = d && fin(d.ms) ? d.ms : 1500; fakeBox = d && d.box && typeof d.box === "object" ? d.box : null; });
  const sbPhase = c => c && c.scrollbar && typeof c.scrollbar.phase === "string" ? c.scrollbar.phase : c && c.now - sbT < sbKeep ? sbPh : "";
  const sbBox = c => c.scrollbar && (fin(c.scrollbar.x) || fin(c.scrollbar.y)) ? c.scrollbar : fakeBox;
  const thumb = c => { const b = sbBox(c); return b && fin(b.y) ? sgn(b.y - c.body.y) : b && fin(b.top) && fin(b.bottom) ? sgn((b.top + b.bottom) / 2 - c.body.y) : c.scroll && c.scroll.vy > 0 ? -1 : 1; };
  P.clip("sb-near", { tags: ["scrollbar", "scrollbar-near"], layer: "over", dur: 750, cooldown: 1500, fadeIn: 30, principles: ["timing", "anticipation", "exaggeration", "staging"],
    when: c => (see(c), sbPhase(c) === "near"),
    cues: [[0.04, (c, api) => { if (c.now - nearFxT > 6000) { nearFxT = c.now; api.fx("exclaim", { n: 1 }); } }]],
    update(t, r, c) { const th = thumb(c), h = U.hold(t, 0, 0.06, 0.6, 0.95), fl = U.pulse(t, 0, 0.2);
      r.eye.gaze = -h; r.eye.y = 0.95 * th * h; r.eye.x = 0.4 * h; r.eye.narrow = -0.6 * fl + 0.2 * h; r.eye.size = 0.25 * fl; r.sq = -0.12 * fl;
      r.top.rot = 0.35 * U.decay(t, 2.5, 5); r.bottom.rot = -0.25 * U.decay(t, 2.5, 5); } });
  P.clip("sb-dodge", { tags: ["scrollbar", "scrollbar-dodge"], dur: 800, cooldown: 1500, fadeIn: 40, principles: ["anticipation", "squash-stretch", "arcs", "timing", "exaggeration"],
    when: c => (see(c), sbPhase(c) === "dodge"),
    update(t, r, c, i) { const th = thumb(c), cr = U.hold(t, 0, 0.1, 0.12, 0.18), tuck = U.hold(t, 0.14, 0.24, 0.6, 0.72), land = U.pulse(t, 0.7, 0.86);
      r.sq = -0.2 * cr + 0.14 * U.pulse(t, 0.14, 0.3) - 0.18 * land; r.scale = -0.12 * tuck; r.poles.len = -0.5 * tuck;
      r.rot = t > 0.16 && t < 0.68 ? -th * i.side * TAU * E.inOut((t - 0.16) / 0.52) : 0; r.eye.narrow = 0.5 * tuck; r.eye.lid = 0.4 * tuck; r.eye.glow = 0.3 * U.pulse(t, 0.7, 1); } });
  P.clip("sb-hide", { tags: ["scrollbar", "scrollbar-hide"], loop: true, dur: 1600, cooldown: 1500, fadeIn: 200, fadeOut: 260, principles: ["staging", "solid-drawing", "timing", "appeal"],
    when: c => (see(c), sbPhase(c) === "hide"),
    update(t, r) { const a = TAU * t;
      r.turn = -0.45; r.eye.gaze = -1; r.eye.x = -0.85 + 0.1 * Math.sin(a); r.eye.y = 0.08 * Math.sin(2 * a); r.eye.lidTilt = 0.4; r.eye.narrow = 0.3 + 0.1 * Math.sin(2 * a); r.eye.lid = U.pulse(t, 0.6, 0.68);
      r.top.len = 0.3 + 0.1 * Math.sin(a); r.top.rot = -0.15 + 0.08 * Math.sin(a + 1); r.sq = -0.04; } });
  P.clip("sb-duck", { tags: ["scrollbar", "scrollbar-duck"], loop: true, dur: 900, cooldown: 1500, fadeIn: 120, fadeOut: 200, principles: ["squash-stretch", "straight-ahead", "staging", "exaggeration"],
    when: c => (see(c), sbPhase(c) === "duck"),
    update(t, r, c) { const th = thumb(c), a = TAU * t;
      r.sq = -0.22 + 0.02 * Math.sin(2 * a); r.scale = -0.08; r.y = -3 * th; r.x = 0.8 * Math.sin(6 * a); r.poles.len = -0.5; r.top.bend = 0.3 * th; r.bottom.bend = -0.3 * th;
      r.eye.gaze = -1; r.eye.y = 0.9 * th; r.eye.x = 0.3; r.eye.narrow = 0.5; r.eye.lid = 0.35 + 0.05 * Math.sin(a); } });
  P.clip("sb-back", { tags: ["scrollbar", "scrollbar-back"], dur: 1200, cooldown: 1500, principles: ["follow-through", "slow-in-out", "squash-stretch", "appeal"],
    when: c => (see(c), sbPhase(c) === "back"),
    cues: [[0.36, (c, api) => api.fx("puff", { n: 2, y: c.size.r * 0.3 })]],
    update(t, r, c, i) { const inh = U.hold(t, 0.04, 0.2, 0.26, 0.34), exh = U.pulse(t, 0.3, 0.55), look = U.hold(t, 0.45, 0.55, 0.85, 0.98);
      r.sq = 0.1 * inh - 0.12 * exh + 0.04 * U.decay(U.lag(t, 0.55), 2, 4); r.y = -2 * inh + 2 * exh; r.eye.lid = 0.8 * U.pulse(t, 0.3, 0.5);
      r.eye.glow = 0.35 * look; r.eye.gaze = -look; r.eye.narrow = -0.25 * look; r.top.rot = 0.2 * i.side * U.decay(U.lag(t, 0.35), 2, 4); } });


  const thX = c => { const b = sbBox(c); return b && fin(b.x) ? clamp(b.x + (fin(b.w) ? b.w / 2 : 0) - c.body.x, -70, 70) : 36; };
  const thTop = c => { const b = sbBox(c); return b && fin(b.top) ? clamp(b.top - c.body.y, -160, 0) : b && fin(b.y) ? clamp(b.y - c.body.y - 24, -160, 0) : -26; };
  const thBot = c => { const b = sbBox(c); return b && fin(b.bottom) ? clamp(b.bottom - c.body.y, 0, 160) : b && fin(b.y) ? clamp(b.y - c.body.y + 24, 0, 160) : 26; };
  const k72 = c => c.small ? 1 / 0.72 : 1;
  let pushDir = 1; const pushLatch = c => { pushDir = c && c.scroll && c.scroll.vy < 0 ? -1 : 1; };
  const PUSH_Y = [[0, 0], [0.3, 0], [0.36, 3, "out"], [0.46, 3], [0.52, 6, "out"], [0.62, 6], [0.68, 9, "out"], [0.76, 9], [0.92, 0, "inOut"]];
  P.clip("sb-push", { tags: ["scrollbar", "scrollbar-play"], dur: 2800, cooldown: 30000, principles: ["anticipation", "staging", "exaggeration", "timing", "secondary-action", "appeal"],
    when: c => (see(c), sbPhase(c) === "play"),
    start: c => pushLatch(c),
    cues: [[0.5, (c, api) => api.fx("drop", { n: 1, x: -c.size.r * 0.8, y: -c.size.r * 0.8, dir: -Math.PI / 2 - 0.6 })], [0.86, (c, api) => api.fx("puff", { n: 2, x: c.size.r * 0.9, y: 0 })]],
    update(t, r, c) { const sd = pushDir, dx = thX(c), sx = sgn(dx), end = sd > 0 ? thTop(c) : thBot(c), look = U.hold(t, 0, 0.08, 0.84, 0.92), lean = U.hold(t, 0.1, 0.26, 0.78, 0.88);
      const steps = U.pulse(t, 0.3, 0.4) + U.pulse(t, 0.46, 0.56) + U.pulse(t, 0.62, 0.72), dust = U.hold(t, 0.82, 0.86, 0.92, 0.97), q = Math.sin(TAU * 12 * t);
      r.eye.gaze = -look; r.eye.x = 0.8 * sx * look; r.eye.y = 0.5 * Math.sign(end) * lean; r.eye.narrow = 0.6 * lean - 0.3 * dust; r.eye.fire = 0.4 * lean; r.eye.glow = 0.3 * lean + 0.5 * dust;
      r.aimX = dx * lean; r.aimY = (end + 4 * sd) * lean; r.top.aim = lean; r.top.tip = 0.5 * steps; r.reach.len = 0.35 * lean; r.reach.width = 0.15 * lean;
      r.tilt = 0.18 * sx * lean; r.x = 3 * sx * lean; r.y = sd * U.keys(t, PUSH_Y) * k72(c); r.sq = -0.07 * steps - 0.05 * U.pulse(t, 0.1, 0.24);
      r.bottom.root = -1.15 * sx * dust; r.bottom.rot = 0.3 * q * dust; } });
  const AR_K = [[0, 0], [0.12, 0], [0.18, 0.12, "inOut"], [0.36, -1, "out"], [0.48, -1], [0.72, 1, "inOut"], [0.82, 1], [0.94, 0, "inOut"]];
  P.clip("sb-play-around", { tags: ["scrollbar", "scrollbar-play"], dur: 3400, cooldown: 30000, principles: ["anticipation", "arcs", "staging", "timing", "slow-in-out", "appeal"],
    when: c => (see(c), sbPhase(c) === "play"),
    update(t, r, c) { const dx = thX(c), sx = sgn(dx), k = U.keys(t, AR_K), top = thTop(c) - 14, bot = thBot(c) + 14, y = (k < 0 ? -k * top : k * bot) * k72(c);
      const over = U.hold(t, 0.3, 0.38, 0.46, 0.52), slide = U.hold(t, 0.5, 0.56, 0.7, 0.74), under = U.hold(t, 0.72, 0.78, 0.84, 0.9), pre = U.pulse(t, 0.08, 0.18), home = U.hold(t, 0.9, 0.94, 0.97, 1);
      r.y = y + 3 * pre; r.x = 4 * sx * (over + under); r.sq = -0.12 * pre + 0.08 * slide - 0.08 * U.pulse(t, 0.92, 1);
      r.tilt = 0.22 * sx * over - 0.12 * sx * under + 0.06 * sx * slide; r.eye.gaze = -clamp(over + slide + under + home, 0, 1);
      r.eye.x = 0.8 * sx * (over + under + 0.5 * slide); r.eye.y = 0.9 * over - 0.7 * slide - 0.9 * under; r.eye.narrow = -0.4 * slide + 0.2 * over; r.eye.glow = 0.4 * slide + 0.3 * home; r.eye.lid = 0.3 * home;
      r.top.bend = 0.5 * sx * over; r.top.rot = 0.4 * sx * over; r.poles.len = 0.3 * slide; r.top.rot += -0.2 * sx * slide; r.bottom.rot = 0.2 * sx * slide; } });

  const SNK = []; for (let k = 0; k <= 20; k++) SNK.push("heat:" + (0.15 + 0.8 * k / 20).toFixed(3));
  P.form("thumb-snake", { place(j, n, t, c) {
    const R = 45 * (c && c.size ? c.size.unit : 0.594), b = c && c.body ? sbBox(c) : null, W = c && c.view ? c.view.w : 1280;
    let cx = 1.35, cy = 0, hw = 0.2, hh = 0.75;
    if (b && fin(b.x)) { const w = fin(b.w) ? b.w : 10, tp = fin(b.top) ? b.top : (fin(b.y) ? b.y - 24 : c.body.y - 24), bt = fin(b.bottom) ? b.bottom : (fin(b.y) ? b.y + 24 : c.body.y + 24);
      cx = clamp((b.x + w / 2 - c.body.x) / R, -1.6, 1.6); cy = clamp(((tp + bt) / 2 - c.body.y) / R, -1.3, 1.3); hw = clamp(w / 2 / R, 0.08, 0.5); hh = clamp((bt - tp) / 2 / R, 0.25, 1.1); }
    const fx = clamp(Math.min(W - (c && c.body ? c.body.x : 0), c && c.body ? c.body.x : W) / (2.25 * R), 0.45, 1);
    const u = (j + 0.5) / n, s = t * 1.3 + u * 4.4, ax = hw + 0.32, ay = hh + 0.3, wig = 0.07 * Math.sin(u * 22 - t * 6);
    const x = cx + ax * Math.cos(s) + wig * Math.cos(s), y = cy + ay * Math.sin(s) + wig * Math.sin(s), head = j >= n - 3;
    return [x / fx, y, head ? 0.28 - 0.03 * (n - 1 - j) : 0.1 + 0.12 * u, head ? (j === n - 1 ? "core2" : j === n - 2 ? "core1" : "core0") : SNK[Math.round(20 * u)]]; } });
  P.clip("sb-snake", { tags: ["scrollbar", "scrollbar-play", "formation"], dur: 4200, cooldown: 30000, form: "thumb-snake", principles: ["anticipation", "overlapping", "follow-through", "secondary-action", "staging", "appeal"],
    when: c => (see(c), sbPhase(c) === "play"),
    cues: [[0.92, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.6, dir: -Math.PI / 2, spread: 2 })]],
    update(t, r, c) { const sx = sgn(thX(c)), pre = U.hold(t, 0, 0.06, 0.12, 0.16), m = U.hold(t, 0.12, 0.3, 0.74, 0.9), back = U.hold(t, 0.86, 0.9, 0.95, 1);
      r.morph = m; r.eye.gaze = -clamp(pre + back, 0, 1); r.eye.x = 0.8 * sx * pre; r.eye.narrow = 0.3 * pre - 0.3 * back; r.eye.glow = 0.4 * back - 0.6 * m;
      r.sq = -0.1 * pre + 0.08 * U.pulse(t, 0.1, 0.2) + 0.06 * U.decay(U.lag(t, 0.88), 2, 4); r.top.rot = 0.25 * sx * U.decay(U.lag(t, 0.89), 2, 4); r.tilt = 0.08 * sx * pre; } });


  if (typeof P.assign === "function") {
    [["chapter-perk", 0], ["split-reassemble", 2], ["morph-splats", 2], ["cx-gabor-wiggle", 3], ["morph-spectrum", 5], ["nod", 6], ["point", 7], ["greet-bow", 8], ["cx-slider-bow", 8], ["read-scan", 9]]
      .forEach(a => { try { P.assign(a[0], { chapters: [a[1]] }); } catch (e) {  } });
  }
})();
} catch (e) { console.warn("companion pack chapter", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("core");


(function packCore() {
  const P = typeof GSPet === "object" ? GSPet : null; if (!P) return;
  const E = P.ease, U = P.util, TAU = Math.PI * 2;
  const sgn = v => v < 0 ? -1 : 1;
  const toward = c => sgn(c.focus.dx || -1);


  P.clip("breathe", { tags: ["base"], layer: "base", loop: true, dur: 3600, principles: ["slow-in-out", "secondary-action", "overlapping", "timing", "appeal"],
    when: c => c.state !== "sleep",
    update(t, r) { const s = Math.sin(TAU * t); r.sq = 0.035 * s; r.y = -1.2 * s; r.eye.glow = 0.05 * Math.sin(TAU * t + 0.6);
      r.orbit.rot = 0.018 * Math.sin(TAU * t - 0.9); r.lower.open = 0.035 * Math.sin(TAU * t - 1.4); r.top.rot = 0.04 * Math.sin(TAU * t - 1.8); r.bottom.rot = -0.025 * Math.sin(TAU * t - 2.1); } });
  P.clip("doze", { tags: ["base", "sleep"], layer: "base", loop: true, dur: 5200, principles: ["slow-in-out", "timing", "secondary-action", "appeal"],
    when: c => c.state === "sleep",
    cues: [[0.45, (c, api) => api.fx("ember", { n: 1, y: -c.size.r * 1.1, x: c.size.r * 0.3 })]],
    update(t, r) { const s = Math.sin(TAU * t); r.sq = 0.06 * s; r.y = -2 * s; r.tilt = 0.07; r.eye.glow = -0.15 + 0.12 * Math.sin(TAU * t - 0.5); r.eye.droop = 0.25;
      r.top.rot = 0.28 + 0.05 * Math.sin(TAU * t - 1); r.bottom.rot = -0.1; r.lower.open = 0.07 * Math.sin(TAU * t - 1.2); r.orbit.rot = 0.03 * Math.sin(TAU * t - 0.7); } });


  P.clip("blink", { tags: ["blink", "eye"], layer: "eye", dur: 190, weight: 6, cooldown: 0, fadeIn: 0, fadeOut: 60, principles: ["timing", "slow-in-out", "secondary-action"],
    update(t, r) { const b = U.pulse(t, 0, 1); r.eye.lid = Math.pow(b, 0.7); r.sq = -0.02 * b; } });
  P.clip("double-blink", { tags: ["blink", "eye"], layer: "eye", dur: 430, weight: 1.4, cooldown: 3000, fadeIn: 0, fadeOut: 60, principles: ["timing", "slow-in-out", "appeal"],
    update(t, r) { r.eye.lid = Math.pow(U.pulse(t, 0, 0.44) + U.pulse(t, 0.56, 1), 0.7); } });
  P.clip("slow-blink", { tags: ["blink", "eye", "content"], layer: "eye", dur: 950, weight: 0.8, cooldown: 9000, principles: ["slow-in-out", "timing", "appeal"],
    update(t, r) { const h = U.hold(t, 0, 0.34, 0.56, 1); r.eye.lid = 0.95 * h; r.eye.glow = 0.15 * h; r.eye.droop = 0.1 * h; } });
  P.clip("look-around", { tags: ["idle", "eye"], layer: "eye", dur: 2400, weight: 1.2, cooldown: 9000, principles: ["pose-to-pose", "timing", "staging", "slow-in-out"],
    update(t, r, c, i) { const s = i.side, g = U.hold(t, 0, 0.06, 0.9, 1); r.eye.gaze = -g;
      r.eye.x = U.keys(t, [[0, 0], [0.07, -0.95 * s, "out"], [0.38, -0.9 * s], [0.46, 0.95 * s, "out"], [0.8, 0.9 * s], [0.9, 0, "inOut"]]); r.eye.y = 0.15 * U.pulse(t, 0.4, 0.55);
      r.top.rot = 0.12 * U.decay(U.lag(t, 0.06), 2, 4) * s - 0.12 * U.decay(U.lag(t, 0.46), 2, 4) * s; } });
  P.clip("nervous-glance", { tags: ["idle", "eye", "nervous"], layer: "eye", dur: 1300, weight: 1, cooldown: 12000, principles: ["timing", "exaggeration", "secondary-action", "appeal"],
    update(t, r, c, i) { const s = i.side, g = U.hold(t, 0, 0.05, 0.85, 1); r.eye.gaze = -g;
      r.eye.x = U.keys(t, [[0, 0], [0.06, 0.9 * s, "out"], [0.22, 0.9 * s], [0.28, -0.9 * s, "out"], [0.46, -0.9 * s], [0.52, 0.7 * s, "out"], [0.68, 0.7 * s], [0.85, 0]]);
      r.eye.narrow = 0.25 * g; r.top.rot = 0.18 * Math.sin(TAU * 5 * t) * g; r.bottom.rot = -0.1 * Math.sin(TAU * 5 * t + 1) * g; r.sq = -0.04 * U.pulse(t, 0, 0.2); } });
  P.clip("glance-viewer", { tags: ["idle", "eye", "viewer"], layer: "eye", dur: 2200, weight: 1.1, cooldown: 14000, principles: ["staging", "appeal", "timing", "slow-in-out"],
    update(t, r) { const h = U.hold(t, 0, 0.12, 0.8, 1); r.eye.gaze = -h; r.eye.narrow = -0.35 * h; r.eye.glow = 0.25 * h; r.eye.size = 0.08 * h; r.eye.lid = U.pulse(t, 0.55, 0.66); } });
  P.clip("theme-blink", { tags: ["theme", "eye"], layer: "eye", dur: 900, cooldown: 1500, principles: ["timing", "secondary-action", "appeal"],
    update(t, r) { const h = U.hold(t, 0, 0.12, 0.35, 0.55); r.eye.narrow = 0.5 * h; r.eye.lid = 0.4 * h + U.pulse(t, 0.6, 0.72) + U.pulse(t, 0.78, 0.9); r.eye.glow = 0.3 * U.pulse(t, 0.5, 1); } });
  P.clip("read-scan", { tags: ["read", "eye"], layer: "eye", dur: 2400, cooldown: 6000, principles: ["timing", "staging", "secondary-action"],
    update(t, r) { const h = U.hold(t, 0, 0.1, 0.9, 1); r.eye.narrow = 0.18 * h; r.eye.y = 0.12 * Math.sin(TAU * 2 * t) * h; r.eye.glow = 0.1 * h; } });


  P.clip("hop", { tags: ["idle", "happy"], dur: 900, weight: 1, cooldown: 7000, principles: ["squash-stretch", "anticipation", "arcs", "follow-through", "slow-in-out", "timing"],
    update(t, r) { const crouch = U.hold(t, 0, 0.2, 0.22, 0.3), air = U.lag(t, 0.25) < 1 && t > 0.25 ? U.arc((t - 0.25) / 0.5, 1) : 0, land = U.pulse(t, 0.74, 0.92);
      r.sq = -0.2 * crouch + 0.16 * U.pulse(t, 0.24, 0.42) - 0.18 * land + 0.05 * U.decay(U.lag(t, 0.9), 1.5, 3);
      r.y = 3 * crouch - 20 * air + 2 * land; r.bottom.len = 0.35 * U.pulse(t, 0.2, 0.36) - 0.25 * land; r.top.rot = 0.18 * U.decay(U.lag(t, 0.3), 2, 4);
      r.cores.y = 2.5 * U.pulse(t, 0.25, 0.5) - 2 * land; r.lower.open = 0.18 * land - 0.1 * U.pulse(t, 0.3, 0.6); } });
  P.clip("jump-spin", { tags: ["idle", "happy"], dur: 1300, weight: 0.55, cooldown: 16000, principles: ["exaggeration", "squash-stretch", "anticipation", "arcs", "timing"],
    update(t, r, c, i) { const crouch = U.hold(t, 0, 0.16, 0.18, 0.24), a = t > 0.22 && t < 0.78 ? (t - 0.22) / 0.56 : -1, land = U.pulse(t, 0.76, 0.94);
      r.sq = -0.24 * crouch + 0.2 * U.pulse(t, 0.2, 0.34) - 0.2 * land; r.y = 4 * crouch - (a >= 0 ? U.arc(a, 38) : 0) + 3 * land;
      r.rot = t < 1 && a >= 0 ? i.side * TAU * E.inOut(a) : 0; r.eye.glow = 0.4 * U.pulse(t, 0.2, 0.9); r.spread = 0.12 * U.pulse(t, 0.3, 0.7); } });
  P.clip("roll", { tags: ["idle"], dur: 1800, weight: 0.9, cooldown: 9000, principles: ["arcs", "timing", "solid-drawing", "follow-through"],
    update(t, r, c, i) { const x = 18 * i.side * U.pulse(t, 0, 1); r.x = x; r.rot = x / Math.max(10, c.size.r); r.sq = -0.04 * U.pulse(t, 0.4, 0.6); r.eye.x = 0.6 * i.side * U.pulse(t, 0, 0.6); } });
  P.clip("ring-spin", { tags: ["idle"], dur: 1600, weight: 0.8, cooldown: 10000, principles: ["secondary-action", "follow-through", "timing", "appeal"],
    update(t, r, c, i) { r.lower.spin = t < 1 ? i.side * TAU * E.inOut(t) : 0; r.orbit.spin = 0.5 * U.pulse(t, 0.1, 0.9); r.eye.x = 0.5 * Math.sin(TAU * E.inOut(t)) * i.side; r.eye.glow = 0.15 * U.pulse(t, 0, 1); } });
  P.clip("ring-roll", { tags: ["idle", "formation"], dur: 2600, weight: 0.5, cooldown: 25000, principles: ["anticipation", "follow-through", "arcs", "secondary-action", "exaggeration"],
    update(t, r, c, i) { const s = i.side, R = Math.max(10, c.size.r), out = U.keys(t, [[0, 0], [0.15, -0.08], [0.25, 0.1, "out"], [0.55, 1.2, "inOut"], [0.85, 0.05, "inOut"], [0.93, -0.05, "out"], [1, 0, "inOut"]]);
      const off = U.hold(t, 0.12, 0.25, 0.82, 0.95); r.orbit.x = s * out * R; r.orbit.y = -0.12 * R * U.pulse(t, 0.14, 0.3) + 0.08 * R * off; r.orbit.spin = -1.06 * off; r.orbit.rot = -s * out * R / (0.95 * R);
      r.orbit.rot += 0.08 * U.decay(U.lag(t, 0.9), 2, 4); r.eye.x = 0.8 * s * out / 1.2; r.eye.gaze = -0.6 * off; r.eye.glow = 0.2 * off; r.top.rot = 0.2 * U.decay(U.lag(t, 0.88), 2, 4); } });
  P.clip("pole-twitch", { tags: ["idle", "nervous"], dur: 700, weight: 0.9, cooldown: 6000, principles: ["secondary-action", "follow-through", "timing"],
    update(t, r, c, i) { r.top.rot = 0.4 * i.side * U.decay(t, 3, 5); r.bottom.rot = -0.3 * i.side * U.decay(U.lag(t, 0.1), 3, 5); r.top.len = 0.2 * U.pulse(t, 0, 0.3); } });
  P.clip("core-drift", { tags: ["idle", "formation"], dur: 2600, weight: 0.6, cooldown: 18000, principles: ["overlapping", "secondary-action", "arcs", "slow-in-out", "appeal"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0.05, 0.3, 0.65, 0.95), a = TAU * 0.5 * U.lag(t, 0.3) * h; r.core2.melt = 0.9 * h; r.core2.x = s * 16 * h * Math.cos(a * 0.6); r.core2.y = -18 * h + 6 * Math.sin(a) * h;
      const h1 = U.hold(t, 0.15, 0.38, 0.6, 0.9); r.core1.melt = 0.6 * h1; r.core1.x = s * 8 * h1; r.core1.y = -9 * h1; r.eye.glow = 0.3 * h; r.eye.gaze = -0.5 * h; r.eye.x = 0.5 * s * h; } });
  P.clip("melt-wobble", { tags: ["idle", "formation"], dur: 2200, weight: 0.4, cooldown: 20000, principles: ["secondary-action", "timing", "appeal", "solid-drawing"],
    update(t, r) { const h = U.hold(t, 0.05, 0.4, 0.6, 0.95); r.disc.melt = 0.65 * h; r.orbit.melt = 0.4 * U.hold(t, 0.15, 0.45, 0.55, 0.85); r.eye.glow = 0.35 * h; r.sq = 0.06 * Math.sin(TAU * 2 * t) * h; r.lower.open = 0.12 * Math.sin(TAU * 1.5 * t) * h; } });
  P.clip("drop-bounce", { tags: ["idle", "formation"], dur: 1500, weight: 0.5, cooldown: 16000, principles: ["squash-stretch", "exaggeration", "follow-through", "timing"],
    update(t, r) { const d = U.hold(t, 0, 0.25, 0.4, 0.55); r.disc.drop = 0.8 * d; r.top.len = -0.4 * d; const air = t > 0.4 && t < 0.8 ? U.arc((t - 0.4) / 0.4, 1) : 0, land = U.pulse(t, 0.78, 0.95);
      r.y = -16 * air + 2 * land; r.sq = 0.12 * U.pulse(t, 0.38, 0.5) - 0.22 * land + 0.05 * U.decay(U.lag(t, 0.92), 1.5, 3); r.eye.glow = 0.2 * d; } });
  P.clip("stretch", { tags: ["idle", "wake"], dur: 1700, weight: 0.7, cooldown: 20000, principles: ["anticipation", "squash-stretch", "slow-in-out", "follow-through"],
    update(t, r) { const pre = U.hold(t, 0, 0.12, 0.14, 0.22), up = U.hold(t, 0.18, 0.4, 0.6, 0.78); r.sq = -0.12 * pre + 0.28 * up + 0.06 * U.decay(U.lag(t, 0.78), 2, 4);
      r.top.len = 0.5 * up; r.bottom.len = 0.3 * up; r.eye.lid = 0.6 * up; r.eye.glow = 0.2 * up; r.lower.open = -0.15 * up; } });


  P.clip("greet", { tags: ["greet"], dur: 1500, cooldown: 4000, principles: ["appeal", "anticipation", "follow-through", "exaggeration", "staging"],
    update(t, r) { const w = U.hold(t, 0.2, 0.35, 0.8, 1); r.scale = -0.25 * (1 - E.back(Math.min(1, t / 0.3), 1.6)); r.top.root = 0.9 * w; r.top.rot = (0.5 + 0.4 * Math.sin(TAU * 3 * U.lag(t, 0.3))) * w; r.top.len = 0.35 * w; r.top.tip = 0.6 * w;
      r.eye.narrow = -0.35 * w; r.eye.glow = 0.35 * w; r.tilt = -0.06 * w; } });
  P.clip("wave", { tags: ["idle", "greet"], dur: 1600, weight: 0.8, cooldown: 14000, principles: ["anticipation", "follow-through", "arcs", "secondary-action", "appeal"],
    update(t, r) { const w = U.hold(t, 0.08, 0.22, 0.8, 1); r.sq = -0.06 * U.pulse(t, 0, 0.12); r.top.root = 0.9 * w; r.top.rot = (0.5 + 0.45 * Math.sin(TAU * 3 * U.lag(t, 0.2))) * w; r.top.len = 0.4 * w; r.top.tip = 0.6 * w;
      r.eye.narrow = -0.3 * w; r.eye.glow = 0.3 * w; r.tilt = -0.08 * w; } });
  P.clip("notice", { tags: ["notice"], dur: 1300, cooldown: 5000, principles: ["anticipation", "exaggeration", "timing", "staging", "appeal"],
    update(t, r, c) { const s = toward(c), fl = U.pulse(t, 0, 0.22), cu = U.hold(t, 0.28, 0.45, 0.85, 1);
      r.sq = -0.15 * fl; r.x = -4 * s * fl + 3 * s * cu; r.eye.narrow = 0.6 * fl - 0.35 * cu; r.eye.lid = 0.3 * fl; r.top.rot = 0.35 * U.decay(t, 2.5, 5); r.bottom.rot = -0.2 * U.decay(t, 2.5, 5);
      r.tilt = 0.14 * s * cu; r.eye.glow = 0.35 * cu; r.top.aim = 0.3 * cu; } });
  P.clip("dodge", { tags: ["dodge"], dur: 700, cooldown: 1500, principles: ["anticipation", "arcs", "squash-stretch", "timing"],
    update(t, r) { r.sq = -0.12 * U.pulse(t, 0, 0.18) + 0.1 * U.pulse(t, 0.15, 0.4) - 0.12 * U.pulse(t, 0.7, 0.9); r.y = -10 * (t > 0.15 && t < 0.75 ? U.arc((t - 0.15) / 0.6, 1) : 0); r.top.rot = 0.3 * U.decay(t, 2, 4); r.eye.narrow = 0.3 * U.pulse(t, 0, 0.5); } });
  P.clip("eager-lean", { tags: ["notice", "figure", "idle"], dur: 1700, weight: 0.7, cooldown: 12000, principles: ["anticipation", "follow-through", "exaggeration", "appeal", "timing"],
    when: c => c.focus.kind !== "none" && c.focus.d > 20,
    update(t, r, c) { const s = toward(c), k = U.keys(t, [[0, 0], [0.08, -0.06], [0.28, 0.28, "out"], [0.4, 0.13, "inOut"], [0.55, 0.19, "inOut"], [0.85, 0.17], [1, 0, "inOut"]]);
      r.tilt = s * k; r.x = s * 8 * k; r.eye.narrow = -0.3 * U.pulse(t, 0.2, 0.9); r.eye.glow = 0.35 * U.pulse(t, 0.2, 1); r.top.rot = -s * 0.25 * U.decay(U.lag(t, 0.3), 2, 4); } });
  P.clip("nod", { tags: ["read"], dur: 1100, cooldown: 7000, principles: ["timing", "follow-through", "appeal"],
    update(t, r) { r.tilt = 0.06 * Math.sin(TAU * 2 * t) * U.env(t, 0.15, 0.25); r.eye.lid = 0.2 * U.pulse(t, 0.2, 0.4); r.top.rot = -0.08 * Math.sin(TAU * 2 * t - 0.6) * U.env(t, 0.15, 0.25); } });
  P.clip("point", { tags: ["read", "figure", "idle"], dur: 1700, weight: 0.9, cooldown: 9000, principles: ["anticipation", "staging", "follow-through", "slow-in-out", "arcs"],
    when: c => c.focus.kind !== "none" && c.focus.d > 30,
    update(t, r, c) { const s = toward(c), pre = U.pulse(t, 0, 0.16), h = U.hold(t, 0.12, 0.32, 0.75, 0.95);
      r.x = -2 * s * pre + 3 * s * h; r.sq = -0.05 * pre; r.top.aim = h; r.top.len = 0.5 * h; r.top.tip = h; r.top.bend = 0.2 * U.decay(U.lag(t, 0.3), 1.5, 3);
      r.eye.narrow = 0.3 * h; r.eye.glow = 0.3 * h; r.tilt = 0.1 * s * h; } });
  P.clip("reach-out", { tags: ["figure", "read", "slider"], dur: 1500, weight: 0.7, cooldown: 10000, principles: ["anticipation", "follow-through", "secondary-action", "staging"],
    when: c => c.focus.kind !== "none" && c.focus.d > 40,
    update(t, r, c) { const s = toward(c), h = U.hold(t, 0.1, 0.35, 0.7, 0.95); r.reach.len = h; r.reach.width = 0.2 * h; r.disc.melt = 0.12 * h; r.eye.narrow = 0.35 * h; r.eye.glow = 0.4 * h; r.tilt = 0.08 * s * h; r.x = -2 * s * U.pulse(t, 0, 0.15); } });
  P.clip("swept", { tags: ["scroll"], dur: 1200, cooldown: 3000, principles: ["secondary-action", "follow-through", "timing"],
    update(t, r) { const h = U.hold(t, 0, 0.15, 0.6, 1); r.top.len = 0.4 * h; r.top.rot = 0.1 * Math.sin(TAU * 3 * t) * h; r.eye.narrow = 0.3 * h; r.eye.lid = 0.2 * h; r.sq = 0.06 * h; r.cores.y = 2 * h; } });
  P.clip("stirred", { tags: ["stirred"], layer: "over", dur: 900, cooldown: 3000, principles: ["secondary-action", "appeal", "timing"],
    update(t, r) { const h = U.pulse(t, 0, 1); r.eye.narrow = -0.2 * h; r.eye.glow = 0.25 * h; } });
  P.clip("embarrassed-spin", { tags: ["caught", "idle"], dur: 1150, weight: 0.3, cooldown: 30000, fadeIn: 60, principles: ["exaggeration", "anticipation", "follow-through", "timing", "appeal"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0, 0.08, 0.7, 1); r.eye.gaze = -h; r.eye.x = 0.95 * s * h; r.eye.glow = -0.2 * h; r.sq = -0.08 * U.pulse(t, 0, 0.14);
      r.turn = t < 1 ? s * TAU * E.inOut(U.lag(t, 0.12)) : 0; r.y = -6 * U.arc(U.lag(t, 0.12), 1); r.top.rot = 0.25 * U.decay(U.lag(t, 0.7), 2, 4); } });


  P.clip("boop", { tags: ["boop", "poke"], dur: 900, cooldown: 0, principles: ["anticipation", "squash-stretch", "exaggeration", "appeal"],
    cues: [[0.12, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.6, spread: 2.4, dir: -Math.PI / 2 })]],
    update(t, r) { const fl = U.pulse(t, 0, 0.2), ha = U.hold(t, 0.2, 0.35, 0.75, 1); r.eye.narrow = 0.7 * fl - 0.3 * ha; r.eye.lid = 0.4 * fl; r.eye.glow = 0.4 * ha; r.y = -6 * (t > 0.2 && t < 0.45 ? U.arc((t - 0.2) / 0.25, 1) : 0);
      r.top.rot = 0.35 * U.decay(t, 3, 5); r.bottom.rot = -0.2 * U.decay(t, 3, 5); r.eye.spin = 0.4 * U.decay(U.lag(t, 0.2), 1, 3); } });
  P.clip("squish-flinch", { tags: ["squish"], dur: 500, cooldown: 0, fadeIn: 40, principles: ["squash-stretch", "exaggeration", "timing"],
    update(t, r, c) { const h = U.hold(t, 0, 0.15, 0.8, 1), away = c.press ? -sgn(c.press.dx || 1) : 1; r.eye.narrow = 0.6 * h; r.eye.lid = 0.45 * h; r.eye.gaze = -0.7 * h; r.eye.x = 0.7 * away * h;
      r.top.rot = 0.3 * h * away; r.bottom.rot = -0.25 * h * away; r.eye.glow = -0.1 * h; } });
  P.clip("push-off", { tags: ["push-off"], loop: true, dur: 800, cooldown: 0, principles: ["exaggeration", "secondary-action", "overlapping", "timing", "follow-through"],
    cues: [[0.5, (c, api) => api.fx("drop", { n: 1, x: c.size.r * 0.9, y: -c.size.r * 0.8, dir: -0.6 })]],
    update(t, r) { const a = TAU * t; r.eye.narrow = 0.8; r.eye.glow = 0.6 + 0.15 * Math.sin(a * 2); r.eye.fire = 0.5;
      r.top.rot = 0.3 * Math.sin(a * 2); r.bottom.rot = -0.25 * Math.sin(a * 2 + 1); r.disc.rot = 0.06 * Math.sin(a * 3); r.orbit.rot = 0.05 * Math.sin(a * 3 + 1.2); r.lower.open = 0.12 * Math.sin(a * 2 + 0.5); r.cores.x = 1.5 * Math.sin(a * 4); } });
  P.clip("wriggle-free", { tags: ["wriggle-free"], dur: 1500, cooldown: 0, principles: ["anticipation", "exaggeration", "timing", "appeal", "follow-through"],
    update(t, r, c, i) { const back = U.hold(t, 0.25, 0.32, 0.5, 0.58), away = U.hold(t, 0.55, 0.65, 0.9, 1), s = i.side;
      r.sq = -0.2 * U.pulse(t, 0, 0.12) + 0.18 * U.pulse(t, 0.08, 0.25); r.eye.narrow = 0.7 * U.hold(t, 0, 0.1, 0.85, 1); r.eye.gaze = -(back + away); r.eye.x = -0.9 * s * back + 0.9 * s * away;
      r.eye.glow = 0.4 * U.hold(t, 0, 0.1, 0.5, 0.8); r.sq += -0.07 * U.pulse(t, 0.62, 0.72); r.top.rot = 0.3 * U.decay(U.lag(t, 0.1), 2, 4); r.eye.lidTilt = 0.6 * away * s; } });
  P.clip("relieved-pop", { tags: ["relief"], dur: 1000, cooldown: 0, principles: ["squash-stretch", "follow-through", "slow-in-out", "appeal"],
    update(t, r) { r.scale = 0.12 * U.decay(t, 1.2, 3); r.eye.narrow = -0.4 * U.pulse(t, 0, 0.8); r.eye.glow = 0.4 * U.pulse(t, 0, 0.9); r.eye.lid = 0.85 * U.pulse(t, 0.7, 0.95); r.top.rot = 0.15 * U.decay(t, 2, 4); } });
  P.clip("pop", { tags: ["pop"], dur: 700, cooldown: 0, principles: ["squash-stretch", "follow-through", "timing"],
    update(t, r) { r.eye.narrow = -0.3 * U.pulse(t, 0, 0.6); r.eye.lid = U.pulse(t, 0.5, 0.7); r.eye.glow = 0.2 * U.pulse(t, 0, 1); } });


  P.clip("dangle", { tags: ["grab"], loop: true, dur: 900, cooldown: 0, principles: ["secondary-action", "overlapping", "follow-through", "appeal"],
    update(t, r) { const a = TAU * t; r.eye.narrow = -0.4; r.eye.glow = 0.3; r.bottom.rot = 0.35 * Math.sin(a * 2); r.top.rot = 0.2 * Math.sin(a + 1); r.lower.open = 0.1 * Math.sin(a + 0.4); r.bottom.len = 0.15 * Math.sin(a * 2 + 1.5); } });
  P.clip("tumble", { tags: ["throw"], dur: 1200, cooldown: 0, principles: ["exaggeration", "secondary-action", "overlapping", "timing"],
    update(t, r) { const e = U.env(t, 0.05, 0.3); r.eye.narrow = -0.5 * U.pulse(t, 0, 0.4) + 0.4 * U.hold(t, 0.35, 0.5, 0.8, 1); r.eye.lid = 0.3 * U.pulse(t, 0.4, 1); r.eye.fire = 0.4 * e;
      r.top.rot = 0.5 * Math.sin(TAU * 4 * t) * e; r.bottom.rot = -0.45 * Math.sin(TAU * 4 * t + 1.3) * e; r.spread = 0.15 * e; } });
  P.clip("wall-splat", { tags: ["impact"], layer: "over", dur: 650, cooldown: 0, fadeIn: 20, principles: ["squash-stretch", "exaggeration", "timing", "follow-through"],
    update(t, r) { const p = U.pulse(t, 0, 0.5); r.eye.lid = 0.7 * p; r.eye.glow = 0.8 * U.decay(t, 0.5, 3) + 0.4 * p; r.eye.narrow = 0.5 * p; r.spread = 0.2 * p; r.eye.fire = 0.6 * p; } });
  P.clip("guilty-freeze", { tags: ["bump"], dur: 2000, cooldown: 3000, principles: ["timing", "staging", "appeal", "slow-in-out"],
    update(t, r, c, i) { const fr = U.hold(t, 0, 0.05, 0.35, 0.45), re = U.hold(t, 0.35, 0.5, 0.85, 1), s = c.impact.side === "left" ? -1 : c.impact.side === "right" ? 1 : i.side;
      r.eye.gaze = -fr - re; r.eye.x = 0.8 * s * U.pulse(t, 0, 0.2) - 0.7 * s * re; r.eye.glow = -0.3 * fr; r.eye.narrow = 0.2 * fr; r.top.rot = 0.3 * re; r.x = -6 * s * re; r.eye.x += 0.4 * Math.sin(TAU * 3 * t) * re; } });
  P.clip("cling", { tags: ["cling"], dur: 700, cooldown: 0, principles: ["squash-stretch", "staging", "exaggeration"],
    update(t, r, c) { const h = U.hold(t, 0, 0.1, 0.9, 1), w = c.body.wall === "left" ? -1 : 1; r.eye.lid = 0.5 * h; r.eye.narrow = 0.4 * h; r.top.rot = 0.6 * w * h; r.bottom.rot = -0.5 * w * h; r.eye.glow = 0.2 * h; } });
  P.clip("slide-down", { tags: ["slide"], loop: true, dur: 600, cooldown: 0, principles: ["secondary-action", "timing", "appeal"],
    update(t, r) { const a = TAU * t; r.eye.gaze = -0.6; r.eye.y = 0.8; r.eye.lidTilt = 0.4; r.top.rot = 0.25 * Math.sin(a * 3); r.bottom.rot = -0.25 * Math.sin(a * 3 + 1); r.disc.rot = 0.04 * Math.sin(a * 2); } });
  P.clip("land-squash", { tags: ["land"], layer: "over", dur: 600, cooldown: 0, fadeIn: 20, principles: ["squash-stretch", "follow-through", "timing", "overlapping"],
    update(t, r) { r.bottom.len = -0.3 * U.pulse(t, 0, 0.4); r.lower.open = 0.25 * U.decay(U.lag(t, 0.05), 1.5, 3); r.eye.lid = 0.3 * U.pulse(t, 0, 0.3); r.cores.y = 3 * U.decay(U.lag(t, 0.08), 1.5, 3); } });
  P.clip("dizzy", { tags: ["dizzy"], dur: 1700, cooldown: 0, principles: ["exaggeration", "secondary-action", "timing", "appeal"],
    update(t, r) { const h = U.hold(t, 0, 0.1, 0.85, 1); r.eye.spin = t < 1 ? 2 * TAU * E.inOut(t) : 0; r.rot = 0.18 * Math.sin(TAU * 2.5 * t) * h; r.eye.lid = 0.3 * h; r.eye.glow = -0.2 * h; r.eye.fire = 0.2 * h; r.top.rot = 0.35 * h; r.top.len = -0.2 * h; } });
  P.clip("recover", { tags: ["recover"], dur: 820, cooldown: 0, principles: ["anticipation", "squash-stretch", "follow-through", "timing"],
    update(t, r) { r.sq = -0.14 * U.pulse(t, 0, 0.2) + 0.16 * U.pulse(t, 0.15, 0.4); r.rot = 0.22 * U.decay(U.lag(t, 0.35), 3, 4); r.top.len = 0.3 * U.pulse(t, 0.2, 0.6); r.eye.narrow = -0.4 * U.pulse(t, 0.2, 1); r.eye.glow = 0.35 * U.pulse(t, 0.25, 1); } });


  P.clip("push-slider", { tags: ["slider"], loop: true, dur: 700, cooldown: 0, principles: ["staging", "secondary-action", "exaggeration", "timing"],
    update(t, r, c) { const d = c.slider ? c.slider.dir : 1, a = TAU * t; r.tilt = 0.16 * d; r.top.aim = 0.9; r.top.len = 0.45; r.top.tip = 0.5 + 0.2 * Math.sin(a); r.eye.narrow = 0.4; r.eye.fire = 0.25;
      r.bottom.rot = 0.3 * Math.sin(a * 2); r.x = 2 * d * Math.max(0, Math.sin(a)); r.sq = -0.04 * Math.max(0, Math.sin(a)); } });
  P.clip("proud-bounce", { tags: ["slider-done", "happy"], dur: 1300, cooldown: 0, principles: ["squash-stretch", "anticipation", "appeal", "timing", "exaggeration"],
    cues: [[0.18, (c, api) => api.fx("spark", { n: 4, y: -c.size.r, dir: -Math.PI / 2, spread: 2 })]],
    update(t, r) { const b1 = t < 0.42 ? U.arc(t / 0.42, 1) : 0, b2 = t > 0.45 && t < 0.85 ? U.arc((t - 0.45) / 0.4, 1) : 0, l1 = U.pulse(t, 0.38, 0.5), l2 = U.pulse(t, 0.82, 0.95);
      r.y = -9 * b1 - 6 * b2; r.sq = 0.1 * U.pulse(t, 0, 0.12) - 0.14 * (l1 + l2) + 0.06 * U.pulse(t, 0.45, 0.55); r.eye.glow = 0.6 * U.pulse(t, 0, 1); r.eye.narrow = -0.35 * U.pulse(t, 0, 1);
      r.top.len = 0.3 * U.pulse(t, 0, 1); r.top.tip = 0.4 * U.pulse(t, 0, 1); } });
  P.clip("inspect", { tags: ["figure"], dur: 2400, cooldown: 0, principles: ["anticipation", "staging", "follow-through", "exaggeration", "appeal"],
    update(t, r, c) { const s = toward(c), k = U.keys(t, [[0, 0], [0.1, -0.05], [0.3, 0.26, "out"], [0.42, 0.15, "inOut"], [0.55, 0.19, "inOut"], [0.85, 0.17], [1, 0, "inOut"]]), h = U.hold(t, 0.2, 0.35, 0.8, 0.95);
      r.tilt = s * k; r.top.aim = 0.8 * h; r.top.tip = 0.6 * h; r.top.len = 0.3 * h; r.eye.narrow = 0.3 * U.pulse(t, 0.1, 0.4) - 0.3 * U.pulse(t, 0.4, 0.9); r.eye.glow = 0.4 * h; } });
  const morph = (name, form, w) => P.clip(name, { tags: ["morph", "formation"], dur: 2600, weight: w, cooldown: 4000, form, principles: ["staging", "follow-through", "overlapping", "slow-in-out", "appeal"],
    update(t, r) { const h = U.hold(t, 0.04, 0.36, 0.7, 0.98); r.morph = h; r.eye.glow = 0.3 * h; } });
  morph("morph-cloud", "cloud", 0.6); morph("morph-bump", "bump", 1); morph("morph-gabor", "gabor", 1.2); morph("morph-bar", "bar", 0.8);


  P.clip("fall-asleep", { tags: ["sleep"], dur: 1800, cooldown: 0, principles: ["slow-in-out", "timing", "anticipation", "appeal"],
    update(t, r) { const y = U.pulse(t, 0, 0.45), sl = E.inOut(U.lag(t, 0.35)); r.sq = 0.12 * y - 0.06 * sl * (t < 1 ? 1 : 0); r.lower.open = 0.35 * y; r.eye.lid = 0.9 * sl * (t < 1 ? 1 : 0); r.eye.glow = -0.4 * sl * (t < 1 ? 1 : 0); r.top.rot = 0.25 * sl * (t < 1 ? 1 : 0); } });
  P.clip("wake", { tags: ["wake"], dur: 1300, cooldown: 0, principles: ["anticipation", "squash-stretch", "timing", "exaggeration"],
    update(t, r) { r.eye.lid = 0.9 * (1 - E.out(Math.min(1, t / 0.15))) * (t < 0.15 ? 1 : 0); r.eye.narrow = -0.4 * U.pulse(t, 0.1, 0.8); r.eye.glow = 0.5 * U.decay(U.lag(t, 0.1), 0.5, 3) + 0.2 * U.pulse(t, 0.1, 0.9);
      r.y = -8 * (t > 0.15 && t < 0.55 ? U.arc((t - 0.15) / 0.4, 1) : 0); r.sq = -0.1 * U.pulse(t, 0.05, 0.16) + 0.1 * U.pulse(t, 0.14, 0.3) - 0.1 * U.pulse(t, 0.52, 0.64); r.top.rot = 0.3 * U.decay(U.lag(t, 0.12), 2.5, 4); } });
  P.clip("yawn-droop", { tags: ["bored"], dur: 2600, cooldown: 15000, principles: ["slow-in-out", "timing", "appeal", "exaggeration"],
    update(t, r) { const y = U.hold(t, 0.15, 0.35, 0.5, 0.7), d = U.hold(t, 0.1, 0.3, 0.8, 1); r.eye.droop = 0.6 * d; r.eye.glow = -0.3 * d; r.lower.open = 0.5 * y; r.sq = 0.1 * y; r.eye.lid = 0.6 * y + 0.9 * U.pulse(t, 0.78, 0.92); r.top.rot = 0.3 * d; } });
})();
} catch (e) { console.warn("companion pack core", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("curiosity");


(function packCuriosity() {
  const P = typeof GSPet === "object" ? GSPet : null;
  if (!P) return;
  const U = P.util, TAU = Math.PI * 2;
  const glance = [[0, 0], [0.12, 0.85], [0.3, 0.85], [0.4, -0.35], [0.58, 1], [0.76, 1], [1, 0]];
  const scan = [[0, 0], [0.14, -0.65], [0.53, 0.7, "linear"], [0.62, -0.6], [0.84, 0.3, "linear"], [1, 0]];


  P.clip("cx-double-take", { tags: ["idle", "notice"], dur: 1400, cooldown: 10000,
    principles: ["pose-to-pose", "overlapping", "appeal"],
    update(t, r, c, i) {
      const h = U.env(t, 0.08, 0.18);
      r.eye.gaze = -h; r.eye.x = i.side * U.keys(t, glance);
      r.eye.narrow = -0.25 * U.pulse(t, 0.48, 0.9);
      r.tilt = 0.12 * i.side * U.hold(t, 0.17, 0.32, 0.7, 1);
      r.top.bend = 0.2 * i.side * U.pulse(t, 0.35, 1);
    } });

  P.clip("cx-line-scan", { tags: ["read"], layer: "eye", calm: true, dur: 2400, cooldown: 6000,
    principles: ["pose-to-pose", "staging", "timing"],
    update(t, r, c) {
      const h = U.env(t, 0.1, 0.15);
      r.eye.gaze = -h; r.eye.x = U.keys(t, scan);
      r.eye.y = 0.22 * U.hold(t, 0.5, 0.62, 0.84, 1);
      r.eye.narrow = 0.25 * h;
      r.eye.lid = 0.65 * U.pulse(t, 0.54, 0.62);
    } });

  P.clip("cx-paragraph-nod", { tags: ["read", "arrive"], layer: "over", dur: 1350, cooldown: 9000,
    principles: ["overlapping", "arcs", "secondary-action"],
    update(t, r, c, i) {
      r.eye.y = 0.4 * U.pulse(t, 0, 0.48);
      r.y = 3 * U.pulse(t, 0.13, 0.7); r.tilt = 0.07 * i.side * U.pulse(t, 0.13, 0.7);
      r.top.rot = 0.18 * i.side * U.decay(U.lag(t, 0.35), 2, 4);
      r.eye.glow = 0.2 * U.pulse(t, 0.35, 1);
    } });

  P.clip("cx-skeptical-peek", { tags: ["idle", "figure"], layer: "eye", calm: true, dur: 1850, cooldown: 16000,
    principles: ["staging", "slow-in-out", "appeal"],
    update(t, r, c, i) {
      const h = U.hold(t, 0, 0.18, 0.7, 1);
      r.eye.x = 0.55 * i.side * h; r.eye.gaze = -h;
      r.eye.narrow = 0.55 * h; r.eye.lidTilt = -0.4 * i.side * U.hold(t, 0.12, 0.32, 0.7, 1);
      r.eye.glow = 0.3 * U.pulse(t, 0.63, 1);
    } });

  P.clip("cx-slow-blink", { tags: ["blink"], layer: "eye", calm: true, dur: 950, cooldown: 6000,
    principles: ["timing", "slow-in-out", "appeal"],
    update(t, r) {
      r.eye.lid = U.hold(t, 0, 0.38, 0.56, 1);
      r.eye.glow = 0.18 * U.pulse(t, 0.6, 1);
    } });

  P.clip("cx-sleepy-catch", { tags: ["bored"], layer: "eye", calm: true, dur: 2700, cooldown: 15000,
    principles: ["timing", "exaggeration", "secondary-action"],
    update(t, r) {
      r.eye.droop = 0.65 * U.hold(t, 0, 0.35, 0.6, 0.8);
      r.eye.lid = 0.8 * U.hold(t, 0.15, 0.45, 0.6, 0.78);
      r.eye.narrow = -0.5 * U.pulse(t, 0.72, 0.91);
      r.eye.glow = 0.3 * U.pulse(t, 0.73, 1);
    } });

  P.clip("cx-warm-greet", { tags: ["greet", "wake"], dur: 1800, cooldown: 12000,
    principles: ["appeal", "overlapping", "arcs"],
    update(t, r, c, i) {
      r.eye.narrow = -0.4 * U.pulse(t, 0, 0.85); r.eye.glow = 0.5 * U.pulse(t, 0.02, 1);
      r.tilt = 0.12 * i.side * U.pulse(t, 0.12, 0.9);
      r.top.root = -0.25 * i.side * U.hold(t, 0.22, 0.38, 0.72, 1);
      r.top.rot = 0.3 * i.side * U.env(t, 0.3, 0.25) * U.wave(t, 3, 0);
      r.bottom.bend = 0.12 * i.side * U.pulse(t, 0.4, 1);
    } });

  P.clip("cx-pointer-measure", { tags: ["notice"], dur: 1700, cooldown: 14000,
    when: c => !c.touch && c.pointer.x >= 0,
    principles: ["staging", "overlapping", "secondary-action"],
    update(t, r, c) {
      const h = U.hold(t, 0, 0.16, 0.65, 1), p = U.hold(t, 0.3, 0.46, 0.65, 1);
      const dx = U.clamp(c.pointer.x - c.body.x, -90, 90), dy = U.clamp(c.pointer.y - c.body.y, -70, 70);
      r.eye.gaze = -h; r.eye.x = dx / 110 * h; r.eye.y = dy / 110 * h;
      r.eye.narrow = 0.3 * h; r.aimX = dx * h; r.aimY = dy * h;
      r.top.aim = 0.7 * p; r.top.tip = 0.35 * p;
    } });

  P.clip("cx-scroll-brake", { tags: ["scroll"], dur: 1150, cooldown: 7000,
    principles: ["anticipation", "overlapping", "follow-through", "exaggeration"],
    update(t, r, c, i) {
      const s = c.scroll.vy < 0 ? -1 : 1;
      r.eye.y = -0.7 * s * U.pulse(t, 0, 0.5); r.eye.narrow = -0.45 * U.pulse(t, 0, 0.3);
      r.y = -5 * s * U.pulse(t, 0.12, 0.65); r.sq = -0.13 * U.pulse(t, 0.35, 0.75);
      r.top.rot = 0.25 * i.side * U.decay(U.lag(t, 0.45), 2, 3);
    } });

  P.clip("cx-scroll-follow", { tags: ["scroll", "read"], layer: "eye", calm: true, dur: 1300, cooldown: 8000,
    principles: ["staging", "arcs", "slow-in-out"],
    update(t, r, c, i) {
      const h = U.env(t, 0.12, 0.18), s = c.scroll.vy < 0 ? -1 : 1;
      r.eye.gaze = -h; r.eye.y = 0.7 * s * U.wave(t, 1, 0) * h;
      r.eye.x = 0.25 * i.side * U.pulse(t, 0.1, 0.9); r.eye.narrow = 0.2 * h;
    } });

  P.clip("cx-finger-ripple", { tags: ["stirred"], dur: 1200, cooldown: 8000,
    principles: ["overlapping", "follow-through", "appeal"],
    update(t, r, c, i) {
      r.eye.narrow = -0.35 * U.pulse(t, 0, 0.35);
      r.orbit.spin = 0.25 * U.decay(U.lag(t, 0.12), 2, 3);
      r.band.spin = -0.2 * U.decay(U.lag(t, 0.25), 2, 3);
      r.top.bend = 0.35 * i.side * U.decay(U.lag(t, 0.38), 2, 3);
      r.eye.glow = 0.3 * U.pulse(t, 0.45, 1);
    } });

  P.clip("cx-tap-echo", { tags: ["boop"], layer: "eye", calm: true, dur: 850, cooldown: 5000,
    principles: ["timing", "exaggeration", "appeal"],
    update(t, r) {
      r.eye.lid = 0.9 * U.pulse(t, 0, 0.22) + 0.65 * U.pulse(t, 0.34, 0.55);
      r.eye.narrow = -0.45 * U.pulse(t, 0.57, 1); r.eye.glow = 0.4 * U.pulse(t, 0.55, 1);
    } });

  P.clip("cx-squish-peek", { tags: ["squish"], layer: "eye", calm: true, dur: 950, cooldown: 4000,
    principles: ["staging", "squash-stretch", "appeal"],
    update(t, r, c, i) {
      const h = U.env(t, 0.12, 0.2), dx = c.press ? c.press.dx : i.side;
      r.eye.lid = 0.55 * h; r.eye.x = -0.6 * dx * h; r.eye.gaze = -h;
      r.eye.lidTilt = 0.3 * dx * h; r.eye.glow = 0.2 * U.pulse(t, 0.4, 1);
    } });

  P.clip("cx-patient-push", { tags: ["push-off"], layer: "eye", calm: true, dur: 1500, loop: true, cooldown: 6000,
    when: c => !!c.press && c.press.phase === "push",
    principles: ["timing", "staging", "secondary-action"],
    update(t, r, c, i) {
      const h = U.env(t, 0.15, 0.15);
      r.eye.narrow = 0.55 * h; r.eye.lidTilt = 0.25 * i.side * h;
      r.eye.x = -0.4 * (c.press ? c.press.dx : i.side) * h;
      r.eye.glow = 0.18 * h * (1 + 0.3 * U.wave(t, 2, 0));
    } });

  P.clip("cx-relief-sigh", { tags: ["relief", "pop"], dur: 1600, cooldown: 7000,
    principles: ["squash-stretch", "overlapping", "slow-in-out"],
    update(t, r) {
      r.eye.lid = 0.7 * U.pulse(t, 0, 0.65); r.eye.glow = 0.25 * U.pulse(t, 0.5, 1);
      r.sq = -0.11 * U.pulse(t, 0.16, 0.85); r.top.len = -0.18 * U.pulse(t, 0.3, 1);
      r.bottom.len = -0.1 * U.pulse(t, 0.4, 1);
    } });

  P.clip("cx-pocket-pride", { tags: ["idle", "slider-done"], dur: 1800, cooldown: 17000,
    principles: ["anticipation", "exaggeration", "overlapping", "appeal"],
    update(t, r, c, i) {
      r.eye.glow = 0.5 * U.hold(t, 0, 0.2, 0.65, 1); r.eye.narrow = -0.3 * U.pulse(t, 0, 0.8);
      r.sq = -0.08 * U.pulse(t, 0.06, 0.25) + 0.13 * U.pulse(t, 0.27, 0.85);
      r.tilt = 0.08 * i.side * U.pulse(t, 0.22, 1); r.top.len = 0.3 * U.pulse(t, 0.32, 1);
    } });

  P.clip("cx-shy-hide", { tags: ["idle", "notice"], dur: 2000, cooldown: 18000,
    principles: ["staging", "overlapping", "appeal"],
    update(t, r, c, i) {
      r.eye.x = -0.6 * i.side * U.hold(t, 0, 0.14, 0.62, 1);
      r.eye.lid = 0.45 * U.hold(t, 0.08, 0.24, 0.6, 0.9);
      r.turn = -0.25 * i.side * U.hold(t, 0.18, 0.38, 0.6, 1);
      r.top.bend = -0.25 * i.side * U.pulse(t, 0.35, 1);
      r.eye.glow = 0.3 * U.pulse(t, 0.68, 1);
    } });

  P.clip("cx-almost-sneeze", { tags: ["idle"], dur: 2100, cooldown: 24000,
    principles: ["anticipation", "timing", "squash-stretch", "follow-through"],
    update(t, r, c, i) {
      r.eye.narrow = 0.65 * U.hold(t, 0, 0.3, 0.55, 0.7) - 0.4 * U.pulse(t, 0.68, 0.9);
      r.sq = 0.15 * U.pulse(t, 0.15, 0.65) - 0.16 * U.pulse(t, 0.65, 0.8);
      r.disc.drop = 0.18 * U.pulse(t, 0.2, 0.65);
      r.top.bend = 0.3 * i.side * U.decay(U.lag(t, 0.7), 2, 3);
    } });

  P.clip("cx-orbit-slip", { tags: ["idle", "bored"], dur: 2400, cooldown: 26000,
    principles: ["solid-drawing", "arcs", "overlapping", "follow-through"],
    update(t, r, c, i) {
      const h = U.hold(t, 0.18, 0.38, 0.58, 0.9), roll = U.pulse(t, 0.32, 0.83);
      r.eye.x = 0.65 * i.side * U.pulse(t, 0, 0.72);
      r.orbit.spin = -1.06 * h; r.orbit.x = 15 * i.side * roll;
      r.orbit.y = 5 * roll; r.orbit.rot = 15 / (45 * c.size.unit) * i.side * roll;
      r.top.bend = 0.25 * i.side * U.decay(U.lag(t, 0.65), 2, 4);
    } });

  P.clip("cx-tiny-trip", { tags: ["idle", "bump"], dur: 1400, cooldown: 16000,
    principles: ["anticipation", "arcs", "squash-stretch", "follow-through"],
    update(t, r, c, i) {
      const hop = U.pulse(t, 0.24, 0.63);
      r.eye.x = 0.6 * i.side * U.pulse(t, 0, 0.6);
      r.x = -2 * i.side * U.pulse(t, 0.1, 0.24) + 7 * i.side * hop;
      r.y = -6 * hop; r.rot = 0.18 * i.side * hop;
      r.sq = -0.12 * U.pulse(t, 0.1, 0.25) - 0.15 * U.pulse(t, 0.62, 0.8);
      r.top.rot = 0.3 * i.side * U.decay(U.lag(t, 0.64), 2, 3);
    } });

  P.clip("cx-pole-tangle", { tags: ["bored", "idle"], dur: 2200, cooldown: 22000,
    principles: ["overlapping", "staging", "follow-through", "appeal"],
    update(t, r, c, i) {
      r.eye.y = -0.65 * U.pulse(t, 0, 0.65); r.eye.narrow = 0.3 * U.pulse(t, 0.2, 0.7);
      r.top.root = 0.5 * i.side * U.hold(t, 0.15, 0.4, 0.58, 0.85);
      r.top.bend = -0.6 * i.side * U.pulse(t, 0.3, 0.8);
      r.bottom.rot = -0.22 * i.side * U.pulse(t, 0.4, 0.85);
      r.top.rot = 0.25 * i.side * U.decay(U.lag(t, 0.72), 3, 3);
    } });

  P.clip("cx-drop-thought", { tags: ["idle", "figure"], dur: 2300, cooldown: 21000,
    principles: ["squash-stretch", "overlapping", "slow-in-out"],
    update(t, r) {
      r.eye.y = -0.4 * U.pulse(t, 0, 0.7); r.eye.narrow = 0.35 * U.pulse(t, 0.05, 0.7);
      r.disc.drop = 0.55 * U.hold(t, 0.2, 0.4, 0.62, 1);
      r.orbit.melt = 0.65 * U.pulse(t, 0.3, 1); r.top.tip = 0.5 * U.pulse(t, 0.4, 0.9);
      r.eye.glow = 0.4 * U.pulse(t, 0.62, 1);
    } });

  P.clip("cx-depth-swivel", { tags: ["idle", "stirred"], dur: 1800, cooldown: 18000,
    principles: ["solid-drawing", "overlapping", "follow-through"],
    update(t, r, c, i) {
      r.eye.x = 0.7 * i.side * U.pulse(t, 0, 0.6);
      r.turn = 0.7 * i.side * U.pulse(t, 0.16, 0.88);
      r.orbit.spin = -0.25 * U.pulse(t, 0.3, 1);
      r.top.rot = 0.2 * i.side * U.decay(U.lag(t, 0.62), 2, 4);
    } });


  P.clip("cx-cloud-daydream", { tags: ["morph", "bored"], form: "cloud", dur: 3200, cooldown: 26000,
    principles: ["slow-in-out", "overlapping", "appeal"],
    update(t, r, c, i) {
      r.eye.droop = 0.3 * U.pulse(t, 0, 0.35);
      r.morph = U.hold(t, 0.18, 0.4, 0.65, 0.94);
      r.tilt = 0.08 * i.side * U.pulse(t, 0.1, 1);
      r.eye.glow = 0.25 * U.pulse(t, 0.78, 1);
    } });

  P.clip("cx-bump-mountain", { tags: ["morph"], form: "bump", dur: 2700, cooldown: 22000,
    principles: ["anticipation", "squash-stretch", "overlapping"],
    update(t, r) {
      r.eye.y = -0.5 * U.pulse(t, 0, 0.36);
      r.sq = -0.14 * U.pulse(t, 0.1, 0.3) + 0.12 * U.pulse(t, 0.74, 1);
      r.morph = U.hold(t, 0.24, 0.45, 0.62, 0.9);
      r.top.len = 0.2 * U.pulse(t, 0.8, 1);
    } });

  P.clip("cx-gabor-wiggle", { tags: ["morph"], form: "gabor", dur: 3000, cooldown: 23000,
    principles: ["anticipation", "overlapping", "follow-through"],
    update(t, r, c, i) {
      r.eye.x = -0.5 * i.side * U.pulse(t, 0, 0.3);
      r.morph = U.hold(t, 0.2, 0.42, 0.66, 0.9);
      r.orbit.spin = 0.25 * U.decay(U.lag(t, 0.77), 2, 3);
      r.top.bend = 0.2 * i.side * U.decay(U.lag(t, 0.84), 2, 3);
    } });

  P.clip("cx-bar-balance", { tags: ["morph"], form: "bar", dur: 2800, cooldown: 22000,
    principles: ["staging", "overlapping", "squash-stretch"],
    update(t, r, c, i) {
      r.eye.narrow = 0.4 * U.pulse(t, 0, 0.35);
      r.top.root = 0.4 * i.side * U.pulse(t, 0.1, 0.4);
      r.morph = U.hold(t, 0.25, 0.44, 0.65, 0.92);
      r.sq = -0.1 * U.pulse(t, 0.83, 1);
    } });

  P.clip("cx-ring-rehearsal", { tags: ["morph"], form: "ring", dur: 2900, cooldown: 24000,
    principles: ["solid-drawing", "anticipation", "overlapping"],
    update(t, r) {
      r.eye.narrow = -0.3 * U.pulse(t, 0, 0.28);
      r.orbit.spin = -0.75 * U.pulse(t, 0.08, 0.48);
      r.morph = U.hold(t, 0.27, 0.46, 0.66, 0.93);
      r.eye.glow = 0.35 * U.pulse(t, 0.8, 1);
    } });

  P.clip("cx-heart-offer", { tags: ["morph"], form: "heart", dur: 3100, cooldown: 30000,
    principles: ["appeal", "staging", "overlapping"],
    update(t, r, c, i) {
      r.eye.glow = 0.45 * U.pulse(t, 0, 0.4); r.eye.narrow = -0.35 * U.pulse(t, 0, 0.35);
      r.tilt = 0.1 * i.side * U.pulse(t, 0.12, 0.42);
      r.morph = U.hold(t, 0.28, 0.48, 0.68, 0.94);
      r.eye.lid = 0.65 * U.pulse(t, 0.88, 1);
    } });

  P.clip("cx-slider-watch", { tags: ["slider"], dur: 1800, loop: true, cooldown: 7000,
    when: c => c.state === "assist" && !!c.slider && c.slider.active,
    principles: ["staging", "overlapping", "secondary-action"],
    update(t, r, c, i) {
      const h = U.env(t, 0.15, 0.2), p = U.hold(t, 0.22, 0.4, 0.65, 1);
      const dx = c.slider ? U.clamp(c.slider.x - c.body.x, -60, 60) : 45 * i.side;
      const dy = c.slider ? U.clamp(c.slider.y - c.body.y, -55, 55) : 0;
      r.eye.gaze = -h; r.eye.x = dx / 90 * h; r.eye.y = dy / 90 * h; r.eye.narrow = 0.35 * h;
      r.aimX = dx * h; r.aimY = dy * h; r.top.aim = 0.5 * p; r.reach.len = 0.25 * p;
    } });

  P.clip("cx-slider-bow", { tags: ["slider-done"], dur: 1500, cooldown: 9000,
    principles: ["overlapping", "arcs", "follow-through", "appeal"],
    update(t, r, c, i) {
      r.eye.lid = 0.7 * U.pulse(t, 0, 0.55);
      r.tilt = 0.18 * i.side * U.pulse(t, 0.15, 0.85); r.y = 3 * U.pulse(t, 0.15, 0.85);
      r.top.rot = -0.25 * i.side * U.decay(U.lag(t, 0.4), 2, 4);
      r.eye.glow = 0.35 * U.pulse(t, 0.65, 1);
    } });

  P.clip("cx-landing-check", { tags: ["land", "impact"], layer: "over", dur: 1100, cooldown: 6000,
    principles: ["squash-stretch", "timing", "overlapping", "follow-through"],
    update(t, r, c, i) {
      r.eye.lid = 0.8 * U.pulse(t, 0, 0.24); r.sq = -0.17 * U.pulse(t, 0.05, 0.36);
      r.eye.x = 0.55 * i.side * U.pulse(t, 0.32, 0.9);
      r.top.bend = 0.35 * i.side * U.decay(U.lag(t, 0.18), 2, 3);
      r.eye.glow = 0.2 * U.pulse(t, 0.7, 1);
    } });

  P.clip("cx-theme-inspect", { tags: ["theme"], layer: "eye", calm: true, dur: 1900, cooldown: 8000,
    principles: ["staging", "timing", "slow-in-out"],
    update(t, r, c, i) {
      const h = U.hold(t, 0, 0.2, 0.6, 1);
      r.eye.gaze = -h; r.eye.x = 0.5 * i.side * U.wave(t, 1, 0) * h;
      r.eye.size = (c.theme === "dark" ? 0.16 : -0.12) * h;
      r.eye.narrow = 0.35 * U.pulse(t, 0.15, 0.65); r.eye.glow = 0.35 * U.pulse(t, 0.6, 1);
    } });

  P.clip("cx-phone-beacon", { tags: ["greet", "wake"], layer: "eye", calm: true, dur: 1450, cooldown: 10000,
    when: c => c.small || c.touch,
    principles: ["exaggeration", "timing", "appeal"],
    update(t, r) {
      r.eye.narrow = -0.55 * U.hold(t, 0, 0.18, 0.55, 1);
      r.eye.size = 0.15 * U.pulse(t, 0.05, 0.8); r.eye.glow = 0.6 * U.pulse(t, 0.1, 1);
      r.eye.lid = 0.65 * U.pulse(t, 0.65, 0.88);
    } });

  P.clip("cx-phone-wink", { tags: ["boop", "blink"], layer: "eye", calm: true, dur: 1050, cooldown: 6000,
    when: c => c.small || c.touch,
    principles: ["timing", "staging", "appeal"],
    update(t, r, c, i) {
      r.eye.lid = U.hold(t, 0, 0.2, 0.35, 0.65);
      r.eye.lidTilt = 0.35 * i.side * U.pulse(t, 0.08, 0.7);
      r.eye.glow = 0.45 * U.pulse(t, 0.55, 1); r.eye.narrow = -0.3 * U.pulse(t, 0.6, 1);
    } });

  P.clip("cx-phone-long-look", { tags: ["squish", "read"], layer: "eye", calm: true, dur: 1700, cooldown: 8000,
    when: c => c.small || c.touch,
    principles: ["staging", "overlapping", "slow-in-out"],
    update(t, r, c, i) {
      const h = U.hold(t, 0, 0.17, 0.65, 1);
      const dy = c.press ? c.press.dy : c.read ? U.clamp((c.read.y - c.body.y) / 100, -1, 1) : -0.5;
      r.eye.gaze = -h; r.eye.y = 0.65 * dy * h; r.eye.x = 0.25 * i.side * h;
      r.eye.narrow = 0.3 * h; r.eye.glow = 0.3 * U.hold(t, 0.3, 0.5, 0.65, 1);
    } });
})();
} catch (e) { console.warn("companion pack curiosity", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("fig_a");


(function packFigA() {
  const P = typeof GSPet === "object" ? GSPet : null; if (!P) return;
  const E = P.ease, U = P.util, TAU = Math.PI * 2, cl = U.clamp, sm = U.smooth, lerp = U.lerp;
  const sgn = v => v < 0 ? -1 : 1;
  const air = (t, a, b, h) => t > a && t < b ? U.arc((t - a) / (b - a), h) : 0;
  const ramp = (u, a, b) => sm(cl((u - a) / (b - a), 0, 1));
  const fr = x => x - Math.floor(x);
  const HIDE = 0.004;
  const vary = s => [fr(s * 7.13 + 0.11), fr(s * 13.7 + 0.37), fr(s * 3.31 + 0.71)];



  const hx = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
  const VARS = { phi: ["--phi", "#6A4BB0", "#A58BE6", "in"], phineg: ["--phineg", "#AD3C79", "#D978A8", "out"], qout: ["--qout", "#C2334D", "#EE6A80", "core0"],
    qin: ["--qin", "#5F768E", "#8FA3B8", "ink"], cs: ["--cs", "#2456B8", "#6C9CF5", "ink"], cy: ["--cy", "#76849E", "#A9B4C8", "ink"], truth: ["--truth", "#111A24", "#E5EAF0", "ink"],
    splat: ["--m-splat", "#B3A3D9", "#6E5F9E", "core1"], gs: ["--m-gs", "#6236B4", "#AE92F2", "core0"], ink2: ["--ink-2", "#465263", "#AEB8C4", "ink"],
    zonal: ["--zonal", "#B5BEC9", "#4A5565", "ink"], axis: ["--axis", "#B5BEC9", "#3B4757", "ink"], cold: ["--cold", "#4C8A58", "#7DC08A", "in"],
    amp: ["--amp", "#A66F00", "#E2B13C", "core2"], ok: ["--ok", "#2F8F5B", "#5CC98C", "in"], pos: ["--pos", "#3F6FA8", "#86AEDC", "ink"] };
  const KC = {}, KL = {}, KD = {}, KF = {};
  for (const k in VARS) { const v = VARS[k]; KC[k] = v[0]; KL[k] = hx(v[1]); KD[k] = hx(v[2]); KF[k] = v[3]; }
  const CSSK = !!(P.debug && typeof P.debug.colour === "function");
  const K = (k, c) => CSSK ? KC[k] : c && c.cvd ? KF[k] : (c && c.theme === "dark" ? KD : KL)[k];


  const PLAY = {}, SETUP = {};
  function mkPlay(f, t0, seed, side) { const v = vary(seed), pl = { t0, seed, side, v1: v[0], v2: v[1], v3: v[2] }; if (SETUP[f]) SETUP[f](pl); return pl; }
  const play = f => PLAY[f] || (PLAY[f] = mkPlay(f, -1e9, 0.37, 1));
  const clk = (pl, t, d) => cl((t - pl.t0) / d, 0, 1);


  const GRD = [];
  const grid = n => GRD[n] || (GRD[n] = n >= 56 ? [8, 7] : n >= 49 ? [7, 7] : n >= 42 ? [7, 6] : n >= 36 ? [6, 6] : n >= 30 ? [6, 5] : n >= 20 ? [5, 4] : [4, Math.max(1, Math.floor(n / 4))]);
  const dfv = (x, y, p) => Math.sin(3.3 * (y + 0.35 * x) + 0.8 * Math.sin(1.5 * x - 0.6 * y + 0.4 + 0.6 * p) + 2.4 * p);
  const phv = (x, y, p) => Math.sin(2.5 * (y + 0.2 * x) + 0.8 * Math.sin(1.2 * x + 0.3 + p) + p);
  const qv = (x, y, p) => dfv(x, y, p) * dfv(x + 0.35, y - 0.12, p + 0.4);
  const mr = (v, sp) => sp * (0.4 + 1.0 * Math.pow(Math.abs(v), 0.7));
  const qcell = (v, sp) => v > 0.25 ? mr(v, sp) * 1.12 : v < -0.5 ? mr(v, sp) * 0.8 : sp * 0.08;


  SETUP["fa-divider"] = pl => { const s = pl.side, a1 = 0.46 + 0.22 * pl.v1, a2 = 0.4 + 0.26 * pl.v2, j = 0.03 * (pl.v3 - 0.5);
    pl.k = [[0, 0], [0.29 + j, 0], [0.41 + j, -s * a1, "inOut"], [0.47 + j, -s * a1], [0.6 + j, s * a2, "inOut"], [0.65 + j, s * a2], [0.75, 0, pl.v3 > 0.6 ? "back" : "inOut"], [1, 0]]; pl.p = 2.2 * pl.seed; };
  P.form("fa-divider", { place(j, n, t, c) {
    const pl = play("fa-divider"), u = clk(pl, t, 4), g = grid(n), C = g[0], R = g[1], N = C * R, W = 1.55, H = 1.15, sp = 2 * W / C, xd = W * U.keys(u, pl.k);
    if (j < N) { const ci = j % C, ri = (j - ci) / C, x = -W + (ci + 0.5) * sp, y = -H + (ri + 0.5) * 2 * H / R, v = dfv(x, y, pl.p + 0.2 * u), dx = x - xd, ad = Math.abs(dx);
      const d = Math.hypot(dx, y), kn = d < 0.6 ? 0.6 - d : 0, ux = d > 1e-3 ? dx / d : sgn(dx), uy = d > 1e-3 ? y / d : 0, push = ad < 0.34 ? (0.34 - ad) * 0.9 : 0;
      return [x + sgn(dx) * push + ux * kn, y + uy * kn, mr(v, sp) * cl(ad / 0.3, 0.3, 1), v > 0 ? "out" : "in"]; }
    const m = j - N; return m < 2 ? [xd + (m ? 0.15 : -0.15), 0, 0.17, "ink"] : [xd, 0, HIDE, "ink"];
  } });


  SETUP["fa-flow"] = pl => { const a = 0.8 + 0.4 * pl.v1, j = 0.04 * pl.v2; pl.k = [[0, 0], [0.28, 0], [0.48 + j, a, "inOut"], [0.55 + j, a], [0.68, -0.06 - 0.08 * pl.v3, "inOut"], [0.73, 0, "inOut"], [1, 0]]; pl.p = 2 * pl.seed; };
  P.form("fa-flow", { place(j, n, t, c) {
    const pl = play("fa-flow"), big = n >= 56, C = big ? 8 : 6, R = big ? 6 : 5, T = big ? 13 : 7, N = C * R, W = 1.55, H = 1.0, y0 = -0.28, sp = 2 * W / C, a = U.keys(clk(pl, t, 4.2), pl.k);
    if (j < N) { const ci = j % C, ri = (j - ci) / C, x = -W + (ci + 0.5) * sp, y = -H + (ri + 0.5) * 2 * H / R, v = dfv(x, y, pl.p + pl.side * a); return [x, y + y0, mr(v, sp), v > 0 ? "out" : "in"]; }
    const m = j - N, yl = y0 + H + 0.42;
    if (m < T) return [-W + 0.1 + (2 * W - 0.2) * m / (T - 1), yl, 0.12, K("ink2", c)];
    if (m === T) return [-W + 0.1 + (2 * W - 0.2) * cl(a, 0, 1), yl, 0.28, "ink"];
    return [0, y0, HIDE, "out"];
  } });


  SETUP["fa-fields"] = pl => { const j = 0.03 * (pl.v1 - 0.5); pl.w = [0.32 + j, 0.42 + j, 0.5 + j, 0.6 + j, 0.68 + j * 0.5, 0.76]; pl.p = 2 * pl.seed; };
  P.form("fa-fields", { place(j, n, t, c) {
    const pl = play("fa-fields"), w = pl.w, big = n >= 56, C = big ? 8 : 7, R = big ? 7 : 5, N = C * R, W = 1.55, H = big ? 1.15 : 1.0, y0 = 0.22, sp = 2 * W / C, u = clk(pl, t, 4.4), L = 2 * W + 0.8, s = pl.side;
    const f1 = -W - 0.4 + L * ramp(u, w[0], w[1]), f2 = -W - 0.4 + L * ramp(u, w[2], w[3]), f3 = -W - 0.4 + L * ramp(u, w[4], w[5]);
    if (j < N) { const ci = j % C, ri = (j - ci) / C, x = -W + (ci + 0.5) * sp, y = -H + (ri + 0.5) * 2 * H / R, xs = s * x, st = ((f1 > xs ? 1 : 0) + (f2 > xs ? 1 : 0) + (f3 > xs ? 1 : 0)) % 3;
      if (st === 0) { const v = dfv(x, y, pl.p); return [x, y + y0, mr(v, sp), v > 0 ? "out" : "in"]; }
      if (st === 1) { const v = phv(x, y, pl.p); return [x, y + y0, mr(v, sp) * 1.1, K(v > 0 ? "phi" : "phineg", c)]; }
      const v = qv(x, y, pl.p); return [x, y + y0, qcell(v, sp), K(v > 0 ? "qout" : "qin", c)]; }
    const m = j - N;
    if (m < 3) { const act = ((u > w[0] ? 1 : 0) + (u > w[2] ? 1 : 0) + (u > w[4] ? 1 : 0)) % 3; return [-0.5 + 0.5 * m, y0 - H - 0.42, m === act ? 0.27 : 0.17, m === act ? "ink" : K("axis", c)]; }
    return [0, y0, HIDE, "out"];
  } });


  const MCL = [[-1.35, -0.55, 0.5], [-0.45, -0.95, -0.35], [0.55, -0.5, 0.7], [1.4, -0.9, -0.25], [-1.0, 0.6, -0.55], [0.15, 0.45, 0.15], [1.15, 0.75, 0.55]];
  SETUP["fa-method"] = pl => { const j = 0.02 * (pl.v2 - 0.5); pl.w = [0.3 + j, 0.38 + j, 0.48 + j, 0.56 + j, 0.65 + j, 0.73 + j]; pl.p = 2 * pl.seed; pl.bl = 1.25 + 0.35 * pl.v1; pl.bw = 0.05 + 0.07 * pl.v3; pl.bp = TAU * pl.seed; };
  P.form("fa-method", { place(j, n, t, c) {
    const pl = play("fa-method"), w = pl.w, u = clk(pl, t, 5), g = grid(n), C = g[0], R = g[1], N = C * R, W = 1.55, H = 1.2, sp = 2 * W / C, st = ramp(u, w[0], w[1]) + ramp(u, w[2], w[3]) + ramp(u, w[4], w[5]);
    let mx = 0, my = 0, mrad = HIDE, mcol = "out";
    if (j < N) { const ci = j % C, ri = (j - ci) / C; mx = -W + (ci + 0.5) * sp; my = -H + (ri + 0.5) * 2 * H / R; const v = dfv(mx, my, pl.p); mrad = mr(v, sp); mcol = v > 0 ? "out" : "in"; }
    const q = MCL[j % 7], k = Math.floor(j / 7), kk = Math.ceil(n / 7), f = kk > 1 ? k / (kk - 1) - 0.5 : 0, ca = Math.cos(q[2]), sa = Math.sin(q[2]), lx = f * 0.8, ly = 0.07 * Math.sin(k * 2.3);
    const sx = pl.side * (q[0] + lx * ca - ly * sa), sy = q[1] + lx * sa + ly * ca, srad = 0.4 - 0.22 * Math.abs(f), scol = K(u < (w[1] + w[2]) / 2 ? "splat" : "gs", c);
    const b = j % 2, bk = (j - b) / 2, bn = Math.ceil(n / 2), bx = pl.bl * (2 * (bk + 0.5) / bn - 1), by = (b ? 0.24 : -0.24) + pl.bw * Math.sin(2.2 * bx + pl.bp + 3 * u * pl.side), brad = Math.max(0.22, 3.4 / bn), bcol = K(b ? "amp" : "gs", c);
    if (st <= 1) return [lerp(mx, sx, st), lerp(my, sy, st), lerp(mrad, srad, st), st < 0.5 ? mcol : scol];
    if (st <= 2) { const e = st - 1; return [lerp(sx, bx, e), lerp(sy, by, e), lerp(srad, brad, e), e < 0.5 ? scol : bcol]; }
    const e = st - 2; return [lerp(bx, mx, e), lerp(by, my, e), lerp(brad, mrad, e), e < 0.5 ? bcol : mcol];
  } });


  SETUP["fa-sizebar"] = pl => { pl.a = 0.3 + 0.04 * pl.v1; pl.d = 0.26 + 0.08 * pl.v2; pl.bo = 0.04 + 0.08 * pl.v3; const h = 0.3 + 0.35 * pl.v2; pl.k = pl.v3 > 0.45 ? [[0, 0], [0.4, h, "inOut"], [0.62, h + 0.04], [1, 1, "inOut"]] : [[0, 0], [1, 1, "inOut"]]; pl.tl = 0.06 * pl.side * (pl.v1 - 0.5); };
  P.form("fa-sizebar", { place(j, n, t, c) {
    const pl = play("fa-sizebar"), u = clk(pl, t, 4.2), m = Math.ceil(n / 2), row = j % 2, k = (j - row) / 2, sp = 3.9 / m, x = -1.95 + sp * (k + 0.5);
    const e = cl((u - pl.a) / pl.d, 0, 1), xg = -1.95 + (3.9 - 2.05 * sp) * U.keys(e, pl.k), th = 1 + 0.35 * U.pulse(u, pl.a - 0.05, pl.a + 0.03) + pl.bo * U.decay(cl((u - pl.a - pl.d) / 0.2, 0, 1), 2, 4);
    return [x, (row ? 0.07 : -0.07) * th + pl.tl * x, Math.max(0.24, sp * 1.7), K(x >= xg ? "ok" : "ink2", c)];
  } });


  SETUP["fa-torus"] = pl => { pl.w = pl.side * (0.4 + 0.3 * pl.v1); pl.r = 0.12 + 0.08 * pl.v2; pl.o = TAU * pl.v3; };
  P.form("fa-torus", { place(j, n, t, c) {
    const pl = play("fa-torus"), big = n >= 56, F = big ? 34 : 20, O = big ? 18 : 11, I = big ? 9 : 6;
    if (j < F || j === F + O + I) { const s = j < F ? (j + 0.5) / F : fr(pl.r * t), th = TAU * 2 * s + 2 * pl.w * t, ph = TAU * s + pl.w * t + pl.o, rr = 1.45 + 0.42 * Math.cos(th), Y = rr * Math.sin(ph), Z = 0.42 * Math.sin(th), front = Z > -0.12 || Y > 0.9;
      return [rr * Math.cos(ph), 0.46 * Y - 0.55 * Z, j < F ? (front ? 0.21 + 0.05 * (Y / 1.9) : 0.12) : 0.36, K(front || j >= F ? "cs" : "cy", c)]; }
    if (j < F + O) { const a = TAU * (j - F) / O; return [1.95 * Math.cos(a), 1.12 * Math.sin(a), 0.15, K("cy", c)]; }
    if (j < F + O + I) { const a = TAU * (j - F - O) / I; return [0.9 * Math.cos(a), -0.03 + 0.36 * Math.sin(a), 0.14, K("cy", c)]; }
    return [0, 0, HIDE, "ink"];
  } });


  SETUP["fa-tube"] = pl => { pl.k0 = pl.side * (0.5 + 0.2 * pl.v1); pl.a = 0.29 + 0.03 * pl.v2; pl.o = pl.v3 > 0.5 ? 1 : -1; };
  P.form("fa-tube", { place(j, n, t, c) {
    const pl = play("fa-tube"), big = n >= 56, Rl = big ? 19 : 12, Tk = big ? 8 : 4, u = clk(pl, t, 4.2), L = 3.7, st = cl((u - pl.a) / 0.24, 0, 1), kap = pl.k0 * (1 - E.inOut(st)) + 0.05 * pl.k0 * U.decay(cl((u - pl.a - 0.24) / 0.2, 0, 1), 1.5, 4);
    const ak = Math.abs(kap) > 1e-4, sh = ak ? 0.5 * (1 - Math.cos(kap * L / 2)) / kap : 0;
    let sx, off, r, col;
    if (j < 2 * Rl) { const rail = j % 2, i = (j - rail) / 2; sx = -L / 2 + L * (i + 0.5) / Rl; off = rail ? 0.19 : -0.19; r = 0.24; col = K("cs", c); }
    else if (j < 2 * Rl + 3 * Tk) { const q = j - 2 * Rl, k = Math.floor(q / 3), m = q - 3 * k, ko = pl.o > 0 ? k : Tk - 1 - k, e = ramp(u, 0.52 + 0.025 * ko, 0.58 + 0.025 * ko); sx = -1.5 + 3 * k / (Tk - 1); off = (m - 1) * 0.3; r = HIDE + 0.17 * e; col = K("cy", c); }
    else return [0, 0, HIDE, "ink"];
    const a = kap * sx, ca = Math.cos(a), sa = Math.sin(a), x = ak ? sa / kap : sx, y = ak ? (1 - ca) / kap : 0;
    return [x - sa * off, y + ca * off - sh, r, col];
  } });


  SETUP["fa-slices"] = pl => { const s = pl.side, lo = 0.2 + 0.5 * pl.v1, hi = 5.3 + 0.6 * pl.v2, a = s > 0 ? lo : hi, b = s > 0 ? hi : lo;
    pl.k = [[0, 3], [0.3, 3], [0.44, a, "inOut"], [0.5, a], [0.64, b, "inOut"], [0.7, b], [0.78, 3, pl.v3 > 0.55 ? "back" : "inOut"], [1, 3]]; };
  P.form("fa-slices", { place(j, n, t, c) {
    const pl = play("fa-slices"), big = n >= 56, S = big ? 7 : 6, PS = big ? 5 : 3, MC = 3, MR = big ? 4 : 3, AX = big ? 11 : 7, u = clk(pl, t, 4.2), h = U.keys(u, pl.k) * (S - 1) / 6;
    const x0 = -1.75, dx = 3.5 / (S - 1), xh = x0 + h * dx, yA = 0.95;
    let m = j;
    if (m < S * PS) { const k = Math.floor(m / PS), i = m - k * PS, yy = -0.85 + 1.4 * i / (PS - 1), near = Math.abs(x0 + k * dx - xh); return [x0 + k * dx + 0.3 * yy, yy, near < 0.3 ? 0.04 + 0.13 * near / 0.3 : 0.17, K("cy", c)]; }
    m -= S * PS;
    if (m < MC * MR) { const ci = m % MC, ri = (m - ci) / MC, lx = -0.21 + 0.42 * (ci + 0.5) / MC, ly = -0.85 + 1.4 * (ri + 0.5) / MR, v = dfv(lx * 3 + h, ly * 2, pl.seed); return [xh + lx + 0.3 * ly, ly, 0.2 + 0.12 * Math.abs(v), v > 0 ? "out" : "in"]; }
    m -= MC * MR;
    if (m < AX) return [-1.95 + 3.8 * m / (AX - 1), yA, 0.11, K("cs", c)];
    m -= AX;
    if (m === 0) return [xh, yA, 0.3, K("cs", c)];
    if (m < 3) return [1.85, yA + (m === 1 ? -0.14 : 0.14), 0.13, K("cs", c)];
    return [xh, 0, HIDE, "out"];
  } });


  const CHX = [-1.32, 0, 1.32];
  SETUP["fa-chain"] = pl => { const j = 0.03 * (pl.v1 - 0.5); pl.a = 0.34 + j; pl.b = 0.5 + j + 0.02 * pl.v2; pl.e = pl.v3 > 0.5 ? "back" : "inOut"; pl.p = 2 * pl.seed; };
  P.form("fa-chain", { place(j, n, t, c) {
    const pl = play("fa-chain"), big = n >= 56, PC = big ? 4 : 3, PR = big ? 5 : 4, M = PC * PR, u = clk(pl, t, 4.4), p = Math.floor(j / M), q = j - p * M;
    if (p > 2) return [CHX[0], 0, HIDE, "out"];
    const ci = q % PC, ri = (q - ci) / PC, w = 0.52, hh = 0.74, sp = 2 * w / PC, lx = -w + (ci + 0.5) * sp, ly = -hh + (ri + 0.5) * 2 * hh / PR;
    const lin = p === 0 ? 0 : cl((u - (p === 1 ? pl.a : pl.b) - 0.015 * (PC - 1 - ci)) / 0.12, 0, 1), e = pl.e === "back" ? E.back(lin, 0.8) : E.inOut(lin), x = lerp(CHX[0], CHX[p], e) + lx, y = ly - 0.12 * Math.sin(Math.PI * cl(lin, 0, 1));
    const va = dfv(lx * 2.2, ly * 2.2, pl.p);
    if (p === 0 || lin < 0.5) return [x, y, mr(va, sp), va > 0 ? "out" : "in"];
    if (p === 1) { const v = phv(lx * 2, ly * 2, pl.p); return [x, y, mr(v, sp) * 1.1, K(v > 0 ? "phi" : "phineg", c)]; }
    const v = qv(lx * 2.2, ly * 2.2, pl.p); return [x, y, qcell(v, sp), K(v > 0 ? "qout" : "qin", c)];
  } });


  SETUP["fa-qspec"] = pl => { pl.a = 0.29 + 0.03 * pl.v1; pl.d = 0.28 + 0.08 * pl.v2; pl.o = 0.8 + 0.9 * pl.v3; };
  P.form("fa-qspec", { place(j, n, t, c) {
    const pl = play("fa-qspec"), big = n >= 56, B = big ? 10 : 7, MU = big ? 4 : 3, MD = 2, per = MU + MD, u = clk(pl, t, 4.4), k = Math.floor(j / per), i = j - k * per, y0 = 0.15;
    if (k >= B) return [0, y0, HIDE, "ink"];
    const x = -1.85 + 3.7 * k / (B - 1), kp = (k + 0.6) / (0.27 * B), q = kp * Math.exp(1 - kp), ho = 1.3 * q, hi = 0.55 * q * (0.6 + 0.4 * Math.sin(k * 1.7));
    const xs = -2.3 + 4.6 * cl((u - pl.a) / pl.d, 0, 1), g = E.back(cl((xs - x) / 0.5, 0, 1), pl.o), on = g > 0.02;
    if (i < MU) { const h = ho * g; return [x, y0 - (i + 0.5) / MU * h, on ? cl(h / MU * 1.6, 0.16, 0.34) : 0.12, K(on ? "qout" : "axis", c)]; }
    const h = hi * g; return [x, y0 + (i - MU + 0.5) / MD * h, on ? cl(h / MD * 1.5, 0.16, 0.3) : 0.12, K(on ? "qin" : "axis", c)];
  } });


  SETUP["fa-drift"] = pl => { pl.turns = 0.65 + 0.4 * pl.v1; pl.a = 0.22 + 0.04 * pl.v2; };
  P.form("fa-drift", { place(j, n, t, c) {
    const pl = play("fa-drift"), big = n >= 56, R1 = big ? 9 : 6, R2 = big ? 20 : 12, per = 1 + R1 + R2, cell = Math.floor(j / per), i = j - cell * per;
    if (cell > 1) return [0, 0, HIDE, "out"];
    const u = clk(pl, t, 4), left = cell === 0, pos = left === (pl.side > 0), cx = left ? -0.9 : 0.9, dir = pos ? 1 : -1, col = K(pos ? "phi" : "phineg", c), rot = dir * TAU * pl.turns * E.inOut(cl((u - pl.a) / 0.58, 0, 1));
    if (i === 0) return [cx, 0, 0.5, col];
    if (i <= R1) { const a = TAU * (i - 1) / R1 + 1.4 * rot; return [cx + 0.36 * Math.cos(a), 0.32 * Math.sin(a), 0.3, col]; }
    const a = TAU * (i - 1 - R1) / R2 + rot; return [cx + 0.74 * Math.cos(a), 0.66 * Math.sin(a), 0.17 + 0.08 * (0.5 + 0.5 * Math.sin(3 * a)), col];
  } });


  const BMP = [[-0.6, 1.0, 0.13], [0.02, -0.8, 0.24], [1.7, -0.7, 0.2], [0.78, 0.55, 0.18], [-1.45, 0.5, 0.15]];
  const trv = x => { let s = 0.13 * Math.sin(23 * x + 1) + 0.08 * Math.sin(37 * x + 0.3); for (let k = 0; k < 5; k++) { const b = BMP[k], d = (x - b[0]) / b[2]; s += b[1] * Math.exp(-0.5 * d * d); } return s; };
  SETUP["fa-bumps"] = pl => { pl.g = 0.085 + 0.03 * pl.v1; pl.o = 1 + 0.8 * pl.v2; pl.a = 0.29 + 0.03 * pl.v3; };
  P.form("fa-bumps", { place(j, n, t, c) {
    const pl = play("fa-bumps"), big = n >= 56, T = big ? 26 : 17, KB = big ? 4 : 3, MB = big ? 9 : 7, u = clk(pl, t, 4.4), Y = 0.95;
    if (j < T) { const x = -2 + 4 * j / (T - 1); return [x, -Y * trv(x), 0.16, K("truth", c)]; }
    const m = j - T, k = Math.floor(m / MB), i = m - k * MB;
    if (k >= KB) return [0, 0, HIDE, "ink"];
    const b = BMP[k], a = E.back(cl((u - pl.a - pl.g * k) / 0.08, 0, 1), pl.o), x = b[0] + b[2] * 2.6 * (i / (MB - 1) * 2 - 1), d = (x - b[0]) / b[2];
    return [x, -Y * a * b[1] * Math.exp(-0.5 * d * d), 0.17, K("gs", c)];
  } });
  SETUP["fa-count"] = pl => { const top = 4 + 1.6 * pl.v1, low = 1.6 + 1.2 * pl.v2, end = 2.6 + 1.2 * pl.v3; pl.k = [[0, 1], [0.3, 1], [0.46, top, "inOut"], [0.52, top], [0.64, low, "inOut"], [0.69, low], [0.78, end, "inOut"], [1, end]]; };
  P.form("fa-count", { place(j, n, t, c) {
    const pl = play("fa-count"), big = n >= 56, T = big ? 28 : 16, S = big ? 26 : 14, TR = big ? 7 : 6, u = clk(pl, t, 4.4), m = U.keys(u, pl.k), Y = 0.85, yo = -0.25;
    if (j < T) { const x = -2 + 4 * j / (T - 1); return [x, yo - Y * trv(x), 0.15, K("truth", c)]; }
    let q = j - T;
    if (q < S) { const x = -2 + 4 * (q + 0.5) / S; let s = 0; for (let k = 0; k < 5; k++) { const w = cl(m - k, 0, 1); if (w <= 0) break; const b = BMP[k], d = (x - b[0]) / b[2]; s += w * b[1] * Math.exp(-0.5 * d * d); }
      return [x, yo - Y * s, q % 3 === 2 ? HIDE : 0.19, K("gs", c)]; }
    q -= S;
    if (q < TR) return [-1.5 + 3 * q / (TR - 1), 1.3, 0.12, K("axis", c)];
    if (q === TR) return [-1.5 + 3 * (m - 1) / 4, 1.3, 0.3, K("gs", c)];
    return [0, 0, HIDE, "ink"];
  } });
  SETUP["fa-cut"] = pl => { pl.x0 = -pl.side * (0.55 + 0.25 * pl.v1); pl.x1 = pl.side * (0.15 + 0.35 * pl.v2); pl.a = 0.49 + 0.03 * pl.v3; pl.p = 2 * pl.seed; };
  P.form("fa-cut", { place(j, n, t, c) {
    const pl = play("fa-cut"), big = n >= 56, C = big ? 8 : 6, R = big ? 6 : 4, N = C * R, W = 1.5, H = big ? 1.05 : 0.95, sp = 2 * W / C, u = clk(pl, t, 4.6);
    const xc = W * lerp(pl.x0, pl.x1, E.inOut(cl((u - 0.26) / 0.2, 0, 1))), ex = E.inOut(cl((u - pl.a) / 0.14, 0, 1));
    let x, y, r, col, lx;
    if (j < N) { const ci = j % C, ri = (j - ci) / C; x = -W + (ci + 0.5) * sp; y = -H + (ri + 0.5) * 2 * H / R; const v = dfv(x, y, pl.p); r = mr(v, sp); col = v > 0 ? "out" : "in"; lx = cl((x + (ri - (R - 1) / 2) * sp / R) * 1.3, -2, 2); }
    else { const m = j - N, L = n - N; x = xc; y = -H - 0.15 + (2 * H + 0.3) * (m + 0.5) / L; r = 0.17; col = K("truth", c); lx = -2 + 4 * (m + 0.5) / L; }
    if (ex <= 0) return [x, y, r, col];
    const ly = -0.62 * dfv(xc, lx * H / 2, pl.p) - 0.18 * Math.sin(19 * lx + 0.5);
    return [lerp(x, lx, ex), lerp(y, ly, ex), lerp(r, 0.19, ex), ex > 0.5 ? K("truth", c) : col];
  } });


  const QT = [0.6, 1.8, 3.9, 5.8, 9.0, 4.2, 3.3, 2.1, 2.15, 1.8, 0.85, 0.75, 0.55, 0.45, 0.5, 0.23, 0.26, 0.18, 0.15, 0.07, 0.09, 0.07, 0.09, 0.055, 0.06, 0.042, 0.042, 0.03, 0.02, 0.02, 0.022];
  const QP = [0.6, 2.0, 3.8, 5.0, 8.0, 2.6, 1.7, 0.85, 0.18, 0.27, 0.065, 0.026, 0.018, 0.01, 0.019];
  const LT = QT.map(q => Math.log10(q)), LP = QT.map((q, k) => Math.log10(k < QP.length ? QP[k] : 0.01));
  const L0 = QT.map((q, k) => Math.log10(k <= 4 ? q : Math.max(0.01, q * Math.pow(10, -0.38 * (k - 4)))));
  const L2 = QT.map((q, k) => Math.log10(q * Math.pow(10, 0.06 * Math.sin(k * 1.9))));
  const lyl = l => 1.12 - 2.24 * (l + 2.05) / 3.1;
  const at = (L, x) => { const f = cl((x + 2) / 4, 0, 1) * 30, k = Math.min(29, Math.floor(f)), w = f - k; return L[k] + (L[k + 1] - L[k]) * w; };
  const dash = (q, Rn) => { const np = Math.ceil(Rn / 2), pr = Math.floor(q / 2); return -2 + 4 * (3 * pr + (q % 2) + 0.5) / (3 * np); };
  SETUP["fa-qcurve"] = pl => { pl.a = 0.3 + 0.04 * pl.v1; pl.d = 0.15 + 0.08 * pl.v2; pl.o = pl.v3 > 0.5 ? 0.9 : 0; };
  P.form("fa-qcurve", { place(j, n, t, c) {
    const pl = play("fa-qcurve"), big = n >= 56, T = big ? 24 : 16, Rn = big ? 18 : 10, Fn = big ? 18 : 10, u = clk(pl, t, 4.4), lin = cl((u - pl.a) / pl.d, 0, 1), e = pl.o ? E.back(lin, pl.o) : E.inOut(lin);
    if (j < T) { const x = -2 + 4 * j / (T - 1); return [x, lyl(at(LT, x)), 0.2, K("truth", c)]; }
    let q = j - T;
    if (q < Rn) { const x = dash(q, Rn), lt = at(LT, x); return [x, lyl(lt + (at(LP, x) - lt) * e), 0.18, K("splat", c)]; }
    q -= Rn;
    if (q < Fn) { const x = -0.7 + 2.6 * (q + 0.5) / Fn, lt = at(LT, x), f = 0.2 + 0.6 * fr(q * 0.618); return [x, lyl(lt + (at(LP, x) - lt) * cl(e, 0, 1) * f), 0.1 + 0.14 * cl(e, 0, 1), K("splat", c)]; }
    return [0, 0, HIDE, "ink"];
  } });
  SETUP["fa-qloss"] = pl => { const j = 0.03 * (pl.v1 - 0.5); pl.a = 0.4 + j; pl.b = 0.58 + j + 0.02 * pl.v2; };
  P.form("fa-qloss", { place(j, n, t, c) {
    const pl = play("fa-qloss"), big = n >= 56, T = big ? 22 : 14, Rn = big ? 16 : 10, Fn = big ? 20 : 11, u = clk(pl, t, 4.6), s1 = E.inOut(cl((u - pl.a) / 0.08, 0, 1)), s2 = E.inOut(cl((u - pl.b) / 0.08, 0, 1));
    if (j < T) { const x = -2 + 4 * j / (T - 1); return [x, lyl(at(LT, x)), 0.2, K("truth", c)]; }
    let q = j - T;
    if (q < Rn + Fn) { const fill = q >= Rn, x = fill ? -0.9 + 2.8 * (q - Rn + 0.5) / Fn : dash(q, Rn), lt = at(LT, x), lp = at(LP, x), l0 = at(L0, x), rec = s2 > 0 ? lp + (at(L2, x) - lp) * s2 : l0 + (lp - l0) * s1;
      return fill ? [x, lyl(lt + (rec - lt) * (0.2 + 0.6 * fr(q * 0.618))), 0.1 + 0.13 * cl((lt - rec) * 2, 0, 1), K("splat", c)] : [x, lyl(rec), 0.18, K("splat", c)]; }
    q -= Rn + Fn;
    if (q < 3) { const act = s2 > 0.5 ? 2 : s1 > 0.5 ? 1 : 0; return [-1.75 + 0.5 * q, -1.5, q === act ? 0.27 : 0.17, q === act ? "ink" : K("axis", c)]; }
    return [0, 0, HIDE, "ink"];
  } });
  SETUP["fa-qaxes"] = pl => { const j = 0.03 * (pl.v1 - 0.5); pl.k = [[0, 0], [0.32 + j, 0], [0.44 + j, 1, pl.v2 > 0.5 ? "back" : "inOut"], [0.58 + j, 1], [0.7, 0, "inOut"], [1, 0]]; pl.j = j; };
  P.form("fa-qaxes", { place(j, n, t, c) {
    const pl = play("fa-qaxes"), big = n >= 56, T = big ? 32 : 20, Rn = big ? 28 : 16, u = clk(pl, t, 4.2), e = U.keys(u, pl.k);
    if (j < T + Rn) { const tr = j < T, x = tr ? -2 + 4 * j / (T - 1) : dash(j - T, Rn), l = at(tr ? LT : LP, x); return [x, lerp(lyl(l), 1.12 - 2.24 * Math.pow(10, l) / 9.5, e), tr ? 0.2 : 0.18, K(tr ? "truth" : "splat", c)]; }
    const q = j - T - Rn, pr = U.pulse(u, 0.28 + pl.j, 0.34 + pl.j) + U.pulse(u, 0.56 + pl.j, 0.62 + pl.j);
    if (q < 2) return [1.5 + 0.32 * q, -1.5 + 0.06 * pr, 0.2 + 0.07 * pr, "ink"];
    return [0, 0, HIDE, "ink"];
  } });


  SETUP["fa-g2d"] = pl => { const d = pl.side * 0.5, j = 0.03 * (pl.v1 - 0.5); pl.k = [[0, 0], [0.3 + j, 0], [0.42 + j, d, "inOut"], [0.56, d], [0.72, d], [0.79, 0, "inOut"], [1, 0]]; pl.m = 0.58 + j; };
  P.form("fa-g2d", { place(j, n, t, c) {
    const pl = play("fa-g2d"), big = n >= 56, C = big ? 8 : 7, M = big ? 7 : 5, N = C * M, u = clk(pl, t, 4.4), phs = U.keys(u, pl.k), mag = ramp(u, pl.m, pl.m + 0.05) - ramp(u, 0.72, 0.77), dy = 0.34;
    if (j < N) { const ci = j % C, m = (j - ci) / C, x = -1.9 + 3.8 * (ci + 0.5) / C, base = m - (M - 1) / 2 - phs, k = Math.floor((M / 2 - base) / M), y = (base + k * M) * dy, cr = m + k * M;
      const env = Math.exp(-x * x / 1.8 - y * y / 0.5), odd = ((cr % 2) + 2) % 2 === 1;
      return [x, y, Math.max(HIDE, (big ? 0.48 : 0.52) * env * (1 + 0.2 * mag) - 0.03), mag > 0.5 || !odd ? "out" : "in"]; }
    const q = j - N;
    if (q < 3) { const act = mag > 0.5 ? 2 : Math.abs(phs) > 0.25 ? 1 : 0; return [-0.55 + 0.55 * q, -1.55, q === act ? 0.27 : 0.17, q === act ? "ink" : K("axis", c)]; }
    return [0, 0, HIDE, "out"];
  } });
  SETUP["fa-gprod"] = pl => { pl.a = 0.4 + 0.04 * pl.v1; pl.d = 0.13 + 0.06 * pl.v2; pl.e = pl.v3 > 0.5 ? 1.2 : 0; };
  P.form("fa-gprod", { place(j, n, t, c) {
    const pl = play("fa-gprod"), big = n >= 56, C = big ? 9 : 7, M = big ? 6 : 5, N = C * M, u = clk(pl, t, 4.4), lin = cl((u - pl.a) / pl.d, 0, 1), g = pl.e ? E.back(lin, pl.e) : E.inOut(lin);
    if (j >= N) return [0, 0, HIDE, "out"];
    const ci = j % C, m = (j - ci) / C, x = -1.85 + 3.7 * (ci + 0.5) / C, y = (m - (M - 1) / 2) * 0.34, env = Math.exp(-x * x / 1.8 - y * y / 0.5);
    return [x * lerp(1, 0.92, g), y, Math.max(HIDE, (big ? 0.35 : 0.39) * lerp(1, env * 1.45, g) - 0.02 * g), m % 2 === 1 ? "in" : "out"];
  } });
  SETUP["fa-gmodes"] = pl => { const hi = 8.6 + 1.6 * pl.v1, lo = 1.6 + 1.2 * pl.v2, a = pl.side > 0 ? hi : lo, b = pl.side > 0 ? lo : hi; pl.k = [[0, 6], [0.3, 6], [0.42, a, "inOut"], [0.5, a], [0.62, b, "inOut"], [0.68, b], [0.78, 6, pl.v3 > 0.5 ? "back" : "inOut"], [1, 6]]; };
  P.form("fa-gmodes", { place(j, n, t, c) {
    const pl = play("fa-gmodes"), big = n >= 56, B = big ? 12 : 9, MB = big ? 5 : 4, u = clk(pl, t, 4.4), m = U.keys(u, pl.k), k = Math.floor(j / MB), i = j - k * MB, yb = 0.95;
    if (k < B) { const x = -1.9 + 3.8 * k / (B - 1), d = (16 * k / (B - 1) - m) / 1.35, h = 1.95 * Math.exp(-0.5 * d * d); return [x, yb - (i + 0.5) / MB * h, cl(h / MB * 1.6, 0.1, 0.32), K("phi", c)]; }
    const z = j - B * MB; if (z < 2) return [-1.9, yb - 0.45 - 0.75 * z, 0.32, K("zonal", c)];
    return [0, yb, HIDE, "ink"];
  } });


  SETUP["fa-vblob"] = pl => { const s = pl.side, t1 = 0.32 + s * (0.45 + 0.25 * pl.v1), t2 = 0.32 - s * (0.4 + 0.2 * pl.v2), a1 = 1.7 + 0.25 * pl.v3, a2 = 1.2 + 0.15 * pl.v1;
    pl.t = [[0, 0.32], [0.3, 0.32], [0.44, t1, "inOut"], [0.5, t1], [0.63, t2, "inOut"], [0.69, t2], [0.78, 0.32, "inOut"], [1, 0.32]];
    pl.a = [[0, 1.5], [0.3, 1.5], [0.44, a1, "inOut"], [0.5, a1], [0.63, a2, "inOut"], [0.69, a2], [0.78, 1.5, pl.v2 > 0.5 ? "back" : "inOut"], [1, 1.5]]; };
  P.form("fa-vblob", { place(j, n, t, c) {
    const pl = play("fa-vblob"), big = n >= 56, Fn = big ? 37 : 22, Rn = big ? 22 : 13, u = clk(pl, t, 4.2), th = U.keys(u, pl.t), A = U.keys(u, pl.a), Bm = 0.72, ct = Math.cos(th), st = Math.sin(th);
    let lx, ly, r, col;
    if (j < Fn) { const f = (j + 0.5) / Fn, rho = Math.sqrt(f), a = j * 2.39996; lx = 0.82 * rho * A * Math.cos(a); ly = 0.82 * rho * Bm * Math.sin(a); r = 0.18 + 0.22 * (1 - rho); col = "out"; }
    else if (j < Fn + Rn) { const a = TAU * (j - Fn) / Rn; lx = A * Math.cos(a); ly = Bm * Math.sin(a); r = 0.12; col = K("cold", c); }
    else { const h = j - Fn - Rn; if (h > 2) return [0, 0, HIDE, "out"]; lx = h === 1 ? A : 0; ly = h === 2 ? -Bm : 0; r = h ? 0.22 : 0.28; col = K("cold", c); }
    return [lx * ct - ly * st, lx * st + ly * ct, r, col];
  } });
  SETUP["fa-vxprod"] = pl => { pl.a = 0.42 + 0.04 * pl.v1; pl.d = 0.12 + 0.06 * pl.v2; pl.e = pl.v3 > 0.5 ? 1.3 : 0; pl.th = pl.side * (0.25 + 0.2 * pl.v3); };
  P.form("fa-vxprod", { place(j, n, t, c) {
    const pl = play("fa-vxprod"), big = n >= 56, Fn = big ? 16 : 10, Rn = big ? 14 : 8, per = Fn + Rn, k = Math.floor(j / per), i = j - k * per, u = clk(pl, t, 4.2), lin = cl((u - pl.a) / pl.d, 0, 1), g = pl.e ? E.back(lin, pl.e) : E.inOut(lin);
    if (k > 1) return [0, 0, HIDE, "out"];

    const cx = (k ? 1.05 : -1.05) * (1 - g), ax = lerp(0.82, 1.25, g), by = lerp(0.6, 0.52, g), th = (k ? -0.35 : 0.35) * (1 - g) + pl.th * g, ct = Math.cos(th), st = Math.sin(th);
    let lx, ly, r, col;
    if (i < Fn) { const f = (i + 0.5) / Fn, rho = Math.sqrt(f), a = i * 2.39996; lx = 0.8 * rho * ax * Math.cos(a); ly = 0.8 * rho * by * Math.sin(a); r = 0.17 + 0.2 * (1 - rho); col = "out"; }
    else { const a = TAU * (i - Fn) / Rn; lx = ax * Math.cos(a); ly = by * Math.sin(a); r = 0.17; col = K(g > 0.5 ? "amp" : k ? "pos" : "cold", c); }
    return [cx + lx * ct - ly * st, lx * st + ly * ct, r, col];
  } });


  SETUP["fa-pile"] = pl => { pl.rk = []; pl.p = 2 * pl.seed; pl.a = 0.25 + 0.03 * pl.v1; pl.d = 0.36 + 0.08 * pl.v2; };
  const rank = (pl, N) => { if (pl.rk[N]) return pl.rk[N]; const ix = []; for (let j = 0; j < N; j++) ix.push([fr(Math.sin(j * 91.7 + 3.1 + 17.3 * pl.seed) * 43758.5453), j]); ix.sort((a, b) => a[0] - b[0]);
    const rk = new Array(N); ix.forEach((q, i) => { rk[q[1]] = i; }); return (pl.rk[N] = rk); };
  P.form("fa-pile", { place(j, n, t, c) {
    const pl = play("fa-pile"), g = grid(n), C = g[0], R = g[1], N = C * R, W = 1.55, H = 1.0, y0 = 0.32, sp = 2 * W / C, u = clk(pl, t, 4.6);
    if (j >= N) return [0, y0 - H - 0.5, HIDE, "out"];
    const ci = j % C, ri = (j - ci) / C, x = -W + (ci + 0.5) * sp, yl = -H + (ri + 0.5) * 2 * H / R, v = dfv(x, yl, pl.p), rk = rank(pl, N)[j], f = (rk + 0.5) / N, tau = pl.a + pl.d * Math.sqrt(f), e = cl((u - tau) / 0.05, 0, 1);
    const px = 0.55 * Math.sqrt(f) * Math.cos(rk * 2.39996), py = y0 - H - 0.5 + 0.3 * Math.sqrt(f) * Math.sin(rk * 2.39996), col = v > 0 ? "out" : "in";
    if (e <= 0) return [px, py, 0.09, col];
    const ee = E.out(e); return [lerp(px, x, ee), lerp(py, yl + y0, ee) - 0.35 * Math.sin(Math.PI * ee), lerp(0.09, mr(v, sp), ee), col];
  } });
  const LYS = [[0.85, 0.42, "out"], [-0.35, 0.36, "in"], [-1.0, 0.4, "out"]];
  const LCOR = [[-1.75, 0.3], [1.35, 0.3], [1.75, -0.3], [-1.35, -0.3]];
  SETUP["fa-layers"] = pl => { pl.a = 0.46 + 0.05 * pl.v1; pl.d = 0.11 + 0.06 * pl.v2; pl.o = pl.v3 > 0.5 ? 1.1 : 0; pl.dx = 0.25 * (pl.v1 - 0.5); };
  P.form("fa-layers", { place(j, n, t, c) {
    const pl = play("fa-layers"), big = n >= 56, O = big ? 12 : 7, Sn = big ? 8 : 5, per = O + Sn, u = clk(pl, t, 4.4), lin = cl((u - pl.a) / pl.d, 0, 1), mg = pl.o ? E.back(lin, pl.o) : E.inOut(lin), k = Math.floor(j / per), i = j - k * per;
    if (k > 2) return [0, 0, HIDE, "ink"];
    const ly = (1 - k) * 0.85 * (1 - mg);
    if (i < O) { const q = 4 * i / O, e = Math.floor(q), w = q - e, a = LCOR[e], b = LCOR[(e + 1) % 4]; return [lerp(a[0], b[0], w), ly + lerp(a[1], b[1], w), 0.12, K("axis", c)]; }
    const s = LYS[k], f = Sn > 1 ? (i - O) / (Sn - 1) * 2 - 1 : 0; return [pl.side * (s[0] + pl.dx * (k - 1)) + s[1] * f, ly, 0.16 + 0.18 * (1 - Math.abs(f)), s[2]];
  } });


  SETUP["fa-g1"] = pl => { const s = pl.side, wide = 1.1 + 0.2 * pl.v1, thin = 0.34 + 0.1 * pl.v2, a = s > 0 ? wide : thin, b = s > 0 ? thin : wide; pl.k = [[0, 0.75], [0.3, 0.75], [0.43, a, "inOut"], [0.5, a], [0.63, b, "inOut"], [0.7, b], [0.79, 0.75, pl.v3 > 0.5 ? "back" : "inOut"], [1, 0.75]]; };
  P.form("fa-g1", { place(j, n, t, c) {
    const pl = play("fa-g1"), big = n >= 56, Cn = big ? 40 : 24, En = big ? 11 : 7, u = clk(pl, t, 4.2), w = Math.max(0.2, U.keys(u, pl.k)), A = 1.05;
    if (j < Cn) { const x = -2 + 4 * j / (Cn - 1), env = Math.exp(-x * x / (2 * w * w)); return [x, -A * env * Math.cos(TAU * x / 0.62), big ? 0.18 : 0.2, K("gs", c)]; }
    const q = j - Cn, s = q < En ? -1 : 1, i = q < En ? q : q - En; if (i >= En) return [0, 0, HIDE, "ink"];
    const x = -2 + 4 * (i + 0.5) / En; return [x, s * A * Math.exp(-x * x / (2 * w * w)), 0.12, K("ink2", c)];
  } });
  SETUP["fa-g1band"] = pl => { const x1 = 0.35 + 0.5 * pl.v1, w1 = 0.62 + 0.18 * pl.v2; pl.x = [[0, -0.75], [0.3, -0.75], [0.43, x1, "inOut"], [0.5, x1], [0.6, -0.75, pl.v3 > 0.5 ? "back" : "inOut"], [1, -0.75]];
    pl.w = [[0, 0.36], [0.6, 0.36], [0.7, w1, "inOut"], [0.76, w1], [0.84, 0.36, "inOut"], [1, 0.36]]; };
  P.form("fa-g1band", { place(j, n, t, c) {
    const pl = play("fa-g1band"), big = n >= 56, Bn = big ? 8 : 6, Cn = big ? 26 : 16, Fn = big ? 26 : 14, u = clk(pl, t, 4.2), xm = U.keys(u, pl.x), sw = Math.max(0.15, U.keys(u, pl.w)), yb = 0.95;
    if (j < Bn) return [-2 + 4 * j / (Bn - 1), yb, 0.11, K("axis", c)];
    let q = j - Bn;
    if (q < 2) return [-1.92, yb - 0.4 - 0.75 * q, 0.3, K("zonal", c)];
    q -= 2;
    if (q < Cn) { const x = -2 + 4 * q / (Cn - 1), d = (x - xm) / sw; return [x, yb - 1.75 * Math.exp(-0.5 * d * d), 0.18, K("gs", c)]; }
    q -= Cn;
    if (q < Fn) { const x = xm + sw * 1.8 * (2 * (q + 0.5) / Fn - 1), d = (x - xm) / sw; return [x, yb - 1.75 * Math.exp(-0.5 * d * d) * (0.2 + 0.6 * fr(q * 0.618 + 0.3)), 0.22, K("splat", c)]; }
    return [0, yb, HIDE, "ink"];
  } });



  const side = c => { const f = c.figure; if (f && f.right != null && f.left != null) return (f.left + f.right) / 2 < c.body.x ? -1 : 1; return sgn(c.focus.dx || -1); };
  const A0 = [0.06, 0.24, 0.8, 0.94];
  const proudFx = (c, api, i) => { const v = vary(i.seed)[2]; if (v < 0.4) api.fx("spark", { n: 3, y: -c.size.r * 0.9, dir: -Math.PI / 2, spread: 1.8 }); else if (v < 0.72) api.fx("ember", { n: 2, y: -c.size.r * 0.5 }); };
  function mimic(name, fig, form, dur, o) {
    const A = o.A || A0, proud = o.beat !== "curious", ex = o.extra || null, cues = (o.cues || []).slice();
    if (proud) cues.push([A[3] - 0.02, proudFx]); else if (o.glyph) cues.push([A[3], (c, api, i) => { if (vary(i.seed)[2] > 0.66) api.fx(o.glyph, { n: 1 }); }]);
    P.clip(name, { tags: ["figure", "mimic", "formation"].concat(o.tags || []), figures: [fig], mimic: true, dur, weight: o.weight || 1, cooldown: o.cooldown || 45000, form, cues,
      principles: ["anticipation", "staging", "overlapping", "slow-in-out", "timing", "follow-through", "arcs", "appeal"].concat(o.pr || []),
      when: c => { const f = c.figure; return !f || f.id === fig && (!f.visit || !!f.mimic); },
      start(c, api, i) { PLAY[form] = mkPlay(form, c.now / 1000, i.seed, i.side); },
      update(t, r, c, i) {
        const v = vary(i.seed), v1 = v[0], v2 = v[1], v3 = v[2], s = side(c), a = A[0] + 0.025 * v1, b = A[1] + 0.02 * v1, h1 = A[2] - 0.02 * v3, d = A[3] - 0.02 * v3;
        const look = U.hold(t, 0, 0.035, a + 0.04, b - 0.04), pre = U.pulse(t, 0.01, a + 0.06), m = U.hold(t, a, b, h1, d), bt = U.hold(t, d - 0.05, d + 0.01, 0.95, 1), lead = v2 < 0.45 ? 0 : v2 < 0.75 ? 1 : 2, bv = v3 < 0.4 ? 0 : v3 < 0.72 ? 1 : 2;
        r.morph = m;

        r.eye.gaze = -look; r.eye.x = (0.75 + 0.2 * v1) * s * look; r.eye.y = (0.05 + 0.2 * v2) * look; r.eye.narrow = (0.3 + 0.25 * v3) * look; r.eye.size = 0.1 * look;
        r.sq = -(0.08 + 0.08 * v3) * pre; r.tilt = (0.05 + 0.04 * v1) * s * pre;
        if (lead === 0) { r.top.aim = 0.75 * look; r.top.tip = 0.45 * look; r.top.len = 0.25 * look; }
        else if (lead === 1) { const rc = U.hold(t, 0.01, a + 0.02, a + 0.05, b - 0.02); r.reach.len = 0.55 * rc; r.reach.width = 0.12 * rc; r.top.aim = 0.3 * look; }
        else { r.tilt += 0.06 * s * look; r.x = 2.5 * s * look; r.bottom.rot = -0.3 * s * look; r.top.aim = 0.4 * look; }

        const bh = U.pulse(t, h1 - 0.1, h1 - 0.02);
        if (v1 < 0.4) r.y = -(3 + 4 * v2) * air(t, h1 - 0.1, h1 - 0.02, 1); else if (v1 < 0.75) r.scale = (0.04 + 0.04 * v2) * bh; else r.x += (2 + 2 * v2) * s * Math.sin(TAU * (t - h1 + 0.1) / 0.08) * bh;

        if (proud) {
          if (bv === 0) { r.eye.glow = 0.55 * bt; r.eye.narrow -= 0.3 * bt; r.poles.len = 0.4 * bt; r.top.tip = 0.6 * bt; r.y -= 4 * air(t, d - 0.03, 0.99, 1); }
          else if (bv === 1) { r.turn = t < 1 ? s * TAU * E.inOut(cl((t - d + 0.02) / (0.98 - d), 0, 1)) : 0; r.eye.glow = 0.5 * bt; r.eye.narrow -= 0.25 * bt; r.y -= 3 * air(t, d - 0.02, 0.98, 1); }
          else { r.sq += 0.14 * U.pulse(t, d - 0.03, d + 0.04) + 0.05 * U.decay(cl((t - d - 0.03) / (0.99 - d), 0, 1), 2, 4); r.eye.glow = 0.45 * bt; r.eye.size = 0.15 * bt; r.top.len = 0.5 * bt; }
        } else {
          if (bv === 0) { r.eye.gaze -= bt; r.eye.lidTilt = 0.45 * s * bt; r.tilt -= 0.09 * s * bt; r.eye.narrow += 0.2 * bt; r.eye.glow = 0.25 * bt; r.top.rot = 0.25 * s * bt; }
          else if (bv === 1) { const dt2 = (0.99 - d) / 2; r.eye.gaze -= bt; r.eye.x += 0.8 * s * U.hold(t, d - 0.02, d + 0.01, d + dt2 * 0.6, d + dt2); r.eye.narrow -= 0.3 * U.pulse(t, d + dt2, 0.99); r.eye.glow = 0.3 * bt; }
          else { r.eye.lid = 0.85 * U.pulse(t, d - 0.01, d + 0.05); r.tilt += 0.05 * Math.sin(TAU * 2 * cl((t - d) / (0.99 - d), 0, 1)) * bt; r.eye.glow = 0.2 * bt; }
        }
        r.top.rot += (0.24 + 0.12 * v2) * U.decay(U.lag(t, d - 0.04), 2, 4); r.bottom.rot += -(0.14 + 0.1 * v1) * U.decay(U.lag(t, d - 0.02 + 0.02 * v3), 2, 4);
        if (ex) ex(t, r, c, i, m, s);
      } });
  }


  mimic("mim-figm-divider", "figM", "fa-divider", 4000, { pr: ["pose-to-pose", "secondary-action"] });
  mimic("mim-figm-timeloop", "figM", "fa-flow", 4200, { beat: "curious", pr: ["pose-to-pose", "secondary-action"] });
  mimic("mim-figm-fields", "figM", "fa-fields", 4400, { pr: ["secondary-action", "pose-to-pose"] });
  mimic("mim-figm-method", "figM", "fa-method", 5000, { A: [0.05, 0.2, 0.8, 0.94], pr: ["pose-to-pose", "secondary-action"] });
  mimic("mim-figm-sizebar", "figM", "fa-sizebar", 4200, { pr: ["squash-stretch", "exaggeration"],
    extra(t, r, c, i) { const v = vary(i.seed); r.sq -= (0.16 + 0.1 * v[0]) * U.hold(t, 0.0, 0.05, 0.07, 0.12); r.scale += (0.12 + 0.08 * v[1]) * U.decay(U.lag(t, 0.9), 1.5, 3); } });

  mimic("mim-fig1-torus", "fig1", "fa-torus", 4200, { beat: "curious", pr: ["solid-drawing", "secondary-action"] });
  mimic("mim-fig1-straighten", "fig1", "fa-tube", 4200, { pr: ["solid-drawing", "exaggeration"] });
  mimic("mim-fig1-slices", "fig1", "fa-slices", 4200, { beat: "curious", pr: ["pose-to-pose", "secondary-action"] });

  mimic("mim-fig2-chain", "fig2", "fa-chain", 4400, { pr: ["secondary-action", "exaggeration"] });
  mimic("mim-fig2-spectrum", "fig2", "fa-qspec", 4400, { pr: ["exaggeration", "squash-stretch"] });
  mimic("mim-fig2-drift", "fig2", "fa-drift", 4000, { beat: "curious", pr: ["solid-drawing", "secondary-action"] });

  mimic("mim-figs2-bumps", "figS2", "fa-bumps", 4400, { pr: ["exaggeration", "squash-stretch"] });
  mimic("mim-figs2-count", "figS2", "fa-count", 4400, { beat: "curious", pr: ["pose-to-pose", "secondary-action"] });
  mimic("mim-figs2-cut", "figS2", "fa-cut", 4600, { pr: ["pose-to-pose", "secondary-action"] });

  mimic("mim-fig3-curves", "fig3", "fa-qcurve", 4400, { beat: "curious", glyph: "question", pr: ["secondary-action", "exaggeration"] });
  mimic("mim-fig3-loss", "fig3", "fa-qloss", 4600, { pr: ["pose-to-pose", "secondary-action"] });
  mimic("mim-fig3-axes", "fig3", "fa-qaxes", 4200, { beat: "curious", pr: ["exaggeration", "pose-to-pose"] });

  mimic("mim-figg5-splat", "figG5", "fa-g2d", 4400, { beat: "curious", pr: ["pose-to-pose", "secondary-action"] });
  mimic("mim-figg5-product", "figG5", "fa-gprod", 4400, { pr: ["exaggeration", "squash-stretch"] });
  mimic("mim-figg5-modes", "figG5", "fa-gmodes", 4400, { pr: ["pose-to-pose", "secondary-action"] });

  mimic("mim-figs1-blob", "figS1", "fa-vblob", 4200, { pr: ["pose-to-pose", "squash-stretch"] });
  mimic("mim-figs1-product", "figS1", "fa-vxprod", 4200, { beat: "curious", pr: ["squash-stretch", "exaggeration"] });
  mimic("mim-figsum-pileup", "figSum", "fa-pile", 4600, { pr: ["exaggeration", "secondary-action"] });
  mimic("mim-figsum-layers", "figSum", "fa-layers", 4400, { beat: "curious", pr: ["solid-drawing", "pose-to-pose"] });
  mimic("mim-figg1-envelope", "figG1", "fa-g1", 4200, { beat: "curious", pr: ["squash-stretch", "pose-to-pose"] });
  mimic("mim-figg1-band", "figG1", "fa-g1band", 4200, { pr: ["pose-to-pose", "secondary-action"] });
})();
} catch (e) { console.warn("companion pack fig_a", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("fig_b");


(function packFigB() {
  const P = typeof GSPet === "object" ? GSPet : null; if (!P) return;
  const E = P.ease, U = P.util, TAU = Math.PI * 2;
  const sgn = v => v < 0 ? -1 : 1, fr = v => v - Math.floor(v);
  const air = (t, a, b, h) => t > a && t < b ? U.arc((t - a) / (b - a), h) : 0;


  const midX = b => b.left != null && b.right != null ? (b.left + b.right) / 2 : b.w != null ? b.x + b.w / 2 : b.x;
  const sideOf = c => { const b = c.figure || c.text, x = b ? midX(b) : NaN; return Number.isFinite(x) && Math.abs(x - c.body.x) > 4 ? sgn(x - c.body.x) : sgn(c.focus.dx || -1); };


  const forFig = ids => c => { const f = c.figure; if (!f || !f.id || !f.visit || f.mimic) return true; if (ids.indexOf(f.id) < 0) return false;
    const b = c.body; return !(b && b.x > f.left && b.x < f.right && b.y > f.top && b.y < f.bottom); };



  const PAL = { gs: [[98, 54, 180], [174, 146, 242]], truth: [[17, 26, 36], [229, 234, 240]], qout: [[194, 51, 77], [238, 106, 128]], qin: [[95, 118, 142], [143, 163, 184]],
    nfp: [[0, 158, 115], [17, 153, 122]], four: [[0, 114, 178], [58, 136, 204]], haar: [[204, 121, 167], [208, 90, 140]], nf: [[86, 180, 233], [59, 155, 203]],
    splat: [[179, 163, 217], [110, 95, 158]], phi: [[106, 75, 176], [165, 139, 230]], ink2: [[70, 82, 99], [174, 184, 196]], grey: [[181, 190, 201], [74, 85, 101]],
    cold: [[76, 138, 88], [125, 192, 138]], hot: [[178, 58, 111], [217, 98, 154]], ok: [[47, 143, 91], [92, 201, 140]] };
  const FB = { gs: "disc", truth: "ink", qout: "core0", qin: "in", nfp: "in", four: "in", haar: "heat:0.3", nf: "in", splat: "heat:0.08", phi: "disc", ink2: "ink", grey: "ink", cold: "in", hot: "core0", ok: "in" };
  const CSSK = { gs: "--m-gs", truth: "--truth", qout: "--qout", qin: "--qin", nfp: "--m-nfp", four: "--m-four", haar: "--m-haar", nf: "--m-nf", splat: "--m-splat", phi: "--phi", ink2: "--ink-2", grey: "--zonal", cold: "--cold", hot: "--hot", ok: "--ok" };
  const cssOn = !!(P.debug && typeof P.debug.colour === "function");
  const col = (k, c) => cssOn ? CSSK[k] : c && c.cvd ? FB[k] : PAL[k][c && c.theme === "dark" ? 1 : 0];


  const Q = { p: 0, k: 0, m: 1 };
  function split(j, n, F) { let a = 0; for (let p = 0; p < F.length; p++) { const b = p === F.length - 1 ? n : Math.round(n * F[p]); if (j < b || p === F.length - 1) { Q.p = p; Q.k = j - a; Q.m = Math.max(1, b - a); return Q; } a = b; } return Q; }
  const kn = n => Math.sqrt(62 / Math.max(24, n));
  const ev = (k, m) => m > 1 ? k / (m - 1) : 0.5, mid = (k, m) => (k + 0.5) / m;

  function arcTab(f, N) { const M = 400, L = [0]; let px = -1.9, py = f(0); for (let k = 1; k <= M; k++) { const u = k / M, x = -1.9 + 3.8 * u, y = f(u); L.push(L[k - 1] + Math.hypot(x - px, y - py)); px = x; py = y; }
    const out = [], tot = L[M]; let k = 0; for (let q = 0; q <= N; q++) { const s = tot * q / N; while (k < M - 1 && L[k + 1] < s) k++; const g = L[k + 1] > L[k] ? (s - L[k]) / (L[k + 1] - L[k]) : 0; out.push(Math.min(1, (k + g) / M)); } return out; }
  const atArc = (A, s) => { const f = U.clamp(s, 0, 1) * (A.length - 1), k = Math.min(A.length - 2, Math.floor(f)); return A[k] + (A[k + 1] - A[k]) * (f - k); };

  const GRIDS = {};
  function ellGrid(m, rx, ry) { const key = m + ":" + rx + ":" + ry; if (GRIDS[key]) return GRIDS[key];
    const R = Math.max(2, Math.round(Math.sqrt(m * ry / rx))), ys = [], ws = []; let tw = 0;
    for (let k = 0; k < R; k++) { const y = ry * 0.86 * (2 * (k + 0.5) / R - 1), w = rx * Math.sqrt(Math.max(0.05, 1 - (y / ry) * (y / ry))); ys.push(y); ws.push(w); tw += w; }
    const cnt = ws.map(w => Math.max(1, Math.floor(m * w / tw))), order = ws.map((w, i) => i).sort((a, b) => ws[b] - ws[a]); let left = m - cnt.reduce((a, b) => a + b, 0);
    for (let k = 0; left > 0; k++, left--) cnt[order[k % R]]++;
    for (let k = 0; left < 0 && k < 1000; k++) { const i = order[k % R]; if (cnt[i] > 1) { cnt[i]--; left++; } }
    const pts = []; for (let r = 0; r < R; r++) for (let q = 0; q < cnt[r]; q++) pts.push([cnt[r] > 1 ? -ws[r] * 0.88 + 1.76 * ws[r] * q / (cnt[r] - 1) : 0, ys[r], r]);
    return (GRIDS[key] = pts); }


  const PL = {}, DEF = { t0: -1e9, a: 0.5, b: 0.5, side: 1, dt: 0 };
  const plOf = name => PL[name] || DEF;

  const prog = (pl, t, ms, a, b) => U.clamp(((t * 1000 - pl.t0) / ms - pl.dt - a) / (b - a), 0, 1);

  const out = (pl, x, y, r, k) => { const th = 0.1 * (pl.b - 0.5), sc = 1 + 0.08 * (pl.a - 0.5), cs = Math.cos(th), sn = Math.sin(th); return [0.95 * sc * (x * cs - y * sn), sc * (x * sn + y * cs) + SH.y, r, k]; };


  const SH = { y: 0 };
  function roomV(c, dir) { const b = c.figure || c.text; if (!b || !c.body) return 1e9; const L = b.left != null ? b.left : b.x, R = b.right != null ? b.right : b.x + (b.w || 0), T = b.top != null ? b.top : b.y, B = b.bottom != null ? b.bottom : b.y + (b.h || 0);
    if (!(c.body.x > L - 4 && c.body.x < R + 4)) return 1e9; const d = dir > 0 ? T - c.body.y : c.body.y - B; return d >= 0 ? d : 1e9; }

  const capV = (c, dir) => { const m = roomV(c, dir); return m > 1e8 ? 1 : U.clamp((m / ((c.size && c.size.r) || 29) - 1.4) / 0.6, 0, 1); };
  function shiftFrom(c) { const Rp = 45 * (c.size && c.size.unit || 0.594), up = roomV(c, -1), dn = roomV(c, 1); SH.y = up < 1e8 ? U.clamp(2.15 - up / Rp, 0, 0.7) : dn < 1e8 ? -U.clamp(2.15 - dn / Rp, 0, 0.7) : 0; }


  const PR = ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "appeal"];

  function lead(t, r, s, i) {
    const v = i.seed, w = fr(v * 7.31 + 0.13), q = fr(v * 3.77 + 0.41), look = U.hold(t, 0, 0.035 + 0.02 * w, 0.16 + 0.04 * q, 0.26 + 0.04 * q), pre = U.pulse(t, 0.03, 0.14 + 0.03 * v);
    r.eye.gaze = -look; r.eye.x = (0.7 + 0.25 * v) * s * look; r.eye.y = 0.28 * (w - 0.5) * look; r.eye.narrow = (0.25 + 0.2 * q) * look; r.eye.size = 0.12 * look;
    r.x = -(2 + 2.5 * w) * s * pre; r.sq = -(0.06 + 0.06 * q) * pre; r.tilt = (0.05 + 0.05 * v) * s * U.hold(t, 0.04, 0.1, 0.18, 0.27);
    const lp = w < 0.5 ? r.top : r.bottom; lp.rot = (0.18 + 0.12 * q) * s * U.pulse(t, 0.07 + 0.03 * v, 0.24 + 0.03 * v);
  }

  function tail(t, r, s, i, beat, c) {
    const v = i.seed, w = fr(v * 5.17 + 0.29), b = U.hold(t, 0.84, 0.9, 0.95, 1), cu = c ? capV(c, -1) : 1;
    if (beat === "proud") { const h = (4 + 3 * w) * cu; r.y += -h * air(t, 0.86, 0.97, 1); r.sq += -0.07 * U.pulse(t, 0.82, 0.87) + 0.06 * U.pulse(t, 0.86, 0.92) - 0.06 * U.pulse(t, 0.95, 1);
      r.eye.gaze += -b; r.eye.narrow += -0.35 * b; r.eye.glow += (0.45 + 0.25 * v) * b; r.eye.size += 0.12 * b; r.top.len += (0.35 + 0.2 * w) * b * cu; r.top.tip += (0.3 + 0.35 * cu) * b; if (v > 0.55) r.bottom.rot += 0.3 * s * U.pulse(t, 0.88, 0.99); }
    else if (beat === "curious") { r.tilt += (0.09 + 0.06 * w) * s * b; r.eye.gaze += -b; r.eye.x += 0.6 * s * b; r.eye.narrow += 0.3 * b; r.eye.lidTilt += 0.35 * s * b; r.top.rot += 0.3 * s * b; r.top.bend += 0.3 * b; r.eye.glow += 0.2 * b; }
    else { r.eye.gaze += -b; r.eye.lid += 0.45 * b; r.eye.glow += 0.45 * b; r.top.rot += (0.14 + 0.08 * w) * Math.sin(TAU * 4 * t) * b; r.y += -3 * cu * air(t, 0.86, 0.96, 1); }
    r.top.rot += 0.18 * s * U.decay(U.lag(t, 0.86), 2.5, 4); r.orbit.rot += 0.08 * s * U.decay(U.lag(t, 0.84), 2, 4); r.bottom.rot += -0.12 * s * U.decay(U.lag(t, 0.9), 2, 4);
  }
  const beatCue = beat => beat === "proud" ? [[0.88, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.95, dir: -Math.PI / 2, spread: 1.5 })]] : beat === "happy" ? [[0.88, (c, api) => api.fx("note", { n: 1 })]] : [];

  function mim(name, o) {
    const H = o.hold || [0.1, 0.3, 0.72, 0.88], beat = o.beat || "proud", dur = o.dur || 3600;
    P.clip(name, { tags: ["figure", "mimic", "formation"].concat(o.tags || []), figures: o.figures, mimic: true, dur, weight: o.weight || 1, cooldown: o.cooldown || 60000, form: o.form,
      principles: o.principles || PR, when: forFig(o.figures), cues: beatCue(beat),
      start(c, api, i) { PL[o.form] = { t0: c.now, a: i.seed, b: fr(i.seed * 7.31 + 0.13), side: i.side, dt: 0.02 * (i.seed - 0.5) }; },
      update(t, r, c, i) { const s = sideOf(c), d = 0.02 * (i.seed - 0.5), e2 = 0.04 * (fr(i.seed * 3.77 + 0.41) - 0.5), m = U.hold(t - d, H[0], H[1], H[2] + e2, H[3] + e2); shiftFrom(c);
        lead(t, r, s, i); r.morph = m; tail(t, r, s, i, beat, c); if (o.extra) o.extra(t, r, c, i, m, s); } });
  }

  function act(name, o) { P.clip(name, { tags: ["figure", "mimic"].concat(o.tags || []), figures: o.figures, mimic: true, dur: o.dur, weight: o.weight || 1, cooldown: o.cooldown || 60000,
    principles: o.principles, when: forFig(o.figures), cues: o.cues || [], update: o.update }); }



  const G11 = [-0.58, -0.4, -0.175, 0.41, 1.04, 1.49, 1.6, 1.67];
  const g11 = u => { const q = U.clamp(u, 0, 1) * 7, k = Math.min(6, Math.floor(q)), f = q - k; return G11[k] + (G11[k + 1] - G11[k]) * f; };
  const A11 = arcTab(g11, 120), F11 = [0.12, 0.5, 0.75, 1], BAND1 = ["haar", "nf", "splat"], BAND2 = ["nfp", "four"];
  P.form("fb-fig11-curve", { place(j, n, t, c) { const pl = plOf("fb-fig11-curve"), q = split(j, n, F11), K = kn(n);
    if (q.p === 0) { const u = ev(q.k, q.m), pu = 1 + 0.2 * Math.max(0, Math.sin(t * 4.2 - u * 7 + 6 * pl.a)); return out(pl, -1.9 + 3.8 * u, g11(u), 0.23 * K * pu, col("gs", c)); }
    if (q.p === 1) { const u = atArc(A11, mid(q.k, q.m)); return out(pl, -1.9 + 3.8 * u, g11(u), 0.145 * K, col("gs", c)); }
    const u = mid(q.k, q.m), x = -1.9 + 3.8 * u;
    if (q.p === 2) return out(pl, x, -1.68 + 0.04 * Math.sin(u * 9 + t * 1.3), 0.17 * K, col(BAND1[q.k % 3], c));
    return out(pl, x, -1.3 + 0.12 * u + 0.38 * Math.pow(u, 5) + 0.04 * Math.sin(u * 7 - t * 1.1), 0.17 * K, col(BAND2[q.k % 2], c)); } });
  mim("mb-fig11-curve", { figures: ["fig11"], form: "fb-fig11-curve", dur: 3700, weight: 1.3, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "exaggeration", "appeal"] });

  const R11 = [[-1.75, 0.12, "haar"], [-1.05, 0.3, "nf"], [-0.35, 0.38, "nfp"], [0.35, 3.05, "gs"], [1.05, 0.72, "four"], [1.75, 0.2, "splat"]], F11R = [0.1, 0.2, 0.3, 0.76, 0.88, 1];
  P.form("fb-fig11-race", { place(j, n, t, c) { const pl = plOf("fb-fig11-race"), q = split(j, n, F11R), R = R11[q.p], K = kn(n), gsq = q.p === 3;
    const u = prog(pl, t, 3600, 0.31 + (gsq ? 0.03 : 0.015 * q.p), gsq ? 0.56 : 0.5 + 0.01 * q.p), d = R[1] * (gsq ? E.inOut(u) : E.out(u)) * (gsq ? 1 : 0.85 + 0.3 * fr(pl.a * 3 + q.p * 0.37));
    const f = ev(q.k, q.m), head = q.k === q.m - 1, wob = gsq ? 0.05 * Math.sin(t * 5 + q.k) * f : 0;
    return out(pl, R[0] + wob, -1.45 + d * f, (head ? 0.24 : gsq ? 0.13 : 0.16) * K, col(R[2], c)); } });
  mim("mb-fig11-race", { figures: ["fig11"], form: "fb-fig11-race", dur: 3600, beat: "proud", hold: [0.1, 0.28, 0.74, 0.9],
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "exaggeration"] });

  const DY11 = [0, 4.7, 10.5, 25.7, 42, 54, 57, 58.5];
  act("mb-fig11-dive", { figures: ["fig11"], dur: 3600, principles: ["anticipation", "squash-stretch", "arcs", "overlapping", "follow-through", "slow-in-out", "timing", "exaggeration"],
    cues: [[0.66, (c, api) => api.fx("spark", { n: 2, y: c.size.r * 0.4, spread: 2 })]],
    update(t, r, c, i) { const s = sideOf(c), v = i.seed, w = fr(v * 7.31 + 0.13), hp = 0.068 + 0.006 * w, t1 = 0.1 + 7 * hp, kk = Math.min(0.92 + 0.16 * v, Math.max(0.2, (roomV(c, 1) - c.size.r * 1.15) / 58 / (c.small ? 0.72 : 1)));
      let y = 0, sq = 0;
      if (t >= 0.1 && t < t1) { const qq = (t - 0.1) / hp, k = Math.min(6, Math.floor(qq)), f = qq - k; y = (DY11[k] + (DY11[k + 1] - DY11[k]) * E.inOut(f)) * kk - U.arc(f, 2.5 + 2 * w); sq = 0.05 * U.pulse(f, 0.15, 0.6) - 0.1 * U.pulse(f, 0.72, 1); }
      else if (t >= t1 && t < 0.78) y = DY11[7] * kk;
      else if (t >= 0.78 && t < 0.95) { const f = (t - 0.78) / 0.17; y = DY11[7] * kk * (1 - E.inOut(f)) - U.arc(f, 12 + 6 * v); sq = 0.12 * U.pulse(f, 0.12, 0.6) - 0.15 * U.pulse(f, 0.84, 1); }
      sq += -0.1 * U.pulse(t, 0.05, 0.11) - 0.07 * U.pulse(t, t1 - 0.01, t1 + 0.06) - 0.06 * U.pulse(t, 0.74, 0.79) + 0.05 * U.decay(U.lag(t, 0.95), 1.5, 3);
      const look = U.hold(t, 0, 0.05, t1, t1 + 0.04), up = U.hold(t, t1 + 0.02, t1 + 0.07, 0.76, 0.82), proud = U.hold(t, t1 + 0.04, t1 + 0.1, 0.76, 0.86);
      r.y = y; r.sq = sq; r.x = -2.5 * s * U.pulse(t, 0.02, 0.1) + 2 * s * look * (1 - look * 0.4);
      r.eye.gaze = -(look + up); r.eye.x = 0.45 * s * look + 0.25 * s * up; r.eye.y = 0.6 * look - (0.75 + 0.15 * w) * up; r.eye.narrow = 0.3 * look - 0.35 * up; r.eye.glow = 0.55 * proud;
      r.tilt = 0.06 * s * look * Math.sin(TAU * 3.5 * U.clamp((t - 0.1) / (t1 - 0.1), 0, 1)) - 0.05 * s * up;
      r.top.len = 0.4 * proud * capV(c, -1); r.top.tip = 0.6 * proud; r.top.rot = 0.25 * s * U.decay(U.lag(t, t1 - 0.02), 2.5, 4) + 0.2 * s * U.decay(U.lag(t, 0.95), 2, 4);
      r.bottom.rot = -0.18 * s * U.decay(U.lag(t, t1), 2, 4); r.orbit.rot = 0.1 * U.decay(U.lag(t, 0.94), 2, 4); } });



  P.form("fb-fig9-grid", { place(j, n, t, c) { const pl = plOf("fb-fig9-grid"), per = Math.floor(n / 6), tile = Math.min(5, Math.floor(j / per)), k = j - per * tile, m = tile === 5 ? n - per * 5 : per, K = kn(n);
    const cols = 3, rows = Math.ceil(m / cols), lx = (k % cols - 1) * 0.34, ly = rows > 1 ? (Math.floor(k / cols) / (rows - 1) - 0.5) * (rows > 2 ? 0.72 : 0.4) : 0;
    const cx = (tile % 3 - 1) * 1.33, cy = (tile < 3 ? -1 : 1) * 0.7, v = Math.sin(3.6 * ly - 1.7 * lx + tile * 1.9 + 0.6 * t + 4 * pl.a), crisp = tile === 0;
    const a = prog(pl, t, 3600, 0.3 + 0.045 * tile, 0.37 + 0.045 * tile), pop = 0.1 + 0.9 * E.back(a, 1.4), gl = crisp ? 1 + 0.16 * U.pulse(prog(pl, t, 3600, 0.6, 0.72), 0, 1) : 1;
    const kc = crisp || Math.abs(v) > 0.5 ? (v > 0 ? "out" : "in") : col("grey", c);
    return out(pl, cx + lx, cy + ly, (crisp ? 0.22 : 0.27) * Math.sqrt(K) * pop * gl, kc); } });
  mim("mb-fig9-grid", { figures: ["fig9"], form: "fb-fig9-grid", dur: 3600, weight: 1.2, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "appeal"] });

  const ROWS9 = ["nfp", "four", "nf", "gs", "haar"];
  P.form("fb-fig9-rank", { place(j, n, t, c) { const pl = plOf("fb-fig9-rank"), per = Math.floor(n / 5), row = Math.min(4, Math.floor(j / per)), k = j - per * row, m = row === 4 ? n - per * 4 : per, K = kn(n);
    const u = prog(pl, t, 3600, 0.33, 0.58), e = E.inOut(u), gs = row === 3, eo = E.inOut(U.clamp((u - 0.12) / 0.88, 0, 1));
    const rank = gs ? 3 - 3 * e : row < 3 ? row + eo : row, bend = gs ? -pl.side * 0.45 * Math.sin(Math.PI * e) : 0, x = -1.55 + 3.1 * ev(k, m) + bend, ld = k === 0;
    return out(pl, x, -1.4 + 0.7 * rank, (ld ? 0.2 : gs ? 0.16 : 0.13) * K * (gs ? 1 + 0.12 * U.pulse(u, 0.9, 1) : 1), ld || gs ? col(ROWS9[row], c) : col("ink2", c)); } });
  mim("mb-fig9-rank", { figures: ["fig9"], form: "fb-fig9-rank", dur: 3600, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "arcs", "staging", "timing"] });

  const T9 = [0.12, 0.19, 0.26, 0.33, 0.4, 0.56, 0.63, 0.7];
  act("mb-fig9-sizes", { figures: ["fig9"], dur: 3500, principles: ["anticipation", "squash-stretch", "overlapping", "follow-through", "slow-in-out", "timing", "pose-to-pose", "appeal"],
    cues: [[0.44, (c, api) => api.fx("spark", { n: 2, y: -c.size.r * 0.7, dir: -Math.PI / 2, spread: 1.2 })], [0.84, (c, api) => api.fx("ring", { n: 1 })]],
    update(t, r, c, i) { const s = sideOf(c), v = i.seed, w = fr(v * 7.31 + 0.13), st = 0.06 + 0.012 * v;
      let sc = 0, cl = 0, tick = 0; for (let k = 1; k < 8; k++) { const a = T9[k] + 0.01 * (w - 0.5); sc -= st * E.out(U.clamp((t - a) / 0.03, 0, 1)); cl += U.pulse(t, a - 0.005, a + 0.035); tick += U.decay(U.clamp((t - a) / 0.12, 0, 1), 1.5, 4); }
      const back = E.back(U.clamp((t - 0.74) / 0.12, 0, 1), 1.8), pause = U.hold(t, 0.41, 0.44, 0.52, 0.56), look = U.hold(t, 0, 0.05, 0.72, 0.8);
      r.scale = sc * (1 - back); r.sq = -0.08 * cl - 0.1 * U.pulse(t, 0.04, 0.11) + 0.05 * U.decay(U.lag(t, 0.8), 2, 4);
      r.eye.gaze = -look; r.eye.x = 0.6 * s * look - 0.5 * s * pause; r.eye.y = 0.15 * look - 0.3 * pause; r.eye.narrow = 0.3 * look - 0.45 * pause; r.eye.glow = 0.6 * pause + 0.5 * U.pulse(t, 0.8, 0.98);
      const cu = capV(c, -1); r.top.rot = 0.22 * s * tick; r.top.tip = 0.6 * pause; r.top.len = (0.3 * pause + 0.35 * U.pulse(t, 0.8, 0.98)) * cu; r.tilt = 0.05 * s * look - 0.06 * s * pause;
      r.bottom.rot = -0.1 * s * tick; r.x = -2 * s * U.pulse(t, 0.03, 0.11); r.y = -6 * cu * air(t, 0.83, 0.96, 1); } });



  const G13 = [["disc"], ["orbit"], ["lower", "line"], ["top"], ["bottom"], ["core0"], ["core1"], ["core2"]];
  act("mb-fig13-assemble", { figures: ["fig13"], dur: 3800, weight: 1.3, principles: ["anticipation", "staging", "timing", "overlapping", "follow-through", "slow-in-out", "squash-stretch", "appeal"],
    cues: [[0.69, (c, api) => api.fx("spark", { n: 4, y: -c.size.r * 0.2, spread: 3 })], [0.88, (c, api) => api.fx("note", { n: 1 })]],
    update(t, r, c, i) { const s = sideOf(c), v = i.seed, w = fr(v * 7.31 + 0.13), look = U.hold(t, 0, 0.05, 0.12, 0.2), gap = 0.058 + 0.008 * w;
      for (let g = 0; g < 8; g++) { const T = 0.22 + g * gap, off = U.hold(t, 0.09 + 0.006 * g, 0.15, T, T + 0.03), pop = U.pulse(t, T + 0.01, T + 0.09), L = G13[g];
        for (let k = 0; k < L.length; k++) { const q = r[L[k]]; q.alpha = -0.9 * off; q.scale = (0.22 + 0.1 * w) * pop; } }
      const done = 0.22 + 8 * gap, proud = U.hold(t, done, done + 0.05, 0.9, 0.98);
      r.eye.gaze = -look - proud; r.eye.x = 0.8 * s * look; r.eye.narrow = 0.3 * look - 0.4 * proud; r.eye.glow = 0.7 * proud + 0.4 * U.pulse(t, done - 0.06, done + 0.04);
      r.sq = -0.08 * U.pulse(t, 0.03, 0.1) + 0.1 * U.pulse(t, done, done + 0.08) - 0.06 * U.pulse(t, done + 0.07, done + 0.14);
      const cu = capV(c, -1); r.y = (-6 * air(t, done, done + 0.12, 1) - (3 + 2 * v) * air(t, 0.86, 0.97, 1)) * cu; r.x = -2.5 * s * U.pulse(t, 0.02, 0.1);
      r.top.len += 0.4 * proud * cu; r.top.tip += 0.6 * proud; r.top.rot = 0.2 * s * U.decay(U.lag(t, done), 2.5, 4) + 0.2 * s * U.pulse(t, 0.05, 0.16);
      r.orbit.rot = 0.1 * U.decay(U.lag(t, done + 0.02), 2, 4); r.tilt = 0.06 * s * look; } });

  const L13 = k => k <= 5 ? -0.22 + 1.17 * (k - 1) / 4 : 0.95 - 2.65 * (k - 5) / 26 + 0.07 * Math.sin(k * 2.3);
  const y13 = u => -0.3 - 0.85 * L13(1 + 30 * U.clamp(u, 0, 1)), A13 = arcTab(y13, 120);
  P.form("fb-fig13-spectrum", { place(j, n, t, c) { const pl = plOf("fb-fig13-spectrum"), q = split(j, n, [0.42, 1]), K = kn(n), u = atArc(A13, mid(q.k, q.m)), x = -1.9 + 3.8 * u, y = y13(u);
    if (q.p === 0) return out(pl, x, y, 0.11 * K, col("truth", c));
    const g = Math.min(7, Math.floor(u * 8)), a = prog(pl, t, 3800, 0.3 + 0.045 * g, 0.37 + 0.045 * g), e = E.back(a, 1.2);
    return out(pl, x, 1.6 + (y + 0.05 - 1.6) * e - 0.3 * U.pulse(a, 0, 1), (0.08 + 0.06 * a) * K, col("gs", c)); } });
  mim("mb-fig13-spectrum", { figures: ["fig13"], form: "fb-fig13-spectrum", dur: 3800, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "arcs"] });

  P.form("fb-fig13-maps", { place(j, n, t, c) { const pl = plOf("fb-fig13-maps"), per = Math.floor(n / 4), tile = Math.min(3, Math.floor(j / per)), k = j - per * tile, m = tile === 3 ? n - per * 3 : per, K = kn(n);
    const cols = m >= 12 ? 5 : 3, rows = Math.ceil(m / cols), right = tile % 2 === 1, pot = tile >= 2, fx = ev(k % cols, cols);
    const lx = (fx - 0.5) * 1.2, ly = rows > 1 ? (Math.floor(k / cols) / (rows - 1) - 0.5) * 0.72 : 0, v = Math.sin(4.2 * ly - 1.4 * lx + (pot ? 1.3 : 0) + 0.5 * t + 3 * pl.a);
    const on = right ? prog(pl, t, 3600, 0.31 + 0.26 * fx, 0.37 + 0.26 * fx) : 1, kc = on < 0.5 ? col("grey", c) : pot ? (v > 0 ? col("phi", c) : col("haar", c)) : v > 0 ? "out" : "in";
    return out(pl, (right ? 0.95 : -0.95) + lx, (pot ? 0.66 : -0.66) + ly, (0.16 + 0.14 * E.back(on, 1.5)) * Math.sqrt(K), kc); } });
  mim("mb-fig13-maps", { figures: ["fig13"], form: "fb-fig13-maps", dur: 3600, beat: "happy",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "appeal"] });



  P.form("fb-fig6-maps", { place(j, n, t, c) { const pl = plOf("fb-fig6-maps"), per = Math.floor(n / 3), tile = Math.min(2, Math.floor(j / per)), k = j - per * tile, m = tile === 2 ? n - per * 2 : per, K = kn(n);
    const cols = m >= 18 ? 5 : 4, rows = Math.ceil(m / cols), lx = (ev(k % cols, cols) - 0.5) * 0.82, ly = rows > 1 ? (Math.floor(k / cols) / (rows - 1) - 0.5) * 0.85 : 0;
    const v = Math.sin(4.2 * ly + 1.5 * lx + 0.7 * t + 5 * pl.a), blur = tile === 1, gl = tile === 2 ? 1 + 0.14 * U.pulse(prog(pl, t, 3600, 0.56, 0.7), 0, 1) : 1;
    return out(pl, (tile - 1) * 1.38 + lx, ly, (blur ? 0.27 : 0.19) * Math.sqrt(K) * gl, blur && Math.abs(v) < 0.5 ? col("grey", c) : v > 0 ? "out" : "in"); } });
  mim("mb-fig6-maps", { figures: ["fig6"], form: "fb-fig6-maps", dur: 3600, weight: 1.2, beat: "curious",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "appeal"] });

  P.form("fb-fig6-count", { place(j, n, t, c) { const pl = plOf("fb-fig6-count"), cols = n >= 56 ? 10 : 8, rows = Math.ceil(n / cols), cc = j % cols, rr = Math.floor(j / cols), K = kn(n);
    const fx = (ev(cc, cols) - 0.5) * 3.6, fy = rows > 1 ? (rr / (rows - 1) - 0.5) * 1.9 : 0, gx = Math.min(2, Math.floor(cc * 3 / cols)), gy = Math.min(1, Math.floor(rr * 2 / rows));
    const cx = (gx - 1) * 1.2, cy = (gy - 0.5) * 0.95, h = fr(j * 0.618034 + pl.a), a = prog(pl, t, 3800, 0.32 + 0.2 * h, 0.44 + 0.2 * h), e = E.inOut(a);
    const vf = Math.sin(4.4 * fy + 1.2 * fx + 0.5 + 0.4 * t), coarse = (gx + gy) % 2 === 0;
    return out(pl, cx + (fx - cx) * e, cy + (fy - cy) * e, (0.5 - 0.31 * e) * K, (e < 0.5 ? coarse : vf > 0) ? "out" : "in"); } });
  mim("mb-fig6-count", { figures: ["fig6"], form: "fb-fig6-count", dur: 3800, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "secondary-action"] });

  P.form("fb-fig6-pair", { place(j, n, t, c) { const pl = plOf("fb-fig6-pair"), half = Math.floor(n / 2), right = j >= half, k = right ? j - half : j, m = right ? n - half : half, K = kn(n);
    const rr = Math.sqrt((k + 0.5) / m), a = k * 2.39996 + pl.a * 3;
    if (!right) return out(pl, -1.05 + 0.8 * rr * Math.cos(a), 0.8 * rr * Math.sin(a), (0.31 - 0.1 * rr) * K, "out");
    const g = ellGrid(m, 0.72, 1.0)[k], ph = Math.floor(fr(t * 0.45 + pl.a) * 2);
    return out(pl, 1.05 + g[0], g[1], 0.21 * K, (g[2] + ph) % 2 ? "in" : "out"); } });
  mim("mb-fig6-pair", { figures: ["fig6"], form: "fb-fig6-pair", dur: 3500, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "secondary-action", "appeal"] });



  const STP = [[-1.95, 1.05], [-0.65, 1.05], [-0.65, 0.2], [0.65, 0.2], [0.65, -0.65], [1.95, -0.65]], STL = [1.3, 0.85, 1.3, 0.85, 1.3];
  const PXY = [0, 0];
  function pathAt(s) { let k = 0; while (k < 4 && s > STL[k]) { s -= STL[k]; k++; } const f = U.clamp(s / STL[k], 0, 1); PXY[0] = STP[k][0] + (STP[k + 1][0] - STP[k][0]) * f; PXY[1] = STP[k][1] + (STP[k + 1][1] - STP[k][1]) * f; return PXY; }
  const STC = [[-1.3, 0.78], [0, -0.07], [1.3, -0.92]], EYE = [[0, 0, 0.2, "core0"], [0.08, -0.08, 0.15, "core1"], [0.15, -0.15, 0.1, "core2"]];
  P.form("fb-figst-steps", { place(j, n, t, c) { const pl = plOf("fb-figst-steps"), K = kn(n), u2 = prog(pl, t, 3600, 0.34, 0.44), u3 = prog(pl, t, 3600, 0.48, 0.58);
    if (j >= n - 3) { const e = EYE[j - (n - 3)], a = E.inOut(u2), b = E.inOut(u3), x = STC[0][0] + (STC[1][0] - STC[0][0]) * a + (STC[2][0] - STC[1][0]) * b,
        y = STC[0][1] + (STC[1][1] - STC[0][1]) * a + (STC[2][1] - STC[1][1]) * b - U.arc(u2, 0.45) - U.arc(u3, 0.45);
      return out(pl, x + e[0], y + e[1], e[2] * K, e[3]); }
    const s = 5.6 * mid(j, n - 3), ext = 1.3 + 2.15 * E.out(u2) + 2.15 * E.out(u3), p = pathAt(Math.min(s, ext)), st = s < 1.3 ? 0 : s < 3.45 ? 1 : 2;
    return out(pl, p[0], p[1], 0.15 * K, col(st === 0 ? "splat" : st === 1 ? "phi" : "gs", c)); } });
  mim("mb-figst-steps", { figures: ["figSt"], form: "fb-figst-steps", dur: 3600, weight: 1.2, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "arcs", "timing", "appeal"] });

  const Lst = k => k <= 5 ? -0.25 + 1.2 * (k - 1) / 4 : 0.95 - 2.6 * Math.pow((k - 5) / 26, 0.85) + 0.06 * Math.sin(k * 2.1);
  const yst = u => -0.45 - 0.72 * Lst(1 + 30 * U.clamp(u, 0, 1)), Ast = arcTab(yst, 120);
  P.form("fb-figst-spectrum", { place(j, n, t, c) { const pl = plOf("fb-figst-spectrum"), q = split(j, n, [0.38, 0.8, 1]), K = kn(n);
    const kc = 9 + 8 * E.inOut(prog(pl, t, 3800, 0.42, 0.5)) + 15 * E.inOut(prog(pl, t, 3800, 0.56, 0.64)), floor = 1.3;
    const u = q.p === 2 ? 0.18 + 0.8 * fr(q.k * 0.618034 + 0.3) : atArc(Ast, mid(q.k, q.m)), k = 1 + 30 * u, x = -1.9 + 3.8 * u, yt = yst(u), yf = k <= kc ? yt : yt + (floor - yt) * Math.min(1, (k - kc) / 1.6);
    if (q.p === 0) return out(pl, x, yt, 0.1 * K, col("truth", c));
    if (q.p === 1) return out(pl, x, yf + 0.03, 0.12 * K, col("gs", c));
    const gap = yf - yt; return out(pl, x, (yf + yt) / 2, U.clamp(0.38 * gap, 0.02, 0.3) * K, col("splat", c)); } });
  mim("mb-figst-spectrum", { figures: ["figSt"], form: "fb-figst-spectrum", dur: 3800, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "pose-to-pose"] });

  act("mb-figst-climb", { figures: ["figSt"], dur: 3500, principles: ["anticipation", "squash-stretch", "arcs", "overlapping", "follow-through", "slow-in-out", "timing", "appeal"],
    cues: [[0.66, (c, api) => api.fx("spark", { n: 3, y: -c.size.r, dir: -Math.PI / 2, spread: 1.6 })]],
    update(t, r, c, i) { const s = sideOf(c), v = i.seed, w = fr(v * 7.31 + 0.13), H = Math.min(9 + 3 * v, Math.max(3, (roomV(c, -1) - c.size.r * 1.15) / 3.3 / (c.small ? 0.72 : 1)));
      let y = 0, sq = 0, lv = 0; for (let k = 0; k < 3; k++) { const a = 0.13 + 0.16 * k + 0.01 * w, f = U.clamp((t - a) / 0.11, 0, 1); y -= H * E.inOut(f) + (f > 0 && f < 1 ? U.arc(f, 5 + 2 * w) : 0);
        sq += -0.1 * U.pulse(t, a - 0.05, a) + 0.08 * U.pulse(t, a, a + 0.06) - 0.12 * U.pulse(t, a + 0.1, a + 0.15); lv += E.out(U.clamp((t - a - 0.11) / 0.04, 0, 1)); }
      const down = U.clamp((t - 0.8) / 0.15, 0, 1); y = y * (1 - E.inOut(down)) - U.arc(down, 8); sq += 0.08 * U.pulse(t, 0.8, 0.88) - 0.14 * U.pulse(t, 0.93, 1) + 0.04 * U.decay(U.lag(t, 0.96), 1.5, 3);
      const top = U.hold(t, 0.6, 0.66, 0.78, 0.84), look = U.hold(t, 0, 0.05, 0.58, 0.64), on = lv / 3 * (1 - down);
      r.y = y; r.sq = sq; r.eye.gaze = -look - top; r.eye.x = 0.3 * s * look; r.eye.y = -0.45 * look; r.eye.narrow = 0.2 * look - 0.4 * top; r.eye.glow = 0.75 * on + 0.2 * top;
      r.top.root = -0.55 * top; r.bottom.root = -2.6 * top; r.poles.len = 0.15 * on + 0.35 * top; r.poles.tip = 0.6 * top; r.top.rot = 0.2 * s * U.decay(U.lag(t, 0.3), 3, 4) + 0.15 * U.decay(U.lag(t, 0.95), 2, 4);
      r.tilt = 0.05 * s * Math.sin(TAU * 1.5 * U.clamp((t - 0.12) / 0.5, 0, 1)) * look; r.x = -2 * s * U.pulse(t, 0.02, 0.1); } });



  const GB = [[0, 1.0, 0.3], [-0.66, -0.62, 0.29], [0.66, -0.62, 0.29]];
  const gss = (b, x) => GB[b][1] * Math.exp(-(x - GB[b][0]) * (x - GB[b][0]) / (2 * GB[b][2] * GB[b][2]));
  P.form("fb-fig5-build", { place(j, n, t, c) { const pl = plOf("fb-fig5-build"), x = -1.95 + 3.9 * mid(j, n), b = j % 3, K = kn(n), d = 0.12 * (pl.side > 0 ? j / n : 1 - j / n);
    const a = prog(pl, t, 3800, 0.44 + d, 0.52 + d), e = E.inOut(a), yA = 0.2 - 1.25 * gss(b, x), yB = 0.2 - 1.25 * (gss(0, x) + gss(1, x) + gss(2, x));
    return out(pl, x, yA + (yB - yA) * e - 0.15 * U.pulse(a, 0, 1), (0.1 + 0.035 * e) * K, e > 0.5 ? col("gs", c) : col("ink2", c)); } });
  mim("mb-fig5-build", { figures: ["fig5"], form: "fb-fig5-build", dur: 3800, beat: "happy",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "appeal"] });

  P.form("fb-fig5-spectrum", { place(j, n, t, c) { const pl = plOf("fb-fig5-spectrum"), q = split(j, n, [0.5, 0.72, 1]), K = kn(n), br = 0.5 - 0.5 * Math.cos(t * 1.9 + pl.a * 4), xp = -0.95;
    const wd = 0.3 + 0.1 * br, hh = 2.3 * (1 - 0.2 * br), w2 = 2 * wd * wd;
    if (q.p === 0) { const v = 2 * mid(q.k, q.m) - 1, x = xp + sgn(v) * 0.95 * v * v; return out(pl, x, 1.2 - hh * Math.exp(-(x - xp) * (x - xp) / w2), 0.12 * K, col("gs", c)); }
    if (q.p === 1) { const f = mid(q.k, q.m), x = xp + (fr(q.k * 0.618034) - 0.5) * 2.2 * wd, top = 1.2 - hh * Math.exp(-(x - xp) * (x - xp) / w2); return out(pl, x, 1.2 + (top - 1.2) * (0.2 + 0.6 * f), 0.15 * K, col("splat", c)); }
    return out(pl, -1.9 + 3.8 * mid(q.k, q.m), 1.27, 0.075 * K, col("ink2", c)); } });
  mim("mb-fig5-spectrum", { figures: ["fig5"], form: "fb-fig5-spectrum", dur: 3400, beat: "curious",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "secondary-action"] });



  const y7 = u => -1.2 * Math.cos(TAU * u), A7 = arcTab(y7, 120);
  P.form("fb-fig7-cosine", { place(j, n, t, c) { const pl = plOf("fb-fig7-cosine"), K = kn(n);
    if (j >= n - 4) { const a = prog(pl, t, 3600, 0.3, 0.74), ph = 0.25 + 0.72 * (0.5 - 0.5 * Math.cos(TAU * a)), x = -1.9 + 3.8 * ph, y = y7(ph), k = j - (n - 4), ang = k * 2.1 + t * 3;
      return out(pl, x + (k ? 0.13 * Math.cos(ang) : 0), y + (k ? 0.13 * Math.sin(ang) : 0), (k ? 0.12 : 0.27) * K, y < 0 ? col("qout", c) : col("qin", c)); }
    const q = split(j, n - 4, [0.8, 1]);
    if (q.p === 0) { const u = atArc(A7, mid(q.k, q.m)); return out(pl, -1.9 + 3.8 * u, y7(u), 0.11 * K, col("truth", c)); }
    return out(pl, -1.9 + 3.8 * mid(q.k, q.m), 0, 0.06 * K, col("grey", c)); } });
  mim("mb-fig7-cosine", { figures: ["fig7"], form: "fb-fig7-cosine", dur: 3600, beat: "curious",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "arcs", "timing"] });

  P.form("fb-fig7-pair", { place(j, n, t, c) { const pl = plOf("fb-fig7-pair"), K = kn(n);
    if (j === n - 2) return out(pl, -1.45, -0.78, 0.24 * K, col("cold", c));
    if (j === n - 1) return out(pl, -1.45, 0.78, 0.24 * K, col("hot", c));
    const half = Math.floor((n - 2) / 2), two = j >= half, k = two ? j - half : j, m = two ? n - 2 - half : half, g = ellGrid(m, 1.25, 0.55)[k];
    const sl = two ? 0.5 - 0.5 * Math.cos(TAU * prog(pl, t, 3600, 0.3, 0.74)) : 0, flip = sl > 0.5 ? 1 : 0;
    return out(pl, 0.2 + g[0], (two ? 0.78 : -0.78) + g[1] + 0.12 * Math.sin(Math.PI * sl), 0.21 * K, (g[2] + flip) % 2 ? "in" : "out"); } });
  mim("mb-fig7-pair", { figures: ["fig7"], form: "fb-fig7-pair", dur: 3600, beat: "happy",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "secondary-action", "appeal"] });



  const B10 = [[-1.25, -1, 0.9, "qout", 0], [-1.25, 1, 0.3, "qin", 0], [-0.78, -1, 0.65, "truth", 0], [0.72, -1, 0.9, "qout", 2.0], [0.72, 1, 0.3, "qin", 1.6], [1.19, -1, 0.65, "truth", 0]];
  P.form("fb-fig10-bars", { place(j, n, t, c) { const pl = plOf("fb-fig10-bars"), q = split(j, n, [0.12, 0.22, 0.27, 0.36, 0.62, 0.86, 1]), K = kn(n);
    if (q.p === 0) return out(pl, -1.9 + 3.8 * mid(q.k, q.m), 0.1, 0.06 * K, col("grey", c));
    const B = B10[q.p - 1], e = B[4] ? E.back(prog(pl, t, 3600, 0.34, 0.58), 1.3) : 0, L = B[2] + (B[4] - B[2]) * e * (B[4] ? 1 : 0), f = mid(q.k, q.m);
    return out(pl, B[0], 0.1 + B[1] * (0.1 + (L - 0.1) * f), 0.17 * K, col(B[3], c)); } });
  mim("mb-fig10-bars", { figures: ["fig10"], form: "fb-fig10-bars", dur: 3600, weight: 1.2, beat: "curious",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "exaggeration", "timing"] });


  const TUGT = [[0.1, 0], [0.12, -0.15], [0.36, 2.15, "out"], [0.58, 2.15], [0.67, 0.3, "back"], [0.84, 0.3], [0.96, 0, "inOut"]];
  const TUGB = [[0.13, 0], [0.15, -0.15], [0.39, 1.85, "out"], [0.58, 1.85], [0.68, 0.25, "back"], [0.84, 0.25], [0.95, 0, "inOut"]], TUGE = [[0.3, 0], [0.38, -0.8, "out"], [0.46, -0.8], [0.52, 0.8, "out"], [0.6, 0.6], [0.66, 0]];
  act("mb-fig10-tug", { figures: ["fig10"], dur: 3600, principles: ["anticipation", "exaggeration", "straight-ahead", "overlapping", "follow-through", "slow-in-out", "timing", "appeal"],
    cues: [[0.88, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.9, dir: -Math.PI / 2, spread: 1.4 })]],
    update(t, r, c, i) { const s = sideOf(c), v = i.seed, w = fr(v * 7.31 + 0.13), k = 0.92 + 0.16 * v, s0 = 7 + Math.floor(v * 40);
      const tl = k * U.keys(t, TUGT) * capV(c, -1), bl = k * U.keys(t - 0.025 * w, TUGB) * capV(c, 1);
      const huge = U.hold(t, 0.34, 0.4, 0.56, 0.62), look = U.hold(t, 0, 0.05, 0.12, 0.18), bal = U.hold(t, 0.68, 0.74, 0.84, 0.9);
      r.top.len = tl; r.bottom.len = bl; r.top.tip = 0.8 * huge + 0.4 * bal; r.bottom.tip = 0.6 * huge;
      r.eye.gaze = -(look + huge + bal); r.eye.x = 0.8 * s * look; r.eye.y = U.keys(t, TUGE) * huge;
      r.eye.narrow = 0.3 * look + 0.4 * huge - 0.35 * bal; r.eye.fire = 0.35 * huge; r.eye.glow = 0.5 * bal + 0.2 * huge; r.eye.lidTilt = 0.3 * s * huge;
      r.x = 1.2 * U.noise(t * 26, s0) * huge - 2 * s * U.pulse(t, 0.02, 0.1); r.rot = 0.03 * U.noise(t * 22, s0 + 3) * huge; r.sq = -0.07 * U.pulse(t, 0.04, 0.11) + 0.06 * U.decay(U.lag(t, 0.62), 2.5, 4);
      r.top.rot = 0.3 * s * U.decay(U.lag(t, 0.62), 3, 4); r.bottom.rot = -0.25 * s * U.decay(U.lag(t, 0.64), 3, 4); r.y = -(3 + 2 * w) * capV(c, -1) * air(t, 0.86, 0.97, 1); } });



  const L12 = [["gs", 99, 1], ["four", 18.5, 1.6], ["nfp", 12, 2.6], ["splat", 6.5, 2.2], ["haar", -99, 1]];
  P.form("fb-fig12-falloff", { place(j, n, t, c) { const pl = plOf("fb-fig12-falloff"), q = split(j, n, [0.22, 0.42, 0.62, 0.82, 1]), K = kn(n), L = L12[q.p], u = mid(q.k, q.m), k = 1 + 30 * u;
    const kept = 1 / (1 + Math.exp((k - L[1]) / L[2])), lag = q.p === 3 ? 0 : q.p === 2 ? 0.06 : 0.12, e = q.p === 0 || q.p === 4 ? 1 : E.inOut(prog(pl, t, 3600, 0.31 + lag, 0.45 + lag));
    const y = -1.25 + 2.5 * (1 - (q.p === 4 ? 0.02 : 1 - (1 - kept) * e));
    return out(pl, -1.9 + 3.8 * u, y + (q.p === 0 ? 0.03 * Math.sin(t * 3 + u * 8) : 0), (q.p === 0 ? 0.15 : 0.13) * K, col(L[0], c)); } });
  mim("mb-fig12-falloff", { figures: ["fig12"], form: "fb-fig12-falloff", dur: 3600, weight: 1.2, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing"] });

  P.form("fb-fig12-bars", { place(j, n, t, c) { const pl = plOf("fb-fig12-bars"), B = 6, b = j % B, k = Math.floor(j / B), m = Math.floor((n - 1 - b) / B) + 1, K = kn(n);
    const lose = Math.pow(U.clamp((b - 0.5) / 4.5, 0, 1), 0.9), a1 = E.inOut(prog(pl, t, 3600, 0.3 + 0.015 * (B - 1 - b), 0.42 + 0.015 * (B - 1 - b))), a2 = E.back(prog(pl, t, 3600, 0.52 + 0.015 * b, 0.62 + 0.015 * b), 1.4);
    const h = 2.5 * (1 - 0.9 * lose * a1 * (1 - a2)), f = m > 1 ? k / (m - 1) : 1, low = a1 > 0.5 && a2 < 0.5 && lose > 0.15;
    return out(pl, -1.7 + 0.68 * b, 1.24 - h * f, 0.21 * K, low ? col("nfp", c) : col("gs", c)); } });
  mim("mb-fig12-bars", { figures: ["fig12"], form: "fb-fig12-bars", dur: 3600, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "exaggeration"] });



  P.form("fb-fig14-slider", { place(j, n, t, c) { const pl = plOf("fb-fig14-slider"), q = split(j, n, [0.56, 0.9, 1]), K = kn(n), a = prog(pl, t, 3600, 0.3, 0.74);
    const th = U.keys(a, [[0, 0.15], [0.42, 0.85, "inOut"], [0.62, 0.82], [0.86, 0.45, "back"], [1, 0.48]]), mode = 1.5 + 4 * th;
    if (q.p === 0) { const x = -1.9 + 3.8 * mid(q.k, q.m), env = Math.exp(-x * x / 1.8), y = -0.85 + 0.62 * env * Math.sin(TAU * mode * (x + 1.9) / 3.8 - t * 2); return out(pl, x, y, 0.11 * K, y > -0.85 ? "in" : "out"); }
    if (q.p === 1) return out(pl, -1.8 + 3.6 * mid(q.k, q.m), 0.95, 0.075 * K, col("ink2", c));
    const k = q.k, ang = k * 2.1 + t * 2; return out(pl, -1.5 + 3 * th + (k ? 0.11 * Math.cos(ang) : 0), 0.95 + (k ? 0.11 * Math.sin(ang) : 0), (k ? 0.16 : 0.27) * K, col("gs", c)); } });
  mim("mb-fig14-slider", { figures: ["fig14"], form: "fb-fig14-slider", dur: 3600, weight: 1.2, beat: "happy",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "appeal"] });

  P.form("fb-fig14-splat", { place(j, n, t, c) { const pl = plOf("fb-fig14-splat"), K = kn(n), a = prog(pl, t, 3600, 0.3, 0.74), th = 0.6 * Math.sin(TAU * a) * pl.side, wd = 1 + 0.25 * Math.sin(TAU * 2 * a);
    if (j >= n - 2) { const e = j === n - 2 ? -1 : 1, hx = e * 1.45 * wd + e * 0.32, hy = 0.0, cs = Math.cos(th), sn = Math.sin(th);
      return out(pl, hx * cs - hy * sn, hx * sn + hy * cs, 0.25 * K, e < 0 ? col("cold", c) : col("hot", c)); }
    const g = ellGrid(n - 2, 1.45, 0.72)[j], lx = g[0] * wd, ly = g[1], cs = Math.cos(th), sn = Math.sin(th);
    return out(pl, lx * cs - ly * sn, lx * sn + ly * cs, 0.22 * K, g[2] % 2 ? "in" : "out"); } });
  mim("mb-fig14-splat", { figures: ["fig14"], form: "fb-fig14-splat", dur: 3600, beat: "happy",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "solid-drawing", "appeal"] });
})();
} catch (e) { console.warn("companion pack fig_b", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("idle");


(function packIdle() {
  const P = typeof GSPet === "object" ? GSPet : null; if (!P) return;
  const E = P.ease, U = P.util, TAU = Math.PI * 2;
  const sgn = v => v < 0 ? -1 : 1;
  const toward = c => sgn(c.focus.dx || -1);
  const air = (t, a, b, h) => t > a && t < b ? U.arc((t - a) / (b - a), h) : 0;




  P.clip("squint-far", { tags: ["idle", "eye", "curious"], layer: "eye", dur: 2600, weight: 0.9, cooldown: 14000, principles: ["staging", "pose-to-pose", "slow-in-out", "timing"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0.05, 0.25, 0.72, 0.95), q = U.hold(t, 0.2, 0.35, 0.68, 0.9); r.eye.gaze = -h; r.eye.x = 0.85 * s * h; r.eye.y = -0.55 * h;
      r.eye.narrow = 0.55 * q; r.eye.lid = 0.22 * q; r.eye.lidTilt = 0.25 * s * U.hold(t, 0.25, 0.4, 0.65, 0.85); r.eye.size = -0.08 * h; } });
  P.clip("eye-roll", { tags: ["idle", "eye", "bored"], layer: "eye", dur: 1500, weight: 0.5, cooldown: 30000, principles: ["arcs", "exaggeration", "timing", "appeal"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0, 0.12, 0.72, 0.92), a = Math.PI * E.inOut(U.lag(t, 0.1)); r.eye.gaze = -h;
      r.eye.x = -s * Math.cos(a) * 0.9 * h; r.eye.y = (-Math.sin(a) * 0.95 - 0.2) * h; r.eye.lid = 0.3 * h; r.eye.narrow = 0.15 * h; r.sq = -0.04 * U.pulse(t, 0.7, 1); r.y = 1.5 * U.pulse(t, 0.7, 1); } });
  P.clip("side-eye", { tags: ["idle", "eye", "nervous"], layer: "eye", dur: 2200, weight: 0.8, cooldown: 16000, principles: ["staging", "timing", "pose-to-pose", "appeal"],
    update(t, r, c, i) { const s = i.side, k = U.keys(t, [[0, 0], [0.18, 1, "inOut"], [0.78, 1], [0.86, 0, "out"]]); r.eye.gaze = -k; r.eye.x = 1.05 * s * k;
      r.eye.narrow = 0.5 * k; r.eye.lid = 0.35 * k; r.eye.lidTilt = -0.45 * s * k; r.tilt = -0.04 * s * k; } });
  P.clip("wide-wonder", { tags: ["idle", "eye", "curious", "happy"], layer: "eye", dur: 2400, weight: 0.7, cooldown: 18000, principles: ["exaggeration", "slow-in-out", "appeal", "timing"],
    update(t, r) { const h = U.hold(t, 0.05, 0.4, 0.7, 0.98); r.eye.narrow = -0.25 * h; r.eye.size = 0.3 * h; r.eye.glow = 0.55 * h; r.eye.y = -0.25 * h; r.tilt = -0.05 * h; r.top.rot = 0.12 * U.decay(U.lag(t, 0.35), 1.5, 3); } });
  P.clip("track-fly", { tags: ["idle", "eye", "curious"], layer: "eye", dur: 3200, weight: 0.6, cooldown: 22000, principles: ["straight-ahead", "secondary-action", "timing", "staging"],
    update(t, r, c, i) { const h = U.hold(t, 0, 0.08, 0.86, 1), k = 7 + 3 * i.seed, s0 = 31 + Math.floor(i.seed * 50);
      r.eye.gaze = -h; r.eye.x = U.noise(t * k, s0) * h; r.eye.y = (0.75 * U.noise(t * k * 1.3, s0 + 5) - 0.25) * h; r.eye.narrow = 0.3 * h;
      r.top.rot = 0.22 * U.noise(t * k, s0) * h; r.tilt = 0.05 * U.noise(t * k * 0.6, s0 + 9) * h; } });
  P.clip("daydream", { tags: ["idle", "eye", "content"], layer: "eye", dur: 4200, weight: 0.6, cooldown: 25000, principles: ["slow-in-out", "timing", "appeal", "arcs"],
    update(t, r, c, i) { const h = U.hold(t, 0.05, 0.3, 0.75, 0.97), s = i.side; r.eye.gaze = -h; r.eye.x = 0.45 * s * Math.sin(Math.PI * t) * h; r.eye.y = -0.6 * h;
      r.eye.lid = 0.45 * h; r.eye.glow = 0.3 * h; r.eye.size = -0.06 * h; r.tilt = 0.06 * s * Math.sin(TAU * t) * h; r.y = -2 * Math.sin(TAU * t) * h; } });
  P.clip("focus-pull", { tags: ["idle", "eye", "curious"], layer: "eye", dur: 1300, weight: 0.7, cooldown: 15000, principles: ["timing", "exaggeration", "squash-stretch", "slow-in-out"],
    update(t, r) { const a = U.pulse(t, 0, 0.35), b = U.hold(t, 0.3, 0.42, 0.7, 0.95); r.eye.narrow = 0.75 * a - 0.2 * b; r.eye.size = -0.18 * a + 0.16 * b; r.eye.glow = 0.4 * b; r.eye.lid = 0.15 * a; } });


  P.clip("flutter-blink", { tags: ["blink", "eye", "nervous"], layer: "eye", dur: 520, weight: 0.5, cooldown: 8000, fadeIn: 0, fadeOut: 60, principles: ["timing", "exaggeration", "secondary-action"],
    update(t, r) { r.eye.lid = 0.9 * Math.pow(U.pulse(t, 0, 0.3) + U.pulse(t, 0.35, 0.65) + U.pulse(t, 0.7, 1), 0.8); r.eye.narrow = 0.15 * U.pulse(t, 0, 1); } });
  P.clip("heavy-blink", { tags: ["blink", "eye", "bored"], layer: "eye", dur: 1400, weight: 1.2, cooldown: 6000, principles: ["timing", "slow-in-out", "appeal"],
    when: c => c.idleMs > 20000,
    update(t, r) { r.eye.lid = U.keys(t, [[0, 0], [0.3, 0.95, "inOut"], [0.45, 0.95], [0.62, 0.4, "out"], [0.85, 0.4], [1, 0, "inOut"]]); const d = U.hold(t, 0.1, 0.4, 0.8, 1); r.eye.droop = 0.3 * d; r.eye.glow = -0.2 * d; } });
  P.clip("half-blink", { tags: ["blink", "eye"], layer: "eye", dur: 800, weight: 0.5, cooldown: 9000, principles: ["timing", "pose-to-pose", "appeal"],
    update(t, r, c, i) { const h = U.hold(t, 0, 0.2, 0.6, 0.85); r.eye.lid = 0.5 * h; r.eye.lidTilt = 0.35 * i.side * h; r.eye.narrow = 0.2 * h; } });


  P.clip("ponder", { tags: ["idle", "curious"], dur: 3000, weight: 0.6, cooldown: 20000, calm: true, principles: ["pose-to-pose", "staging", "secondary-action", "appeal"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0.05, 0.25, 0.8, 0.98); r.eye.gaze = -h; r.eye.x = 0.6 * s * h; r.eye.y = -0.6 * h; r.eye.spin = 0.9 * s * E.inOut(U.lag(t, 0.2)) * h;
      r.bottom.root = -0.9 * s * h; r.bottom.bend = 0.5 * s * h; r.bottom.len = 0.25 * h; r.bottom.rot = 0.12 * Math.sin(TAU * 3 * t) * h; r.tilt = 0.08 * s * h; r.eye.narrow = 0.2 * h; } });
  P.clip("peek-over", { tags: ["idle", "curious", "shy"], dur: 2800, weight: 0.6, cooldown: 22000, principles: ["anticipation", "staging", "timing", "appeal"],
    update(t, r, c, i) { const s = i.side, duck = U.keys(t, [[0, 0], [0.12, 1, "out"], [0.3, 1], [0.48, 0.35, "inOut"], [0.7, 0.35], [0.78, 0.9, "out"], [0.86, 0.9], [1, 0, "inOut"]]), look = U.hold(t, 0.4, 0.48, 0.7, 0.76);
      r.y = 9 * duck; r.sq = -0.14 * duck; r.eye.lid = 0.55 * duck * U.hold(t, 0, 0.1, 0.32, 0.45); r.eye.gaze = -look; r.eye.y = -0.4 * look;
      r.eye.x = 0.8 * s * U.pulse(t, 0.46, 0.6) - 0.8 * s * U.pulse(t, 0.56, 0.72); r.top.len = -0.3 * duck; r.bottom.len = -0.35 * duck; } });
  P.clip("curious-tilt", { tags: ["idle", "curious"], dur: 2000, weight: 1, cooldown: 12000, principles: ["pose-to-pose", "appeal", "slow-in-out", "follow-through"],
    update(t, r, c, i) { const s = i.side, k = U.keys(t, [[0, 0], [0.18, 0.22, "back"], [0.45, 0.22], [0.6, -0.16, "back"], [0.85, -0.16], [1, 0, "inOut"]]), h = U.hold(t, 0.1, 0.2, 0.85, 1);
      r.tilt = s * k; r.eye.narrow = -0.35 * h; r.eye.x = 1.3 * s * k; r.top.rot = -0.5 * s * k + 0.15 * U.decay(U.lag(t, 0.2), 2, 4); r.top.len = 0.2 * h; r.eye.glow = 0.2 * h; } });
  P.clip("sniff-page", { tags: ["idle", "curious", "read"], dur: 2600, weight: 0.7, cooldown: 18000, principles: ["timing", "staging", "anticipation", "secondary-action"],
    when: c => c.focus.kind !== "none",
    update(t, r, c) { const s = toward(c), k = U.keys(t, [[0, 0], [0.1, 0.33, "out"], [0.22, 0.33], [0.3, 0.66, "out"], [0.42, 0.66], [0.5, 1, "out"], [0.75, 1], [1, 0, "inOut"]]), h = U.hold(t, 0.05, 0.15, 0.75, 0.95);
      r.x = 12 * s * k; r.tilt = 0.12 * s * k; r.sq = -0.05 * (U.pulse(t, 0.08, 0.14) + U.pulse(t, 0.28, 0.34) + U.pulse(t, 0.48, 0.54)); r.eye.narrow = 0.4 * h; r.top.aim = 0.7 * U.hold(t, 0.45, 0.55, 0.72, 0.85); r.top.tip = 0.3 * U.hold(t, 0.5, 0.58, 0.7, 0.8); r.eye.glow = 0.2 * h; } });
  P.clip("tiptoe-look", { tags: ["idle", "curious", "read"], dur: 2200, weight: 0.6, cooldown: 20000, principles: ["anticipation", "squash-stretch", "staging", "slow-in-out"],
    update(t, r, c) { const s = toward(c), h = U.hold(t, 0.1, 0.3, 0.7, 0.92), pre = U.pulse(t, 0, 0.14); r.sq = -0.08 * pre + 0.16 * h; r.y = 2 * pre - 9 * h; r.bottom.len = 0.7 * h; r.tilt = s * (0.05 + 0.04 * Math.sin(TAU * 3 * t)) * h;
      r.eye.gaze = -h; r.eye.x = 0.8 * s * h; r.eye.y = -0.35 * h; r.eye.narrow = 0.3 * h; } });
  P.clip("look-up", { tags: ["idle", "curious"], dur: 2400, weight: 0.6, cooldown: 20000, calm: true, principles: ["staging", "slow-in-out", "appeal", "secondary-action"],
    update(t, r) { const h = U.hold(t, 0.06, 0.3, 0.72, 0.95); r.eye.gaze = -h; r.eye.y = -1.05 * h; r.eye.narrow = -0.3 * h; r.eye.glow = 0.25 * h; r.sq = 0.08 * h; r.y = -3 * h; r.top.len = 0.35 * h; r.top.rot = 0.1 * Math.sin(TAU * 2 * t) * h; r.lower.open = -0.12 * h; } });
  P.clip("check-behind", { tags: ["idle", "nervous"], dur: 1900, weight: 0.5, cooldown: 25000, principles: ["solid-drawing", "anticipation", "timing", "staging"],
    update(t, r, c, i) { const s = i.side, k = U.keys(t, [[0, 0], [0.12, -0.12, "inOut"], [0.3, 1.1, "out"], [0.55, 1.1], [0.72, 0, "inOut"]]), h = U.hold(t, 0.1, 0.25, 0.6, 0.75); r.turn = s * k; r.eye.gaze = -h; r.eye.x = 0.9 * s * h;
      r.eye.narrow = 0.3 * U.hold(t, 0.2, 0.3, 0.55, 0.7); r.sq = -0.05 * U.pulse(t, 0.75, 0.95); r.eye.glow = 0.15 * U.pulse(t, 0.75, 1); } });


  P.clip("tap-tap", { tags: ["idle", "bored"], dur: 1600, weight: 0.8, cooldown: 16000, principles: ["timing", "secondary-action", "appeal"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0, 0.08, 0.9, 1), tap = Math.pow(Math.max(0, Math.sin(TAU * 4 * t)), 3); r.bottom.root = -0.5 * s * h; r.bottom.rot = 0.55 * s * tap * h; r.y = -1.6 * tap * h;
      r.eye.lidTilt = 0.3 * s * h; r.eye.lid = 0.15 * h; r.eye.narrow = 0.15 * h; r.eye.gaze = -0.5 * h; r.eye.y = 0.5 * h; } });
  P.clip("pole-twiddle", { tags: ["idle", "nervous"], dur: 2200, weight: 0.7, cooldown: 18000, principles: ["secondary-action", "overlapping", "timing", "appeal"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0, 0.12, 0.85, 1), a = TAU * 3 * t; r.top.root = s * (0.9 + 0.25 * Math.sin(a)) * h; r.bottom.root = -s * (0.9 + 0.25 * Math.sin(a + Math.PI)) * h;
      r.top.rot = 0.2 * Math.cos(a) * h; r.bottom.rot = 0.2 * Math.cos(a + Math.PI) * h; r.eye.gaze = -0.6 * h; r.eye.y = 0.6 * h; r.eye.x = 0.3 * s * h; } });
  P.clip("shuffle", { tags: ["idle"], dur: 2000, weight: 0.8, cooldown: 14000, principles: ["overlapping", "follow-through", "slow-in-out", "timing"],
    update(t, r, c, i) { const s = i.side, e = U.env(t, 0.15, 0.25), w = Math.sin(TAU * 2 * t); r.tilt = 0.07 * s * w * e; r.x = 2.5 * s * w * e; r.bottom.root = -0.25 * s * w * e; r.sq = -0.03 * Math.abs(w) * e;
      r.top.rot = -0.08 * s * Math.sin(TAU * 2 * t - 0.8) * e; r.eye.x = 0.2 * s * Math.sin(TAU * 2 * t - 0.4) * e; } });
  P.clip("orbit-hula", { tags: ["idle", "happy"], dur: 2200, weight: 0.5, cooldown: 24000, principles: ["arcs", "overlapping", "secondary-action", "appeal"],
    update(t, r) { const e = U.env(t, 0.15, 0.25), a = TAU * 3 * t; r.orbit.rot = 0.35 * Math.sin(a) * e; r.orbit.spin = 0.25 * Math.cos(a) * e; r.orbit.y = 3 * Math.cos(a) * e; r.x = -2.5 * Math.sin(a) * e; r.tilt = -0.04 * Math.sin(a) * e; r.eye.glow = 0.25 * e; r.eye.narrow = -0.2 * e; } });
  P.clip("band-twirl", { tags: ["idle", "bored"], dur: 2400, weight: 0.6, cooldown: 20000, principles: ["secondary-action", "timing", "slow-in-out"],
    update(t, r, c, i) { const e = U.env(t, 0.12, 0.2); r.lower.spin = 0.8 * Math.sin(TAU * 2 * t) * e * i.side; r.eye.gaze = -0.7 * e; r.eye.y = 0.55 * e; r.eye.x = 0.45 * Math.sin(TAU * 2 * t - 0.5) * i.side * e; r.eye.lid = 0.2 * e; } });


  P.clip("startle", { tags: ["idle", "nervous"], dur: 1200, weight: 0.35, cooldown: 30000, fadeIn: 40, principles: ["timing", "exaggeration", "squash-stretch", "follow-through", "anticipation"],
    update(t, r) { const up = U.pulse(t, 0.05, 0.4), jolt = U.pulse(t, 0.05, 0.16), shake = U.decay(U.lag(t, 0.4), 6, 5);
      r.y = -14 * up; r.sq = -0.06 * U.pulse(t, 0, 0.06) + 0.24 * jolt - 0.12 * U.pulse(t, 0.38, 0.5) + 0.04 * shake; r.eye.narrow = -0.25 * U.hold(t, 0.04, 0.1, 0.5, 0.8); r.eye.size = 0.32 * U.hold(t, 0.04, 0.1, 0.4, 0.7);
      r.top.len = 0.8 * U.hold(t, 0.04, 0.1, 0.35, 0.6); r.bottom.len = 0.6 * U.hold(t, 0.04, 0.1, 0.35, 0.6); r.spread = 0.25 * jolt; r.x = 2.5 * shake; r.eye.glow = 0.4 * up; } });
  P.clip("sigh-relief", { tags: ["idle", "relief", "content"], dur: 2400, weight: 0.5, cooldown: 25000, principles: ["slow-in-out", "squash-stretch", "timing", "appeal"],
    update(t, r) { const inh = U.hold(t, 0.05, 0.35, 0.45, 0.6), out = U.hold(t, 0.5, 0.65, 0.8, 1); r.scale = 0.08 * inh - 0.04 * out; r.sq = 0.1 * inh - 0.12 * out; r.y = -2 * inh + 3 * out;
      r.eye.lid = 0.3 * inh + 0.55 * out; r.eye.glow = 0.3 * out; r.top.rot = 0.25 * out; r.bottom.len = -0.15 * out; r.lower.open = 0.15 * inh; } });
  P.clip("proud-puff", { tags: ["idle", "proud", "happy"], dur: 2200, weight: 0.5, cooldown: 25000, principles: ["exaggeration", "staging", "appeal", "pose-to-pose", "anticipation"],
    update(t, r, c, i) { const h = U.hold(t, 0.08, 0.3, 0.75, 0.95), pre = U.pulse(t, 0, 0.12); r.scale = 0.14 * h; r.y = 2 * pre - 4 * h; r.sq = -0.06 * pre + 0.05 * h; r.top.root = -1.87 * h; r.bottom.root = -1.27 * h; r.top.bend = 0.6 * h; r.bottom.bend = -0.6 * h;
      r.eye.lid = 0.35 * h; r.eye.glow = 0.5 * h; r.eye.narrow = -0.1 * h; r.tilt = -0.06 * i.side * h; r.eye.gaze = -0.5 * h; r.eye.y = -0.35 * h; } });
  P.clip("bashful-shrink", { tags: ["idle", "shy", "caught"], dur: 2600, weight: 0.5, cooldown: 25000, calm: true, principles: ["staging", "appeal", "slow-in-out", "secondary-action"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0.05, 0.25, 0.7, 0.98); r.scale = -0.12 * h; r.y = 3 * h; r.turn = 0.45 * s * h; r.eye.gaze = -h; r.eye.x = 0.7 * s * h; r.eye.y = 0.6 * h; r.eye.lid = 0.3 * h; r.eye.glow = 0.35 * h;
      r.top.rot = (0.5 * s + 0.15 * Math.sin(TAU * 3 * t)) * h; r.top.len = -0.25 * h; r.bottom.rot = -0.2 * s * h; r.tilt = 0.05 * s * h; } });
  const GB = [0.12, 0.42, 0.7];
  P.clip("giggle", { tags: ["idle", "happy", "shy"], dur: 1800, weight: 0.6, cooldown: 18000, principles: ["timing", "secondary-action", "appeal", "squash-stretch"],
    update(t, r, c, i) { let b = 0; for (const a of GB) b += U.pulse(t, a, a + 0.18); const h = U.hold(t, 0.05, 0.15, 0.85, 1), q = Math.sin(TAU * 12 * t), s = i.side;
      r.x = 1.4 * q * b; r.cores.y = 1.5 * Math.sin(TAU * 12 * t + 1) * b; r.sq = 0.04 * b; r.eye.lid = 0.25 * h + 0.35 * b; r.eye.glow = 0.45 * h; r.eye.gaze = -0.7 * h; r.eye.x = 0.5 * s * h; r.eye.y = 0.3 * h;
      r.turn = 0.3 * s * h; r.top.rot = 0.25 * s * h + 0.12 * q * b; r.bottom.rot = -0.1 * q * b; } });
  P.clip("wiggle-dance", { tags: ["idle", "happy"], dur: 2400, weight: 0.3, cooldown: 40000, principles: ["timing", "arcs", "overlapping", "appeal", "exaggeration"],
    update(t, r) { const e = U.env(t, 0.1, 0.15), b = Math.sin(TAU * 2 * t), bt = Math.abs(b); r.rot = 0.18 * b * e; r.x = 5 * b * e; r.y = -4 * bt * e; r.sq = 0.05 * (bt - 0.5) * e;
      r.top.rot = 0.6 * b * e; r.top.len = 0.3 * e; r.bottom.rot = -0.4 * b * e; r.eye.lid = 0.3 * e; r.eye.glow = 0.5 * e; r.orbit.rot = -0.12 * Math.sin(TAU * 2 * t - 0.6) * e; } });
  const BH = [10, 7, 4];
  P.clip("bounce-bounce", { tags: ["idle", "happy"], dur: 1500, weight: 0.6, cooldown: 18000, principles: ["squash-stretch", "timing", "arcs", "appeal"],
    update(t, r) { let y = 0, sq = 0; for (let k = 0; k < 3; k++) { const u = (t - k / 3) * 3; if (u > 0 && u < 1) { y = -U.arc(U.clamp((u - 0.15) / 0.7, 0, 1), BH[k]); sq = -0.12 * U.pulse(u, 0, 0.18) * (1 - k * 0.25) + 0.1 * U.pulse(u, 0.15, 0.35) - 0.1 * U.pulse(u, 0.82, 1); } }
      r.y = y; r.sq = sq; r.eye.glow = 0.35 * U.pulse(t, 0, 1); r.eye.narrow = -0.25 * U.pulse(t, 0, 1); r.top.rot = 0.15 * U.decay(t, 3, 3); r.cores.y = 1.5 * U.decay(t, 3, 2); } });
  P.clip("content-glow", { tags: ["idle", "content"], dur: 3200, weight: 0.7, cooldown: 20000, calm: true, principles: ["slow-in-out", "appeal", "timing"],
    update(t, r) { const h = U.hold(t, 0.05, 0.25, 0.8, 1); r.eye.lid = 0.5 * h; r.eye.glow = (0.5 - 0.25 * Math.cos(TAU * 2 * t)) * h; r.eye.narrow = -0.1 * h; r.tilt = 0.04 * Math.sin(TAU * t) * h; r.sq = 0.03 * Math.sin(TAU * 2 * t) * h; } });
  P.clip("huff", { tags: ["idle", "grumpy"], dur: 1500, weight: 0.4, cooldown: 30000, principles: ["exaggeration", "timing", "squash-stretch", "anticipation"],
    cues: [[0.38, (c, api) => api.fx("puff", { n: 2, y: c.size.r * 0.3 })]],
    update(t, r, c, i) { const s = i.side, inh = U.hold(t, 0, 0.25, 0.3, 0.4), ex = U.pulse(t, 0.35, 0.55), h = U.hold(t, 0.05, 0.2, 0.8, 1); r.scale = 0.1 * inh - 0.05 * ex; r.sq = 0.08 * inh - 0.15 * ex; r.y = 2 * ex;
      r.eye.lidTilt = -0.5 * s * h; r.eye.narrow = 0.45 * h; r.eye.lid = 0.3 * h; r.top.rot = 0.3 * s * h; r.top.len = -0.3 * h; r.bottom.len = -0.2 * h; r.eye.fire = 0.25 * ex; } });
  P.clip("sparkle-idea", { tags: ["idle", "happy", "curious"], dur: 1800, weight: 0.4, cooldown: 30000, principles: ["anticipation", "exaggeration", "timing", "staging", "follow-through"],
    cues: [[0.22, (c, api) => api.fx("exclaim", { n: 1 })]],
    update(t, r) { const pre = U.hold(t, 0, 0.12, 0.16, 0.22), up = U.hold(t, 0.2, 0.28, 0.7, 0.92); r.eye.narrow = 0.4 * pre - 0.2 * up; r.eye.size = 0.22 * up; r.eye.glow = 0.9 * up; r.top.len = 1.1 * up; r.top.tip = up; r.top.bend = 0.1 * U.decay(U.lag(t, 0.28), 3, 4);
      r.y = -6 * air(t, 0.24, 0.5, 1); r.sq = -0.06 * pre + 0.1 * U.pulse(t, 0.22, 0.35); } });
  P.clip("shy-wave", { tags: ["idle", "shy", "viewer"], dur: 2000, weight: 0.6, cooldown: 24000, principles: ["appeal", "staging", "follow-through", "secondary-action"],
    update(t, r, c, i) { const s = i.side, w = U.hold(t, 0.1, 0.25, 0.7, 0.9); r.bottom.root = -1.1 * s * w; r.bottom.rot = 0.35 * Math.sin(TAU * 4 * U.lag(t, 0.25)) * w; r.bottom.len = 0.2 * w; r.bottom.tip = 0.3 * w;
      r.eye.gaze = -w; r.eye.x = 0.15 * s * w; r.eye.y = 0.5 * U.hold(t, 0.55, 0.65, 0.8, 0.9); r.eye.narrow = -0.2 * w; r.scale = -0.06 * w; r.eye.glow = 0.25 * w; } });
  P.clip("nervous-sweat", { tags: ["idle", "nervous"], dur: 1700, weight: 0.4, cooldown: 26000, principles: ["straight-ahead", "secondary-action", "exaggeration", "timing"],
    cues: [[0.3, (c, api) => api.fx("drop", { n: 1, x: c.size.r * 0.8, y: -c.size.r * 0.7, dir: -0.4 })]],
    update(t, r, c, i) { const e = U.env(t, 0.1, 0.25), k = 22, s0 = 3 + Math.floor(i.seed * 40); r.x = 1.6 * U.noise(t * k, s0) * e; r.rot = 0.04 * U.noise(t * k, s0 + 1) * e;
      r.eye.gaze = -e; r.eye.x = 0.9 * U.noise(t * 6, s0 + 2) * e; r.eye.narrow = 0.2 * e; r.eye.lidTilt = 0.3 * e; r.top.rot = 0.2 * U.noise(t * k * 0.7, s0 + 3) * e; r.scale = -0.05 * e; } });
  P.clip("shiver", { tags: ["idle", "nervous"], dur: 1300, weight: 0.4, cooldown: 26000, principles: ["straight-ahead", "secondary-action", "overlapping", "timing"],
    update(t, r) { const e = U.pulse(t, 0.05, 0.9), a = TAU * 14 * t; r.x = 1.3 * Math.sin(a) * e; r.disc.x = 0.6 * Math.sin(a + 1) * e; r.orbit.x = 1.2 * Math.sin(a + 2) * e; r.top.rot = 0.12 * Math.sin(a + 0.5) * e; r.bottom.rot = 0.12 * Math.sin(a + 2.5) * e;
      r.eye.lid = 0.35 * e; r.eye.narrow = 0.35 * e; r.scale = -0.06 * e; r.sq = -0.05 * e; } });


  P.clip("trip-stumble", { tags: ["idle", "clumsy"], dur: 2200, weight: 0.3, cooldown: 40000, principles: ["exaggeration", "timing", "follow-through", "appeal", "anticipation"],
    update(t, r, c, i) { const s = i.side, lurch = U.keys(t, [[0, 0], [0.08, -0.05], [0.2, 0.45, "out"], [0.32, -0.12, "inOut"], [0.42, 0.05, "inOut"], [0.5, 0, "inOut"]]), fl = U.hold(t, 0.12, 0.18, 0.32, 0.42), look = U.hold(t, 0.48, 0.55, 0.78, 0.9);
      r.tilt = s * lurch; r.x = 10 * s * lurch; r.y = -4 * U.pulse(t, 0.1, 0.3); r.top.rot = 0.8 * Math.sin(TAU * 7 * t) * fl; r.bottom.rot = -0.7 * Math.sin(TAU * 7 * t + 1.3) * fl; r.eye.narrow = -0.25 * fl; r.eye.size = 0.3 * fl;
      r.eye.gaze = -look; r.eye.x = -0.15 * s * look; r.eye.glow = 0.3 * look; r.eye.lid = 0.25 * look; r.sq = -0.05 * U.pulse(t, 0.85, 1); } });
  P.clip("lose-core", { tags: ["idle", "clumsy"], dur: 1800, weight: 0.4, cooldown: 35000, principles: ["secondary-action", "exaggeration", "timing", "arcs", "appeal"],
    update(t, r, c, i) { const s = i.side, f = U.clamp((t - 0.1) / 0.5, 0, 1), up = t > 0.1 && t < 0.6 ? U.arc(f, 1) : 0, land = U.pulse(t, 0.58, 0.72);
      r.core2.y = -26 * up + 2 * land; r.core2.x = t < 0.6 ? 8 * s * Math.sin(Math.PI * f) : 0; r.core2.scale = 0.15 * up;
      r.eye.gaze = -U.hold(t, 0.12, 0.2, 0.62, 0.72); r.eye.y = -0.9 * up; r.eye.narrow = -0.2 * U.hold(t, 0.1, 0.16, 0.6, 0.7); r.eye.size = 0.22 * U.hold(t, 0.1, 0.16, 0.6, 0.7); r.sq = -0.06 * land - 0.05 * U.pulse(t, 0.05, 0.15); r.eye.lid = 0.6 * U.pulse(t, 0.6, 0.75);
      r.top.rot = 0.25 * U.decay(U.lag(t, 0.6), 2, 4); } });
  P.clip("orbit-slip", { tags: ["idle", "clumsy"], dur: 2400, weight: 0.4, cooldown: 35000, principles: ["secondary-action", "follow-through", "timing", "staging"],
    update(t, r, c, i) { const s = i.side, slip = U.keys(t, [[0, 0], [0.1, 0], [0.25, 1, "in"], [0.5, 1], [0.68, -0.1, "out"], [0.78, 0, "inOut"]]), see = U.hold(t, 0.22, 0.3, 0.7, 0.8), push = U.hold(t, 0.42, 0.52, 0.65, 0.78);
      r.orbit.y = 11 * slip; r.orbit.rot = 0.2 * s * slip; r.orbit.spin = 0.25 * slip; r.eye.gaze = -see; r.eye.y = 0.8 * see; r.eye.narrow = -0.4 * U.pulse(t, 0.22, 0.4) + 0.3 * U.hold(t, 0.4, 0.5, 0.65, 0.75);
      r.bottom.rot = 0.6 * s * push; r.bottom.len = 0.3 * push; r.sq = -0.05 * U.pulse(t, 0.24, 0.32) + 0.06 * U.pulse(t, 0.6, 0.75); r.eye.glow = 0.3 * U.pulse(t, 0.7, 1); } });
  P.clip("split-reassemble", { tags: ["idle", "clumsy", "formation"], dur: 2000, weight: 0.3, cooldown: 40000, principles: ["overlapping", "follow-through", "exaggeration", "timing"],
    update(t, r) { const out = U.keys(t, [[0, 0], [0.06, 0.95, "out"], [0.45, 0.85], [0.7, 0, "back"]]), look = U.hold(t, 0.1, 0.18, 0.45, 0.6); r.spread = U.clamp(out, 0, 1.5); r.eye.narrow = -0.2 * U.hold(t, 0.04, 0.1, 0.5, 0.7); r.eye.size = 0.25 * U.hold(t, 0.04, 0.1, 0.5, 0.7); r.eye.gaze = -look;
      r.eye.x = 0.8 * Math.sin(TAU * 1.5 * U.clamp((t - 0.12) / 0.4, 0, 1)) * look; r.orbit.rot = 0.3 * U.decay(U.lag(t, 0.68), 2, 4); r.top.rot = 0.4 * U.decay(U.lag(t, 0.7), 2.5, 4); r.bottom.rot = -0.3 * U.decay(U.lag(t, 0.72), 2.5, 4); r.eye.lid = U.pulse(t, 0.82, 0.95); } });
  P.clip("coin-settle", { tags: ["idle", "clumsy"], dur: 2400, weight: 0.4, cooldown: 30000, principles: ["arcs", "timing", "follow-through", "solid-drawing"],
    update(t, r, c, i) { const A = U.env(t, 0.08, 0.12) * Math.pow(1 - t, 1.2), ph = TAU * (2 * t + 3 * t * t), s = i.side; r.tilt = 0.22 * Math.sin(ph) * A * s; r.y = -2.2 * Math.abs(Math.cos(ph)) * A; r.orbit.spin = 0.2 * Math.cos(ph) * A;
      r.eye.gaze = -A; r.eye.x = 0.55 * Math.sin(ph + 0.6) * A * s; r.eye.y = 0.25 * Math.cos(ph + 0.6) * A; r.eye.narrow = -0.25 * A; r.sq = -0.08 * U.pulse(t, 0.86, 1); r.eye.lid = 0.7 * U.pulse(t, 0.88, 1); } });
  P.clip("sneeze", { tags: ["idle", "clumsy"], dur: 1900, weight: 0.3, cooldown: 45000, principles: ["anticipation", "exaggeration", "timing", "squash-stretch", "follow-through"],
    cues: [[0.6, (c, api, i) => api.fx("puff", { n: 3, x: i.side * c.size.r * 1.15, y: c.size.r * 0.1 })]],
    update(t, r, c, i) { const s = i.side, build = t < 0.6 ? U.keys(t, [[0, 0], [0.2, 0.5, "inOut"], [0.3, 0.35], [0.5, 1, "inOut"]]) : 0, ach = U.pulse(t, 0.58, 0.7), rec = U.decay(U.lag(t, 0.68), 2, 3);
      r.sq = 0.16 * build - 0.3 * ach + 0.05 * rec; r.y = -4 * build + 3 * ach; r.x = 6 * s * ach; r.tilt = 0.2 * s * ach - 0.06 * s * build; r.eye.lid = 0.6 * build + 0.9 * ach; r.eye.narrow = 0.4 * build;
      r.top.len = 0.4 * build; r.top.rot = 0.5 * s * rec; r.bottom.rot = -0.3 * s * rec; r.spread = 0.18 * ach; r.eye.glow = 0.3 * build; } });
  const HIC = [0.12, 0.45, 0.78];
  P.clip("hiccup", { tags: ["idle", "clumsy"], dur: 2200, weight: 0.35, cooldown: 35000, principles: ["timing", "squash-stretch", "exaggeration", "appeal"],
    update(t, r) { let j = 0; for (const a of HIC) j += U.pulse(t, a, a + 0.08); const shy = U.hold(t, 0.2, 0.3, 0.88, 1); r.y = -5 * j; r.sq = 0.12 * j; r.eye.narrow = -0.2 * j; r.eye.size = 0.22 * j; r.top.rot = 0.2 * j; r.bottom.len = 0.2 * j;
      r.eye.gaze = -0.6 * shy; r.eye.y = 0.35 * shy; r.eye.lid = 0.2 * shy; } });


  P.clip("bored-sway", { tags: ["bored"], dur: 4000, weight: 1, cooldown: 15000, calm: true, principles: ["slow-in-out", "timing", "arcs", "follow-through"],
    update(t, r) { const e = U.env(t, 0.15, 0.25), w = Math.sin(TAU * 1.5 * t); r.tilt = 0.12 * w * e; r.eye.droop = 0.5 * e; r.eye.lid = 0.35 * e; r.eye.glow = -0.25 * e; r.top.rot = -0.2 * Math.sin(TAU * 1.5 * t - 0.7) * e; r.top.len = -0.3 * e; r.bottom.len = -0.2 * e; } });
  P.clip("melt-puddle", { tags: ["bored", "formation"], dur: 3600, weight: 0.6, cooldown: 30000, principles: ["squash-stretch", "slow-in-out", "exaggeration", "appeal"],
    update(t, r) { const h = U.keys(t, [[0, 0], [0.3, 1, "inOut"], [0.65, 1], [0.82, -0.15, "out"], [0.92, 0.04, "inOut"], [1, 0, "inOut"]]), m = U.hold(t, 0.12, 0.32, 0.6, 0.78);
      r.sq = -0.38 * h; r.y = 9 * U.clamp(h, 0, 1); r.orbit.melt = 0.65 * m; r.band.melt = 0.6 * m; r.disc.drop = -0.25 * m; r.eye.droop = 0.4 * m; r.eye.gaze = -m; r.eye.y = -0.5 * m; r.eye.lid = 0.3 * m; r.poles.len = -0.6 * m; r.poles.melt = 0.7 * m; } });
  P.clip("doze-nod", { tags: ["bored"], dur: 3000, weight: 0.8, cooldown: 20000, principles: ["timing", "anticipation", "exaggeration", "appeal"],
    update(t, r) { const nod = U.keys(t, [[0, 0], [0.5, 1, "in"], [0.55, 1], [0.6, 0, "out"]]), jerk = U.pulse(t, 0.55, 0.68); r.eye.lid = 0.85 * nod + U.pulse(t, 0.8, 0.92); r.eye.droop = 0.5 * nod; r.y = 4 * nod - 5 * jerk; r.tilt = 0.08 * nod;
      r.sq = -0.08 * nod + 0.15 * jerk; r.eye.narrow = -0.2 * jerk; r.eye.size = 0.25 * jerk; r.top.rot = 0.3 * nod - 0.2 * U.decay(U.lag(t, 0.55), 3, 4); r.eye.glow = -0.3 * nod + 0.3 * jerk; } });
  P.clip("slow-turn", { tags: ["bored"], dur: 3600, weight: 0.6, cooldown: 30000, principles: ["solid-drawing", "slow-in-out", "timing"],
    update(t, r, c, i) { r.turn = t < 1 ? i.side * TAU * E.sine(U.clamp((t - 0.08) / 0.84, 0, 1)) : 0; const h = U.hold(t, 0, 0.1, 0.9, 1); r.eye.lid = 0.35 * h; r.eye.droop = 0.2 * h; r.y = -1.5 * Math.sin(TAU * 2 * t) * h; r.top.rot = 0.1 * Math.sin(TAU * 3 * t) * h; } });
  P.clip("deflate", { tags: ["bored"], dur: 3200, weight: 0.7, cooldown: 25000, principles: ["slow-in-out", "squash-stretch", "timing", "appeal"],
    update(t, r) { const down = U.keys(t, [[0, 0], [0.3, 1, "inOut"], [0.55, 1], [0.65, 0.66, "out"], [0.72, 0.66], [0.8, 0.33, "out"], [0.87, 0.33], [0.95, -0.05, "out"], [1, 0, "inOut"]]), pump = U.pulse(t, 0.55, 0.65) + U.pulse(t, 0.7, 0.8) + U.pulse(t, 0.85, 0.95);
      r.scale = -0.1 * down; r.y = 4 * down; r.sq = -0.08 * down + 0.06 * pump; r.eye.droop = 0.45 * down; r.eye.lid = 0.3 * down; r.eye.glow = -0.3 * down + 0.2 * pump; r.top.len = -0.4 * down; r.top.rot = 0.3 * down; r.bottom.len = -0.3 * down; } });


  P.clip("wake-startle", { tags: ["wake"], dur: 1600, cooldown: 0, principles: ["timing", "exaggeration", "anticipation", "staging"],
    update(t, r) { const jolt = U.pulse(t, 0, 0.18), look = U.hold(t, 0.15, 0.22, 0.75, 0.9); r.eye.lid = 0.9 * (t < 0.08 ? 1 - t / 0.08 : 0); r.eye.narrow = -0.25 * U.hold(t, 0.03, 0.08, 0.3, 0.5); r.eye.size = 0.3 * U.hold(t, 0.03, 0.08, 0.3, 0.5); r.y = -9 * jolt; r.sq = 0.2 * jolt - 0.08 * U.pulse(t, 0.16, 0.28);
      r.eye.gaze = -look; r.eye.x = U.keys(t, [[0, 0], [0.22, 0.9, "out"], [0.4, 0.9], [0.48, -0.9, "out"], [0.66, -0.9], [0.8, 0, "inOut"]]) * look; r.top.len = 0.6 * jolt; r.top.rot = 0.3 * U.decay(U.lag(t, 0.15), 3, 4); r.eye.glow = 0.4 * U.pulse(t, 0.1, 0.9); } });
  P.clip("sleep-curl", { tags: ["sleep"], dur: 1900, cooldown: 0, principles: ["slow-in-out", "squash-stretch", "timing", "appeal"],
    update(t, r, c, i) { const h = U.hold(t, 0.08, 0.4, 0.75, 1), wig = U.decay(U.lag(t, 0.4), 2, 3); r.scale = -0.1 * h; r.sq = -0.1 * h + 0.04 * wig; r.poles.len = -0.6 * h; r.top.rot = 0.4 * i.side * h; r.bottom.rot = 0.3 * i.side * h;
      r.eye.lid = 0.7 * h; r.eye.droop = 0.4 * h; r.eye.glow = -0.3 * h; r.turn = 0.3 * i.side * h; r.x = 1.5 * wig; } });
  P.clip("greet-bow", { tags: ["greet"], dur: 1700, cooldown: 4000, principles: ["appeal", "staging", "follow-through", "slow-in-out", "anticipation"],
    update(t, r, c, i) { const s = i.side, bow = U.keys(t, [[0, 0], [0.12, -0.05, "inOut"], [0.38, 0.3, "inOut"], [0.55, 0.3], [0.8, 0, "back"]]), arms = U.hold(t, 0.1, 0.3, 0.75, 0.95);
      r.tilt = s * bow; r.y = 6 * bow; r.top.root = -1.571 * arms; r.bottom.root = -1.571 * arms; r.poles.len = 0.25 * arms; r.top.rot = 0.2 * U.decay(U.lag(t, 0.55), 2, 4); r.eye.lid = 0.45 * U.hold(t, 0.3, 0.4, 0.55, 0.65); r.eye.glow = 0.45 * arms; r.eye.narrow = -0.3 * U.pulse(t, 0.6, 1); } });
})();
} catch (e) { console.warn("companion pack idle", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("interact");


(function packInteract() {
  const P = typeof GSPet === "object" ? GSPet : null; if (!P) return;
  const E = P.ease, U = P.util, TAU = Math.PI * 2;
  const sgn = v => v < 0 ? -1 : 1;
  const toward = c => sgn(c.focus.dx || -1);
  const air = (t, a, b, h) => t > a && t < b ? U.arc((t - a) / (b - a), h) : 0;
  const edgeGap = c => c.view.w - c.safe.right - c.body.home.x;
  const k72 = c => c.small ? 1 / 0.72 : 1;




  const SPL = [[-1.05, 0.35, 0.95, 0.42, 0.5, "out"], [0.55, -0.6, 0.8, 0.36, -0.7, "in"], [0.8, 0.75, 0.55, 0.3, 0.25, "heat:0.85"]];
  P.form("splats", { place(j, n, t) { const k = j % 3, m = Math.floor(j / 3), M = Math.ceil(n / 3), S = SPL[k], u = (m + 0.5) / M, rr = Math.sqrt(u), w = m * 2.39996 + k, br = 1 + 0.06 * Math.sin(t * 2.2 + k * 2);
    const ex = S[2] * rr * Math.cos(w) * br, ey = S[3] * rr * Math.sin(w) * br, ca = Math.cos(S[4]), sa = Math.sin(S[4]); return [S[0] + ex * ca - ey * sa, S[1] + ex * sa + ey * ca, (0.3 + 0.12 * Math.exp(-3 * u)) * Math.sqrt(62 / Math.max(20, n)), S[5]]; } });
  P.form("packet", { place(j, n, t) { const x = -2.1 + 4.2 * (j + 0.5) / n, c0 = Math.sin(t * 1.4), env = Math.exp(-((x - c0) * (x - c0)) / 0.405), y = -env * Math.sin(TAU * x / 0.7 - t * 6); return [x, y, 0.09 + 0.12 * env, y < 0 ? "out" : "in"]; } });
  const HK = []; for (let k = 0; k <= 20; k++) HK.push("heat:" + (k / 20).toFixed(2));
  P.form("spectrum", { place(j, n, t) { const B = 7, b = j % B, k = Math.floor(j / B), K = Math.ceil(n / B), q = (b + 0.5) / 2.2, hg = 2.4 * q * Math.exp(1 - q) * (0.93 + 0.07 * Math.sin(t * 2.6 + b * 0.9)), f = (k + 0.5) / K;
    return [-1.9 + 3.8 * (b + 0.5) / B, 1.2 - hg * f, 0.17, HK[Math.round(20 * U.clamp(0.25 + 0.75 * f * hg / 2.4, 0, 1))]]; } });
  P.form("contour", { place(j, n, t) { const a0 = n * 0.2, a1 = n * 0.5, ring = j < a0 ? 0 : j < a1 ? 1 : 2, m = ring === 0 ? j : ring === 1 ? j - a0 : j - a1, M = ring === 0 ? a0 : ring === 1 ? a1 - a0 : n - a1;
    const R = [[0.45, 0.25], [0.95, 0.55], [1.6, 0.92]][ring], a = TAU * (m + 0.5) / M + t * 0.5 * (ring === 1 ? -1 : 1), x = R[0] * Math.cos(a), y = R[1] * Math.sin(a), c = Math.cos(0.5), s = Math.sin(0.5);
    return [x * c - y * s, x * s + y * c, [0.16, 0.13, 0.12][ring], ["core1", "out", "in"][ring]]; } });
  P.form("vortex", { place(j, n, t) { const arm = j % 2, f = (Math.floor(j / 2) + 0.5) / Math.ceil(n / 2), rad = 0.15 + 1.75 * f, a = arm * Math.PI + 4.2 * f - t * 1.8; return [rad * Math.cos(a), 0.85 * rad * Math.sin(a), 0.2 - 0.09 * f, f < 0.5 ? "out" : "in"]; } });


  P.clip("read-line-track", { tags: ["read", "eye"], layer: "eye", dur: 3000, weight: 1, cooldown: 9000, principles: ["pose-to-pose", "timing", "staging", "slow-in-out"],
    update(t, r, c) { const s = toward(c), h = U.hold(t, 0, 0.06, 0.92, 1), u = (t * 2) % 1, k = Math.floor(t * 2), sw = u < 0.8 ? 2 * E.sine(u / 0.8) - 1 : 1 - 2 * E.out((u - 0.8) / 0.2);
      r.eye.gaze = -h; r.eye.x = (0.62 * s + 0.36 * sw) * h; r.eye.y = (0.1 + 0.22 * k + 0.22 * E.out(U.clamp((u - 0.8) / 0.2, 0, 1))) * h; r.eye.narrow = 0.25 * h; r.eye.lid = 0.12 * h; } });
  P.clip("read-hmm", { tags: ["read", "curious"], dur: 2600, weight: 0.8, cooldown: 15000, calm: true, principles: ["staging", "timing", "pose-to-pose", "secondary-action"],
    update(t, r, c) { const s = toward(c), h = U.hold(t, 0.08, 0.25, 0.75, 0.95), sc = U.hold(t, 0.3, 0.38, 0.6, 0.7), nd = U.hold(t, 0.72, 0.78, 0.85, 0.95); r.eye.narrow = 0.5 * h; r.eye.lidTilt = 0.45 * s * h; r.eye.lid = 0.25 * h; r.x = -4 * s * h;
      r.tilt = -0.07 * s * h + 0.05 * Math.sin(TAU * 4 * t) * nd; r.top.root = 0.7 * s * sc; r.top.rot = 0.18 * Math.sin(TAU * 6 * t) * sc; r.top.bend = 0.4 * sc; } });
  P.clip("read-wow", { tags: ["read", "happy"], dur: 1600, weight: 0.5, cooldown: 25000, principles: ["anticipation", "exaggeration", "timing", "follow-through"],
    cues: [[0.12, (c, api) => api.fx("exclaim", { n: 1 })]],
    update(t, r, c) { const s = toward(c), back = U.keys(t, [[0, 0], [0.06, 0.05], [0.16, -1, "out"], [0.4, -0.8], [0.6, 0.7, "inOut"], [0.85, 0.6], [1, 0, "inOut"]]), wide = U.hold(t, 0.08, 0.14, 0.5, 0.7);
      r.x = 6 * s * back; r.tilt = 0.12 * s * back; r.sq = 0.14 * U.pulse(t, 0.08, 0.22); r.eye.narrow = -0.25 * wide + 0.25 * U.hold(t, 0.6, 0.7, 0.85, 1); r.eye.size = 0.32 * wide; r.eye.glow = 0.6 * U.pulse(t, 0.1, 1);
      r.top.len = 0.6 * wide; r.top.rot = 0.3 * U.decay(U.lag(t, 0.1), 3, 4); } });
  P.clip("trace-line", { tags: ["read"], dur: 2600, weight: 0.8, cooldown: 14000, principles: ["staging", "secondary-action", "follow-through", "slow-in-out"],
    when: c => !!c.read,
    update(t, r, c) { const s = toward(c), h = U.hold(t, 0.08, 0.25, 0.8, 0.96); r.top.aim = 0.9 * h; r.top.tip = (0.5 + 0.3 * Math.sin(TAU * 4 * t)) * h; r.top.bend = 0.15 * Math.sin(TAU * 2 * t) * h; r.x = 5 * s * h; r.tilt = 0.08 * s * h;
      r.eye.narrow = 0.35 * h; r.eye.glow = 0.25 * h; r.bottom.rot = -0.15 * s * h; } });
  P.clip("chapter-perk", { tags: ["read", "happy"], dur: 1300, weight: 2, cooldown: 20000, principles: ["anticipation", "staging", "appeal", "squash-stretch"],
    when: c => !!(c.read && c.read.kind && c.read.kind[0] === "h"),
    update(t, r) { const pre = U.pulse(t, 0, 0.15), up = U.hold(t, 0.12, 0.25, 0.6, 0.9); r.sq = -0.08 * pre + 0.12 * up; r.y = 2 * pre - 7 * air(t, 0.14, 0.45, 1); r.poles.len = 0.55 * up; r.top.tip = 0.5 * up; r.bottom.tip = 0.3 * up;
      r.eye.glow = 0.6 * up; r.eye.narrow = -0.25 * up; r.eye.size = 0.15 * up; r.top.rot = 0.2 * U.decay(U.lag(t, 0.3), 2, 4); } });
  P.clip("caption-peer", { tags: ["read", "curious"], dur: 2000, weight: 2, cooldown: 16000, principles: ["staging", "slow-in-out", "exaggeration", "timing"],
    when: c => !!(c.read && (c.read.kind === "figcaption" || c.read.kind === "figure")),
    update(t, r, c) { const s = toward(c), h = U.hold(t, 0.08, 0.3, 0.75, 0.95); r.eye.gaze = -h; r.eye.x = 0.5 * s * h; r.eye.y = 0.75 * h; r.eye.size = 0.16 * h; r.eye.narrow = 0.4 * h; r.tilt = 0.1 * s * h; r.y = 3 * h; r.sq = -0.05 * h; r.top.rot = 0.2 * s * h; } });


  P.clip("scroll-hold-on", { tags: ["scroll"], dur: 1300, cooldown: 4000, principles: ["exaggeration", "squash-stretch", "straight-ahead", "secondary-action"],
    update(t, r, c, i) { const h = U.hold(t, 0, 0.1, 0.65, 1), s0 = 5 + Math.floor(i.seed * 30); r.sq = -0.15 * h; r.eye.lid = 0.75 * h; r.eye.narrow = 0.55 * h; r.top.root = -1.571 * h; r.bottom.root = -1.571 * h; r.poles.bend = 0.7 * h; r.poles.len = -0.2 * h;
      r.x = 1.5 * U.noise(t * 30, s0) * h; r.rot = 0.04 * U.noise(t * 30, s0 + 1) * h; } });
  P.clip("scroll-wheee", { tags: ["scroll", "happy"], dur: 1400, cooldown: 4000, principles: ["exaggeration", "appeal", "secondary-action", "solid-drawing"],
    update(t, r) { const h = U.hold(t, 0.05, 0.2, 0.7, 1); r.orbit.spin = -1.06 * h; r.lower.spin = t < 1 ? TAU * 2 * E.inOut(U.clamp(t / 0.9, 0, 1)) : 0; r.eye.lid = 0.3 * h; r.eye.glow = 0.6 * h; r.eye.narrow = -0.4 * h;
      r.top.rot = 0.25 * Math.sin(TAU * 8 * t) * h; r.bottom.rot = 0.25 * Math.sin(TAU * 8 * t + 1) * h; } });
  const LAGK = [[0, 0], [0.15, 1, "out"], [0.45, 1], [0.62, -0.35, "inOut"], [0.78, 0.12, "inOut"], [0.9, 0, "inOut"]], lagf = t => U.keys(U.clamp(t, 0, 1), LAGK);
  P.clip("scroll-lag", { tags: ["scroll"], dur: 1300, cooldown: 4000, principles: ["follow-through", "overlapping", "timing", "secondary-action"],
    update(t, r, c) { const d = c.scroll.vy < 0 ? -1 : 1; r.cores.y = 5 * d * lagf(t - 0.04); r.orbit.y = 3.5 * d * lagf(t - 0.02); r.lower.y = 2.5 * d * lagf(t); r.poles.len = 0.3 * lagf(t - 0.06); r.top.bend = 0.5 * d * lagf(t - 0.06);
      r.sq = 0.08 * lagf(t); r.eye.narrow = 0.3 * lagf(t); r.eye.lid = 0.15 * lagf(t); } });


  P.clip("notice-peekaboo", { tags: ["notice"], dur: 1400, cooldown: 6000, principles: ["anticipation", "timing", "appeal", "squash-stretch"],
    update(t, r, c) { const s = toward(c), hide = U.hold(t, 0.04, 0.1, 0.4, 0.46), pop = U.hold(t, 0.44, 0.5, 0.75, 0.95); r.eye.lid = 0.95 * hide; r.sq = -0.1 * hide + 0.12 * U.pulse(t, 0.44, 0.58); r.scale = -0.06 * hide;
      r.eye.narrow = -0.25 * pop; r.eye.size = 0.25 * pop; r.eye.glow = 0.6 * pop; r.y = -6 * air(t, 0.45, 0.7, 1); r.top.len = 0.4 * pop; r.top.rot = 0.3 * s * U.decay(U.lag(t, 0.45), 2, 4); r.x = 2 * s * pop; } });
  P.clip("notice-hop", { tags: ["notice", "happy"], dur: 1200, cooldown: 6000, principles: ["anticipation", "arcs", "appeal", "follow-through"],
    update(t, r, c) { const s = toward(c), pre = U.pulse(t, 0, 0.15), w = U.hold(t, 0.35, 0.45, 0.8, 0.95); r.sq = -0.1 * pre + 0.1 * U.pulse(t, 0.12, 0.3) - 0.1 * U.pulse(t, 0.5, 0.62); r.y = 2 * pre - 8 * air(t, 0.14, 0.52, 1); r.x = 7 * s * U.hold(t, 0.14, 0.5, 0.75, 1);
      r.top.root = 0.9 * s * w; r.top.rot = 0.45 * Math.sin(TAU * 3 * U.lag(t, 0.45)) * w; r.top.len = 0.3 * w; r.top.tip = 0.5 * w; r.eye.narrow = -0.35 * w; r.eye.glow = 0.4 * w; } });
  P.clip("notice-shy", { tags: ["notice", "shy"], dur: 1900, cooldown: 6000, calm: true, principles: ["staging", "appeal", "timing", "solid-drawing"],
    update(t, r, c) { const s = toward(c), sh = U.hold(t, 0.05, 0.2, 0.5, 0.62), pk = U.hold(t, 0.55, 0.65, 0.82, 0.95); r.scale = -0.1 * sh - 0.04 * pk; r.eye.gaze = -(sh + pk); r.eye.x = -0.8 * s * sh + 0.6 * s * pk; r.eye.y = 0.4 * sh; r.turn = -0.4 * s * sh;
      r.eye.lid = 0.3 * sh + 0.2 * pk; r.eye.glow = 0.4 * pk; r.top.rot = -0.3 * s * sh; r.tilt = -0.05 * s * sh + 0.04 * s * pk; } });


  P.clip("boop-giggle", { tags: ["boop", "happy"], dur: 1100, cooldown: 0, principles: ["appeal", "squash-stretch", "timing", "secondary-action"],
    cues: [[0.25, (c, api) => api.fx("heart", { n: 1, x: c.size.r * 0.4 })]],
    update(t, r) { const fl = U.pulse(t, 0, 0.16), g = U.hold(t, 0.14, 0.24, 0.8, 1), q = Math.sin(TAU * 8 * t); r.eye.narrow = 0.6 * fl; r.eye.lid = 0.4 * fl + 0.45 * g; r.eye.glow = 0.5 * g; r.cores.y = 1.6 * q * g; r.y = -1.4 * Math.abs(q) * g;
      r.sq = -0.08 * fl + 0.03 * q * g; r.top.rot = 0.15 * Math.sin(TAU * 8 * t + 1) * g; } });
  P.clip("boop-offended", { tags: ["boop", "grumpy"], dur: 1700, weight: 0.7, cooldown: 0, principles: ["timing", "exaggeration", "appeal", "staging", "solid-drawing"],
    update(t, r, c, i) { const s = i.side, fl = U.pulse(t, 0, 0.15), away = U.hold(t, 0.15, 0.3, 0.6, 0.75), back = U.hold(t, 0.6, 0.7, 0.85, 1); r.eye.narrow = 0.6 * fl + 0.45 * away; r.eye.lid = 0.3 * fl + 0.35 * away; r.eye.lidTilt = -0.5 * s * away;
      r.turn = 0.7 * s * away; r.eye.gaze = -(away + back); r.eye.x = 0.8 * s * away - 0.4 * s * back; r.top.rot = 0.4 * s * away; r.top.len = -0.25 * away; r.scale = 0.06 * away; r.eye.glow = 0.4 * back; r.sq = -0.08 * fl; } });
  P.clip("boop-spin", { tags: ["boop", "happy"], dur: 1100, weight: 0.7, cooldown: 0, principles: ["follow-through", "solid-drawing", "exaggeration", "timing"],
    update(t, r, c, i) { const s = i.side, e = t < 1 ? E.out(U.clamp((t - 0.06) / 0.8, 0, 1)) : 0; r.turn = s * TAU * e; r.eye.spin = -0.6 * s * U.decay(U.lag(t, 0.1), 1, 3); r.spread = 0.15 * U.pulse(t, 0.05, 0.5); r.sq = -0.1 * U.pulse(t, 0, 0.1);
      r.eye.narrow = -0.2 * U.pulse(t, 0.05, 0.6); r.eye.size = 0.18 * U.pulse(t, 0.05, 0.6); r.eye.glow = 0.4 * U.pulse(t, 0.1, 1); r.y = -4 * U.pulse(t, 0.06, 0.5); } });
  P.clip("boop-heart", { tags: ["boop", "happy", "formation"], dur: 1800, weight: 0.35, cooldown: 30000, form: "heart", principles: ["appeal", "staging", "overlapping", "slow-in-out"],
    update(t, r) { const h = U.hold(t, 0.03, 0.3, 0.55, 0.95); r.morph = h; r.eye.glow = 0.4 * h; } });
  P.clip("squish-giggle", { tags: ["squish", "happy"], dur: 500, cooldown: 0, fadeIn: 40, principles: ["squash-stretch", "appeal", "secondary-action", "timing"],
    update(t, r) { const h = U.hold(t, 0, 0.15, 0.8, 1), q = Math.sin(TAU * 5 * t); r.eye.lid = 0.6 * h; r.eye.narrow = -0.15 * h; r.eye.glow = 0.4 * h; r.cores.x = 1.4 * q * h; r.top.rot = 0.2 * q * h; r.bottom.rot = -0.15 * q * h; } });
  P.clip("squish-surprise", { tags: ["squish"], dur: 500, cooldown: 0, fadeIn: 40, principles: ["exaggeration", "timing", "squash-stretch"],
    update(t, r) { const h = U.hold(t, 0, 0.12, 0.8, 1); r.eye.narrow = -0.25 * h; r.eye.size = 0.32 * h; r.poles.len = 0.75 * h; r.spread = 0.08 * h; r.eye.glow = 0.3 * h; r.top.rot = 0.15 * U.decay(t, 4, 4); } });
  P.clip("push-strain", { tags: ["push-off"], loop: true, dur: 900, cooldown: 0, principles: ["exaggeration", "staging", "secondary-action", "timing"],
    cues: [[0.5, (c, api) => api.fx("drop", { n: 1, x: -c.size.r * 0.8, y: -c.size.r * 0.7, dir: -2.6 })]],
    update(t, r) { const a = TAU * t; r.eye.fire = 0.7; r.eye.narrow = 0.75; r.eye.lidTilt = 0.35; r.eye.glow = 0.5 + 0.2 * Math.sin(a * 2); r.top.aim = 0.85; r.bottom.aim = 0.6;
      r.top.len = 0.2 * Math.sin(a * 2); r.bottom.len = 0.2 * Math.sin(a * 2 + 1.5); r.x = 0.8 * Math.sin(a * 6); r.sq = 0.04 * Math.sin(a * 2); } });
  P.clip("push-wiggle", { tags: ["push-off"], loop: true, dur: 600, cooldown: 0, principles: ["straight-ahead", "overlapping", "timing", "exaggeration"],
    update(t, r) { const a = TAU * t; r.rot = 0.12 * Math.sin(a * 2); r.x = 3 * Math.sin(a * 2 + 0.5); r.eye.gaze = -1; r.eye.x = 0.9 * Math.sin(a * 2); r.eye.narrow = 0.5; r.eye.fire = 0.3;
      r.top.rot = -0.4 * Math.sin(a * 2 + 1); r.bottom.rot = 0.4 * Math.sin(a * 2 + 2); } });
  P.clip("pop-shake", { tags: ["pop"], dur: 900, cooldown: 0, principles: ["follow-through", "secondary-action", "exaggeration", "overlapping"],
    update(t, r) { r.rot = 0.3 * U.decay(t, 6, 3); r.x = 2.2 * U.decay(t, 6, 3.5); r.spread = 0.14 * U.pulse(t, 0, 0.5); r.top.rot = -0.6 * U.decay(U.lag(t, 0.05), 6, 3); r.bottom.rot = 0.5 * U.decay(U.lag(t, 0.08), 6, 3);
      r.orbit.rot = -0.15 * U.decay(U.lag(t, 0.1), 6, 3); r.eye.lid = 0.5 * U.pulse(t, 0, 0.3) + U.pulse(t, 0.78, 0.94); } });
  P.clip("relief-flop", { tags: ["relief"], dur: 1300, cooldown: 0, principles: ["squash-stretch", "timing", "appeal", "slow-in-out"],
    update(t, r) { const f = U.hold(t, 0.02, 0.2, 0.55, 0.8); r.sq = -0.26 * f + 0.08 * U.pulse(t, 0.75, 0.92); r.y = 4 * f; r.eye.lid = 0.6 * f; r.eye.droop = 0.3 * f; r.eye.glow = 0.35 * f; r.poles.len = -0.4 * f; r.top.rot = 0.4 * f; r.lower.open = 0.2 * f; } });


  P.clip("grab-flail", { tags: ["grab"], loop: true, dur: 700, cooldown: 0, principles: ["exaggeration", "overlapping", "secondary-action", "timing"],
    update(t, r) { const a = TAU * t; r.top.rot = 0.9 * Math.sin(a * 3); r.bottom.rot = 0.8 * Math.sin(a * 3 + 2); r.top.len = 0.3 + 0.2 * Math.sin(a * 2); r.bottom.len = 0.3 + 0.2 * Math.sin(a * 2 + 1);
      r.eye.narrow = -0.25; r.eye.size = 0.25; r.eye.fire = 0.3; r.eye.gaze = -0.5; r.eye.y = 0.6; r.eye.x = 0.3 * Math.sin(a * 2); } });
  P.clip("grab-resigned", { tags: ["grab"], loop: true, dur: 1600, cooldown: 0, principles: ["timing", "appeal", "secondary-action", "slow-in-out"],
    update(t, r) { const a = TAU * t; r.eye.lid = 0.5; r.eye.droop = 0.4; r.eye.gaze = -0.8; r.eye.y = 0.7; r.eye.glow = -0.2; r.eye.lidTilt = 0.3; r.rot = 0.05 * Math.sin(a);
      r.top.rot = 0.12 * Math.sin(a + 1); r.bottom.rot = 0.15 * Math.sin(a + 0.5); r.poles.len = -0.25; } });
  P.clip("throw-wheee", { tags: ["throw", "happy"], dur: 1200, cooldown: 0, principles: ["exaggeration", "appeal", "follow-through", "secondary-action"],
    update(t, r) { const h = U.hold(t, 0.03, 0.15, 0.7, 1); r.top.root = -0.55 * h; r.bottom.root = -2.6 * h; r.poles.len = 0.5 * h; r.poles.tip = 0.5 * h; r.eye.narrow = -0.25 * h; r.eye.size = 0.2 * h; r.eye.glow = 0.6 * h; r.eye.lid = 0.25 * h;
      r.top.rot = 0.2 * Math.sin(TAU * 4 * t) * h; r.bottom.rot = 0.2 * Math.sin(TAU * 4 * t + 1.5) * h; } });
  P.clip("throw-curl", { tags: ["throw"], dur: 1200, cooldown: 0, principles: ["anticipation", "squash-stretch", "solid-drawing", "timing"],
    update(t, r) { const h = U.hold(t, 0.03, 0.15, 0.7, 1); r.scale = -0.14 * h; r.poles.len = -0.75 * h; r.eye.lid = 0.85 * h; r.eye.narrow = 0.6 * h; r.lower.open = -0.3 * h; r.orbit.spin = 0.4 * h; r.eye.fire = 0.2 * h; } });


  P.clip("stir-tickle", { tags: ["stirred"], layer: "over", dur: 900, cooldown: 3000, principles: ["secondary-action", "appeal", "timing"],
    update(t, r) { const h = U.pulse(t, 0, 1), q = Math.sin(TAU * 9 * t); r.eye.lid = 0.4 * h; r.eye.narrow = -0.2 * h; r.eye.glow = 0.35 * h; r.x = 0.9 * q * h; r.cores.x = 1.2 * Math.sin(TAU * 9 * t + 1) * h; } });
  P.clip("dodge-duck", { tags: ["dodge"], dur: 800, cooldown: 1500, principles: ["anticipation", "squash-stretch", "timing", "follow-through"],
    update(t, r) { const d = U.hold(t, 0.02, 0.15, 0.5, 0.8); r.sq = -0.22 * d + 0.08 * U.pulse(t, 0.7, 0.9); r.y = 7 * d; r.eye.lid = 0.85 * d; r.eye.narrow = 0.4 * d; r.top.root = -1.571 * d; r.bottom.root = -1.571 * d; r.poles.bend = -0.6 * d; r.scale = -0.06 * d; } });


  P.clip("slider-shove", { tags: ["slider"], loop: true, dur: 600, cooldown: 0, principles: ["squash-stretch", "timing", "exaggeration", "secondary-action"],
    update(t, r, c) { const d = c.slider ? c.slider.dir : 1, p = Math.pow(Math.max(0, Math.sin(TAU * t)), 2); r.x = 3 * d * p; r.sq = -0.1 * p; r.sqa = Math.PI / 2; r.tilt = 0.12 * d; r.top.aim = 0.6; r.top.len = 0.2;
      r.eye.fire = 0.35; r.eye.narrow = 0.5; r.eye.lidTilt = 0.3 * d; r.bottom.rot = -0.25 * d * p; } });
  P.clip("slider-ride", { tags: ["slider", "happy"], loop: true, dur: 1400, cooldown: 0, principles: ["arcs", "secondary-action", "appeal", "overlapping"],
    update(t, r, c) { const d = c.slider ? c.slider.dir : 1, a = TAU * t; r.tilt = 0.1 * d + 0.08 * Math.sin(a); r.top.root = -1.571; r.bottom.root = -1.571; r.top.rot = -0.2 * Math.sin(a); r.bottom.rot = -0.2 * Math.sin(a); r.poles.len = 0.2;
      r.eye.glow = 0.5; r.eye.narrow = -0.25; r.eye.lid = 0.2; r.y = -1.5 * Math.sin(a * 2); } });
  P.clip("slider-bow", { tags: ["slider-done", "proud"], dur: 1400, cooldown: 0, principles: ["staging", "appeal", "follow-through", "slow-in-out"],
    update(t, r, c, i) { const d = c.slider ? c.slider.dir : i.side, bow = U.keys(t, [[0, 0], [0.15, -0.06, "inOut"], [0.4, 0.32, "inOut"], [0.58, 0.32], [0.82, 0, "back"]]), arm = U.hold(t, 0.12, 0.35, 0.6, 0.85);
      r.tilt = d * bow; r.y = 5 * bow; r.top.root = 1.2 * d * arm; r.top.rot = 0.5 * d * arm; r.top.len = 0.3 * arm; r.eye.lid = 0.5 * U.hold(t, 0.35, 0.42, 0.58, 0.66); r.eye.glow = 0.5 * U.pulse(t, 0.3, 1); } });
  P.clip("slider-dust", { tags: ["slider-done", "proud"], dur: 1600, cooldown: 0, principles: ["secondary-action", "timing", "appeal", "pose-to-pose"],
    cues: [[0.3, (c, api, i) => api.fx("puff", { n: 2, x: c.size.r * 0.9 * i.side, y: 0 })]],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0.08, 0.2, 0.7, 0.9), q = Math.sin(TAU * 6 * t); r.top.root = 1.15 * s * h; r.bottom.root = -1.15 * s * h; r.top.rot = 0.3 * q * h; r.bottom.rot = -0.3 * q * h;
      r.eye.gaze = -h; r.eye.x = 0.6 * s * h; r.eye.y = 0.2 * h; r.eye.lid = 0.35 * h; r.eye.glow = 0.4 * U.pulse(t, 0.6, 1); r.tilt = 0.05 * s * h; } });


  P.clip("figure-gasp", { tags: ["figure"], dur: 1900, cooldown: 0, principles: ["anticipation", "exaggeration", "staging", "follow-through"],
    update(t, r, c) { const s = toward(c), g = U.hold(t, 0.04, 0.12, 0.4, 0.6), pt = U.hold(t, 0.45, 0.6, 0.85, 0.98); r.eye.narrow = -0.25 * g + 0.2 * pt; r.eye.size = 0.35 * g; r.scale = 0.08 * g; r.y = -4 * g; r.sq = 0.1 * U.pulse(t, 0.02, 0.2);
      r.eye.glow = 0.7 * U.pulse(t, 0.02, 1); r.top.aim = pt; r.top.tip = 0.8 * pt; r.top.len = 0.3 * pt; r.tilt = 0.08 * s * pt; r.x = -3 * s * g + 3 * s * pt; } });
  const SX = [[0, 0], [0.12, 0.5, "out"], [0.25, 0.5], [0.3, -0.3, "out"], [0.45, -0.3], [0.5, 0.2, "out"], [0.65, 0.2], [0.7, -0.5, "out"], [0.85, -0.5], [0.9, 0, "out"]];
  const SY = [[0, 0], [0.12, -0.2, "out"], [0.25, -0.2], [0.3, 0.3, "out"], [0.45, 0.3], [0.5, -0.3, "out"], [0.65, -0.3], [0.7, 0.2, "out"], [0.85, 0.2], [0.9, 0, "out"]];
  P.clip("figure-study", { tags: ["figure", "curious"], dur: 2800, cooldown: 0, principles: ["staging", "timing", "exaggeration", "pose-to-pose"],
    update(t, r, c) { const s = toward(c), h = U.hold(t, 0.06, 0.22, 0.82, 0.96); r.eye.size = 0.32 * h; r.eye.narrow = 0.4 * h; r.tilt = 0.12 * s * h; r.x = 6 * s * h; r.eye.x = 0.4 * U.keys(t, SX) * h; r.eye.y = 0.4 * U.keys(t, SY) * h; r.eye.glow = 0.35 * h; r.bottom.rot = 0.15 * s * h; } });
  P.clip("figure-touch", { tags: ["figure", "clumsy"], dur: 2200, cooldown: 0, principles: ["anticipation", "follow-through", "timing", "appeal", "exaggeration"],
    cues: [[0.42, (c, api) => api.fx("spark", { n: 4, x: (c.focus.dx < 0 ? -1 : 1) * c.size.r * 1.5, y: 0, spread: 2.4 })]],
    update(t, r, c) { const s = toward(c), reach = U.keys(t, [[0, 0], [0.1, 0], [0.38, 1, "inOut"], [0.42, 1], [0.5, 0.1, "out"], [0.6, 0, "out"]]), zap = U.hold(t, 0.4, 0.44, 0.55, 0.7), proud = U.hold(t, 0.62, 0.72, 0.88, 1);
      r.reach.len = reach; r.reach.width = 0.15 * reach; r.eye.narrow = 0.4 * reach - 0.2 * zap - 0.15 * proud; r.eye.size = 0.25 * zap; r.x = 3 * s * reach - 6 * s * zap; r.sq = 0.14 * U.pulse(t, 0.4, 0.55); r.spread = 0.12 * U.pulse(t, 0.4, 0.6);
      r.eye.glow = 0.3 * reach + 0.9 * zap + 0.5 * proud; r.eye.fire = 0.5 * zap; r.top.rot = 0.4 * U.decay(U.lag(t, 0.42), 3, 4); r.top.tip = 0.6 * proud; r.y = -4 * air(t, 0.62, 0.92, 1); } });
  const morph = (name, form, dur, w, pr, extra) => P.clip(name, { tags: ["morph", "formation"], dur, weight: w, cooldown: 4000, form, principles: pr,
    update(t, r, c, i) { const h = U.hold(t, 0.04, 0.34, 0.7, 0.98); r.morph = h; r.eye.glow = 0.3 * h; if (extra) extra(t, r, h); } });
  morph("morph-splats", "splats", 2800, 1.3, ["staging", "overlapping", "slow-in-out", "appeal", "squash-stretch"], (t, r) => { r.scale = 0.08 * U.pulse(t, 0.3, 0.5); });
  morph("morph-packet", "packet", 3000, 1.1, ["staging", "overlapping", "timing", "arcs"], null);
  morph("morph-spectrum", "spectrum", 2800, 1, ["staging", "overlapping", "pose-to-pose", "slow-in-out"], (t, r, h) => { r.y = -2 * U.pulse(t, 0.3, 0.45); });
  morph("morph-contour", "contour", 2600, 0.9, ["staging", "overlapping", "solid-drawing", "slow-in-out"], null);
  morph("morph-vortex", "vortex", 2600, 0.8, ["staging", "arcs", "overlapping", "follow-through"], (t, r, h) => { r.eye.spin = 0; });
  morph("morph-ring", "ring", 2400, 0.7, ["staging", "arcs", "overlapping", "appeal"], null);


  P.clip("impact-flash", { tags: ["impact"], layer: "over", dur: 600, cooldown: 0, fadeIn: 20, principles: ["exaggeration", "timing", "secondary-action"],
    update(t, r) { const p = U.pulse(t, 0, 0.35); r.eye.glow = 1.2 * Math.pow(1 - t, 3) + 0.3 * p; r.eye.size = -0.25 * p; r.eye.narrow = 0.4 * p; r.eye.spin = 0.9 * U.decay(t, 1, 3); r.eye.lid = 0.5 * U.pulse(t, 0.3, 0.55); } });
  P.clip("bump-ouch", { tags: ["bump"], dur: 1600, cooldown: 3000, principles: ["timing", "exaggeration", "secondary-action", "follow-through"],
    cues: [[0.15, (c, api) => api.fx("drop", { n: 2, y: -c.size.r * 0.6, spread: 1.6 })]],
    update(t, r, c, i) { const side = c.impact.side === "left" ? -1 : c.impact.side === "right" ? 1 : i.side, sq = U.hold(t, 0, 0.08, 0.45, 0.65), rub = U.hold(t, 0.4, 0.5, 0.8, 0.95);
      r.x = 3 * U.decay(t, 4, 3); r.eye.lid = 0.65 * sq; r.eye.narrow = 0.7 * sq; r.eye.lidTilt = 0.5 * side * sq; r.top.root = side * rub; r.top.rot = 0.3 * Math.sin(TAU * 5 * t) * rub; r.top.bend = 0.4 * rub; r.tilt = -0.06 * side * sq; r.eye.glow = -0.2 * sq; } });
  P.clip("bump-shrug", { tags: ["bump", "caught"], dur: 1800, cooldown: 3000, principles: ["staging", "appeal", "timing", "pose-to-pose"],
    update(t, r, c, i) { const s = i.side, look = U.hold(t, 0.03, 0.08, 0.42, 0.48), arms = U.hold(t, 0.45, 0.55, 0.88, 0.98), up = U.pulse(t, 0.55, 0.68) + U.pulse(t, 0.7, 0.83);
      r.eye.gaze = -look; r.eye.x = U.keys(t, [[0, 0], [0.08, 0.9 * s, "out"], [0.2, 0.9 * s], [0.26, -0.9 * s, "out"], [0.38, -0.9 * s], [0.44, 0]]) * look; r.eye.narrow = 0.3 * look;
      r.top.root = (-1.571 + 0.5 * up) * arms; r.bottom.root = (-1.571 - 0.5 * up) * arms; r.y = -2.5 * up; r.eye.lid = 0.4 * arms; r.eye.lidTilt = 0.3 * s * arms; r.eye.glow = 0.2 * arms; } });
  P.clip("land-jelly", { tags: ["land"], layer: "over", dur: 750, cooldown: 0, fadeIn: 20, principles: ["squash-stretch", "follow-through", "overlapping", "timing"],
    update(t, r) { const k = Math.exp(-4 * t) * (1 - t); r.sq = -0.2 * Math.cos(TAU * 3 * t) * k; r.cores.y = 3 * Math.cos(TAU * 3 * t - 1) * k; r.orbit.y = 2 * Math.cos(TAU * 3 * t - 0.6) * k; r.eye.lid = 0.3 * U.pulse(t, 0, 0.25); } });
  P.clip("cling-scramble", { tags: ["cling"], dur: 700, cooldown: 0, principles: ["exaggeration", "secondary-action", "timing", "staging"],
    update(t, r, c) { const w = c.body.wall === "left" ? -1 : 1, h = U.hold(t, 0, 0.1, 0.85, 1), q = Math.sin(TAU * 6 * t); r.top.root = 1.3 * w * h; r.bottom.root = -1.3 * w * h; r.top.rot = 0.5 * q * h; r.bottom.rot = -0.5 * q * h;
      r.eye.narrow = -0.25 * h; r.eye.gaze = -h; r.eye.x = -0.6 * w * h; r.eye.y = 0.5 * h; r.eye.size = 0.28 * h; } });
  P.clip("slide-squeak", { tags: ["slide"], loop: true, dur: 600, cooldown: 0, principles: ["squash-stretch", "timing", "straight-ahead"],
    update(t, r) { const a = TAU * t; r.sq = 0.14; r.eye.lid = 0.7; r.eye.narrow = 0.6; r.eye.fire = 0.25; r.x = 0.9 * Math.sin(a * 5); r.top.rot = 0.2 * Math.sin(a * 3); r.bottom.rot = -0.2 * Math.sin(a * 3 + 1); } });
  P.clip("dizzy-wobble", { tags: ["dizzy"], dur: 1700, cooldown: 0, principles: ["exaggeration", "arcs", "timing", "overlapping"],
    update(t, r) { const h = U.hold(t, 0, 0.1, 0.85, 1), a = TAU * 1.5 * t; r.x = 5 * Math.sin(a) * h; r.rot = 0.25 * Math.sin(a + 0.6) * h; r.eye.spin = t < 1 ? -2 * TAU * E.inOut(t) : 0; r.eye.lid = 0.4 * h; r.eye.droop = 0.3 * h;
      r.eye.lidTilt = 0.4 * Math.sin(a) * h; r.poles.len = -0.25 * h; r.top.rot = 0.4 * Math.sin(a - 0.5) * h; } });
  P.clip("recover-shake", { tags: ["recover"], dur: 820, cooldown: 0, principles: ["follow-through", "timing", "secondary-action"],
    update(t, r) { r.cores.x = 2.2 * U.decay(t, 5, 2.5); r.rot = 0.1 * U.decay(t, 5, 3); r.eye.size = 0.12 * U.pulse(t, 0.4, 0.8); r.eye.lid = U.pulse(t, 0.42, 0.56) + U.pulse(t, 0.62, 0.76); r.poles.len = 0.3 * U.pulse(t, 0.5, 1); r.eye.glow = 0.3 * U.pulse(t, 0.5, 1); } });
  P.clip("recover-tada", { tags: ["recover", "proud"], dur: 820, cooldown: 0, principles: ["anticipation", "staging", "appeal", "squash-stretch"],
    update(t, r) { const pre = U.pulse(t, 0, 0.2), up = U.hold(t, 0.18, 0.32, 0.7, 0.95); r.sq = -0.15 * pre + 0.15 * U.pulse(t, 0.18, 0.4); r.y = 3 * pre - 7 * air(t, 0.18, 0.55, 1); r.top.root = -1.571 * up; r.bottom.root = -1.571 * up;
      r.poles.len = 0.5 * up; r.poles.tip = 0.7 * up; r.eye.glow = 0.6 * up; r.eye.narrow = -0.4 * up; } });


  P.clip("hide-edge", { tags: ["idle", "hide", "playful"], dur: 4600, weight: 0.5, cooldown: 60000, principles: ["anticipation", "staging", "timing", "appeal", "arcs"],
    when: c => { const d = edgeGap(c); return d > -c.size.r && d < 380; },
    update(t, r, c) { const R = c.size.r, d = U.clamp(edgeGap(c), -R, 380), k = k72(c), hid = (d + R * 1.25) * k, pk = (d + R * 0.45) * k, pe = U.hold(t, 0.44, 0.5, 0.64, 0.68);
      r.x = U.keys(t, [[0, 0], [0.08, -5 * k, "inOut"], [0.26, hid, "inOut"], [0.42, hid], [0.5, pk, "out"], [0.64, pk], [0.7, hid, "in"], [0.78, hid], [0.96, 0, "inOut"]]);
      r.y = -10 * air(t, 0.1, 0.26, 1) - 8 * air(t, 0.8, 0.96, 1); r.sq = -0.1 * U.pulse(t, 0, 0.1) + 0.08 * U.pulse(t, 0.12, 0.22) - 0.08 * U.pulse(t, 0.76, 0.84);
      r.eye.gaze = -pe; r.eye.x = -0.85 * pe; r.eye.y = 0.1 * pe; r.eye.narrow = -0.3 * pe; r.eye.glow = 0.3 * pe + 0.4 * U.pulse(t, 0.84, 1); r.eye.lid = U.pulse(t, 0.55, 0.6); r.tilt = -0.12 * pe; r.top.rot = 0.25 * U.decay(U.lag(t, 0.9), 2, 4); } });
  P.clip("peek-blink", { tags: ["idle", "hide", "viewer"], dur: 2200, weight: 0.8, cooldown: 25000, principles: ["staging", "timing", "appeal", "anticipation"],
    when: c => c.body.peek,
    update(t, r, c) { const k = k72(c), R = c.size.r, out = U.hold(t, 0.08, 0.25, 0.7, 0.9); r.x = -0.35 * R * k * out + 3 * k * U.pulse(t, 0, 0.1); r.tilt = -0.14 * out; r.eye.gaze = -out; r.eye.x = -0.75 * out;
      r.eye.lid = U.pulse(t, 0.38, 0.46) + U.pulse(t, 0.5, 0.58); r.eye.glow = 0.4 * out; r.eye.narrow = -0.3 * out; r.top.rot = -0.3 * out; } });
  P.clip("edge-wave", { tags: ["idle", "hide", "greet"], dur: 2000, weight: 0.7, cooldown: 25000, principles: ["staging", "secondary-action", "appeal", "follow-through"],
    when: c => c.body.peek,
    update(t, r, c) { const k = k72(c), R = c.size.r, w = U.hold(t, 0.1, 0.25, 0.75, 0.9); r.x = -0.2 * R * k * w; r.top.root = -w; r.top.len = 0.6 * w; r.top.rot = 0.45 * Math.sin(TAU * 3 * U.lag(t, 0.25)) * w; r.top.tip = 0.5 * w;
      r.eye.gaze = -w; r.eye.x = -0.6 * w; r.eye.glow = 0.3 * w; r.tilt = -0.08 * w; } });
  P.clip("edge-boo", { tags: ["idle", "hide", "playful"], dur: 3000, weight: 0.4, cooldown: 60000, principles: ["anticipation", "exaggeration", "timing", "staging", "squash-stretch"],
    when: c => { const d = edgeGap(c); return d > -c.size.r && d < 380; },
    cues: [[0.64, (c, api) => api.fx("exclaim", { n: 1, x: -c.size.r * 0.3 })]],
    update(t, r, c) { const R = c.size.r, d = U.clamp(edgeGap(c), -R, 380), k = k72(c), hid = (d + R * 1.25) * k, boo = U.hold(t, 0.6, 0.64, 0.8, 0.95);
      r.x = U.keys(t, [[0, 0], [0.06, -4 * k], [0.2, hid, "in"], [0.56, hid], [0.64, -0.3 * R * k, "out"], [0.82, -0.3 * R * k], [1, 0, "inOut"]]);
      r.eye.narrow = -0.25 * boo; r.eye.size = 0.35 * boo; r.eye.glow = 0.8 * boo; r.spread = 0.2 * U.pulse(t, 0.6, 0.75); r.poles.len = 0.8 * boo; r.top.root = -0.6 * boo; r.bottom.root = 0.6 * boo;
      r.sq = 0.15 * U.pulse(t, 0.6, 0.7) - 0.1 * U.pulse(t, 0.68, 0.8); r.y = -6 * U.pulse(t, 0.6, 0.78); } });


  P.clip("arrive-skid", { tags: ["arrive"], layer: "over", dur: 650, cooldown: 6000, fadeIn: 30, principles: ["follow-through", "squash-stretch", "timing", "secondary-action"],
    cues: [[0.05, (c, api) => api.fx("puff", { n: 2, y: c.size.r * 1.05 })]],
    update(t, r, c, i) { const s = i.side; r.tilt = -0.18 * s * U.decay(t, 1.2, 3); r.sq = -0.08 * U.pulse(t, 0, 0.3); r.eye.narrow = 0.3 * U.pulse(t, 0, 0.4); r.top.rot = 0.35 * s * U.decay(U.lag(t, 0.05), 2, 3); } });
  P.clip("arrive-settle", { tags: ["arrive"], layer: "over", dur: 750, cooldown: 6000, principles: ["follow-through", "overlapping", "appeal"],
    update(t, r) { r.sq = 0.06 * U.decay(t, 2, 4); r.cores.y = 2 * U.decay(U.lag(t, 0.05), 2, 4); r.eye.lid = U.pulse(t, 0.55, 0.72); r.eye.glow = 0.25 * U.pulse(t, 0.1, 1); r.bottom.rot = 0.2 * U.decay(t, 2, 4); } });
  P.clip("theme-adjust", { tags: ["theme", "eye"], layer: "eye", dur: 1200, cooldown: 1500, principles: ["timing", "appeal", "secondary-action"],
    update(t, r, c) { const dk = c.theme === "dark" ? 1 : -1, h = U.hold(t, 0.05, 0.2, 0.6, 0.95); r.eye.narrow = -0.2 * dk * h; r.eye.size = 0.2 * dk * h; r.eye.glow = (0.3 + 0.3 * dk) * h; r.eye.lid = (dk < 0 ? 0.3 * h : 0) + U.pulse(t, 0.65, 0.78); } });
})();
} catch (e) { console.warn("companion pack interact", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("play");


(function packPlay() {
  const P = typeof GSPet === "object" ? GSPet : null; if (!P) return;
  const E = P.ease, U = P.util, TAU = Math.PI * 2, clamp = U.clamp;
  const fin = v => typeof v === "number" && v === v && v !== Infinity && v !== -Infinity;
  const sgn = v => v < 0 ? -1 : 1;
  const air = (t, a, b, h) => t > a && t < b ? U.arc((t - a) / (b - a), h) : 0;
  const toward = c => sgn(c.focus.dx || -1);


  const engK = c => c && fin(c.engage) ? 0.55 + 0.45 * clamp(c.engage, 0, 1) : 1;
  const softClip = (name, def) => { const u = def.update; def.update = function (t, r, c, i) { u(t, r, c, i); const k = engK(c); if (k < 0.999) { r.x *= k; r.y *= k; r.tilt *= k; r.sq *= k; r.scale *= k; r.spread *= k; } }; return P.clip(name, def); };


  let C = null;
  const see = c => { if (c && c !== C && c.view && c.body && c.focus) C = c; return c; };
  const live = () => C || (P.debug && P.debug.ctx ? P.debug.ctx() : null);
  const free = c => !!c && c.state === "follow" && !c.reduced;


  let streak = 0, bestKnown = -1, tossed = false, catchT = -1e9, runBest = false, bestN = 0, pend = null, flickT = -1e9, proudT = -1e9, eatT = -1e9;
  const streakNow = c => c && fin(c.streak) ? c.streak : streak;
  const markCatch = c => { c = c || live(); catchT = c ? c.now : 0; tossed = false; };
  function firePend(c, st) {
    if (!pend) return false; c = c || live(); if (!c) return false;
    if (c.now > pend.until) { pend = null; return false; }
    if ((st || c.state) !== "follow" || c.reduced) return false;
    const n = pend.name; pend = null; return !!P.play(n);
  }

  const handX = c => c.pointer.x >= 0 ? clamp(c.pointer.x - c.body.x, -320, 320) : 0;
  const handY = c => c.pointer.x >= 0 ? clamp(c.pointer.y - c.body.y, -320, 320) : 140;


  P.clip("play-caught", { tags: ["squish", "caught"], dur: 760, weight: 40, cooldown: 0, fadeIn: 40, principles: ["squash-stretch", "exaggeration", "timing", "appeal"],
    when: c => (see(c), c.now - catchT < 240),
    cues: [[0.05, (c, api) => api.fx("spark", { n: 5, spread: 6.2, speed: 150 })]],
    update(t, r) { const h = U.hold(t, 0, 0.08, 0.6, 1);
      r.sq = -0.14 * U.pulse(t, 0, 0.22) + 0.06 * U.decay(U.lag(t, 0.2), 2, 4);
      r.eye.narrow = -0.6 * h; r.eye.size = 0.15 * h; r.eye.glow = h; r.top.len = 0.45 * h; r.bottom.len = 0.3 * h; r.top.rot = 0.3 * Math.sin(TAU * 4 * t) * h; r.eye.lid = 0.3 * U.pulse(t, 0.6, 0.9); } });


  const lvl = s => s >= 10 && s % 10 === 0 ? 10 : s === 5 ? 5 : s === 3 ? 3 : 1;
  P.clip("play-catch-1", { tags: ["catch", "happy"], layer: "over", dur: 680, cooldown: 0, fadeIn: 30, principles: ["timing", "exaggeration", "secondary-action", "appeal"],
    when: c => (see(c), lvl(streakNow(c)) === 1),
    cues: [[0.04, (c, api) => api.fx("spark", { n: Math.min(5, 2 + Math.floor(streakNow(c) / 3)), y: -c.size.r * 0.6, dir: -Math.PI / 2, spread: 2.4 })]],
    update(t, r, c) { const h = U.hold(t, 0.02, 0.12, 0.45, 0.92), k = clamp(0.75 + 0.06 * streakNow(c), 0.8, 1.3);
      r.eye.glow = 0.55 * k * h; r.eye.narrow = -0.3 * k * h; r.top.tip = 0.5 * h; r.scale = 0.05 * k * U.pulse(t, 0, 0.4); r.eye.lid = 0.25 * U.pulse(t, 0.5, 0.85); r.top.len = 0.25 * (k - 0.8) * h; } });
  P.clip("play-catch-3", { tags: ["catch", "happy"], layer: "over", dur: 1150, cooldown: 0, fadeIn: 30, principles: ["exaggeration", "secondary-action", "solid-drawing", "timing", "appeal"],
    when: c => (see(c), lvl(streakNow(c)) === 3),
    cues: [[0.05, (c, api) => api.fx("spark", { n: 5, spread: 6.2, speed: 160 })]],
    update(t, r, c, i) { const h = U.hold(t, 0.02, 0.12, 0.7, 1), w = Math.sin(TAU * 3 * clamp(t / 0.8, 0, 1));
      r.eye.glow = 0.8 * h; r.eye.narrow = -0.45 * h; r.eye.size = 0.12 * h; r.eye.lid = 0.35 * U.hold(t, 0.3, 0.4, 0.75, 0.95);
      r.top.root = -0.55 * h; r.bottom.root = -2.6 * h; r.poles.rot = 0.25 * w * h; r.top.tip = 0.6 * h; r.bottom.tip = 0.4 * h;
      r.turn = 0.35 * i.side * Math.sin(TAU * 2 * t) * U.env(t, 0.1, 0.3); } });
  P.clip("play-catch-5", { tags: ["catch", "happy"], layer: "over", dur: 1500, cooldown: 0, fadeIn: 30, principles: ["exaggeration", "solid-drawing", "squash-stretch", "follow-through", "appeal"],
    when: c => (see(c), lvl(streakNow(c)) === 5),
    cues: [[0.04, (c, api) => api.fx("ring", { n: 1 })], [0.06, (c, api) => api.fx("spark", { n: 6, spread: 6.2, speed: 180 })], [0.62, (c, api) => api.fx("spark", { n: 4, y: -c.size.r * 0.7, dir: -Math.PI / 2, spread: 2.4 })]],
    update(t, r, c, i) { const h = U.hold(t, 0.02, 0.1, 0.78, 1);
      r.turn = t > 0.08 && t < 0.62 ? i.side * TAU * E.inOut((t - 0.08) / 0.54) : 0;
      r.eye.glow = h; r.eye.fire = 0.4 * U.hold(t, 0.05, 0.15, 0.6, 0.8); r.eye.narrow = -0.5 * h; r.eye.size = 0.16 * h; r.eye.lid = 0.35 * U.hold(t, 0.62, 0.7, 0.85, 1);
      r.top.root = -0.55 * h; r.bottom.root = -2.6 * h; r.poles.len = 0.4 * h; r.poles.tip = 0.7 * h;
      r.sq = 0.1 * U.pulse(t, 0, 0.2) - 0.08 * U.pulse(t, 0.6, 0.75) + 0.04 * U.decay(U.lag(t, 0.75), 1.5, 3); } });
  P.clip("play-catch-10", { tags: ["catch", "happy"], layer: "over", dur: 2200, cooldown: 0, fadeIn: 30, principles: ["exaggeration", "solid-drawing", "staging", "secondary-action", "follow-through", "appeal"],
    when: c => (see(c), lvl(streakNow(c)) === 10),
    cues: [[0.03, (c, api) => api.fx("ring", { n: 1 })], [0.05, (c, api) => api.fx("spark", { n: 8, spread: 6.2, speed: 200 })], [0.3, (c, api) => api.fx("heart", { n: 1, color: "core0" })],
      [0.55, (c, api) => api.fx("ring", { n: 1, color: "core2" })], [0.6, (c, api) => api.fx("spark", { n: 6, y: -c.size.r * 0.7, dir: -Math.PI / 2, spread: 3 })]],
    update(t, r, c, i) { const h = U.hold(t, 0.02, 0.1, 0.82, 1);
      r.turn = t > 0.06 && t < 0.56 ? i.side * 2 * TAU * E.inOut((t - 0.06) / 0.5) : 0;
      r.orbit.spin = -1.06 * U.hold(t, 0.1, 0.25, 0.55, 0.75); r.lower.spin = t < 0.9 ? -i.side * TAU * E.inOut(t / 0.9) : 0;
      r.eye.glow = 1.3 * h; r.eye.fire = 0.5 * U.hold(t, 0.05, 0.15, 0.6, 0.85); r.eye.size = 0.22 * h; r.eye.narrow = -0.6 * h; r.eye.lid = 0.4 * U.hold(t, 0.6, 0.68, 0.88, 1);
      r.top.root = -0.55 * h; r.bottom.root = -2.6 * h; r.poles.len = 0.6 * h; r.poles.tip = h;
      r.spread = 0.25 * U.pulse(t, 0.08, 0.4) + 0.15 * U.pulse(t, 0.5, 0.7); r.scale = 0.1 * U.pulse(t, 0.05, 0.5); } });


  P.clip("play-toss-look", { tags: ["toss"], layer: "over", dur: 1100, cooldown: 0, fadeIn: 60, principles: ["anticipation", "staging", "secondary-action", "appeal"],
    update(t, r, c) { const h = U.hold(t, 0, 0.1, 0.72, 1), dx = handX(c), dy = handY(c), d = Math.hypot(dx, dy) || 1;
      r.eye.gaze = -h; r.eye.x = 0.9 * dx / d * h; r.eye.y = 0.9 * dy / d * h; r.eye.narrow = -0.45 * h; r.eye.size = 0.1 * h; r.eye.glow = 0.4 * h;
      r.aimX = dx * h; r.aimY = dy * h; r.bottom.aim = 0.6 * h; r.bottom.tip = 0.4 * h; r.top.rot = 0.3 * Math.sin(TAU * 3 * t) * h; } });

  P.clip("play-airborne", { tags: ["throw"], dur: 1300, weight: 30, cooldown: 0, principles: ["secondary-action", "overlapping", "exaggeration", "appeal"],
    when: c => (see(c), streakNow(c) >= 1),
    update(t, r) { const e = U.env(t, 0.06, 0.3), a = TAU * t;
      r.eye.narrow = -0.55 * e; r.eye.size = 0.1 * e; r.eye.glow = 0.35 * e; r.eye.gaze = -0.5 * e; r.eye.y = 0.5 * e;
      r.top.rot = 0.6 * Math.sin(3 * a) * e; r.bottom.rot = -0.5 * Math.sin(3 * a + 1.2) * e; r.top.len = 0.3 * e; r.bottom.len = 0.3 * e; r.spread = 0.08 * e; } });


  const STUM = [[0, 0], [0.06, -0.05], [0.18, 0.4, "out"], [0.3, -0.14, "inOut"], [0.4, 0.05, "inOut"], [0.48, 0, "inOut"]];
  P.clip("play-drop-stumble", { tags: ["drop"], dur: 1300, cooldown: 0, fadeIn: 40, principles: ["exaggeration", "timing", "follow-through", "anticipation", "appeal"],
    update(t, r, c, i) { const s = i.side, lurch = U.keys(t, STUM), fl = U.hold(t, 0.1, 0.16, 0.3, 0.4), look = U.hold(t, 0.45, 0.54, 0.84, 0.96);
      r.tilt = s * lurch; r.x = 8 * s * lurch; r.sq = -0.14 * U.pulse(t, 0, 0.12) + 0.08 * U.pulse(t, 0.1, 0.24) - 0.06 * U.pulse(t, 0.86, 1);
      r.top.rot = 0.8 * Math.sin(TAU * 7 * t) * fl; r.bottom.rot = -0.7 * Math.sin(TAU * 7 * t + 1.3) * fl; r.eye.narrow = -0.3 * fl - 0.2 * look; r.eye.size = 0.25 * fl;
      r.eye.gaze = -look; r.eye.lidTilt = 0.35 * s * look; r.eye.lid = 0.85 * U.pulse(t, 0.6, 0.7); r.eye.glow = 0.25 * look; } });
  P.clip("play-drop-shrug", { tags: ["drop-home", "happy"], dur: 2000, cooldown: 0, principles: ["staging", "pose-to-pose", "anticipation", "squash-stretch", "appeal"],
    cues: [[0.64, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.6, dir: -Math.PI / 2, spread: 2 })]],
    update(t, r, c, i) { const s = i.side, look = U.hold(t, 0.02, 0.12, 0.5, 0.6), arms = U.hold(t, 0.12, 0.22, 0.42, 0.52), up = U.pulse(t, 0.18, 0.3) + U.pulse(t, 0.3, 0.42), perk = U.hold(t, 0.55, 0.65, 0.82, 0.95);
      r.eye.gaze = -look; r.eye.narrow = -0.25 * look - 0.35 * perk; r.eye.lidTilt = 0.3 * s * look; r.eye.lid = 0.25 * U.pulse(t, 0.1, 0.4);
      r.top.root = (-1.571 + 0.5 * up) * arms; r.bottom.root = (-1.571 - 0.5 * up) * arms; r.y = -2.5 * up - 8 * air(t, 0.6, 0.78, 1);
      r.sq = -0.1 * U.pulse(t, 0.52, 0.62) + 0.12 * U.pulse(t, 0.58, 0.68) - 0.12 * U.pulse(t, 0.76, 0.86);
      r.eye.glow = 0.5 * perk; r.top.len = 0.3 * perk; r.top.tip = 0.5 * perk; } });
  const BOW_K = [[0, 0], [0.1, -0.05, "inOut"], [0.32, 0.3, "inOut"], [0.5, 0.3], [0.68, 0, "back"]];
  P.clip("play-drop-bow", { tags: ["drop-home", "proud"], dur: 1900, cooldown: 0, principles: ["follow-through", "timing", "slow-in-out", "staging", "appeal"],
    update(t, r, c, i) { const s = i.side, bow = U.keys(t, BOW_K), arms = U.hold(t, 0.08, 0.26, 0.6, 0.72), hop = air(t, 0.72, 0.88, 1), look = U.hold(t, 0.6, 0.68, 0.9, 1);
      r.tilt = s * bow; r.y = 6 * bow - 6 * hop; r.top.root = -1.571 * arms; r.bottom.root = -1.571 * arms; r.poles.len = 0.25 * arms; r.top.rot = 0.2 * U.decay(U.lag(t, 0.5), 2, 4);
      r.eye.lid = 0.45 * U.hold(t, 0.28, 0.36, 0.5, 0.58); r.eye.glow = 0.45 * U.pulse(t, 0.05, 1); r.eye.gaze = -look; r.eye.narrow = -0.3 * look; r.sq = -0.08 * U.pulse(t, 0.86, 0.96); } });


  P.clip("play-new-best", { tags: ["best", "proud"], layer: "over", dur: 1700, cooldown: 0, fadeIn: 50, principles: ["exaggeration", "staging", "pose-to-pose", "anticipation", "appeal"],
    when: c => (see(c), bestN <= 1),
    cues: [[0.08, (c, api) => api.fx("ring", { n: 1, color: "core2" })], [0.1, (c, api) => api.fx("spark", { n: 6, spread: 6.2, speed: 170 })], [0.45, (c, api) => api.fx("spark", { n: 3, y: -c.size.r, dir: -Math.PI / 2, spread: 1.6 })]],
    update(t, r) { const h = U.hold(t, 0.06, 0.25, 0.75, 0.95), pre = U.pulse(t, 0, 0.12);
      r.scale = 0.12 * h; r.sq = -0.06 * pre + 0.05 * h; r.top.root = -1.87 * h; r.bottom.root = -1.27 * h; r.top.bend = 0.6 * h; r.bottom.bend = -0.6 * h;
      r.eye.lid = 0.35 * h; r.eye.glow = 0.9 * h; r.eye.narrow = -0.1 * h; r.eye.gaze = -0.5 * h; r.eye.y = -0.35 * h; } });
  const CELEB_Y = [[0, 0], [0.1, 4], [0.3, -34, "out"], [0.62, -30], [0.75, 0, "in"], [0.82, 3], [0.9, 0]];
  P.clip("play-best-dance", { tags: ["best-home", "proud", "formation"], dur: 3200, cooldown: 0, form: "heart", principles: ["anticipation", "arcs", "exaggeration", "squash-stretch", "staging", "appeal"],
    cues: [[0.28, (c, api) => api.fx("spark", { n: 6, spread: 6.2, speed: 170 })], [0.82, (c, api) => { api.fx("puff", { n: 4, y: c.size.r * 1.1 }); api.fx("spark", { n: 5, dir: -Math.PI / 2, spread: 2.6, y: -c.size.r * 0.6 }); }]],
    update(t, r, c, i) { const s = i.side, cr = U.hold(t, 0, 0.08, 0.1, 0.13), land = U.pulse(t, 0.74, 0.86), up = U.hold(t, 0.84, 0.9, 0.95, 1);
      r.y = U.keys(t, CELEB_Y); r.sq = -0.22 * cr + 0.18 * U.pulse(t, 0.1, 0.2) - 0.25 * land + 0.05 * U.decay(U.lag(t, 0.86), 1.5, 3);
      r.rot = t > 0.1 && t < 0.3 ? s * TAU * E.inOut((t - 0.1) / 0.2) : 0; r.morph = U.hold(t, 0.3, 0.4, 0.55, 0.64); r.eye.glow = 1.1 * U.hold(t, 0.08, 0.2, 0.85, 1); r.eye.narrow = -0.5 * U.hold(t, 0.64, 0.7, 0.9, 1);
      r.top.len = 0.6 * up; r.top.tip = up; r.eye.lid = 0.4 * up; } });


  P.clip("play-eat-splat", { tags: ["figure", "eat"], dur: 2300, weight: 1.2, cooldown: 25000, principles: ["anticipation", "staging", "follow-through", "arcs", "secondary-action", "appeal"],
    when: c => (see(c), !!c.figure && fin(c.figure.ms) && c.figure.ms > 1990 && c.figure.ms < 5000 && c.focus.d > 20),
    cues: [[0.4, (c, api) => { const d = c.focus.d > 20 ? c.focus.d : 1, ux = c.focus.d > 20 ? c.focus.dx / d : 0, uy = c.focus.d > 20 ? c.focus.dy / d : -1; api.fx("blob", { n: 1, x: ux * 52, y: uy * 52, dir: Math.atan2(-uy, -ux), spread: 0.1, speed: 95, life: 650, size: 1.5, color: "out" }); }],
      [0.62, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.5, dir: -Math.PI / 2, spread: 2.2 })]],
    update(t, r, c) { const s = toward(c), pre = U.pulse(t, 0, 0.1), out = U.hold(t, 0.06, 0.28, 0.36, 0.48), gulp = U.pulse(t, 0.48, 0.6), chew = U.hold(t, 0.58, 0.62, 0.82, 0.9), bl = U.pulse(t, 0.86, 0.98);
      r.x = -2 * s * pre + 4 * s * out; r.tilt = 0.12 * s * out; r.reach.len = out; r.reach.width = 0.25 * out + 0.25 * U.pulse(t, 0.3, 0.42); r.top.aim = 0.8 * out; r.top.tip = 0.6 * out;
      r.eye.narrow = 0.35 * out + 0.35 * chew; r.eye.glow = 0.4 * out + 0.8 * U.hold(t, 0.5, 0.58, 0.75, 0.95); r.eye.fire = 0.4 * chew;
      r.sq = -0.05 * pre + 0.1 * U.pulse(t, 0.42, 0.52) - 0.18 * gulp + 0.05 * Math.sin(TAU * 6 * t) * chew; r.lower.open = 0.3 * Math.sin(TAU * 5 * t) * chew - 0.2 * gulp; r.eye.lid = 0.85 * bl; } });


  softClip("play-yawn", { tags: ["bored", "sleepy"], dur: 3000, weight: 1, cooldown: 30000, principles: ["slow-in-out", "timing", "squash-stretch", "follow-through", "appeal"],
    update(t, r) { const inh = U.hold(t, 0.05, 0.35, 0.5, 0.65), exh = U.pulse(t, 0.6, 0.85), bl = U.pulse(t, 0.82, 0.97);
      r.sq = 0.16 * inh - 0.1 * exh; r.y = -3 * inh + 2 * exh; r.lower.open = 0.9 * inh; r.eye.lid = 0.55 * inh + 0.95 * bl; r.eye.narrow = 0.3 * inh;
      r.top.len = 0.5 * inh; r.top.rot = -0.2 * inh + 0.3 * exh; r.bottom.len = 0.25 * inh; r.eye.droop = 0.3 * exh; r.tilt = 0.05 * inh; } });
  softClip("play-nod-off", { tags: ["bored", "sleepy"], dur: 3400, weight: 1, cooldown: 30000, principles: ["timing", "anticipation", "exaggeration", "slow-in-out", "appeal"],
    update(t, r, c, i) { const sink = U.hold(t, 0.05, 0.55, 0.62, 0.66), jolt = U.pulse(t, 0.62, 0.74), after = U.hold(t, 0.7, 0.78, 0.9, 1);
      r.eye.lid = 0.9 * sink; r.eye.droop = 0.4 * sink; r.y = 5 * sink - 6 * jolt; r.tilt = 0.12 * i.side * sink; r.top.rot = 0.45 * sink; r.sq = -0.08 * sink + 0.15 * jolt - 0.05 * U.pulse(t, 0.74, 0.85);
      r.eye.narrow = -0.6 * jolt; r.eye.glow = 0.5 * jolt; r.top.len = 0.5 * jolt; r.eye.gaze = -after; r.eye.x = 0.6 * i.side * after; r.eye.lidTilt = 0.3 * after; } });
  P.clip("play-heavy-blink", { tags: ["blink", "eye", "sleepy"], layer: "eye", dur: 900, weight: 3, cooldown: 6000, fadeIn: 0, fadeOut: 80, calm: true, principles: ["timing", "slow-in-out", "appeal"],
    when: c => (see(c), c.idleMs > 60000),
    update(t, r) { const h = U.hold(t, 0, 0.3, 0.55, 1); r.eye.lid = 0.95 * Math.pow(h, 0.8); r.eye.droop = 0.2 * h; r.eye.y = 0.2 * h; } });
  P.clip("play-calm-sleepy", { tags: ["bored", "eye", "sleepy", "quiet"], layer: "eye", dur: 2600, weight: 0.8, cooldown: 20000, calm: true, principles: ["slow-in-out", "timing", "appeal"],
    update(t, r) { const h = U.hold(t, 0.1, 0.45, 0.6, 0.9); r.eye.lid = 0.7 * h; r.eye.droop = 0.4 * h; r.eye.glow = -0.3 * h; r.eye.y = 0.3 * h; } });


  softClip("play-shimmy", { tags: ["idle", "happy"], dur: 1800, weight: 0.6, cooldown: 20000, principles: ["secondary-action", "overlapping", "solid-drawing", "timing", "appeal"],
    update(t, r) { const e = U.env(t, 0.12, 0.25), a = TAU * 3 * t;
      r.turn = 0.45 * Math.sin(a) * e; r.y = -4 * Math.abs(Math.sin(a)) * e; r.sq = 0.05 * Math.cos(2 * a) * e; r.eye.lid = 0.35 * e; r.eye.glow = 0.45 * e;
      r.top.rot = 0.3 * Math.sin(a + 1) * e; r.bottom.rot = -0.25 * Math.sin(a + 2) * e; } });
  softClip("play-twirl", { tags: ["idle", "happy"], dur: 2000, weight: 0.4, cooldown: 30000, principles: ["anticipation", "arcs", "solid-drawing", "squash-stretch", "exaggeration", "appeal"],
    cues: [[0.42, (c, api) => api.fx("heart", { n: 1, color: "core0" })]],
    update(t, r, c, i) { const cr = U.hold(t, 0, 0.1, 0.12, 0.18), up = air(t, 0.16, 0.66, 1), land = U.pulse(t, 0.64, 0.78);
      r.sq = -0.2 * cr + 0.15 * U.pulse(t, 0.15, 0.26) - 0.18 * land + 0.05 * U.decay(U.lag(t, 0.78), 1.5, 3); r.y = 4 * cr - 30 * up + 2 * land;
      r.turn = t > 0.18 && t < 0.62 ? i.side * TAU * E.inOut((t - 0.18) / 0.44) : 0; r.eye.lid = 0.3 * U.hold(t, 0.62, 0.7, 0.85, 1); r.eye.glow = 0.5 * U.pulse(t, 0.1, 1); r.top.len = 0.3 * up; } });
  P.clip("play-calm-happy", { tags: ["idle", "eye", "happy", "quiet"], layer: "eye", dur: 1500, weight: 0.6, cooldown: 20000, calm: true, principles: ["timing", "appeal", "slow-in-out"],
    update(t, r) { const h = U.hold(t, 0.05, 0.25, 0.65, 0.95); r.eye.lid = 0.4 * h; r.eye.glow = 0.6 * h; r.eye.size = 0.06 * h; r.top.tip = 0.4 * h; } });
  P.clip("play-wake-bright", { tags: ["wake"], dur: 1800, weight: 1, cooldown: 0, principles: ["anticipation", "squash-stretch", "slow-in-out", "follow-through", "appeal"],
    update(t, r) { const pre = U.hold(t, 0, 0.1, 0.12, 0.2), up = U.hold(t, 0.15, 0.38, 0.55, 0.7), hop = air(t, 0.72, 0.9, 1);
      r.sq = -0.12 * pre + 0.3 * up - 0.1 * U.pulse(t, 0.88, 0.96); r.y = -8 * hop; r.top.len = 0.6 * up; r.bottom.len = 0.3 * up; r.eye.lid = t < 0.2 ? 0.6 * (1 - E.out(t / 0.2)) : 0;
      r.eye.narrow = -0.4 * U.pulse(t, 0.2, 0.9); r.eye.glow = 0.7 * U.pulse(t, 0.15, 1); r.lower.open = -0.15 * up; } });

  P.clip("play-quiet-breath", { tags: ["quiet", "idle", "content"], dur: 2800, weight: 0.5, cooldown: 30000, calm: true, principles: ["slow-in-out", "timing", "appeal"],
    update(t, r) { const inh = U.hold(t, 0.05, 0.4, 0.45, 0.6), exh = U.pulse(t, 0.5, 0.95); r.sq = 0.06 * inh - 0.04 * exh; r.y = -1.5 * inh + exh; r.eye.lid = 0.3 * U.hold(t, 0.4, 0.55, 0.75, 0.95); r.eye.glow = 0.12 * inh; r.lower.open = 0.08 * inh; } });
  P.clip("play-quiet-stretch", { tags: ["quiet", "idle", "stretch"], dur: 2400, weight: 0.5, cooldown: 30000, principles: ["slow-in-out", "squash-stretch", "follow-through", "appeal"],
    update(t, r, c, i) { const up = U.hold(t, 0.08, 0.35, 0.55, 0.8); r.sq = 0.08 * up; r.top.len = 0.35 * up; r.top.rot = 0.1 * i.side * up + 0.06 * i.side * U.decay(U.lag(t, 0.78), 2, 4); r.eye.lid = 0.4 * up; r.eye.narrow = 0.15 * up; } });

  P.clip("play-back-proud", { tags: ["proud", "happy"], dur: 2400, cooldown: 0, principles: ["staging", "secondary-action", "follow-through", "timing", "appeal"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0.05, 0.2, 0.75, 0.95), show = U.hold(t, 0.55, 0.65, 0.8, 0.9);
      r.top.tip = h; r.top.len = 0.5 * h; r.top.rot = 0.25 * s * h * (1 - show); r.top.aim = show; r.y = -5 * Math.abs(Math.sin(TAU * 2 * t)) * h; r.sq = 0.06 * Math.sin(TAU * 4 * t) * h;
      r.eye.glow = 0.5 * h; r.eye.narrow = -0.3 * h; r.tilt = -0.08 * s * h; r.bottom.rot = 0.2 * Math.sin(TAU * 4 * t) * h; } });

  P.clip("play-had-enough", { tags: ["sulk"], dur: 2600, cooldown: 0, principles: ["staging", "solid-drawing", "timing", "exaggeration", "appeal"],
    update(t, r, c, i) { const s = i.side, away = U.hold(t, 0.05, 0.25, 0.7, 0.9), peek = U.pulse(t, 0.45, 0.6);
      r.turn = s * Math.PI * away - s * 0.9 * peek; r.scale = -0.06 * away; r.eye.glow = -0.4 * away; r.eye.droop = 0.3 * away; r.eye.x = -0.8 * s * peek; r.eye.gaze = -peek;
      r.top.rot = 0.35 * s * away; r.sq = -0.06 * away; } });


  const fixDX = (c, i) => c.fixit && fin(c.fixit.x) ? clamp(c.fixit.x - c.body.x, -110, 110) : 40 * i.side;
  const fixDY = c => c.fixit && fin(c.fixit.y) ? clamp(c.fixit.y - c.body.y, -110, 110) : 12;
  const fixed = (c, api) => { const f = c.fixit; api.emit("fixit-fix", { kind: f && f.kind ? String(f.kind) : "", x: f && fin(f.x) ? f.x : 0, y: f && fin(f.y) ? f.y : 0 }); };
  const LOOK_RL = [[0.16, 0], [0.2, 0.95, "out"], [0.25, 0.95], [0.29, -0.95, "out"], [0.34, -0.95], [0.38, 0, "inOut"]];
  P.clip("fix-period", { tags: ["fixit", "tidy"], dur: 3400, cooldown: 12000, principles: ["anticipation", "staging", "timing", "follow-through", "exaggeration", "appeal"],
    when: c => (see(c), !!c.fixit && c.fixit.kind === "period"),
    cues: [[0.1, (c, api) => api.fx("exclaim", { n: 1 })], [0.56, (c, api) => fixed(c, api)], [0.58, (c, api, i) => { const dx = fixDX(c, i), dy = fixDY(c), d = Math.hypot(dx, dy) || 1; if (d < 62) api.fx("spark", { n: 2, x: dx, y: dy, spread: 6.2, speed: 60, size: 0.6 }); }],
      [0.84, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.6, dir: -Math.PI / 2, spread: 2 })]],
    update(t, r, c, i) { const s = i.side, dx = fixDX(c, i), dy = fixDY(c), d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, sx = sgn(dx);
      const spot = U.hold(t, 0, 0.04, 0.16, 0.18) * (1 - U.pulse(t, 0.06, 0.12)) + U.hold(t, 0.38, 0.44, 0.74, 0.8), round = U.hold(t, 0.16, 0.2, 0.34, 0.38), reach = U.hold(t, 0.38, 0.5, 0.6, 0.7);
      const tap = U.pulse(t, 0.54, 0.62), joy = U.hold(t, 0.78, 0.84, 0.92, 1), viewer = U.hold(t, 0.06, 0.08, 0.1, 0.12);
      r.eye.gaze = -clamp(spot + round + viewer + joy, 0, 1); r.eye.x = 0.9 * ux * spot + U.keys(t, LOOK_RL) * s * round; r.eye.y = 0.9 * uy * spot;
      r.eye.narrow = -0.55 * U.pulse(t, 0.1, 0.2) + 0.5 * reach + 0.25 * round - 0.3 * joy; r.eye.size = 0.2 * U.pulse(t, 0.1, 0.2);
      r.sq = -0.08 * U.pulse(t, 0.1, 0.16) + 0.1 * U.pulse(t, 0.14, 0.22) - 0.06 * tap - 0.1 * U.pulse(t, 0.8, 0.88) + 0.12 * U.pulse(t, 0.84, 0.92) - 0.08 * U.pulse(t, 0.92, 1);
      r.top.rot = 0.18 * Math.sin(TAU * 6 * t) * round; r.bottom.rot = -0.12 * Math.sin(TAU * 6 * t + 1) * round;
      r.aimX = dx * reach; r.aimY = dy * reach; r.top.aim = reach; r.top.tip = 0.7 * reach; r.top.bend = 0.2 * U.decay(U.lag(t, 0.62), 1.5, 3);
      r.tilt = 0.1 * sx * reach - 0.05 * sx * U.pulse(t, 0.64, 0.76); r.x = 3 * sx * reach + 2 * sx * tap;
      r.y = -6 * air(t, 0.84, 0.94, 1); r.eye.glow = 0.3 * reach + 0.7 * joy; r.eye.lid = 0.35 * joy; r.top.len = 0.3 * joy; } });
  P.clip("fix-pixel", { tags: ["fixit", "tidy"], dur: 3600, cooldown: 12000, principles: ["anticipation", "staging", "secondary-action", "follow-through", "timing", "appeal"],
    when: c => (see(c), !!c.fixit && c.fixit.kind === "pixel"),
    cues: [[0.1, (c, api) => api.fx("question", { n: 1 })], [0.56, (c, api) => fixed(c, api)], [0.76, (c, api, i) => api.fx("puff", { n: 2, x: c.size.r * 0.9 * i.side, y: 0 })],
      [0.88, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.6, dir: -Math.PI / 2, spread: 2 })]],
    update(t, r, c, i) { const s = i.side, dx = fixDX(c, i), dy = fixDY(c), d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, sx = sgn(dx);
      const spot = U.hold(t, 0.02, 0.06, 0.2, 0.24) + U.hold(t, 0.38, 0.44, 0.68, 0.74), round = U.hold(t, 0.22, 0.26, 0.36, 0.4), arm = U.hold(t, 0.4, 0.52, 0.62, 0.7), pat = U.pulse(t, 0.55, 0.6) + U.pulse(t, 0.6, 0.65);
      const dust = U.hold(t, 0.72, 0.76, 0.84, 0.88), q = Math.sin(TAU * 10 * t), joy = U.hold(t, 0.86, 0.9, 0.95, 1);
      r.eye.gaze = -clamp(spot + round + joy, 0, 1); r.eye.x = 0.9 * ux * spot + U.keys(t, LOOK_RL) * s * round * 0.9; r.eye.y = 0.9 * uy * spot; r.eye.narrow = 0.35 * U.pulse(t, 0.04, 0.2) + 0.55 * arm - 0.35 * joy;
      r.eye.lidTilt = 0.3 * s * U.pulse(t, 0.06, 0.22);
      r.aimX = dx * arm; r.aimY = dy * arm; r.reach.len = clamp(arm * (0.9 + 0.1 * pat), 0, 1); r.reach.width = -0.25 * arm; r.disc.melt = 0.08 * arm; r.eye.fire = 0.25 * arm;
      r.tilt = 0.08 * sx * arm; r.x = 2 * sx * arm;
      r.top.root = 1.15 * s * dust; r.bottom.root = -1.15 * s * dust; r.top.rot = 0.3 * q * dust; r.bottom.rot = -0.3 * q * dust;
      r.y = -8 * air(t, 0.86, 0.98, 1); r.sq = 0.1 * U.pulse(t, 0.84, 0.9) - 0.1 * U.pulse(t, 0.94, 1); r.eye.glow = 0.3 * arm + 0.8 * joy; r.top.tip = 0.6 * joy; } });
  const SNEAK_X = [[0, 0], [0.06, -0.9, "out"], [0.14, -0.9], [0.2, 0.9, "out"], [0.28, 0.9], [0.32, 0, "inOut"]], SNEAK_B = [[0.04, 0], [0.12, 1.05, "out"], [0.2, 1.05], [0.28, 0, "inOut"]];
  P.clip("fix-sneaky", { tags: ["fixit", "tidy", "shy"], dur: 3400, weight: 0.6, cooldown: 12000, principles: ["anticipation", "staging", "timing", "solid-drawing", "exaggeration", "appeal"],
    when: c => (see(c), !!c.fixit),
    cues: [[0.44, (c, api) => fixed(c, api)], [0.56, (c, api, i) => api.fx("note", { n: 1, x: c.size.r * 0.8 * i.side })]],
    update(t, r, c, i) { const s = i.side, dx = fixDX(c, i), dy = fixDY(c), d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, sx = sgn(dx);
      const check = U.hold(t, 0.02, 0.06, 0.28, 0.32), back = U.keys(t, SNEAK_B), aimT = U.hold(t, 0.34, 0.4, 0.46, 0.5);
      const whistle = U.hold(t, 0.5, 0.56, 0.74, 0.8), caught = U.hold(t, 0.78, 0.82, 0.92, 1);
      r.turn = -s * back * check; r.eye.gaze = -clamp(check + aimT + whistle + caught, 0, 1); r.eye.x = U.keys(t, SNEAK_X) * s * check + 0.9 * ux * aimT + 0.7 * s * whistle; r.eye.y = 0.9 * uy * aimT - 0.6 * whistle;
      r.eye.narrow = 0.35 * check + 0.6 * aimT - 0.55 * caught; r.eye.size = 0.2 * caught; r.eye.lid = 0.3 * whistle;
      r.aimX = dx * aimT; r.aimY = dy * aimT; r.top.aim = aimT; r.top.tip = 0.5 * U.pulse(t, 0.4, 0.5); r.x = 2 * sx * aimT;
      r.tilt = 0.06 * s * whistle * Math.sin(TAU * 2.5 * t) + 0.05 * s * caught; r.sq = -0.08 * U.pulse(t, 0.3, 0.36) - 0.06 * caught;
      r.scale = -0.08 * caught; r.eye.glow = 0.35 * caught + 0.15 * whistle; r.top.rot = 0.3 * s * caught; } });


  softClip("stretch-morning", { tags: ["bored", "idle", "stretch"], dur: 3600, weight: 0.5, cooldown: 45000, principles: ["anticipation", "squash-stretch", "slow-in-out", "follow-through", "timing", "appeal"],
    update(t, r, c, i) { const pre = U.hold(t, 0, 0.1, 0.12, 0.2), up = U.hold(t, 0.15, 0.4, 0.62, 0.8), yawn = U.hold(t, 0.22, 0.38, 0.55, 0.7), shiver = U.hold(t, 0.4, 0.45, 0.58, 0.62), after = U.hold(t, 0.78, 0.85, 0.92, 1);
      r.sq = -0.14 * pre + 0.3 * up - 0.08 * U.pulse(t, 0.78, 0.9) + 0.03 * U.noise(t * 40, 5) * shiver; r.y = 3 * pre - 6 * up;
      r.top.root = -0.55 * up; r.bottom.root = -2.6 * up; r.poles.len = 0.7 * up; r.poles.bend = 0.15 * Math.sin(TAU * 4 * t) * shiver;
      r.lower.open = yawn; r.eye.lid = 0.7 * yawn + 0.9 * U.pulse(t, 0.84, 0.96); r.eye.narrow = 0.4 * yawn - 0.2 * after; r.eye.droop = 0.2 * yawn; r.eye.glow = 0.4 * after; r.tilt = 0.05 * i.side * up; } });
  const SIDE_K = [[0, 0], [0.08, -0.15], [0.3, 1, "inOut"], [0.45, 1], [0.62, -1, "inOut"], [0.75, -1], [0.92, 0, "inOut"]];
  softClip("stretch-side", { tags: ["idle", "stretch"], dur: 3000, weight: 0.5, cooldown: 45000, principles: ["pose-to-pose", "slow-in-out", "squash-stretch", "follow-through", "appeal"],
    update(t, r, c, i) { const k = U.keys(t, SIDE_K) * i.side, arms = U.hold(t, 0.05, 0.2, 0.8, 0.95);
      r.top.root = -0.3 * arms; r.bottom.root = -2.85 * arms; r.poles.len = 0.55 * arms; r.top.rot = 0.45 * k; r.bottom.rot = 0.45 * k; r.poles.bend = 0.5 * k;
      r.tilt = 0.2 * k; r.sq = 0.1 * arms; r.eye.lid = 0.45 * arms; r.eye.narrow = 0.2 * arms; r.eye.gaze = -0.5 * arms; r.eye.x = 0.3 * k;
      r.top.rot += 0.12 * U.decay(U.lag(t, 0.9), 2, 4); } });

  softClip("cx-stretch-orbit-roll", { tags: ["idle", "stretch"], dur: 2800, weight: 0.5, cooldown: 45000, fadeIn: 100, fadeOut: 160, principles: ["anticipation", "secondary-action", "overlapping", "follow-through", "slow-in-out", "appeal"],
    update(t, r, c, i) { const s = i.side, pre = U.pulse(t, 0, 0.22), roll = U.hold(t, 0.2, 0.3, 0.63, 0.83), ph = TAU * clamp((t - 0.2) / 0.6, 0, 1), tail = U.decay(U.lag(t, 0.77), 2, 5);
      r.eye.y = -0.25 * pre; r.sq = -0.08 * pre; r.orbit.x = 6 * s * Math.sin(ph) * roll; r.orbit.y = -4 * (1 - Math.cos(ph)) * roll; r.orbit.spin = s * (0.65 * Math.sin(ph) * roll + 0.18 * tail);
      r.orbit.rot = 0.25 * s * (1 - Math.cos(ph)) * roll; r.tilt = -0.07 * s * Math.sin(ph) * roll; r.top.rot = 0.15 * s * U.decay(U.lag(t, 0.8), 2, 5); r.eye.lid = 0.35 * roll; } });
  softClip("stretch-tiptoe", { tags: ["idle", "stretch"], dur: 2600, weight: 0.5, cooldown: 45000, principles: ["anticipation", "squash-stretch", "straight-ahead", "staging", "follow-through"],
    cues: [[0.86, (c, api) => api.fx("puff", { n: 2, y: c.size.r * 1.05 })]],
    update(t, r, c, i) { const pre = U.pulse(t, 0, 0.14), up = U.hold(t, 0.1, 0.3, 0.62, 0.8), rch = U.hold(t, 0.2, 0.38, 0.58, 0.74), wob = U.hold(t, 0.3, 0.38, 0.6, 0.68), land = U.pulse(t, 0.78, 0.9);
      r.sq = -0.1 * pre + 0.2 * up - 0.16 * land + 0.04 * U.decay(U.lag(t, 0.88), 1.5, 3); r.y = 2 * pre - 9 * up + 2 * land;
      r.bottom.len = 0.8 * up; r.top.len = 1.3 * rch; r.top.tip = 0.6 * rch; r.top.rot = 0.08 * U.noise(t * 6, 3) * wob; r.tilt = 0.06 * U.noise(t * 4, 9 + i.side) * wob;
      r.eye.gaze = -up; r.eye.y = -up; r.eye.narrow = 0.25 * rch; r.eye.glow = 0.3 * U.pulse(t, 0.82, 1); } });



  const frac = x => x - Math.floor(x);
  function danceMove(k, u, e, a, s, b, lead, r) {
    if (k === 0) { const p = u * b, q = p - Math.floor(p), hop = 4 * q * (1 - q), lo = (1 - hop) * (1 - hop);
      r.y += -12 * a * hop * e; r.sq += (0.16 * hop - 0.18 * lo) * a * e; r.cores.y += 1.6 * Math.sin(TAU * p - 1.2) * a * e;
      r.top.rot += 0.2 * s * Math.sin(TAU * p + lead) * a * e; r.bottom.rot -= 0.15 * s * Math.sin(TAU * p + lead + 0.8) * a * e; r.eye.lid += 0.28 * e; r.eye.glow += 0.3 * e; }
    else if (k === 1) { const w = TAU * b * u, sw = Math.sin(w) * (1 + 0.2 * s * Math.sin(w));
      r.orbit.x += 6 * s * sw * a * e; r.orbit.rot += 0.3 * s * sw * a * e; r.lower.x += 3.5 * s * Math.sin(w - 0.6) * a * e; r.tilt -= 0.14 * s * Math.sin(w - 0.3) * a * e; r.x += 3 * s * Math.sin(w - 0.3) * a * e;
      r.eye.x += 0.45 * s * Math.sin(w - 0.9) * a * e; r.top.rot += 0.16 * s * Math.sin(w - 1.4 + lead) * a * e; r.bottom.rot += 0.12 * s * Math.sin(w - 1.8 + lead) * a * e; r.eye.lid += 0.2 * e; r.eye.glow += 0.25 * e; }
    else if (k === 2) { const g = E.inOut(clamp((u - 0.1 - 0.06 * lead) / 0.7, 0, 1)), g2 = E.inOut(clamp((u - 0.1 + 0.06 * lead) / 0.7, 0, 1));
      r.top.root += s * TAU * g; r.bottom.root += s * TAU * g2; r.poles.len += 0.45 * a * e; r.y -= 5 * U.pulse(u, 0.1, 0.9) * a * e; r.top.tip += 0.6 * e;
      r.eye.gaze -= 0.6 * e; r.eye.x += 0.6 * s * Math.sin(TAU * g) * e; r.eye.y -= 0.6 * Math.cos(TAU * g) * e; r.sq += 0.06 * Math.sin(TAU * 2 * u) * a * e; }
    else if (k === 3) { const g = E.inOut(clamp((u - 0.12) / 0.56, 0, 1)), tail = U.decay(U.lag(u, 0.66), 2, 4);
      r.turn += s * TAU * g; r.sq += (-0.12 * U.pulse(u, 0, 0.14) + 0.08 * U.pulse(u, 0.12, 0.6)) * a; r.y -= 6 * U.pulse(u, 0.12, 0.68) * a; r.spread += 0.1 * U.pulse(u, 0.15, 0.65) * a;
      r.orbit.rot += 0.22 * s * tail * a; r.top.rot += 0.35 * s * tail * a; r.bottom.rot -= 0.25 * s * U.decay(U.lag(u, 0.7), 2, 4) * a; r.lower.spin += 0.4 * s * tail * a; r.eye.glow += 0.4 * e; r.eye.narrow -= 0.3 * e; }
    else if (k === 4) { const cr = U.hold(u, 0, 0.12, 0.14, 0.2), hop = air(u, 0.18, 0.46, 1), land = U.pulse(u, 0.44, 0.56), pose = U.hold(u, 0.46, 0.56, 0.84, 0.98);
      r.sq += (-0.18 * cr + 0.12 * U.pulse(u, 0.16, 0.3) - 0.15 * land) * a; r.y += (3 * cr - 18 * hop + 2 * land) * a;
      r.top.root -= 0.55 * s * pose; r.bottom.root -= 1.571 * s * pose; r.poles.len += 0.35 * pose; r.top.tip += 0.6 * pose; r.tilt += 0.12 * s * pose * a;
      r.eye.glow += 0.6 * pose; r.eye.lid += 0.35 * pose; r.eye.gaze -= 0.8 * pose; r.eye.narrow -= 0.2 * pose; }
    else { const f = TAU * (4 + 2 * b) * u, slow = TAU * (2 + b) * u;
      r.cores.x += 3 * Math.sin(f) * a * e; r.core2.x += 1.6 * Math.sin(f - 0.7) * a * e; r.turn += 0.3 * Math.sin(slow) * a * e; r.eye.lid += 0.4 * e; r.eye.glow += 0.5 * e; r.eye.fire += 0.15 * e;
      r.tilt += 0.04 * s * Math.sin(slow) * a * e; r.orbit.rot += 0.05 * Math.sin(f + lead) * a * e; r.top.rot += 0.12 * Math.sin(slow + lead) * a * e; r.sq += 0.03 * Math.sin(2 * f) * e; }
  }
  function dance(t, r, i, D) {
    const sd = i.seed, S = D.set, n = S.length, m = D.m || (frac(sd * 3.7) < 0.5 ? 2 : 3);
    const k0 = Math.floor(sd * n) % n, k1 = (k0 + 1 + Math.floor(frac(sd * 7.13) * (n - 1))) % n; let k2 = (k1 + 1 + Math.floor(frac(sd * 13.7) * (n - 1))) % n; if (k2 === k0) k2 = (k2 + 1) % n; if (k2 === k1) k2 = (k2 + 1) % n; if (k2 === k0) k2 = (k2 + 1) % n;
    const A = D.ant, Z = 1 - D.end, W = (Z - A) / m, ov = 0.05, amp = D.a0 + D.a1 * frac(sd * 5.3), lead = frac(sd * 17.9) < 0.5 ? 0.6 : -0.6;
    const ant = U.hold(t, 0, A * 0.6, A * 0.8, A + 0.04);
    r.sq -= 0.1 * ant; r.y += 2 * ant; r.eye.narrow += 0.3 * ant; r.eye.gaze -= 0.6 * ant; r.top.rot -= 0.1 * i.side * ant;
    for (let k = 0; k < m; k++) { const st = Math.max(0, A + k * W - ov), en = Math.min(1, A + (k + 1) * W + ov); if (t <= st || t >= en) continue;
      const u = (t - st) / (en - st), sk = (frac(sd * (3.1 + 1.7 * k)) < 0.5 ? -1 : 1) * i.side, b = 1 + Math.floor(frac(sd * (9.1 + k)) * D.beats);
      danceMove(S[k === 0 ? k0 : k === 1 ? k1 : k2], u, U.env(u, 0.18, 0.22), amp, sk, b, lead, r); }
    const pr = U.hold(t, Z - 0.02, Z + 0.06, 0.94, 1), st2 = U.decay(U.lag(t, Z), 1.5, 4);
    r.sq += 0.05 * st2; r.eye.gaze -= pr; r.eye.lid += 0.35 * pr; r.eye.glow += 0.6 * pr; r.eye.y -= 0.2 * pr; r.top.len += 0.3 * pr; r.top.tip += 0.4 * pr; r.top.rot += 0.12 * i.side * st2;
  }
  const DW = { set: [0, 1, 5, 2], m: 2, ant: 0.1, end: 0.26, a0: 0.8, a1: 0.25, beats: 2 }, DB = { set: [0, 4, 2, 1, 5], m: 0, ant: 0.1, end: 0.22, a0: 0.9, a1: 0.25, beats: 2 }, DG = { set: [0, 1, 2, 3, 4, 5], m: 3, ant: 0.1, end: 0.2, a0: 1, a1: 0.3, beats: 3 };


  let awT = -1e9, awBig = false;
  const onAward = d => { const c = live(); awT = c ? c.now : 0; if (d && (d.hidden || d.first || d.big)) awBig = true; };
  const awardSmall = c => c.now - awT < 15000 && !awBig, awardBig = c => c.now - awT < 15000 && awBig;
  P.clip("dance-wiggle", { tags: ["dance", "award", "happy"], dur: 2400, weight: 1, cooldown: 15000, principles: ["anticipation", "squash-stretch", "overlapping", "follow-through", "timing", "appeal"],
    when: c => (see(c), !awardBig(c)),
    update(t, r, c, i) { dance(t, r, i, DW); } });
  P.clip("dance-bop", { tags: ["dance", "award", "happy"], dur: 3200, weight: 0.8, cooldown: 15000, principles: ["anticipation", "squash-stretch", "arcs", "overlapping", "follow-through", "pose-to-pose", "appeal"],
    when: c => (see(c), !awardBig(c)),
    cues: [[0.9, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.6, dir: -Math.PI / 2, spread: 2 })]],
    update(t, r, c, i) { dance(t, r, i, DB); } });
  P.clip("dance-big", { tags: ["dance", "award", "happy", "proud"], dur: 4400, weight: 1, cooldown: 15000, principles: ["anticipation", "squash-stretch", "arcs", "overlapping", "follow-through", "solid-drawing", "exaggeration", "appeal"],
    when: c => (see(c), !awardSmall(c)),
    cues: [[0.12, (c, api) => api.fx("spark", { n: 4, spread: 6.2, speed: 140 })], [0.35, (c, api) => api.fx("spark", { n: 4, spread: 6.2, speed: 150 })], [0.58, (c, api) => api.fx("ring", { n: 1, color: "core2" })],
      [0.84, (c, api) => api.fx("heart", { n: 1, color: "core0" })]],
    update(t, r, c, i) { dance(t, r, i, DG); } });

  P.clip("dance-calm", { tags: ["dance", "award", "eye"], layer: "eye", dur: 2400, cooldown: 15000, calm: true, principles: ["timing", "slow-in-out", "appeal"],
    when: c => (see(c), !!c.reduced),
    update(t, r, c, i) { const b = 2 + Math.floor(i.seed * 2), h = U.hold(t, 0.06, 0.16, 0.72, 0.86), w = Math.sin(TAU * b * clamp((t - 0.06) / 0.7, 0, 1)), pr = U.hold(t, 0.7, 0.78, 0.92, 1);
      r.eye.gaze = -clamp(0.6 * h + pr, 0, 1); r.eye.x = 0.55 * i.side * w * h; r.eye.glow = (0.35 + 0.3 * Math.abs(w)) * h + 0.5 * pr; r.eye.lid = 0.3 * h + 0.35 * pr;
      r.top.root = 0.45 * w * h; r.bottom.root = -0.45 * w * h; r.top.tip = 0.5 * Math.abs(w) * h + 0.4 * pr; r.bottom.tip = 0.3 * Math.abs(w) * h; } });



  let fgPh = "", fgT = -1e9, fgKeep = 1500;
  const onFidget = d => { const c = live(); fgPh = d && typeof d.phase === "string" ? d.phase : ""; fgT = c ? c.now : 0; fgKeep = d && fin(d.ms) ? d.ms : 1500; };
  const fgPhase = c => c && c.fidget && typeof c.fidget.phase === "string" ? c.fidget.phase : c && c.now - fgT < fgKeep ? fgPh : "";
  P.clip("fidget-start", { tags: ["fidget", "fidget-start", "happy"], layer: "over", dur: 1000, cooldown: 4000, fadeIn: 30, principles: ["anticipation", "exaggeration", "squash-stretch", "timing", "appeal"],
    when: c => (see(c), fgPhase(c) === "start"),
    cues: [[0.08, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.7, dir: -Math.PI / 2, spread: 2.2 })]],
    update(t, r, c, i) { const n = 2 + Math.floor(i.seed * 3), pop = U.pulse(t, 0, 0.2), gig = U.hold(t, 0.12, 0.2, 0.7, 0.95), w = Math.sin(TAU * n * clamp((t - 0.12) / 0.8, 0, 1));
      r.eye.narrow = -0.7 * pop - 0.3 * gig; r.eye.size = 0.25 * pop + 0.08 * gig; r.eye.glow = 0.5 * pop + 0.5 * gig; r.eye.lid = 0.35 * gig * (0.5 + 0.5 * Math.abs(w));
      r.sq = 0.12 * pop + 0.06 * w * gig; r.tilt = 0.05 * i.side * w * gig; r.top.rot = 0.25 * i.side * U.decay(U.lag(t, 0.05), 3, 4); r.bottom.rot = -0.2 * i.side * U.decay(U.lag(t, 0.1), 3, 4); } });
  P.clip("fidget-swing", { tags: ["fidget", "fidget-swing", "happy"], loop: true, dur: 1200, cooldown: 1000, fadeIn: 200, fadeOut: 300, principles: ["follow-through", "overlapping", "secondary-action", "straight-ahead", "appeal"],
    when: c => (see(c), fgPhase(c) === "swing"),
    update(t, r, c) { const a = TAU * t, lean = clamp((c.pointer.vx || 0) / 2600, -1, 1), up = clamp((c.pointer.vy || 0) / 2600, -1, 1);
      r.tilt = 0.18 * lean; r.x = 3 * lean; r.y = 2 * up; r.sq = 0.04 * Math.sin(2 * a);
      r.top.rot = -0.35 * lean + 0.08 * Math.sin(a); r.bottom.rot = -0.3 * lean + 0.08 * Math.sin(a + 1.4); r.poles.bend = 0.3 * lean;
      r.eye.gaze = -0.4; r.eye.x = 0.5 * lean; r.eye.narrow = -0.3; r.eye.lid = 0.3 + 0.05 * Math.sin(2 * a); r.eye.glow = 0.55 + 0.1 * Math.sin(a); } });
  P.clip("fidget-spin-down", { tags: ["fidget", "fidget-end", "happy"], dur: 2200, cooldown: 4000, principles: ["follow-through", "timing", "slow-in-out", "solid-drawing", "appeal"],
    when: c => (see(c), fgPhase(c) === "end"),
    cues: [[0.5, (c, api) => api.fx("star", { n: 2, life: 1000 })], [0.86, (c, api) => api.fx("heart", { n: 1, color: "core0" })]],
    update(t, r, c, i) { const s = i.side, spin = U.clamp(1 - t / 0.6, 0, 1), turns = 1 + Math.floor(i.seed * 2), wob = U.env(t, 0.05, 0.15) * Math.pow(1 - t, 1.3);
      r.lower.spin = t < 0.6 ? s * TAU * turns * E.out(t / 0.6) : 0; r.orbit.spin = 0.5 * Math.sin(TAU * 3 * t) * spin * spin;
      r.eye.spin = t < 0.7 ? -s * TAU * E.out(t / 0.7) : 0; r.tilt = 0.14 * Math.sin(TAU * (2 + 2 * t) * t) * wob * s; r.y = -2 * Math.abs(Math.sin(TAU * 2 * t)) * wob;
      r.eye.lid = 0.4 * U.hold(t, 0.55, 0.65, 0.8, 0.9) + 0.8 * U.pulse(t, 0.9, 1); r.eye.glow = 0.6 * U.pulse(t, 0.5, 1); r.eye.narrow = -0.3 * U.pulse(t, 0.6, 1); r.top.rot = 0.3 * s * U.decay(U.lag(t, 0.6), 2, 4); } });
  P.clip("fidget-more", { tags: ["fidget", "fidget-end", "happy"], dur: 1900, weight: 0.8, cooldown: 4000, principles: ["anticipation", "staging", "arcs", "squash-stretch", "appeal"],
    when: c => (see(c), fgPhase(c) === "end"),
    cues: [[0.55, (c, api) => api.fx("question", { n: 1 })]],
    update(t, r, c, i) { const dx = c.pointer.x >= 0 ? clamp(c.pointer.x - c.body.x, -200, 200) : 60 * i.side, dy = c.pointer.x >= 0 ? clamp(c.pointer.y - c.body.y, -200, 200) : -20, sx = sgn(dx);
      const lean = U.hold(t, 0.08, 0.24, 0.8, 0.95), poke = U.pulse(t, 0.24, 0.36) + U.pulse(t, 0.4, 0.52), hops = air(t, 0.56, 0.68, 1) + air(t, 0.7, 0.82, 1), n = 0.8 + 0.4 * i.seed;
      r.x = (-2 * U.pulse(t, 0, 0.1) + 6 * lean) * sx * n; r.tilt = 0.14 * sx * lean; r.aimX = dx * lean; r.aimY = dy * lean; r.top.aim = 0.8 * lean; r.top.tip = (0.3 + 0.6 * poke) * lean; r.top.len = 0.3 * poke;
      r.y = -7 * hops; r.sq = 0.1 * (U.pulse(t, 0.55, 0.62) + U.pulse(t, 0.69, 0.76)) - 0.1 * (U.pulse(t, 0.66, 0.72) + U.pulse(t, 0.8, 0.86));
      r.eye.gaze = -lean; r.eye.x = 0.8 * sx * lean; r.eye.y = clamp(dy / 200, -0.6, 0.6) * lean; r.eye.narrow = -0.5 * lean; r.eye.size = 0.15 * lean; r.eye.glow = 0.5 * lean; r.eye.lidTilt = -0.25 * sx * lean; } });


  const H = {
    start: () => { streak = 0; tossed = false; pend = null; runBest = false; bestN = 0; },
    stop: () => { streak = 0; tossed = false; pend = null; runBest = false; bestN = 0; C = null; },
    toss: () => { tossed = true; const c = live(); if (!c || c.reduced) return; P.play("play-toss-look", { amp: streakNow(c) >= 3 ? 1.15 : 1 }); },
    land: () => { tossed = false; },
    state: d => { if (!d) return; if (d.state === "press" && tossed && (d.from === "thrown" || d.from === "cling" || d.from === "slide")) markCatch(); },
    catch: d => { const c = live(); markCatch(c); streak = d && fin(d.streak) ? Math.max(1, Math.round(d.streak)) : streak + 1; if (streak === 1) { bestN = 0; runBest = false; } if (d && fin(d.best)) bestKnown = Math.max(bestKnown, d.best); },
    best: d => { if (d && fin(d.best)) bestKnown = Math.max(bestKnown, d.best); if (!(d && fin(d.best) && d.best < 2)) { runBest = true; bestN++; } },
    drop: d => {
      if (!d || !fin(d.streak) || d.streak < 1) return;
      const s = Math.round(d.streak), nb = runBest; streak = 0; tossed = false; runBest = false; bestN = 0;
      const c = live(); if (!c || c.reduced) return;
      pend = { name: nb && s >= 2 ? "play-best-dance" : s >= 5 ? "play-drop-bow" : "play-drop-shrug", until: c.now + 7000 }; },
    flick: () => { const c = live(); if (c) flickT = c.now; },
    arrive: d => { const c = live(); if (!c || !d || d.state !== "follow") return; if (firePend(c, "follow")) return;
      if (streakNow(c) === 0 && c.now - flickT < 15000 && c.now - proudT > 40000 && Math.random() < 0.34 && !c.reduced) { proudT = c.now; P.play("play-back-proud"); } },
    award: d => onAward(d), "x-award": d => onAward(d), clip: d => { if (d && typeof d.name === "string" && d.name.indexOf("dance-") === 0) awBig = false; }, fidget: d => onFidget(d), "x-fidget-phase": d => onFidget(d),
    figure: d => { if (!d || d.phase !== "press") return; const c = live(); if (!free(c) || c.now - eatT < 20000 || Math.random() > 0.5) return;
      const x = fin(d.x) ? d.x : c.figure ? c.figure.x : null, y = fin(d.y) ? d.y : c.figure ? c.figure.y : null; if (x == null) return;
      eatT = c.now; P.focus(x, y, 1700); P.play("play-eat-splat"); },
    "x-play-sim": d => { if (!d || typeof d !== "object") return; const k = typeof d.e === "string" ? d.e : "";
      if (k && k !== "x-play-sim" && Object.prototype.hasOwnProperty.call(H, k)) H[k](d.data || {});
      if (d.report) { const c = live(); P.emit("play-report", { streak, bestKnown, tossed, runBest, bestN, pend: pend ? pend.name : null, sinceCatch: c ? Math.round(c.now - catchT) : null }); } }
  };
  Object.keys(H).forEach(k => P.on(k, H[k]));
})();
} catch (e) { console.warn("companion pack play", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("text");


(function packText() {
  const P = typeof GSPet === "object" ? GSPet : null; if (!P) return;
  const E = P.ease, U = P.util, TAU = Math.PI * 2;
  const sgn = v => v < 0 ? -1 : 1, fr = v => v - Math.floor(v);
  const air = (t, a, b, h) => t > a && t < b ? U.arc((t - a) / (b - a), h) : 0;
  const midX = b => b.left != null && b.right != null ? (b.left + b.right) / 2 : b.w != null ? b.x + b.w / 2 : b.x;
  const sideOf = c => { const b = c.text || c.figure, x = b ? midX(b) : NaN; return Number.isFinite(x) && Math.abs(x - c.body.x) > 4 ? sgn(x - c.body.x) : sgn(c.focus.dx || -1); };
  const forText = kinds => c => { const x = c.text; return !x || !x.kind || kinds.indexOf(x.kind) >= 0; };


  const PAL = { gs: [[98, 54, 180], [174, 146, 242]], ink2: [[70, 82, 99], [174, 184, 196]], ok: [[47, 143, 91], [92, 201, 140]], grey: [[181, 190, 201], [74, 85, 101]], phi: [[106, 75, 176], [165, 139, 230]] };
  const FB = { gs: "disc", ink2: "ink", ok: "in", grey: "ink", phi: "disc" }, CSSK = { gs: "--m-gs", ink2: "--ink-2", ok: "--ok", grey: "--zonal", phi: "--phi" };
  const cssOn = !!(P.debug && typeof P.debug.colour === "function");
  const col = (k, c) => cssOn ? CSSK[k] : c && c.cvd ? FB[k] : PAL[k][c && c.theme === "dark" ? 1 : 0];

  const Q = { p: 0, k: 0, m: 1 };
  function split(j, n, F) { let a = 0; for (let p = 0; p < F.length; p++) { const b = p === F.length - 1 ? n : Math.round(n * F[p]); if (j < b || p === F.length - 1) { Q.p = p; Q.k = j - a; Q.m = Math.max(1, b - a); return Q; } a = b; } return Q; }
  const kn = n => Math.sqrt(62 / Math.max(24, n)), ev = (k, m) => m > 1 ? k / (m - 1) : 0.5, mid = (k, m) => (k + 0.5) / m;
  const PL = {}, DEF = { t0: -1e9, a: 0.5, b: 0.5, side: 1, dt: 0 }, plOf = name => PL[name] || DEF;
  const prog = (pl, t, ms, a, b) => U.clamp(((t * 1000 - pl.t0) / ms - pl.dt - a) / (b - a), 0, 1);
  const out = (pl, x, y, r, k) => { const th = 0.1 * (pl.b - 0.5), sc = 1 + 0.08 * (pl.a - 0.5), cs = Math.cos(th), sn = Math.sin(th); return [0.95 * sc * (x * cs - y * sn), sc * (x * sn + y * cs) + SH.y, r, k]; };


  const SH = { y: 0 };
  function roomV(c, dir) { const b = c.text || c.figure; if (!b || !c.body) return 1e9; const L = b.left != null ? b.left : b.x, R = b.right != null ? b.right : b.x + (b.w || 0), T = b.top != null ? b.top : b.y, B = b.bottom != null ? b.bottom : b.y + (b.h || 0);
    if (!(c.body.x > L - 4 && c.body.x < R + 4)) return 1e9; const d = dir > 0 ? T - c.body.y : c.body.y - B; return d >= 0 ? d : 1e9; }

  function roomH(c) { const b = c.text || c.figure; if (!b || !c.body) return 1e9; const L = b.left != null ? b.left : b.x, R = b.right != null ? b.right : b.x + (b.w || 0), T = b.top != null ? b.top : b.y, B = b.bottom != null ? b.bottom : b.y + (b.h || 0);
    if (!(c.body.y > T - 4 && c.body.y < B + 4)) return 1e9; return c.body.x >= R ? c.body.x - R : c.body.x <= L ? L - c.body.x : 1e9; }

  const capV = (c, dir) => { const m = roomV(c, dir); return m > 1e8 ? 1 : U.clamp((m / ((c.size && c.size.r) || 29) - 1.4) / 0.6, 0, 1); };
  function shiftFrom(c) { const Rp = 45 * (c.size && c.size.unit || 0.594), up = roomV(c, -1), dn = roomV(c, 1); SH.y = up < 1e8 ? U.clamp(2.15 - up / Rp, 0, 0.7) : dn < 1e8 ? -U.clamp(2.15 - dn / Rp, 0, 0.7) : 0; }

  const PR = ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "appeal"];
  function lead(t, r, s, i) {
    const v = i.seed, w = fr(v * 7.31 + 0.13), q = fr(v * 3.77 + 0.41), look = U.hold(t, 0, 0.035 + 0.02 * w, 0.16 + 0.04 * q, 0.26 + 0.04 * q), pre = U.pulse(t, 0.03, 0.14 + 0.03 * v);
    r.eye.gaze = -look; r.eye.x = (0.7 + 0.25 * v) * s * look; r.eye.y = 0.28 * (w - 0.5) * look; r.eye.narrow = (0.25 + 0.2 * q) * look; r.eye.size = 0.12 * look;
    r.x = -(2 + 2.5 * w) * s * pre; r.sq = -(0.06 + 0.06 * q) * pre; r.tilt = (0.05 + 0.05 * v) * s * U.hold(t, 0.04, 0.1, 0.18, 0.27);
    const lp = w < 0.5 ? r.top : r.bottom; lp.rot = (0.18 + 0.12 * q) * s * U.pulse(t, 0.07 + 0.03 * v, 0.24 + 0.03 * v);
  }
  function tail(t, r, s, i, beat, c) {
    const v = i.seed, w = fr(v * 5.17 + 0.29), b = U.hold(t, 0.84, 0.9, 0.95, 1), cu = c ? capV(c, -1) : 1;
    if (beat === "proud") { const h = (4 + 3 * w) * cu; r.y += -h * air(t, 0.86, 0.97, 1); r.sq += -0.07 * U.pulse(t, 0.82, 0.87) + 0.06 * U.pulse(t, 0.86, 0.92) - 0.06 * U.pulse(t, 0.95, 1);
      r.eye.gaze += -b; r.eye.narrow += -0.35 * b; r.eye.glow += (0.45 + 0.25 * v) * b; r.eye.size += 0.12 * b; r.top.len += (0.35 + 0.2 * w) * b * cu; r.top.tip += (0.3 + 0.35 * cu) * b; if (v > 0.55) r.bottom.rot += 0.3 * s * U.pulse(t, 0.88, 0.99); }
    else if (beat === "curious") { r.tilt += (0.09 + 0.06 * w) * s * b; r.eye.gaze += -b; r.eye.x += 0.6 * s * b; r.eye.narrow += 0.3 * b; r.eye.lidTilt += 0.35 * s * b; r.top.rot += 0.3 * s * b; r.top.bend += 0.3 * b; r.eye.glow += 0.2 * b; }
    else { r.eye.gaze += -b; r.eye.lid += 0.45 * b; r.eye.glow += 0.45 * b; r.top.rot += (0.14 + 0.08 * w) * Math.sin(TAU * 4 * t) * b; r.y += -3 * cu * air(t, 0.86, 0.96, 1); }
    r.top.rot += 0.18 * s * U.decay(U.lag(t, 0.86), 2.5, 4); r.orbit.rot += 0.08 * s * U.decay(U.lag(t, 0.84), 2, 4); r.bottom.rot += -0.12 * s * U.decay(U.lag(t, 0.9), 2, 4);
  }
  const beatCue = beat => beat === "proud" ? [[0.88, (c, api) => api.fx("spark", { n: 3, y: -c.size.r * 0.95, dir: -Math.PI / 2, spread: 1.5 })]] : beat === "happy" ? [[0.88, (c, api) => api.fx("note", { n: 1 })]] : [];
  function mim(name, o) {
    const H = o.hold || [0.1, 0.3, 0.72, 0.88], beat = o.beat || "proud", dur = o.dur || 3600;
    P.clip(name, { tags: ["text", "mimic", "formation"].concat(o.tags || []), texts: o.texts, mimic: true, dur, weight: o.weight || 1, cooldown: o.cooldown || 60000, form: o.form,
      principles: o.principles || PR, when: forText(o.texts), cues: beatCue(beat),
      start(c, api, i) { PL[o.form] = { t0: c.now, a: i.seed, b: fr(i.seed * 7.31 + 0.13), side: i.side, dt: 0.02 * (i.seed - 0.5) }; },
      update(t, r, c, i) { const s = sideOf(c), d = 0.02 * (i.seed - 0.5), e2 = 0.04 * (fr(i.seed * 3.77 + 0.41) - 0.5), m = U.hold(t - d, H[0], H[1], H[2] + e2, H[3] + e2); shiftFrom(c);
        lead(t, r, s, i); r.morph = m; tail(t, r, s, i, beat, c); if (o.extra) o.extra(t, r, c, i, m, s); } });
  }
  function act(name, o) { P.clip(name, { tags: ["text", "mimic"].concat(o.tags || []), texts: o.texts, mimic: true, dur: o.dur, weight: o.weight || 1, cooldown: o.cooldown || 60000,
    principles: o.principles, when: forText(o.texts), cues: o.cues || [], update: o.update }); }



  const NUM = [[-0.45, "core0"], [0.45, "core1"], [1.35, "core2"]], DEN = [[0.0, "core1"], [0.95, "core0"]];
  P.form("ft-fraction", { place(j, n, t, c) { const pl = plOf("ft-fraction"), q = split(j, n, [0.16, 0.4, 0.74, 1]), K = kn(n), bar = E.out(prog(pl, t, 3500, 0.3, 0.4));
    if (q.p === 0) { const half = Math.ceil(q.m / 2), up = q.k < half, k = up ? q.k : q.k - half, m = up ? half : q.m - half; return out(pl, -1.95 + 0.62 * ev(k, m), up ? -0.21 : 0.21, 0.11 * K, "ink"); }
    if (q.p === 1) return out(pl, -0.95 + 2.9 * ev(q.k, q.m) * (0.15 + 0.85 * bar), 0, 0.11 * K, "ink");
    const top = q.p === 2, L = top ? NUM : DEN, g = q.k % L.length, kk = Math.floor(q.k / L.length), mm = Math.ceil(q.m / L.length), rr = Math.sqrt((kk + 0.5) / mm) * 0.26, a = kk * 2.39996 + g;
    const drop = E.back(prog(pl, t, 3500, top ? 0.34 + 0.03 * g : 0.42 + 0.03 * g, top ? 0.42 + 0.03 * g : 0.5 + 0.03 * g), 1.4), y0 = top ? -0.66 : 0.66;
    return out(pl, L[g][0] + rr * Math.cos(a), y0 + (top ? -0.5 : 0.5) * (1 - drop) + rr * Math.sin(a), (0.17 - 0.05 * rr) * K, L[g][1]); } });
  mim("mt-eq-fraction", { texts: ["equation"], form: "ft-fraction", dur: 3500, weight: 1.2, beat: "curious",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "appeal"] });

  const TIP = [[0.2, 0], [0.33, 1, "inOut"], [0.46, -0.72, "inOut"], [0.57, 0.42, "inOut"], [0.66, -0.15, "inOut"], [0.73, 0, "inOut"]];
  act("mt-eq-balance", { texts: ["equation"], dur: 3400, principles: ["anticipation", "pose-to-pose", "overlapping", "follow-through", "slow-in-out", "arcs", "timing", "appeal"],
    cues: [[0.8, (c, api) => api.fx("note", { n: 1 })]],
    update(t, r, c, i) { const s = sideOf(c), v = i.seed, w = fr(v * 7.31 + 0.13), d = i.side * (0.3 + 0.1 * v);
      const arms = U.hold(t, 0.07, 0.2, 0.8, 0.94), look = U.hold(t, 0, 0.05, 0.1, 0.16), level = U.hold(t, 0.72, 0.77, 0.86, 0.92), tl = d * U.keys(t - 0.02 * w, TIP);
      const ch = U.clamp((roomH(c) / ((c.size && c.size.r) || 29) - 1.45) / 0.35, 0, 1); r.top.root = -1.571 * arms; r.bottom.root = -1.571 * arms; r.poles.len = ((0.35 + 0.15 * w) * ch - 0.25 * (1 - ch)) * arms; r.poles.bend = -0.15 * arms;
      r.tilt = tl; r.top.rot = -0.6 * tl * arms; r.bottom.rot = -0.6 * tl * arms; r.y = 3 * Math.abs(tl) * arms * capV(c, 1) - 2 * (1 - capV(c, 1)) * arms;
      r.eye.gaze = -(look + arms); r.eye.x = 0.8 * s * look + U.clamp(3.2 * tl, -0.9, 0.9) * arms * (1 - level); r.eye.y = 0.25 * arms * (1 - level);
      r.eye.narrow = 0.3 * look + 0.25 * arms - 0.6 * level; r.eye.glow = 0.6 * level; r.eye.lid = 0.3 * U.pulse(t, 0.78, 0.86);
      r.sq = 0.05 * U.pulse(t, 0.02, 0.09) - 0.08 * U.pulse(t, 0.74, 0.8) + 0.04 * U.decay(U.lag(t, 0.88), 2, 4); r.x = -2 * s * U.pulse(t, 0.02, 0.09); r.orbit.rot = 0.4 * tl * arms + 0.06 * U.decay(U.lag(t, 0.74), 2, 4); } });



  const H4 = [0.9, 1.6, 2.7, 1.9, 1.0];
  P.form("ft-modes", { place(j, n, t, c) { const pl = plOf("ft-modes"), q = split(j, n, [0.5, 1]), K = kn(n);
    if (q.p === 0) { const y = -1.9 + 3.8 * mid(q.k, q.m), d = 0.55 * Math.exp(-y * y / 1.1) * Math.sin(TAU * y / 0.85 - t * 3); return out(pl, -1.1 + d, y, 0.12 * K, d > 0 ? "out" : "in"); }
    const tot = 8.1, sk = mid(q.k, q.m) * tot; let b = 0, acc = 0; while (b < 4 && sk > acc + H4[b]) { acc += H4[b]; b++; }
    const f = U.clamp((sk - acc) / H4[b], 0, 1), gr = 0.75 + 0.25 * E.back(prog(pl, t, 3400, 0.3 + 0.05 * b, 0.38 + 0.05 * b), 1.3);
    return out(pl, 0.2 + 0.42 * b, 1.55 - H4[b] * gr * f, 0.17 * K, b === 0 ? col("grey", c) : col("phi", c)); } });
  mim("mt-eq-modes", { texts: ["equation"], form: "ft-modes", dur: 3400, beat: "curious",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "secondary-action"] });

  const RIP = [["top", 0, 0.6], ["orbit", 0.7, 1], ["core0", 1.3, 1], ["core1", 1.5, 1], ["core2", 1.7, 1], ["lower", 2.1, 1], ["line", 2.2, 1], ["bottom", 2.8, 0.6]];
  act("mt-eq-wave", { texts: ["equation"], dur: 3200, principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "straight-ahead", "timing", "secondary-action"],
    update(t, r, c, i) { const s = sideOf(c), v = i.seed, A = 5.5 + 2.5 * v, wv = U.hold(t, 0.1, 0.22, 0.56, 0.68), ph = TAU * 3.5 * t;
      for (let k = 0; k < RIP.length; k++) { const p = RIP[k]; r[p[0]].x = A * Math.sin(ph - p[1] - 1.5 * v) * wv * p[2]; }
      r.top.rot = 0.25 * Math.sin(ph - 0.3) * wv + 0.2 * s * U.decay(U.lag(t, 0.66), 2.5, 4); r.bottom.rot = 0.25 * Math.sin(ph - 3.1) * wv;
      const cnt = U.hold(t, 0.66, 0.7, 0.86, 0.9), stp = Math.floor(U.clamp((t - 0.68) / 0.18, 0, 0.999) * 5), look = U.hold(t, 0, 0.05, 0.12, 0.2);
      r.eye.gaze = -cnt - look; r.eye.x = s * (0.8 * look + (-0.6 + 0.3 * stp) * cnt); r.eye.y = 0.3 * cnt; r.eye.narrow = 0.3 * cnt + 0.3 * look; r.eye.glow = 0.3 * wv + 0.3 * U.pulse(t, 0.88, 1);
      r.sq = -0.08 * U.pulse(t, 0.03, 0.1) + 0.04 * Math.sin(ph * 0.5) * wv; r.tilt = 0.08 * s * U.hold(t, 0.86, 0.9, 0.95, 1) + 0.03 * Math.sin(ph - 1) * wv; r.x = -2 * s * U.pulse(t, 0.02, 0.1); } });



  const XC = [-1.3, 0, 1.3];
  P.form("ft-table", { place(j, n, t, c) { const pl = plOf("ft-table"), q = split(j, n, [0.15, 0.25, 1]), K = kn(n);
    if (q.p === 1) { const a = prog(pl, t, 3600, 0.33, 0.4); return out(pl, -1.95 + 3.9 * ev(q.k, q.m) * (0.1 + 0.9 * E.out(a)), -0.98, 0.06 * K, "ink"); }
    const head = q.p === 0, cells = head ? 3 : 12, cell = Math.min(cells - 1, Math.floor(q.k * cells / q.m)), a0 = Math.ceil(cell * q.m / cells), k = q.k - a0, m = Math.max(1, Math.ceil((cell + 1) * q.m / cells) - a0);
    const row = Math.floor(cell / 3), cc = cell % 3, y = head ? -1.38 : -0.55 + 0.55 * row, bold = !head && row === 0, a = prog(pl, t, 3600, head ? 0.3 : 0.38 + 0.055 * row, head ? 0.36 : 0.45 + 0.055 * row);
    return out(pl, XC[cc] + (ev(k, m) - 0.5) * (cc === 0 ? 1.0 : 0.75), y, (head ? 0.15 : bold ? 0.16 : 0.13) * K * (0.15 + 0.85 * E.back(a, 1.3)), head ? "ink" : bold ? col("gs", c) : col("ink2", c)); } });
  mim("mt-table-fill", { texts: ["table"], form: "ft-table", dur: 3600, weight: 1.2, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "pose-to-pose"] });

  const LEN = [2.3, 1.5, 3.6, 1.9, 2.9], RANK = [2, 4, 0, 3, 1];
  P.form("ft-table-sort", { place(j, n, t, c) { const pl = plOf("ft-table-sort"), q = split(j, n, [0.19, 0.31, 0.58, 0.75, 1]), K = kn(n), row = q.p;
    const u = prog(pl, t, 3600, 0.34 + 0.02 * row, 0.56 + 0.02 * row), e = E.inOut(u), rank = row + (RANK[row] - row) * e, best = row === 2;
    const bend = Math.sin(Math.PI * e) * 0.35 * (RANK[row] - row) / 4 * -pl.side, x = -1.85 + LEN[row] * ev(q.k, q.m) + bend;
    return out(pl, x, -1.3 + 0.65 * rank, (best ? 0.17 : 0.14) * K * (best ? 1 + 0.12 * U.pulse(prog(pl, t, 3600, 0.6, 0.72), 0, 1) : 1), best ? col("gs", c) : col("ink2", c)); } });
  mim("mt-table-sort", { texts: ["table"], form: "ft-table-sort", dur: 3600, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "arcs", "staging", "timing"] });



  P.form("ft-less", { place(j, n, t, c) { const pl = plOf("ft-less"), q = split(j, n, [0.62, 1]), K = kn(n);
    if (q.p === 0) { const half = Math.ceil(q.m / 2), up = q.k < half, k = up ? q.k : q.k - half, m = up ? half : q.m - half, f = ev(k, m); return out(pl, -1.55 + 1.6 * f, (up ? -1 : 1) * 1.05 * f, 0.14 * K, "ink"); }
    const a = E.inOut(prog(pl, t, 3400, 0.36, 0.64)), R = 0.24 - 0.19 * a, rr = Math.sqrt((q.k + 0.5) / q.m) * R, an = q.k * 2.39996 + t;
    return out(pl, 1.1 + rr * Math.cos(an), rr * Math.sin(an), (0.1 - 0.065 * a) * K, col("ok", c)); } });
  mim("mt-num-less", { texts: ["number"], form: "ft-less", dur: 3400, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "exaggeration", "timing"] });

  const PUFF = [[0.08, 0], [0.24, 1, "out"], [0.3, 1], [0.4, 0, "in"]], SQZ = [[0.3, 0], [0.4, -1.1, "in"], [0.62, -1.1], [0.7, 0.14, "back"], [0.78, 0, "inOut"]];
  act("mt-num-squeeze", { texts: ["number"], dur: 3300, principles: ["anticipation", "squash-stretch", "exaggeration", "straight-ahead", "overlapping", "follow-through", "slow-in-out", "timing"],
    cues: [[0.66, (c, api) => api.fx("ring", { n: 1 })], [0.68, (c, api) => api.fx("spark", { n: 4, spread: 3 })]],
    update(t, r, c, i) { const s = sideOf(c), v = i.seed, w = fr(v * 7.31 + 0.13), s0 = 11 + Math.floor(v * 40), cu = Math.min(capV(c, -1), capV(c, 1)), big = (0.3 + 0.1 * w) * (0.25 + 0.75 * cu);
      const sc = big * U.keys(t, PUFF) + U.keys(t - 0.015 * v, SQZ);
      const tight = U.hold(t, 0.38, 0.42, 0.6, 0.64), puff = U.hold(t, 0.1, 0.22, 0.3, 0.36), look = U.hold(t, 0, 0.05, 0.1, 0.16), proud = U.hold(t, 0.72, 0.78, 0.92, 0.99);
      r.scale = sc; r.sq = 0.08 * puff - 0.12 * U.pulse(t, 0.36, 0.42) + 0.1 * U.pulse(t, 0.64, 0.72) - 0.08 * U.pulse(t, 0.72, 0.8) + 0.04 * U.decay(U.lag(t, 0.8), 2, 4);
      r.eye.narrow = 0.3 * look - 0.35 * puff + 0.8 * tight - 0.35 * proud; r.eye.size = 0.25 * puff + 0.1 * proud; r.eye.fire = 0.5 * tight; r.eye.lid = 0.35 * tight; r.eye.glow = 0.3 * puff + 0.4 * tight + 0.6 * proud;
      r.eye.gaze = -(look + proud); r.eye.x = 0.8 * s * look; r.poles.len = (0.3 * puff + 0.35 * proud) * cu - 0.4 * tight; r.top.tip = 0.6 * proud;
      r.x = 0.9 * U.noise(t * 30, s0) * tight - 2 * s * U.pulse(t, 0.02, 0.09); r.rot = 0.05 * U.noise(t * 25, s0 + 2) * tight;
      r.top.rot = 0.3 * s * U.decay(U.lag(t, 0.66), 3, 4); r.bottom.rot = -0.25 * s * U.decay(U.lag(t, 0.68), 3, 4); r.y = -(4 + 2 * v) * capV(c, -1) * air(t, 0.8, 0.94, 1); } });


  const LIX = [1.8, 1.15, 1.55], LIC = ["core0", "core1", "core2"];
  P.form("ft-list", { place(j, n, t, c) { const pl = plOf("ft-list"), K = kn(n), item = j % 3, k = Math.floor(j / 3), m = Math.floor((n - 1 - item) / 3) + 1, y = -1.0 + item;
    const a = prog(pl, t, 3500, 0.3 + 0.09 * item, 0.4 + 0.09 * item);
    if (k < 2) return out(pl, -1.6 + 0.04 * k, y + 0.02 * k, (k ? 0.16 : 0.23) * K * E.back(a, 1.6), LIC[item]);
    const f = ev(k - 2, m - 2), ext = E.out(U.clamp((a - 0.2) / 0.8, 0, 1)); return out(pl, -1.05 + (LIX[item] + 1.05) * f * ext, y, 0.11 * K, col("ink2", c)); } });
  mim("mt-list", { texts: ["list"], form: "ft-list", dur: 3500, beat: "happy",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "appeal"] });



  P.form("ft-sizebar", { place(j, n, t, c) { const pl = plOf("ft-sizebar"), K = kn(n), rows = 3, per = Math.ceil(n / rows), row = Math.floor(j / per), k = j - row * per, m = row === rows - 1 ? n - per * (rows - 1) : per;
    const x = -2 + 4 * ev(k, m), a = E.inOut(prog(pl, t, 3600, 0.33, 0.62)), xg = -2.1 + 4.0 * a, green = x >= xg - 0.001, last = k === m - 1;
    return out(pl, x, (row - 1) * 0.19, (last && a > 0.95 ? 0.2 : 0.16) * K, green ? col("ok", c) : col("ink2", c)); } });
  mim("mt-sizebar", { texts: ["sizebar"], form: "ft-sizebar", dur: 3600, beat: "proud",
    principles: ["anticipation", "overlapping", "follow-through", "slow-in-out", "staging", "timing", "exaggeration"] });
})();
} catch (e) { console.warn("companion pack text", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }

try { if (window.GSPet) GSPet.debug.setPack("wear");


(function packWear() {
  const P = typeof GSPet === "object" ? GSPet : null; if (!P) return;
  const E = P.ease, U = P.util, TAU = Math.PI * 2, PI = Math.PI;
  const clamp = U.clamp, sm = U.smooth, nz = U.noise;


  const PC = new Map();
  const rgbOf = c => {
    if (Array.isArray(c)) return c;
    if (typeof c !== "string") return null;
    let v = PC.get(c); if (v) return v;
    let s = c.trim();
    if (s[0] === "#") { if (s.length === 4) s = "#" + s[1] + s[1] + s[2] + s[2] + s[3] + s[3]; v = [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)]; }
    else { const m = s.match(/rgba?\(([^)]+)\)/); v = m ? m[1].split(/[ ,/]+/).filter(Boolean).slice(0, 3).map(parseFloat) : null; }
    if (!v || v.length < 3 || !(v[0] >= 0 && v[1] >= 0 && v[2] >= 0)) return null;
    if (PC.size < 600) PC.set(c, v); return v;
  };
  const GREY = [128, 128, 128], WHITE = [255, 255, 255], PAGE_TEXT_DARK = [229, 234, 240];
  const rgba = (c, a) => { const v = rgbOf(c) || GREY; return "rgba(" + Math.round(v[0]) + "," + Math.round(v[1]) + "," + Math.round(v[2]) + "," + (a == null ? 1 : clamp(a, 0, 1)).toFixed(3) + ")"; };
  const mixc = (a, b, w) => { const p = rgbOf(a) || GREY, q = rgbOf(b) || GREY; return [p[0] + (q[0] - p[0]) * w, p[1] + (q[1] - p[1]) * w, p[2] + (q[2] - p[2]) * w]; };


  const FIELD = { "": { l: ["#E8743B", "#178F86"], d: ["#E07A42", "#35B3A5"] }, rg: { l: ["#AA9101", "#3A90FE"], d: ["#E2C200", "#87ABF8"] }, by: { l: ["#F06860", "#2195AA"], d: ["#FE9689", "#238598"] } };

  const GEM = { "": "#5CC8E6", rg: "#6EA8F5", by: "#3CC3B6" };
  const LEAF = { "": ["#5DAE4B", "#A6DB8C"], rg: ["#A89F2C", "#E3DA7A"], by: ["#249A8E", "#8ED9CF"] };
  const MOON = ["#E6EAF1", "#9AA6B8"];


  const DEF = { ink: "#0B2238", disc: "#3A1C71", core0: "#E0452B", core1: "#F7931E", core2: "#FFD23F" };
  const Q = { ink: DEF.ink, disc: DEF.disc, line: DEF.ink, c0: DEF.core0, c1: DEF.core1, c2: DEF.core2, dark: false, small: false, mo: 1, t: 0, T: 0, cvd: "", w: 3, th: 1, bs: 1, front: true };
  function q(k) {
    const C = (k && k.colors) || {};
    Q.ink = C.ink || DEF.ink; Q.disc = C.disc || DEF.disc; Q.c0 = C.core0 || DEF.core0; Q.c1 = C.core1 || DEF.core1; Q.c2 = C.core2 || DEF.core2;
    Q.dark = !!(k && k.theme === "dark"); Q.line = C.line || (Q.dark ? mixc(Q.ink, PAGE_TEXT_DARK, 0.4) : Q.ink);
    Q.small = !!(k && k.small); Q.th = Q.small ? 1.16 : 1; Q.w = 2.9 * Q.th; Q.bs = Q.small ? 1.18 : 1;
    Q.mo = k && typeof k.motion === "number" ? clamp(k.motion, 0, 1) : 1;
    Q.t = k && typeof k.t === "number" && k.t === k.t ? k.t : 0; Q.T = Q.mo > 0 ? Q.t : 0;
    Q.cvd = k && (k.cvd === "rg" || k.cvd === "by") ? k.cvd : "";
    Q.front = !(k && k.front === false);
    return Q;
  }
  const fieldCol = (Qk, warm) => { const f = FIELD[Qk.cvd] || FIELD[""]; return (Qk.dark ? f.d : f.l)[warm ? 0 : 1]; };


  function outline(g, Qk, w) { g.lineWidth = w == null ? Qk.w : w; g.strokeStyle = rgba(Qk.line); g.lineJoin = "round"; g.lineCap = "round"; }
  function fillStroke(g, Qk, fill, w) { g.fillStyle = rgba(fill); g.fill(); if (w !== 0) { outline(g, Qk, w); g.stroke(); } }
  function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.lineTo(x + w - r, y); g.quadraticCurveTo(x + w, y, x + w, y + r); g.lineTo(x + w, y + h - r); g.quadraticCurveTo(x + w, y + h, x + w - r, y + h); g.lineTo(x + r, y + h); g.quadraticCurveTo(x, y + h, x, y + h - r); g.lineTo(x, y + r); g.quadraticCurveTo(x, y, x + r, y); g.closePath(); }
  function gauss(g, x, y, rx, ry, ang, col, hard, al) {
    if (!(al > 0.004) || !(rx > 0.05) || !(ry > 0.05)) return;
    const v = rgbOf(col) || GREY; g.save(); g.translate(x, y); if (ang) g.rotate(ang); g.scale(rx, ry);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (let j = 0; j <= 4; j++) { const r = j / 4 * 0.98; gr.addColorStop(r, rgba(v, al * (hard + (1 - hard) * Math.exp(-4.5 * r * r)))); }
    gr.addColorStop(1, rgba(v, 0)); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore();
  }
  function glow(g, x, y, r, col, al) { if (!(al > 0.004) || !(r > 0.1)) return; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(col, al)); gr.addColorStop(0.45, rgba(col, al * 0.45)); gr.addColorStop(1, rgba(col, 0)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  function sparkle(g, x, y, s) { g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x + 0.18 * s, y - 0.18 * s, x + s, y); g.quadraticCurveTo(x + 0.18 * s, y + 0.18 * s, x, y + s); g.quadraticCurveTo(x - 0.18 * s, y + 0.18 * s, x - s, y); g.quadraticCurveTo(x - 0.18 * s, y - 0.18 * s, x, y - s); g.closePath(); }



  const BAND0 = { cx: 0.69, cy: -1.17, rx: 55.53, ry: 23.28, rot: 2.75 * PI / 180, a0: 0, a1: PI, ph: 0, mir: false };
  const ORB0 = { cx: 0, cy: 0, rx: 47, ry: 23, rot: 38 * PI / 180 - PI / 2, a0: 0, a1: TAU, ph: PI / 2, mir: false, full: true };
  const LOW_A0 = -3.6 * PI / 180, LOW_A1 = 200.9 * PI / 180;
  const bandOf = k => (k && k.band && k.band.rx > 0 ? k.band : BAND0);
  const OFB = {};
  const orbOf = k => { const o = k && k.orbit && k.orbit.rx > 0 ? k.orbit : ORB0; if (o.ph != null) return o; for (const x in o) OFB[x] = o[x]; OFB.ph = o.rx >= o.ry ? PI / 2 : 0; return OFB; };
  const angOf = (e, s) => (e.mir ? -1 : 1) * (s + (e.ph || 0));
  const EP = [0, 0];
  function ep(e, s, o) { const a = angOf(e, s), x = e.rx * Math.cos(a), y = e.ry * Math.sin(a), r = e.rot || 0, c = Math.cos(r), sn = Math.sin(r); o = o || EP; o[0] = (e.cx || 0) + x * c - y * sn; o[1] = (e.cy || 0) + x * sn + y * c; return o; }
  function etan(e, s) { const P0 = ep(e, s - 0.01, [0, 0]), P1 = ep(e, s + 0.01, [0, 0]); return Math.atan2(P1[1] - P0[1], P1[0] - P0[0]); }

  const zOf = (e, s) => { const a = angOf(e, s), c = e.a0 != null && e.a1 != null && Math.abs(e.a1 - e.a0 - PI) < 0.01 ? (e.a0 + e.a1) / 2 : null; return c == null ? 1 : Math.cos(a - c); };
  const fullOrb = e => !!e.full || !(e.a0 != null && e.a1 != null && Math.abs(e.a1 - e.a0 - PI) < 0.01);
  function arcS(g, e, s0, s1) {
    let a0 = angOf(e, s0), a1 = angOf(e, s1), ccw = false; if (e.mir) ccw = true;
    g.beginPath(); g.save(); g.translate(e.cx || 0, e.cy || 0); g.rotate(e.rot || 0); g.scale(e.rx, e.ry); g.arc(0, 0, 1, a0, a1, ccw); g.restore(); }
  function arcSplit(g, e, s0, s1, front, draw, orbit) {
    if (orbit && fullOrb(e)) { if (front) { arcS(g, e, s0, s1); draw(); } return; }
    const n = Math.max(4, Math.ceil((s1 - s0) / 0.12)); let st = null;
    for (let i = 0; i <= n; i++) { const s = s0 + (s1 - s0) * i / n, f = zOf(e, s) > 0; if (f === front) { if (st === null) st = s; } else if (st !== null) { arcS(g, e, st, s); draw(); st = null; } }
    if (st !== null && s1 > st + 1e-4) { arcS(g, e, st, s1); draw(); } }

  function hatFrame(g, Qk, s0) { const s = (s0 || 1) * (Qk.small ? 1.3 : 1.18); g.scale(s, s); Qk.w /= s; Qk.th /= s; }
  function downIn(g) {
    let m = null; try { m = g.getTransform(); } catch (e) { m = null; }
    if (!m) return PI / 2; const det = m.a * m.d - m.b * m.c; if (!det) return PI / 2;
    return Math.atan2(m.a / det, -m.c / det);
  }



  function newMot() { return { t: -1, x: 0, y: 0, vx: 0, vy: 0, ang: 0, w: 0, alx: 0, aly: 0, al: 0, dt: 1 / 60, fresh: false, down: PI / 2 }; }
  const ZM = { fresh: false, alx: 0, aly: 0, al: 0, w: 0, dt: 1 / 60, down: PI / 2, ang: 0 };
  function mot(st, g, k, Qk) {
    if (Qk.mo === 0) { ZM.down = downIn(g); return ZM; }
    const t = Qk.t; if (st.t === t) { st.fresh = false; return st; }
    let m = null; try { m = g.getTransform(); } catch (e) { m = null; }
    const gap = !(st.t >= 0) || !(t > st.t) || t - st.t > 0.12; st.dt = gap ? 1 / 60 : t - st.t; st.t = t; st.fresh = true; st.down = downIn(g);
    if (!m) { st.alx = st.aly = st.al = st.w = 0; return st; }
    const s = Math.hypot(m.a, m.b) || 1, ang = Math.atan2(m.b, m.a), B = k && k.body, u = k && k.unit > 0 ? k.unit : 0.594;
    const x = m.e / s + (B && typeof B.x === "number" ? B.x / u : 0), y = m.f / s + (B && typeof B.y === "number" ? B.y / u : 0);
    if (gap) { st.x = x; st.y = y; st.vx = st.vy = 0; st.ang = ang; st.w = 0; st.alx = st.aly = st.al = 0; return st; }
    const dt = st.dt, vx = (x - st.x) / dt, vy = (y - st.y) / dt, w = U.wrap(ang - st.ang) / dt, ax = (vx - st.vx) / dt, ay = (vy - st.vy) / dt, al = (w - st.w) / dt;
    st.x = x; st.y = y; st.vx = vx; st.vy = vy; st.ang = ang; st.w = w;
    const c = Math.cos(ang), sn = Math.sin(ang), lx = ax * c + ay * sn, ly = -ax * sn + ay * c, f = 0.5;
    st.alx += (clamp(lx, -12000, 12000) - st.alx) * f; st.aly += (clamp(ly, -12000, 12000) - st.aly) * f; st.al += (clamp(al, -600, 600) - st.al) * f;
    return st;
  }

  function spring(o, target, f, z, dt, force) { const n = Math.max(1, Math.ceil(dt / 0.012)), h = dt / n, w = TAU * f; for (let i = 0; i < n; i++) { o.v += (w * w * (target - o.p) - 2 * z * w * o.v + (force || 0)) * h; o.p += o.v * h; } if (!(Math.abs(o.p) < 1e3)) { o.p = 0; o.v = 0; } return o.p; }
  const sp0 = () => ({ p: 0, v: 0 });
  const live = (Qk, o) => Qk.mo === 0 ? 0 : o.p;


  const ACC = [], LOOKAT = { blob: [-62, -18] };


  const CHK = { on: false, rec: {} };
  P.on("x-wear-check", d => { if (!d || typeof d !== "object") return; if (d.on === true) { CHK.on = true; CHK.rec = {}; } else if (d.on === false) CHK.on = false; d.rec = CHK.rec; });
  function counting(g, R, front) { return new Proxy(g, { get(t, p) { const v = t[p]; if (typeof v !== "function") return v; return function () { if (p === "fill" || p === "stroke") { if (front) R.opsFront++; else R.opsBack++; } return v.apply(t, arguments); }; }, set(t, p, v) { t[p] = v; return true; } }); }
  const add = (id, slot, name, fn, extra) => { const d = slot === "color" ? { slot, name, colors: fn } : { slot, name, draw: fn(id) }; if (extra) for (const x in extra) d[x] = extra[x]; ACC.push([id, d]); };
  const safe = fn => id => function (g, k) {
    const Qk = q(k); let G = g, R = null;
    if (CHK.on) { R = CHK.rec[id] || (CHK.rec[id] = { front: 0, back: 0, opsFront: 0, opsBack: 0, errors: 0, last: "" }); if (Qk.front) R.front++; else R.back++; G = counting(g, R, Qk.front); }
    g.save(); try { fn(G, Qk, k); } catch (e) { if (R) { R.errors++; R.last = String(e && e.message || e).slice(0, 120); } g.restore(); throw e; } g.restore(); };



  const hatDark = Qk => mixc(Qk.ink, Qk.disc, Qk.dark ? 0.42 : 0.3);
  function hatWobble(H, g, k, Qk, f, z, lean) {
    const M = mot(H.m, g, k, Qk); if (M.fresh) spring(H.w, 0, f, z, M.dt, -(M.alx * 0.016 + M.al * 0.42) * (lean || 1));
    return clamp(live(Qk, H.w), -0.5, 0.5); }
  const hat = () => ({ m: newMot(), w: sp0(), a: sp0(), b: sp0() });
  const HT = hat(), HB = hat(), HP = hat(), HG = hat(), HS = hat(), HC = hat(), HH = hat(), HF = hat();
  add("hat-top", "hat", "Top hat", safe((g, Qk, k) => {
    hatFrame(g, Qk); const wob = hatWobble(HT, g, k, Qk, 2.3, 0.2); g.translate(0, -1); g.rotate(-0.1 + wob); g.translate(0, 1); const dk = hatDark(Qk);
    g.beginPath(); g.moveTo(-7.4, -2.2); g.lineTo(-6.7, -19.6); g.quadraticCurveTo(0, -21, 6.7, -19.6); g.lineTo(7.4, -2.2); g.closePath(); fillStroke(g, Qk, dk);
    g.beginPath(); g.moveTo(-7.25, -7.4); g.lineTo(7.25, -7.4); g.lineTo(7.4, -3.4); g.lineTo(-7.4, -3.4); g.closePath(); g.fillStyle = rgba(Qk.c0); g.fill();
    g.beginPath(); g.moveTo(-4.4, -17.6); g.lineTo(-4.8, -9.2); g.lineWidth = 1.3 * Qk.th; g.strokeStyle = rgba(WHITE, Qk.dark ? 0.22 : 0.16); g.stroke();
    g.beginPath(); g.ellipse(0, -2, 13, 3.1, 0, 0, TAU); fillStroke(g, Qk, dk);
  }));
  add("hat-beret", "hat", "Beret", safe((g, Qk, k) => {
    hatFrame(g, Qk); const wob = hatWobble(HB, g, k, Qk, 1.9, 0.18, 1.2); g.rotate(0.3 + wob);
    g.beginPath(); g.moveTo(-8.6, -0.6); g.bezierCurveTo(-9.6, -9.4, 11, -13.8, 17.6, -5.4); g.quadraticCurveTo(18.4, -2.4, 13.6, -2.2); g.quadraticCurveTo(2.6, -0.4, -8.6, -0.6); g.closePath(); fillStroke(g, Qk, Qk.c0);
    g.beginPath(); g.moveTo(-7.4, -1.2); g.quadraticCurveTo(3, -1.1, 14.6, -2.8); g.lineWidth = 2 * Qk.th; g.strokeStyle = rgba(mixc(Qk.c0, Qk.ink, 0.4)); g.stroke();
    g.beginPath(); g.moveTo(-4.2, -6.4); g.quadraticCurveTo(1.5, -10.6, 8.2, -10); g.lineWidth = 1.5 * Qk.th; g.strokeStyle = rgba(WHITE, 0.32); g.stroke();
    const st = clamp(-0.6 * live(Qk, HB.w), -0.5, 0.5); g.beginPath(); g.moveTo(3.8, -10.4); g.quadraticCurveTo(4.6 + 2 * st, -13, 6.4 + 3 * st, -13.8); outline(g, Qk, 2.4 * Qk.th); g.stroke();
  }));
  add("hat-party", "hat", "Party hat", safe((g, Qk, k) => {
    hatFrame(g, Qk); const wob = hatWobble(HP, g, k, Qk, 2, 0.16, 1.1), M = HP.m;
    if (M.fresh && Qk.mo > 0) spring(HP.a, 0.12 * nz(Qk.T * 0.7, 11), 2.8, 0.12, M.dt, -(M.alx * 0.03 + M.al * 0.9));
    g.rotate(0.16 + wob);
    g.beginPath(); g.moveTo(-8.4, -2); g.lineTo(0.6, -25.5); g.lineTo(8.4, -2); g.quadraticCurveTo(0, 0.6, -8.4, -2); g.closePath(); fillStroke(g, Qk, Qk.c1);
    g.fillStyle = rgba(Qk.c2); g.beginPath(); g.arc(-2.6, -8.2, 1.7, 0, TAU); g.arc(2.9, -13, 1.5, 0, TAU); g.fill(); g.fillStyle = rgba(Qk.c0); g.beginPath(); g.arc(3.4, -6.4, 1.4, 0, TAU); g.arc(-0.6, -18.2, 1.3, 0, TAU); g.fill();
    const pa = clamp(live(Qk, HP.a), -0.9, 0.9), px = 0.6 + 3.2 * Math.sin(pa), py = -25.5 - 3.2 * Math.cos(pa);
    g.beginPath(); g.arc(px, py, 3.3, 0, TAU); fillStroke(g, Qk, Qk.c2, 2 * Qk.th);
  }));
  add("hat-grad", "hat", "Mortarboard", safe((g, Qk, k) => {
    hatFrame(g, Qk); const wob = hatWobble(HG, g, k, Qk, 2.5, 0.22, 0.8), M = HG.m, dk = hatDark(Qk);
    g.rotate(wob);
    g.beginPath(); g.moveTo(-8, -1.8); g.lineTo(-7.3, -9.4); g.lineTo(7.3, -9.4); g.lineTo(8, -1.8); g.quadraticCurveTo(0, 0.6, -8, -1.8); g.closePath(); fillStroke(g, Qk, dk);
    g.beginPath(); g.moveTo(-17, -10.6); g.lineTo(0, -15.2); g.lineTo(17, -10.6); g.lineTo(0, -6); g.closePath(); fillStroke(g, Qk, mixc(dk, Qk.line, 0.14));

    const down = M.down - wob, gx = 2400 * Math.cos(down) - M.alx * 0.6, gy = 2400 * Math.sin(down) - M.aly * 0.6, rest = Math.atan2(gy, gx);
    if (HG.a.t == null) { HG.a.p = rest; HG.a.v = 0; HG.a.t = 1; }
    if (M.fresh) { const d = U.wrap(rest - HG.a.p); HG.a.p = rest - d; spring(HG.a, rest, 1.7, 0.1, M.dt, -M.al * 0.5); }
    const ta = Qk.mo === 0 ? rest : HG.a.p, hx = 12.4, hy = -10.4, L = 8.4, ex = hx + L * Math.cos(ta), ey = hy + L * Math.sin(ta);
    g.beginPath(); g.moveTo(0, -10.6); g.lineTo(hx, hy); g.lineTo(ex, ey); g.lineWidth = 1.5 * Qk.th; g.strokeStyle = rgba(Qk.c2); g.lineJoin = "round"; g.stroke();
    g.save(); g.translate(ex, ey); g.rotate(ta - PI / 2); g.beginPath(); g.ellipse(0, 1.6, 1.9, 3.1, 0, 0, TAU); fillStroke(g, Qk, Qk.c2, 1.1 * Qk.th); g.restore();
    g.beginPath(); g.arc(0, -10.6, 1.8, 0, TAU); g.fillStyle = rgba(Qk.c2); g.fill();
  }));
  const HK = hat();
  add("hat-cap", "hat", "Flat cap", safe((g, Qk, k) => {
    hatFrame(g, Qk); const wob = hatWobble(HK, g, k, Qk, 2.4, 0.2, 0.9); g.translate(0, -1); g.rotate(-0.06 + wob); g.translate(0, 1);
    const tw = mixc(Qk.c1, Qk.ink, Qk.dark ? 0.45 : 0.55), peak = mixc(tw, Qk.ink, 0.3);
    g.beginPath(); g.moveTo(8.6, -3.4); g.quadraticCurveTo(15, -3.6, 18.2, -1.6); g.quadraticCurveTo(13, -0.2, 7.4, -1.2); g.closePath(); fillStroke(g, Qk, peak);
    g.beginPath(); g.moveTo(-11.2, -1.6); g.bezierCurveTo(-12.6, -9.4, -2.6, -13.2, 5.6, -11); g.quadraticCurveTo(11.4, -9.4, 12, -4.2); g.quadraticCurveTo(12.2, -2.4, 10.6, -2.2); g.quadraticCurveTo(0, -0.4, -11.2, -1.6); g.closePath(); fillStroke(g, Qk, tw);
    g.beginPath(); g.moveTo(-2.4, -11.6); g.quadraticCurveTo(5.4, -8.4, 9.4, -2.6); g.lineWidth = 0.9 * Qk.th; g.strokeStyle = rgba(Qk.ink, 0.45); g.stroke();
    g.beginPath(); g.moveTo(-7.6, -8.6); g.quadraticCurveTo(-3, -11.4, 3.2, -11.2); g.lineWidth = 1.3 * Qk.th; g.strokeStyle = rgba(WHITE, Qk.dark ? 0.26 : 0.22); g.stroke();
    g.beginPath(); g.arc(-2.4, -11.7, 1.5, 0, TAU); fillStroke(g, Qk, peak, 0.9 * Qk.th);
  }));
  add("hat-sprout", "hat", "Sprout", safe((g, Qk, k) => {
    hatFrame(g, Qk); const L = LEAF[Qk.cvd] || LEAF[""], leaf = Qk.dark ? mixc(L[0], WHITE, 0.12) : L[0], M = mot(HS.m, g, k, Qk);
    if (M.fresh && Qk.mo > 0) { const push = -(M.alx * 0.03 + M.al * 0.7); spring(HS.w, 0.05 * nz(Qk.T * 0.45, 21), 1.5, 0.14, M.dt, push * 0.5); spring(HS.a, 0.1 * nz(Qk.T * 0.6, 22), 2.3, 0.12, M.dt, push); spring(HS.b, 0.1 * nz(Qk.T * 0.55, 23), 2.0, 0.12, M.dt, push * 1.2); }
    g.rotate(clamp(live(Qk, HS.w), -0.4, 0.4));
    g.beginPath(); g.moveTo(0, -1); g.quadraticCurveTo(0.8, -6, 0.2, -10); g.lineWidth = 2.4 * Qk.th; g.strokeStyle = rgba(mixc(leaf, Qk.ink, 0.35)); g.lineCap = "round"; g.stroke();
    const lf = (sx, tx, ty, w, a) => { g.save(); g.translate(0.2, -10); g.rotate(clamp(a, -0.6, 0.6)); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(sx * w, ty * 0.15, tx, ty); g.quadraticCurveTo(tx * 0.2, ty * 1.05, 0, 0); g.closePath(); fillStroke(g, Qk, leaf, 1.6 * Qk.th);
      g.beginPath(); g.moveTo(0.4 * Math.sign(tx), -0.6); g.quadraticCurveTo(tx * 0.45, ty * 0.6, tx * 0.85, ty * 0.92); g.lineWidth = 0.9 * Qk.th; g.strokeStyle = rgba(L[1], 0.85); g.stroke(); g.restore(); };
    lf(-1, -10, -6.4, 2.6, live(Qk, HS.a)); lf(1, 9.4, -9.6, 7.5, live(Qk, HS.b));
  }));
  add("hat-crown", "hat", "Crown", safe((g, Qk, k) => {
    hatFrame(g, Qk); const wob = hatWobble(HC, g, k, Qk, 3, 0.25, 0.7); g.rotate(-0.06 + wob);
    g.beginPath(); g.moveTo(-10, -2.2); g.lineTo(-11.2, -14.6); g.lineTo(-5.3, -9.4); g.lineTo(0, -17.2); g.lineTo(5.3, -9.4); g.lineTo(11.2, -14.6); g.lineTo(10, -2.2); g.quadraticCurveTo(0, -0.2, -10, -2.2); g.closePath(); fillStroke(g, Qk, Qk.c2, 2.5 * Qk.th);
    g.beginPath(); g.moveTo(-10.3, -5.6); g.quadraticCurveTo(0, -3.6, 10.3, -5.6); g.lineWidth = 1.6 * Qk.th; g.strokeStyle = rgba(mixc(Qk.c2, Qk.c1, 0.6)); g.stroke();
    const pearl = mixc(Qk.c2, WHITE, 0.65); for (const [x, y] of [[-11.2, -15.4], [0, -18.2], [11.2, -15.4]]) { g.beginPath(); g.arc(x, y, 1.7, 0, TAU); fillStroke(g, Qk, pearl, 1 * Qk.th); }
    g.beginPath(); g.arc(0, -6.4, 1.9, 0, TAU); fillStroke(g, Qk, Qk.c0, 1 * Qk.th);
    const tw = Qk.mo > 0 ? sm(1.6 * nz(Qk.T * 0.9, 31) - 0.7) : 0; if (tw > 0.02) { sparkle(g, 4.4, -16.4, 3.4 * tw); g.fillStyle = rgba(WHITE, 0.9 * tw); g.fill(); }
  }));
  add("hat-halo", "hat", "Halo", safe((g, Qk, k) => {
    hatFrame(g, Qk); const M = mot(HH.m, g, k, Qk);
    if (M.fresh && Qk.mo > 0) { spring(HH.a, 1.3 * nz(Qk.T * 0.35, 41), 1.4, 0.3, M.dt, -M.alx * 0.05); spring(HH.b, -1.2 * nz(Qk.T * 0.3, 42), 1.6, 0.3, M.dt, -M.aly * 0.05); spring(HH.w, 0.06 * nz(Qk.T * 0.25, 43), 1.2, 0.25, M.dt, -M.al * 0.25); }
    const x = clamp(live(Qk, HH.a), -7, 7), y = -12.5 + clamp(live(Qk, HH.b), -6, 6), col = mixc(Qk.c2, WHITE, 0.2);
    g.translate(x, y); g.rotate(clamp(live(Qk, HH.w), -0.4, 0.4));
    g.beginPath(); g.ellipse(0, 0, 12.4, 3.5, 0, 0, TAU); g.lineWidth = 7 * Qk.th; g.strokeStyle = rgba(col, Qk.dark ? 0.32 : 0.24); g.stroke();
    g.lineWidth = 4.4 * Qk.th; g.strokeStyle = rgba(Qk.line); g.stroke(); g.lineWidth = 2.3 * Qk.th; g.strokeStyle = rgba(col); g.stroke();
  }));
  add("hat-flame", "hat", "Flame", safe((g, Qk, k) => {
    hatFrame(g, Qk); const M = mot(HF.m, g, k, Qk);
    if (M.fresh && Qk.mo > 0) spring(HF.w, 0, 3.2, 0.3, M.dt, -(M.alx * 0.02 + M.al * 0.35));
    const T = Qk.T, f1 = nz(T * 7, 51) * 0.7 + nz(T * 13, 52) * 0.3, f2 = nz(T * 5, 53), lean = clamp(live(Qk, HF.w), -0.6, 0.6) * 14 + 1.2 * f2;
    glow(g, 0, -8.5, 14, Qk.c1, (Qk.dark ? 0.42 : 0.26) * (0.85 + 0.15 * f1));
    const fl = (w, h, ln, col) => { g.beginPath(); g.moveTo(0, -0.6); g.bezierCurveTo(-w * 1.3, -h * 0.22, -w * 0.62 + ln * 0.3, -h * 0.72, ln, -h); g.bezierCurveTo(w * 0.62 + ln * 0.3, -h * 0.72, w * 1.3, -h * 0.22, 0, -0.6); g.closePath(); g.fillStyle = rgba(col); g.fill(); };
    fl(6.3, 17.5 + 2 * f1, lean, Qk.c0); fl(4.4, 12.6 + 1.3 * f1, lean * 0.75, Qk.c1); fl(2.5, 7.6 + 0.7 * f1, lean * 0.5, Qk.c2);
  }));


  function backStrap(g, Qk, e, w, col) {
    const sp = e.spin || 0; arcSplit(g, e, LOW_A1 + sp, LOW_A0 + TAU + sp, false, () => { g.lineWidth = w; g.strokeStyle = rgba(col || Qk.line); g.lineCap = "butt"; g.stroke(); }); }
  const BK = { m: newMot(), a: sp0(), b: sp0(), ph: 0 };
  add("belt-buckle", "belt", "Buckle", safe((g, Qk, k) => {
    const e = bandOf(k), sp = e.spin || 0;
    if (!Qk.front) backStrap(g, Qk, e, 10 * Qk.th);
    const s = PI / 2 + sp; if ((zOf(e, s) > 0) !== Qk.front) return;
    const p = ep(e, s), x = p[0], y = p[1]; let th = etan(e, s); if (Math.cos(th) < 0) th += PI;
    g.fillStyle = rgba(mixc(Qk.line, WHITE, Qk.dark ? 0.25 : 0.4)); for (const d of [0.3, 0.42]) { const h = ep(e, s - d); g.beginPath(); g.arc(h[0], h[1], 0.95 * Qk.th, 0, TAU); g.fill(); }
    g.save(); g.translate(x, y); g.rotate(th); rrect(g, -6, -5.6, 12, 11.2, 2.4); g.lineWidth = 4.6 * Qk.th; g.strokeStyle = rgba(Qk.line); g.stroke(); g.lineWidth = 2.4 * Qk.th; g.strokeStyle = rgba(Qk.c2); g.stroke();
    g.beginPath(); g.moveTo(-2.6, 0); g.lineTo(4.2, 0); g.lineWidth = 1.5 * Qk.th; g.stroke(); g.restore();
  }));
  const SA = { m: newMot(), a: sp0(), b: sp0() };
  add("belt-sash", "belt", "Sash", safe((g, Qk, k) => {
    const e = bandOf(k), sp = e.spin || 0, rib = Qk.c0, edge = mixc(Qk.c0, Qk.ink, 0.4);
    if (!Qk.front) { backStrap(g, Qk, e, 10 * Qk.th); backStrap(g, Qk, e, 6 * Qk.th, edge); }
    arcSplit(g, e, LOW_A0 + sp + 0.05, LOW_A1 + sp - 0.05, Qk.front, () => { g.lineWidth = 6.2 * Qk.th; g.strokeStyle = rgba(rib); g.lineCap = "round"; g.stroke(); });
    const s = 0.5 + sp, M = mot(SA.m, g, k, Qk); if ((zOf(e, s) > 0) !== Qk.front) return; const p = ep(e, s), down = M.down, gx = 2400 * Math.cos(down) - M.alx * 0.5, gy = 2400 * Math.sin(down) - M.aly * 0.5, rest = Math.atan2(gy, gx) - PI / 2;
    if (M.fresh) { spring(SA.a, rest + 0.05 * nz(Qk.T * 0.5, 61), 1.9, 0.12, M.dt, -M.al * 0.6); spring(SA.b, rest + 0.05 * nz(Qk.T * 0.45, 62), 2.2, 0.12, M.dt, -M.al * 0.7); }
    g.save(); g.translate(p[0], p[1]);
    const tail = (ang, len) => { g.save(); g.rotate(ang); g.beginPath(); g.moveTo(-1.7, 0); g.lineTo(-2.1, len); g.lineTo(0, len - 2); g.lineTo(2.1, len); g.lineTo(1.7, 0); g.closePath(); fillStroke(g, Qk, rib, 1.2 * Qk.th); g.restore(); };
    const ta = Qk.mo === 0 ? rest : SA.a.p, tb = Qk.mo === 0 ? rest : SA.b.p; tail(clamp(U.wrap(ta), -1.2, 1.2) + 0.32, 10.5); tail(clamp(U.wrap(tb), -1.2, 1.2) - 0.24, 9);
    rrect(g, -3.3, -3.4, 6.6, 6.8, 2); fillStroke(g, Qk, mixc(rib, Qk.ink, 0.18), 1.3 * Qk.th); g.restore();
  }));
  const BW = { m: newMot(), w: sp0() };
  add("belt-bowtie", "belt", "Bow tie", safe((g, Qk, k) => {
    const e = bandOf(k), s = PI / 2 + (e.spin || 0), M = mot(BW.m, g, k, Qk); if ((zOf(e, s) > 0) !== Qk.front) return;
    const p = ep(e, s); let th = etan(e, s); if (Math.cos(th) < 0) th += PI;
    if (M.fresh && Qk.mo > 0) spring(BW.w, 0.04 * nz(Qk.T * 0.4, 71), 3, 0.18, M.dt, -(M.alx * 0.012 + M.al * 0.3));
    g.translate(p[0], p[1] - 0.5); g.rotate(th + clamp(live(Qk, BW.w), -0.35, 0.35)); const bs = Qk.small ? 1.45 : 1.3; g.scale(bs, bs); Qk.w /= bs; Qk.th /= bs;
    const wing = s2 => { g.beginPath(); g.moveTo(s2 * 1.8, -1.7); g.quadraticCurveTo(s2 * 6.8, -7.2, s2 * 10.4, -5.6); g.quadraticCurveTo(s2 * 12, 0, s2 * 10.4, 5.6); g.quadraticCurveTo(s2 * 6.8, 7.2, s2 * 1.8, 1.7); g.closePath(); fillStroke(g, Qk, Qk.c0, 2.1 * Qk.th);
      g.beginPath(); g.moveTo(s2 * 3.6, -0.9); g.lineTo(s2 * 7.4, -2.8); g.moveTo(s2 * 3.6, 0.9); g.lineTo(s2 * 7.4, 2.8); g.lineWidth = 0.9 * Qk.th; g.strokeStyle = rgba(mixc(Qk.c0, Qk.ink, 0.45)); g.stroke(); };
    wing(-1); wing(1); rrect(g, -2.6, -3.3, 5.2, 6.6, 1.6); fillStroke(g, Qk, mixc(Qk.c0, Qk.ink, 0.25), 2.1 * Qk.th);
  }));
  const BD = { m: newMot(), a: sp0(), ph: 0 };
  add("belt-beads", "belt", "Beads", safe((g, Qk, k) => {
    const e = bandOf(k), n = Qk.small ? 14 : 18, cols = [Qk.c0, Qk.c1, Qk.c2], M = mot(BD.m, g, k, Qk);
    if (M.fresh && Qk.mo > 0) { BD.ph += M.dt * (0.16 + 0.12 * nz(Qk.T * 0.21, 81)); spring(BD.a, 0, 1.6, 0.2, M.dt, M.alx * 0.0009 - M.al * 0.25); }
    const ph = (e.spin || 0) + BD.ph + clamp(live(Qk, BD.a), -0.8, 0.8);
    for (let j = 0; j < n; j++) { const s = ph + TAU * j / n, z = zOf(e, s); if ((z > 0) !== Qk.front) continue;
      const p = ep(e, s), r = (Qk.small ? 3.4 : 3) * (0.86 + 0.14 * z);
      g.beginPath(); g.arc(p[0], p[1], r, 0, TAU); fillStroke(g, Qk, cols[j % 3], 1.1 * Qk.th);
      g.beginPath(); g.arc(p[0] - 0.36 * r, p[1] - 0.36 * r, 0.34 * r, 0, TAU); g.fillStyle = rgba(WHITE, 0.5); g.fill(); }
  }));
  add("belt-stars", "belt", "Star belt", safe((g, Qk, k) => {
    const e = bandOf(k), sp = e.spin || 0;
    for (let j = 0; j < 5; j++) { const s = PI / 2 + sp + (j - 2) * 0.4; if ((zOf(e, s) > 0) !== Qk.front) continue; const p = ep(e, s), tw = Qk.mo > 0 ? 0.25 * nz(Qk.T * 1.3, 90 + j) : 0, sz = 5 * (1 + tw) * Qk.th;
      sparkle(g, p[0], p[1], sz); fillStroke(g, Qk, Qk.c2, 0.9 * Qk.th); }
  }));



  add("ring-gem", "ring", "Gem", safe((g, Qk, k) => {
    const e = orbOf(k), s = 3 * PI / 2 - 0.3, z = fullOrb(e) ? 1 : zOf(e, s); if ((z > 0) !== Qk.front) return;
    const p = ep(e, s), gem = GEM[Qk.cvd] || GEM[""];
    g.translate(p[0], p[1]); g.rotate(0.15); const gs = Qk.small ? 1.6 : 1.4; g.scale(gs, gs); Qk.w /= gs; Qk.th /= gs;
    g.beginPath(); g.moveTo(-5, -1.4); g.lineTo(-2.9, -4.6); g.lineTo(2.9, -4.6); g.lineTo(5, -1.4); g.lineTo(0, 5.4); g.closePath(); fillStroke(g, Qk, gem, 2 * Qk.th);
    g.beginPath(); g.moveTo(-5, -1.4); g.lineTo(-2.9, -4.6); g.lineTo(2.9, -4.6); g.lineTo(5, -1.4); g.closePath(); g.fillStyle = rgba(mixc(gem, WHITE, 0.5)); g.fill();
    g.beginPath(); g.moveTo(-1.3, -1.4); g.lineTo(0, 5.4); g.lineTo(1.3, -1.4); g.moveTo(-5, -1.4); g.lineTo(5, -1.4); g.lineWidth = 0.7 * Qk.th; g.strokeStyle = rgba(Qk.line, 0.55); g.stroke();
    const tw = Qk.mo > 0 ? sm(2.2 * nz(Qk.T * 0.8, 101) - 1.1) : 0; if (tw > 0.02) { sparkle(g, 3.6, -5.4, 3.8 * tw); g.fillStyle = rgba(WHITE, 0.95 * tw); g.fill(); }
  }));
  const MO = { m: newMot(), ph: 0.9 };
  add("ring-moons", "ring", "Two moons", safe((g, Qk, k) => {
    const e = orbOf(k), M = mot(MO.m, g, k, Qk), full = fullOrb(e);
    if (M.fresh && Qk.mo > 0) MO.ph += M.dt * (0.42 + 0.14 * nz(Qk.T * 0.17, 111) - 0.35 * clamp(M.w, -4, 4));
    for (let j = 0; j < 2; j++) { const s = MO.ph + j * (PI + 0.35 * nz(Qk.T * 0.11, 112)), z = full ? 1 : zOf(e, s); if ((z > 0) !== Qk.front) continue;
      const p = ep(e, s), r = (5.2 + 0.8 * (full ? 0.5 : z)) * Qk.th * (j ? 0.82 : 1), x = p[0], y = p[1];
      const gr = g.createRadialGradient(x - 0.4 * r, y - 0.4 * r, 0.2, x, y, r); gr.addColorStop(0, rgba(MOON[0])); gr.addColorStop(1, rgba(MOON[1]));
      g.beginPath(); g.arc(x, y, r, 0, TAU); g.fillStyle = gr; g.fill(); outline(g, Qk, 1.5 * Qk.th); g.stroke();
      g.beginPath(); g.arc(x + 0.3 * r, y + 0.15 * r, 0.26 * r, 0, TAU); g.fillStyle = rgba(MOON[1], 0.8); g.fill(); }
  }));
  const RB = {};
  function ringBand(g, Qk, e0, grow, wOut, wIn, colOf) {
    const e = RB; e.cx = e0.cx; e.cy = e0.cy; e.rx = e0.rx + grow; e.ry = e0.ry + grow; e.rot = e0.rot; e.a0 = e0.a0; e.a1 = e0.a1; e.ph = e0.ph; e.mir = e0.mir; e.full = e0.full;
    const segs = colOf ? 4 : 1;
    for (let h = 0; h < segs; h++) { const s0 = h * TAU / segs, s1 = s0 + TAU / segs, col = colOf ? colOf(h) : Qk.c2;
      arcSplit(g, e, s0, s1, Qk.front, () => { g.lineCap = "butt"; g.lineWidth = wOut * Qk.th; g.strokeStyle = rgba(Qk.line); g.stroke(); g.lineWidth = wIn * Qk.th; g.strokeStyle = rgba(col); g.stroke(); }, true); }
  }
  add("ring-band", "ring", "Gold band", safe((g, Qk, k) => { ringBand(g, Qk, orbOf(k), 5.2, 4, 2, null); }));


  const TWO = { "": { l: ["#2F80D8", "#EE7F22"], d: ["#5AA6F2", "#F5994A"] }, rg: { l: ["#3A90FE", "#AA9101"], d: ["#87ABF8", "#E2C200"] }, by: { l: ["#2195AA", "#F06860"], d: ["#2FB3C6", "#FE9689"] } };
  add("ring-twotone", "ring", "Two-tone ring", safe((g, Qk, k) => {
    const set = TWO[Qk.cvd] || TWO[""], C = Qk.dark ? set.d : set.l;
    ringBand(g, Qk, orbOf(k), 6.4, 3.8, 2.1, h => h >= 2 ? C[0] : C[1]);
  }));
  const SAT = { m: newMot(), w: sp0() };
  add("ring-saturn", "ring", "Outer ring", safe((g, Qk, k) => {
    const M = mot(SAT.m, g, k, Qk); if (M.fresh && Qk.mo > 0) spring(SAT.w, 0.03 * nz(Qk.T * 0.3, 121), 1.8, 0.2, M.dt, -(M.al * 0.25 + M.alx * 0.004));
    const tl = clamp(live(Qk, SAT.w), -0.3, 0.3), e = { rx: 64, ry: 13 + 6 * tl, rot: -0.38 + tl, cx: 0, cy: 3, a0: 0, a1: PI, ph: 0 };
    arcSplit(g, e, 0, TAU, Qk.front, () => { g.lineCap = "butt"; g.lineWidth = 7 * Qk.th; g.strokeStyle = rgba(Qk.line); g.stroke(); g.lineWidth = 4.2 * Qk.th; g.strokeStyle = rgba(Qk.c1); g.stroke(); });
    const e2 = { rx: 63, ry: e.ry - 0.7, rot: e.rot, cx: 0, cy: 3, a0: 0, a1: PI, ph: 0 };
    arcSplit(g, e2, 0, TAU, Qk.front, () => { g.lineWidth = 1.1 * Qk.th; g.strokeStyle = rgba(Qk.c2); g.stroke(); });
  }));
  const CO = { m: newMot(), ph: 0.5 };
  add("ring-comet", "ring", "Comet", safe((g, Qk, k) => {
    const e = orbOf(k), M = mot(CO.m, g, k, Qk), full = fullOrb(e), n = 9, st = 0.1;
    if (M.fresh && Qk.mo > 0) CO.ph += M.dt * (2.1 + 0.6 * nz(Qk.T * 0.3, 131));
    const a = CO.ph;
    for (let j = n - 1; j >= 0; j--) { const s1 = a - j * st, s2 = s1 - st, z = full ? 1 : zOf(e, s1); if ((z > 0) !== Qk.front) continue;
      const f = j / n; arcS(g, e, s2, s1); g.lineWidth = (3.8 - 3 * f) * Qk.th; g.strokeStyle = rgba(mixc(Qk.c2, Qk.c0, f), 0.9 * (1 - f)); g.lineCap = "round"; g.stroke(); }
    const z = full ? 1 : zOf(e, a); if ((z > 0) === Qk.front) { const p = ep(e, a); glow(g, p[0], p[1], 10 * Qk.th, Qk.c2, 0.6); g.beginPath(); g.arc(p[0], p[1], 3 * Qk.th, 0, TAU); g.fillStyle = rgba(mixc(Qk.c2, WHITE, 0.6)); g.fill(); }
  }));



  const sat = () => ({ m: newMot(), ph: 0, x: sp0(), y: sp0() });
  function satStep(S2, g, k, Qk, speed, seed) {
    const M = mot(S2.m, g, k, Qk);
    if (M.fresh && Qk.mo > 0) { S2.ph += M.dt * speed * (1 + 0.35 * nz(Qk.T * 0.13, seed)); spring(S2.x, 0, 1.3, 0.32, M.dt, -M.alx * 0.06); spring(S2.y, 0, 1.3, 0.32, M.dt, -M.aly * 0.06); }
    if (Qk.mo > 0 && M.ang) g.rotate(-M.ang);
    return S2; }
  const lagX = S2 => Q.mo === 0 ? 0 : clamp(S2.x.p, -22, 22), lagY = S2 => Q.mo === 0 ? 0 : clamp(S2.y.p, -22, 22);
  const PATH = { splat: { rx: 70, ry: 22, rot: -0.22, cx: 0, cy: 0, ph: 0 }, pair: { rx: 68, ry: 20, rot: 0.18, cx: 0, cy: 0, ph: 0 }, trail: { rx: 66, ry: 24, rot: -0.12, cx: 0, cy: 0, ph: 0 } };
  const BS = sat(); BS.ph = 2.2;
  add("blob-splat", "blob", "Splat", safe((g, Qk, k) => {
    satStep(BS, g, k, Qk, 0.75, 141); const e = PATH.splat, a = BS.ph, z = Math.sin(a); if ((z >= 0) !== Qk.front) return;
    const p = ep(e, a), x = p[0] + lagX(BS), y = p[1] + lagY(BS), s = (1 + 0.16 * z) * Qk.bs; LOOKAT.blob[0] = x; LOOKAT.blob[1] = y;
    gauss(g, x, y, 10.5 * s, 6.6 * s, etan(e, a) + 0.35 + 0.25 * nz(Qk.T * 0.4, 142), Qk.c1, 0.5, 0.97);
  }), { layer: "both" });
  const BPr = sat(); BPr.ph = 0.6; let pairB = 0;
  add("blob-pair", "blob", "Splat pair", safe((g, Qk, k) => {
    satStep(BPr, g, k, Qk, 0.5, 151); if (BPr.m.fresh && Qk.mo > 0) pairB += BPr.m.dt * (2.4 + 0.7 * nz(Qk.T * 0.2, 152));
    const e = PATH.pair, a = BPr.ph, z = Math.sin(a), p = ep(e, a), s = (1 + 0.16 * z) * Qk.bs, b = pairB, ox = 8.4 * Math.cos(b) * s, oy = 4.4 * Math.sin(b) * s;
    const cx = p[0] + lagX(BPr), cy = p[1] + lagY(BPr); LOOKAT.blob[0] = cx; LOOKAT.blob[1] = cy;
    if ((z >= 0) !== Qk.front) return; const first = Math.sin(b) > 0 ? -1 : 1;
    for (const k2 of [first, -first]) gauss(g, cx + k2 * ox, cy + k2 * oy, 8.4 * s, 6.8 * s, 0.3, fieldCol(Qk, k2 > 0), 0.5, 0.97);
  }), { layer: "both" });
  const BT = sat(); BT.ph = 4;
  add("blob-trail", "blob", "Three splats", safe((g, Qk, k) => {
    satStep(BT, g, k, Qk, 0.9, 161); const e = PATH.trail, cols = [Qk.c0, Qk.c1, Qk.c2], R = [7.6, 6.2, 5];
    for (let j = 2; j >= 0; j--) { const a = BT.ph - j * (0.34 + 0.06 * nz(Qk.T * 0.3, 162 + j)), z = Math.sin(a); if ((z >= 0) !== Qk.front) continue;
      const p = ep(e, a), s = (1 + 0.16 * z) * Qk.bs, lag = 1 + 0.5 * j, x = p[0] + lagX(BT) * lag, y = p[1] + lagY(BT) * lag; if (j === 0) { LOOKAT.blob[0] = x; LOOKAT.blob[1] = y; }
      gauss(g, x, y, R[j] * s * 1.15, R[j] * s, etan(e, a), cols[j], 0.5, 0.97); }
  }), { layer: "both" });
  const BF = sat();
  add("blob-firefly", "blob", "Firefly", safe((g, Qk, k) => {
    if (!Qk.front) return; satStep(BF, g, k, Qk, 0, 171);
    const T = Qk.T, th = -2.35 + 0.9 * nz(T * 0.21, 3), R = 62 + 10 * nz(T * 0.33, 5), x = R * Math.cos(th) + lagX(BF) * 1.4, y = R * Math.sin(th) + 4 * nz(T * 0.9, 7) + lagY(BF) * 1.4;
    LOOKAT.blob[0] = x; LOOKAT.blob[1] = y; const pu = Qk.mo > 0 ? 0.7 + 0.3 * nz(T * 1.7, 9) : 0.85;
    const body = Qk.dark ? Qk.c2 : mixc(Qk.c2, Qk.c1, 0.55);
    glow(g, x, y, 13 * Qk.th, Qk.dark ? Qk.c2 : Qk.c1, (Qk.dark ? 0.55 : 0.4) * pu);
    gauss(g, x, y, 4.6 * Qk.th, 4.6 * Qk.th, 0, body, 0.55, 0.95 * pu);
    g.beginPath(); g.arc(x, y, 2 * Qk.th, 0, TAU); g.fillStyle = rgba(mixc(Qk.c2, WHITE, Qk.dark ? 0.6 : 0.25)); g.fill();
  }));
  const BG = sat();
  add("blob-gabor", "blob", "Gabor splat", safe((g, Qk, k) => {
    if (!Qk.front) return; satStep(BG, g, k, Qk, 0, 181);
    const T = Qk.T, x = 66 + 3 * nz(T * 0.37, 182) + lagX(BG), y = -22 + 2.5 * nz(T * 0.31, 183) + lagY(BG), s = Qk.th * (Qk.small ? 1.15 : 1), ang = 0.5 + 0.35 * nz(T * 0.17, 184);
    LOOKAT.blob[0] = x; LOOKAT.blob[1] = y; g.translate(x, y); g.rotate(ang); g.scale(s, s);
    for (let j = -3; j <= 3; j++) { const xx = j * 3.5, env = Math.exp(-xx * xx / (2 * 7.6 * 7.6)); gauss(g, xx, 0, 2.5, 9.5 * Math.sqrt(env), 0, fieldCol(Qk, j % 2 === 0), 0.45, 0.95 * env); }
  }));



  const pal = (disc, ink, c0, c1, c2, h0) => ({ disc, ink, core0: c0, core1: c1, core2: c2, heat: [[0, h0], [0.38, c0], [0.72, c1], [1, c2]] });
  const PAL = {
    "color-night": { "": pal("#16213E", "#0A1020", "#5D7AB8", "#9DB4E0", "#F3E7B5", "#26386B"), by: pal("#122B30", "#081416", "#3F8F8C", "#8CC9C4", "#F5DCD6", "#1B4A4F") },
    "color-sunrise": { "": pal("#5B2346", "#24101E", "#F06A6A", "#F7A072", "#FFE3A3", "#8A2F62"), rg: pal("#2B3A6B", "#111832", "#C99A1E", "#E8C35A", "#FFF0B8", "#3E5596"), by: pal("#4A1E26", "#200C10", "#E5484D", "#F28B85", "#FBD3CF", "#73293A") },
    "color-ice": { "": pal("#123049", "#08182A", "#4A9FD4", "#97D0EE", "#EAF8FF", "#1D4A73"), by: pal("#0F3436", "#061818", "#2E9C96", "#7FCBC5", "#E5F7F5", "#155052") },
    "color-mono": { "": pal("#2B2E34", "#111316", "#8B9099", "#BCC0C7", "#F4F5F7", "#4A4E56") },
    "color-plasma": { "": pal("#2A0F48", "#12061F", "#B54FD8", "#E58CE6", "#FBD9F6", "#4B1A7A"), rg: pal("#1A1F5C", "#0A0D28", "#4C6BE6", "#93A8F4", "#E6ECFF", "#2A3590"), by: pal("#3A0F20", "#1A060D", "#D63A5E", "#EF7E95", "#FCD6DE", "#5C1630") },
    "color-gold": { "": pal("#3B2A0E", "#1A1205", "#C98D1C", "#E9B949", "#FFF1B5", "#6B4A12"), by: pal("#3A1A12", "#1A0A06", "#C4563F", "#E58A70", "#F8D2C4", "#5E2A1C") },
    "color-aurora": { "": pal("#0E2433", "#061019", "#22A86E", "#6EDDB0", "#DDFFF1", "#174A5C"), rg: pal("#0E2433", "#061019", "#2F7ED0", "#86C1F0", "#F2E69A", "#174A6E"), by: pal("#0C2627", "#051212", "#169C92", "#62D2C6", "#DAF7F3", "#134A4A") }
  };
  const PCACHE = {};
  const NAMES = { "color-night": "Night", "color-sunrise": "Sunrise", "color-ice": "Ice", "color-mono": "Ink", "color-plasma": "Plasma", "color-gold": "Gold", "color-aurora": "Aurora" };
  for (const id in PAL) add(id, "color", NAMES[id], k => {
    const cvd = k && (k.cvd === "rg" || k.cvd === "by") ? k.cvd : "", dark = !!(k && k.theme === "dark"), key = id + cvd + (dark ? "d" : "l");
    let o = PCACHE[key]; if (o) return o;
    const set = PAL[id][cvd] || PAL[id][""], line = dark ? mixc(set.ink, PAGE_TEXT_DARK, 0.42) : rgbOf(set.ink), hx = v => "#" + v.map(x => Math.round(clamp(x, 0, 255)).toString(16).padStart(2, "0")).join("");
    o = { disc: set.disc, ink: set.ink, line: hx(line), core0: set.core0, core1: set.core1, core2: set.core2, heat: set.heat };
    PCACHE[key] = o; return o;
  });

  if (typeof P.accessory === "function") for (const a of ACC) { try { P.accessory(a[0], a[1]); } catch (e) {  } }



  const worn = (c, slot) => !!(c && c.wear && c.wear[slot]);
  const any = c => !!(c && c.wear && (c.wear.hat || c.wear.belt || c.wear.ring || c.wear.blob || c.wear.color));

  const LOOK = { hat: [0.12, -1.2], belt: [0.25, 1.05], ring: [0.85, -0.7], blob: [-0.95, -0.2], color: [0.1, 0.75] };
  const BL = [0, 0];
  function blobLook(out) { const x = LOOKAT.blob[0] - 3, y = LOOKAT.blob[1] + 3, l = Math.hypot(x, y) || 1; out[0] = 1.15 * x / l; out[1] = 1.15 * y / l; return out; }
  const jit = (seed, k) => (((seed * 9301 + k * 49297) % 233280) / 233280) * 2 - 1;
  function putOn(slot) {
    return function (t, r, c, i) {
      const s = i.side, sd = i.seed, cd = 0.11 + 0.06 * sd, t0 = 0.47 + 0.07 * sd, t1 = t0 + 0.27 + 0.06 * jit(sd, 1);
      const crouch = U.hold(t, 0, 0.09, 0.13, 0.22), look = U.hold(t, 0.1 + 0.03 * sd, 0.2, t0 - 0.02, t0 + 0.08), spin = U.clamp((t - t0) / (t1 - t0), 0, 1), inSpin = t > t0 && t < t1 ? 1 : 0;
      const L = slot === "blob" ? blobLook(BL) : LOOK[slot] || LOOK.hat, lx = L[0] + 0.12 * jit(sd, 2), ly = L[1] + 0.1 * jit(sd, 3);
      r.sq = -cd * crouch + 0.1 * U.pulse(t, 0.2, 0.36) + 0.08 * U.pulse(t, t0, t1) - 0.07 * U.pulse(t, t1, Math.min(1, t1 + 0.12));
      r.y = 2.2 * crouch - (5 + 4 * sd) * U.arc(spin, 1) * inSpin;
      r.eye.gaze = -look; r.eye.x = lx * look; r.eye.y = ly * look; r.eye.narrow = -0.3 * look + 0.25 * crouch; r.eye.size = 0.1 * look;
      r.tilt = (0.06 + 0.04 * sd) * s * look * (slot === "ring" || slot === "blob" ? 1 : 0.4);
      r.turn = inSpin ? s * TAU * E.inOut(spin) : 0;
      r.eye.glow = (0.55 + 0.3 * sd) * U.hold(t, t0 - 0.05, t0 + 0.05, t1 + 0.02, 1);
      const ft = U.decay(U.lag(t, Math.min(0.9, t1)), 1.4 + 0.4 * sd, 3);
      if (slot === "hat") { r.top.len = 0.18 * U.pulse(t, 0.12, 0.5); r.top.rot = 0.22 * s * ft; r.bottom.rot = -0.08 * s * ft; }
      else if (slot === "belt") { r.band.open = 0.25 * U.pulse(t, 0.18, t0); r.poles.rot = 0.12 * s * ft; }
      else if (slot === "ring") { r.orbit.spin = 0.3 * U.decay(U.lag(t, 0.14), 1.5, 2.5); r.top.rot = 0.15 * s * ft; }
      else if (slot === "blob") { r.top.aim = 0.5 * look; r.top.rot = 0.15 * s * ft; }
      else { r.eye.lid = 0.85 * U.hold(t, 0.06, 0.12, 0.3, 0.4); r.disc.melt = 0.1 * U.pulse(t, 0.12, 0.42); r.cores.scale = -0.1 * U.pulse(t, 0.1, 0.4); r.top.rot = 0.15 * s * ft; }
    };
  }
  const PUT = ["anticipation", "staging", "squash-stretch", "solid-drawing", "follow-through", "appeal"];
  for (const slot of ["hat", "belt", "ring", "blob", "color"]) P.clip("wear-on-" + slot, { tags: ["wear", "happy"], dur: 1900, cooldown: 1500, weight: 0, principles: PUT, update: putOn(slot),
    cues: [[0.78, (c, api, i) => { const u = (c && c.size && c.size.unit) || 0.594; api.fx("spark", { n: 3 + Math.round(3 * ((i && i.seed) || 0)), y: -30 * u, speed: 80 }); }]] });


  let changedAt = -1e9, changedNew = false;
  const settled = c => { if (changedNew && c) { changedAt = c.now || 0; changedNew = false; } return !c || (c.now || 0) - changedAt > 6000; };
  P.clip("wear-tip-hat", { tags: ["wear", "idle", "happy"], dur: 1700, weight: 0.8, cooldown: 55000, when: c => worn(c, "hat") && settled(c), principles: ["pose-to-pose", "overlapping", "follow-through", "appeal", "timing"],
    update(t, r, c, i) { const s = i.side, sd = i.seed, a = 0.45 + 0.2 * sd, h = U.hold(t, 0.08, 0.28 + 0.04 * sd, 0.55, 0.78), nod = U.pulse(t, 0.18, 0.6);
      r.top.rot = a * s * h + 0.16 * s * U.decay(U.lag(t, 0.72), 1.6, 3); r.top.bend = -0.35 * s * h; r.tilt = 0.07 * s * nod; r.y = (2 + 1.5 * sd) * nod;
      r.eye.lid = 0.45 * h; r.eye.lidTilt = -0.25 * s * h; r.eye.glow = 0.35 * h; r.eye.gaze = -0.6 * h; r.eye.y = 0.25 * h; } });
  P.clip("wear-twirl", { tags: ["wear", "idle", "happy"], dur: 1400, weight: 0.5, cooldown: 80000, when: c => any(c) && settled(c), principles: ["anticipation", "arcs", "solid-drawing", "squash-stretch", "follow-through"],
    update(t, r, c, i) { const s = i.side, sd = i.seed, a = 0.16 + 0.04 * sd, b = a + 0.5 + 0.08 * jit(sd, 4), u = U.clamp((t - a) / (b - a), 0, 1), on = t > a && t < b ? 1 : 0;
      r.sq = -0.12 * U.hold(t, 0, 0.1, 0.13, a + 0.04) + 0.08 * U.pulse(t, a, b) - 0.06 * U.pulse(t, b, Math.min(1, b + 0.14));
      r.turn = on ? s * TAU * E.inOut(u) : 0; r.y = -(5 + 3 * sd) * U.arc(u, 1) * on;
      r.eye.glow = 0.5 * U.pulse(t, 0.15, 0.95); r.eye.narrow = -0.2 * U.pulse(t, 0.2, 0.8); r.poles.rot = 0.14 * s * U.decay(U.lag(t, Math.min(0.9, b)), 1.5, 3); } });
  P.clip("wear-admire", { tags: ["wear", "idle", "content"], dur: 2300, weight: 0.7, cooldown: 50000, when: c => any(c) && settled(c), principles: ["staging", "secondary-action", "slow-in-out", "appeal"],
    update(t, r, c, i) { const s = i.side, sd = i.seed, h = U.hold(t, 0.05, 0.22, 0.6 + 0.06 * sd, 0.82), w = c && c.wear || {};
      const L = w.hat ? LOOK.hat : w.ring ? LOOK.ring : w.belt ? LOOK.belt : w.blob ? blobLook(BL) : LOOK.color;
      r.eye.gaze = -h; r.eye.x = (L[0] + 0.1 * jit(sd, 5)) * h; r.eye.y = L[1] * h; r.eye.glow = (0.35 + 0.2 * sd) * h; r.eye.narrow = 0.2 * h; r.eye.lid = 0.2 * h;
      r.rot = (0.05 + 0.03 * sd) * s * Math.sin(TAU * 2 * U.clamp((t - 0.2) / 0.45, 0, 1)) * h; r.tilt = 0.05 * s * h; r.top.rot = 0.12 * s * U.decay(U.lag(t, 0.62), 1.5, 3); } });
  P.clip("wear-strut", { tags: ["wear", "idle", "happy"], dur: 1900, weight: 0.6, cooldown: 70000, when: c => (worn(c, "belt") || worn(c, "ring")) && settled(c), principles: ["arcs", "overlapping", "timing", "appeal"],
    update(t, r, c, i) { const s = i.side, sd = i.seed, h = U.hold(t, 0, 0.12, 0.82, 1), f = 1.7 + 0.7 * sd, ph = 0.1 * jit(sd, 7), w = Math.sin(TAU * (f * t + ph)), amp = (0.85 + 0.3 * sd) * (1 + 0.15 * U.noise(t * 6, 3 + Math.floor(sd * 40)));
      r.tilt = 0.13 * s * w * h * amp; r.x = 4.5 * s * w * h * amp; r.y = -2.2 * Math.abs(w) * h; r.sq = 0.05 * Math.abs(w) * h;
      r.poles.rot = -0.12 * s * Math.sin(TAU * (f * t + ph) - 0.8) * h; r.band.spin = 0.12 * s * Math.sin(TAU * (f * t + ph) - 0.4) * h; r.orbit.spin = 0.08 * Math.sin(TAU * (f * t + ph) - 0.6) * h;
      r.eye.glow = 0.3 * h; r.eye.narrow = 0.2 * h; r.eye.lidTilt = 0.2 * s * h; } });
  P.clip("wear-watch-blob", { tags: ["wear", "idle", "eye", "curious"], layer: "eye", calm: true, dur: 3200, weight: 0.8, cooldown: 40000, when: c => worn(c, "blob") && settled(c), principles: ["staging", "secondary-action", "slow-in-out"],
    update(t, r, c, i) { const h = U.hold(t, 0, 0.12, 0.82 + 0.06 * i.seed, 1), L = blobLook(BL); r.eye.gaze = -h; r.eye.x = L[0] * h; r.eye.y = L[1] * h; r.eye.glow = 0.25 * h; r.eye.narrow = 0.15 * h * U.pulse(t, 0.3, 0.9); } });
  P.clip("wear-glance", { tags: ["wear", "eye", "content"], layer: "eye", calm: true, dur: 1700, weight: 0, cooldown: 1500, principles: ["staging", "pose-to-pose", "timing", "appeal"],
    update(t, r, c, i) { const sl = (i.opts && i.opts.slot) || "color", L = sl === "blob" ? blobLook(BL) : LOOK[sl] || LOOK.color, a = 0.14 + 0.05 * i.seed, h = U.keys(t, [[0, 0], [a, 1, "out"], [0.66, 1], [0.84, 0, "inOut"]]);
      r.eye.gaze = -h; r.eye.x = L[0] * h; r.eye.y = L[1] * h; r.eye.glow = 0.5 * U.hold(t, a, a + 0.1, 0.7, 0.9); r.eye.narrow = -0.2 * h; r.eye.lid = 0.55 * U.pulse(t, 0.42, 0.55); } });
  P.clip("wear-glance-hat", { tags: ["wear", "idle", "eye", "content"], layer: "eye", calm: true, dur: 1500, weight: 0.6, cooldown: 35000, when: c => worn(c, "hat") && settled(c), principles: ["staging", "pose-to-pose", "timing", "appeal"],
    update(t, r, c, i) { const a = 0.14 + 0.05 * i.seed, h = U.keys(t, [[0, 0], [a, 1, "out"], [0.62, 1], [0.8, 0, "inOut"]]); r.eye.gaze = -h; r.eye.y = -1.2 * h; r.eye.x = (0.1 + 0.15 * jit(i.seed, 6)) * h; r.eye.glow = 0.35 * h; r.eye.lid = 0.6 * U.pulse(t, 0.4, 0.52); } });



  let PW = null, PWnew = false, PWat = -1e9;
  function presentOf(c, i) {
    const o = i && i.opts && i.opts.slot ? i.opts : null; if (o) return o;
    const e = c && (c.present || c.presentWear); if (e && e.slot) return e;
    if (PW && c) { if (PWnew) { PWat = c.now || 0; PWnew = false; } if ((c.now || 0) - PWat < 4000) return PW; }
    return null; }
  const pOn = (c, i) => { const p = presentOf(c, i); return !p || p.on !== false; };
  const pSlot = (c, i) => { const p = presentOf(c, i); return p && LOOK[p.slot] ? p.slot : "hat"; };
  const lookAt = (c, i) => { const sl = pSlot(c, i); return sl === "blob" ? blobLook(BL) : LOOK[sl]; };
  const PRES = ["anticipation", "staging", "arcs", "follow-through", "slow-in-out", "appeal"];
  P.clip("present-hat", { tags: ["wear", "present-wear", "proud"], dur: 1900, weight: 3, cooldown: 600, when: c => pOn(c) && pSlot(c) === "hat", principles: PRES.concat(["solid-drawing"]),
    update(t, r, c, i) { const s = i.side, sd = i.seed, look = U.hold(t, 0.04, 0.16, 0.42, 0.52), tq = U.keys(t, [[0.3, 0], [0.5, 0.95, "inOut"], [0.66, 0.95], [0.86, 0, "inOut"]]);
      r.eye.gaze = -look; r.eye.y = -1.2 * look; r.eye.x = 0.1 * s * look; r.eye.narrow = -0.3 * look;
      r.top.len = 0.22 * U.pulse(t, 0.06, 0.45); r.sq = -0.1 * U.pulse(t, 0, 0.14) + 0.07 * U.hold(t, 0.12, 0.25, 0.7, 0.85);
      r.turn = s * (0.9 + 0.2 * sd) * tq; r.tilt = -0.07 * s * tq; r.y = -3 * U.hold(t, 0.15, 0.3, 0.7, 0.86);
      r.top.rot = 0.35 * s * U.hold(t, 0.66, 0.74, 0.8, 0.9) + 0.14 * s * U.decay(U.lag(t, 0.86), 1.6, 3);
      r.eye.glow = 0.55 * U.hold(t, 0.3, 0.45, 0.8, 0.98); r.eye.lid = 0.35 * U.hold(t, 0.62, 0.7, 0.78, 0.88); } });
  P.clip("present-spin", { tags: ["wear", "present-wear", "proud"], dur: 1700, weight: 3, cooldown: 600, when: c => pOn(c) && /belt|ring|blob/.test(pSlot(c)), principles: PRES.concat(["squash-stretch", "solid-drawing"]),
    update(t, r, c, i) { const s = i.side, sd = i.seed, a = 0.2 + 0.04 * sd, b = a + 0.42, u = U.clamp((t - a) / (b - a), 0, 1), on = t > a && t < b ? 1 : 0, L = lookAt(c, i), look = U.hold(t, 0, 0.08, 0.18, 0.24) + U.hold(t, 0.66, 0.74, 0.84, 0.94);
      r.eye.gaze = -look; r.eye.x = L[0] * look; r.eye.y = L[1] * look;
      r.sq = -0.13 * U.hold(t, 0.02, 0.12, 0.16, a + 0.03) + 0.1 * U.pulse(t, a, b) - 0.08 * U.pulse(t, b, Math.min(1, b + 0.12));
      r.turn = on ? s * TAU * E.inOut(u) : 0; r.y = -(4 + 3 * sd) * U.arc(u, 1) * on; r.band.open = 0.2 * U.pulse(t, a, b);
      r.poles.rot = 0.16 * s * U.decay(U.lag(t, b), 1.5, 3); r.eye.glow = 0.6 * U.pulse(t, a - 0.05, 0.95); r.tilt = 0.06 * s * U.hold(t, 0.66, 0.74, 0.84, 0.95); } });
  P.clip("present-bounce", { tags: ["wear", "present-wear", "happy"], dur: 1500, weight: 3, cooldown: 600, when: c => pOn(c) && pSlot(c) === "color", principles: ["squash-stretch", "anticipation", "arcs", "timing", "appeal"],
    update(t, r, c, i) { const sd = i.seed, s = i.side, h1 = 5 + 3 * sd, b1 = U.clamp((t - 0.12) / 0.3, 0, 1), b2 = U.clamp((t - 0.5) / 0.22, 0, 1), in1 = t > 0.12 && t < 0.42 ? 1 : 0, in2 = t > 0.5 && t < 0.72 ? 1 : 0;
      r.y = -h1 * U.arc(b1, 1) * in1 - 0.5 * h1 * U.arc(b2, 1) * in2;
      r.sq = -0.12 * U.pulse(t, 0, 0.13) + 0.1 * U.pulse(t, 0.13, 0.4) - 0.12 * U.pulse(t, 0.4, 0.52) + 0.06 * U.pulse(t, 0.52, 0.7) - 0.07 * U.pulse(t, 0.7, 0.82);
      r.eye.narrow = -0.35 * U.hold(t, 0.1, 0.2, 0.75, 0.9); r.eye.glow = 0.8 * U.hold(t, 0.1, 0.25, 0.7, 0.95);
      r.poles.len = 0.15 * U.pulse(t, 0.15, 0.45); r.top.rot = 0.12 * s * U.decay(U.lag(t, 0.72), 1.8, 3); r.bottom.rot = -0.1 * s * U.decay(U.lag(t, 0.74), 1.8, 3); } });
  P.clip("present-off", { tags: ["wear", "present-wear", "content"], dur: 1400, weight: 3, cooldown: 600, when: c => !pOn(c), principles: ["pose-to-pose", "timing", "overlapping", "appeal"],
    update(t, r, c, i) { const s = i.side, sd = i.seed, h = U.hold(t, 0.06, 0.24, 0.52, 0.74);
      r.top.rot = -0.3 * s * h; r.bottom.rot = 0.22 * s * h; r.poles.len = 0.1 * h; r.y = -2 * h + 2 * U.pulse(t, 0.58, 0.86);
      r.sq = 0.06 * h - 0.08 * U.pulse(t, 0.56, 0.84); r.eye.lid = 0.4 * U.hold(t, 0.5, 0.6, 0.72, 0.86); r.eye.lidTilt = 0.3 * s * h;
      r.eye.gaze = -U.hold(t, 0.55, 0.65, 0.82, 0.96); r.eye.x = (0.8 + 0.2 * sd) * s * U.hold(t, 0.55, 0.65, 0.82, 0.96); r.eye.y = 0.3 * U.hold(t, 0.55, 0.65, 0.82, 0.96);
      r.tilt = 0.05 * s * U.pulse(t, 0.1, 0.6); r.poles.rot = 0.06 * U.decay(U.lag(t, 0.74), 1.5, 3); } });
  P.clip("present-shy", { tags: ["wear", "present-wear", "shy"], dur: 2000, weight: 1, cooldown: 600, when: c => pOn(c), principles: ["staging", "timing", "secondary-action", "appeal"],
    update(t, r, c, i) { const s = i.side, sd = i.seed, L = lookAt(c, i), l1 = U.hold(t, 0.04, 0.14, 0.3, 0.38), away = U.hold(t, 0.36, 0.46, 0.64, 0.74), back = U.hold(t, 0.72, 0.8, 0.88, 0.97);
      r.eye.gaze = -(l1 + away + back); r.eye.x = L[0] * l1 - 0.9 * s * away + 0.05 * back; r.eye.y = L[1] * l1 + 0.45 * away + 0.1 * back;
      r.scale = -0.07 * U.hold(t, 0.34, 0.46, 0.72, 0.86); r.eye.lid = 0.35 * away; r.eye.lidTilt = -0.3 * s * away; r.eye.glow = 0.3 * l1 + 0.45 * back;
      r.tilt = -0.07 * s * away + 0.03 * s * Math.sin(TAU * (2 + sd) * t) * away; r.top.rot = -0.25 * s * away; r.top.bend = 0.3 * s * away; r.turn = -0.35 * s * away; } });
  P.clip("present-showy", { tags: ["wear", "present-wear", "proud"], dur: 2300, weight: 1, cooldown: 600, when: c => pOn(c), principles: PRES.concat(["exaggeration", "squash-stretch", "solid-drawing"]),
    update(t, r, c, i) { const s = i.side, sd = i.seed, a = 0.16, b = 0.52 + 0.04 * sd, u = U.clamp((t - a) / (b - a), 0, 1), on = t > a && t < b ? 1 : 0, pose = U.hold(t, b, b + 0.06, 0.8, 0.94);
      r.sq = -0.18 * U.hold(t, 0.02, 0.12, 0.14, a + 0.02) + 0.14 * U.pulse(t, a, b) - 0.12 * U.pulse(t, b, b + 0.1);
      r.y = -(10 + 4 * sd) * U.arc(u, 1) * on; r.turn = on ? s * TAU * E.inOut(u) : 0;
      r.top.root = -0.55 * pose; r.bottom.root = 0.55 * pose; r.poles.len = 0.25 * pose; r.tilt = 0.09 * s * pose;
      r.eye.glow = 0.9 * U.hold(t, a, a + 0.1, 0.86, 1); r.eye.narrow = -0.35 * pose; r.eye.size = 0.12 * pose; r.poles.rot = 0.15 * s * U.decay(U.lag(t, 0.86), 1.6, 3); },
    cues: [[0.56, (c, api, i) => { const u = (c && c.size && c.size.unit) || 0.594; api.fx("spark", { n: 4 + Math.round(3 * ((i && i.seed) || 0)), y: -30 * u, speed: 90 }); }]] });

  const PICK = { hat: [["present-hat", 0.55], ["present-showy", 0.25], ["present-shy", 0.2]], color: [["present-bounce", 0.55], ["present-showy", 0.25], ["present-shy", 0.2]], other: [["present-spin", 0.55], ["present-showy", 0.25], ["present-shy", 0.2]] };
  let pickN = 0;
  function present(d, api) {
    if (!d || typeof d.slot !== "string" || !LOOK[d.slot]) return; PW = { slot: d.slot, id: d.id || null, on: d.on !== false && d.id !== null }; PWnew = true;
    const A = api || P, S0 = dbg(A), now = S0 && typeof S0.state === "string" ? S0.state : st; if (now === "press" || now === "held" || now === "thrown" || now === "sleep" || now === "home") return;
    if (now === "calm") { A.play(d.slot === "hat" ? "wear-glance-hat" : "wear-glance", { slot: d.slot }); return; }
    let name = "present-off"; if (PW.on) { const L = PICK[d.slot] || PICK.other; let x = ((pickN++ * 0.618034 + 0.37) % 1); name = L[L.length - 1][0]; for (const [n, w] of L) { x -= w; if (x <= 0) { name = n; break; } } }
    A.play(name, { slot: PW.slot, id: PW.id, on: PW.on }); }
  P.on("x-present-wear", present); P.on("present-wear", present);



  const DK = ["slow-in-out", "appeal", "timing"];
  const toward = (c, i) => { const d = c && c.focus && Math.abs(c.focus.dx) > 4 ? c.focus.dx : 0; return d ? (d > 0 ? 1 : -1) : i.side; };
  const wornLook = (c, i) => { const w = c && c.wear || {}; return w.hat ? LOOK.hat : w.belt ? LOOK.belt : w.ring ? LOOK.ring : w.blob ? blobLook(BL) : [0.2 * i.side, 0.8]; };

  P.clip("dock-shift", { tags: ["wear", "dock-idle"], dur: 2400, weight: 1, cooldown: 6000, calm: true, principles: DK.concat(["overlapping", "follow-through"]),
    update(t, r, c, i) { const s = i.side, sd = i.seed, h = U.hold(t, 0.08, 0.38, 0.6, 0.92), b = U.hold(t, 0.12, 0.42, 0.62, 0.96);
      r.tilt = (0.07 + 0.04 * sd) * s * h; r.x = 2 * s * h; r.sq = -0.03 * h; r.top.rot = -0.08 * s * b + 0.06 * s * U.decay(U.lag(t, 0.9), 1.4, 3); r.bottom.rot = 0.05 * s * b;
      r.eye.gaze = -0.5 * h; r.eye.x = 0.35 * s * h; r.eye.y = 0.15 * h; r.eye.lid = 0.15 * h; } });
  P.clip("dock-show-turn", { tags: ["wear", "dock-idle"], dur: 3000, weight: 1, cooldown: 9000, calm: true, principles: DK.concat(["solid-drawing", "staging"]),
    update(t, r, c, i) { const s = i.side, sd = i.seed, q = U.keys(t, [[0.08, 0], [0.4, 1, "inOut"], [0.58, 1], [0.9, 0, "inOut"]]), look = U.hold(t, 0.42, 0.5, 0.62, 0.72);
      r.turn = s * (0.95 + 0.3 * sd) * q; r.tilt = -0.04 * s * q; r.sq = 0.04 * q;
      r.eye.gaze = -0.7 * look; r.eye.x = -0.5 * s * look; r.eye.glow = 0.3 * look; r.eye.narrow = 0.15 * look; r.top.rot = 0.07 * s * U.decay(U.lag(t, 0.9), 1.5, 3); } });
  P.clip("dock-glance-down", { tags: ["wear", "dock-idle"], dur: 2200, weight: 1, cooldown: 7000, calm: true, principles: DK.concat(["staging", "secondary-action"]),
    update(t, r, c, i) { const sd = i.seed, L = wornLook(c, i), h = U.hold(t, 0.06, 0.2, 0.62, 0.82), nod = U.pulse(t, 0.25, 0.55);
      r.eye.gaze = -h; r.eye.x = L[0] * h; r.eye.y = L[1] * h; r.eye.glow = (0.25 + 0.2 * sd) * h; r.eye.lid = 0.2 * h + 0.25 * U.pulse(t, 0.66, 0.76);
      r.tilt = 0.04 * i.side * nod; r.y = 1.5 * nod; r.top.rot = 0.06 * i.side * nod; } });
  P.clip("dock-stretch", { tags: ["wear", "dock-idle"], dur: 2600, weight: 0.8, cooldown: 12000, calm: true, principles: DK.concat(["squash-stretch", "follow-through"]),
    update(t, r, c, i) { const sd = i.seed, up = U.hold(t, 0.1, 0.38, 0.5, 0.7), relax = U.pulse(t, 0.66, 0.9);
      r.sq = (0.1 + 0.04 * sd) * up - 0.05 * relax; r.y = -2.5 * up + 1.2 * relax; r.top.len = 0.3 * up; r.bottom.len = 0.2 * up; r.poles.rot = 0.05 * i.side * U.decay(U.lag(t, 0.68), 1.6, 3);
      r.eye.lid = 0.7 * U.hold(t, 0.18, 0.32, 0.5, 0.62); r.eye.lidTilt = 0.15 * i.side * up; r.eye.glow = 0.2 * relax; } });
  P.clip("dock-hum", { tags: ["wear", "dock-idle"], dur: 2800, weight: 0.8, cooldown: 10000, calm: true, principles: DK.concat(["secondary-action", "overlapping"]),
    update(t, r, c, i) { const s = i.side, sd = i.seed, h = U.hold(t, 0, 0.12, 0.84, 1), n = 3 + (sd > 0.5 ? 1 : 0), ph = TAU * n * t, w = Math.sin(ph) * h;
      r.y = -1.6 * Math.max(0, w); r.sq = 0.03 * w; r.tilt = 0.04 * s * Math.sin(ph / 2) * h; r.top.rot = 0.09 * s * Math.sin(ph - 0.7) * h; r.bottom.rot = -0.06 * s * Math.sin(ph - 1.1) * h;
      r.eye.lid = 0.45 * h; r.eye.glow = 0.25 * h; r.eye.y = -0.15 * h; r.eye.x = 0.15 * Math.sin(ph / 2) * h; },
    cues: [[0.3, (c, api, i) => { if (i && i.seed > 0.35) api.fx("note", { n: 1 }); }]] });
  P.clip("dock-look-room", { tags: ["wear", "dock-idle"], dur: 3200, weight: 0.8, cooldown: 9000, calm: true, principles: DK.concat(["pose-to-pose", "staging"]),
    update(t, r, c, i) { const s = i.side, sd = i.seed, k = U.keys(t, [[0.05, 0], [0.22, 1, "inOut"], [0.4, 1], [0.58, -1, "inOut"], [0.74, -1], [0.9, 0, "inOut"]]), up = 0.2 + 0.2 * sd;
      r.eye.gaze = -Math.abs(k); r.eye.x = 0.9 * s * k; r.eye.y = -up * Math.abs(k); r.turn = 0.18 * s * k; r.tilt = 0.03 * s * k; r.top.rot = 0.06 * s * k; } });

  P.clip("dock-hop", { tags: ["wear", "dock-happy"], dur: 1300, weight: 1, cooldown: 2500, calm: true, principles: ["squash-stretch", "anticipation", "arcs", "appeal"],
    update(t, r, c, i) { const sd = i.seed, u = U.clamp((t - 0.22) / 0.4, 0, 1), on = t > 0.22 && t < 0.62 ? 1 : 0;
      r.sq = -0.14 * U.hold(t, 0, 0.12, 0.16, 0.24) + 0.1 * U.pulse(t, 0.22, 0.62) - 0.1 * U.pulse(t, 0.62, 0.78); r.y = -(4 + 2 * sd) * U.arc(u, 1) * on;
      r.poles.rot = 0.12 * i.side * U.decay(U.lag(t, 0.62), 1.6, 3); r.eye.narrow = -0.4 * U.hold(t, 0.15, 0.25, 0.7, 0.9); r.eye.glow = 0.8 * U.hold(t, 0.15, 0.3, 0.7, 0.95); } });
  P.clip("dock-twirl", { tags: ["wear", "dock-happy"], dur: 1500, weight: 1, cooldown: 3000, calm: true, principles: ["anticipation", "solid-drawing", "follow-through", "appeal"],
    update(t, r, c, i) { const s = i.side, a = 0.14 + 0.04 * i.seed, b = a + 0.5, u = U.clamp((t - a) / (b - a), 0, 1), on = t > a && t < b ? 1 : 0;
      r.turn = on ? s * TAU * E.inOut(u) : 0; r.sq = -0.08 * U.hold(t, 0, 0.08, 0.1, a + 0.03) + 0.06 * U.pulse(t, a, b); r.y = -2 * U.arc(u, 1) * on;
      r.top.root = -0.35 * U.pulse(t, a, b); r.bottom.root = 0.35 * U.pulse(t, a, b); r.poles.rot = 0.12 * s * U.decay(U.lag(t, b), 1.5, 3);
      r.eye.glow = 0.7 * U.pulse(t, 0.08, 0.95); r.eye.lid = 0.4 * U.hold(t, b, b + 0.06, 0.88, 0.97); } });
  P.clip("dock-proud", { tags: ["wear", "dock-happy"], dur: 1800, weight: 1, cooldown: 3000, calm: true, principles: ["staging", "squash-stretch", "slow-in-out", "appeal"],
    update(t, r, c, i) { const s = i.side, h = U.hold(t, 0.08, 0.26, 0.7, 0.9);
      r.sq = 0.08 * h; r.y = -2 * h; r.tilt = -0.04 * s * h; r.top.root = -0.25 * h; r.bottom.root = 0.25 * h; r.poles.len = 0.15 * h;
      r.eye.glow = 0.6 * h; r.eye.lid = 0.35 * h; r.eye.lidTilt = -0.2 * s * h; r.eye.y = -0.2 * h; r.poles.rot = 0.06 * s * U.decay(U.lag(t, 0.88), 1.5, 3); } });
  P.clip("dock-wiggle", { tags: ["wear", "dock-happy"], dur: 1400, weight: 1, cooldown: 3000, calm: true, principles: ["straight-ahead", "secondary-action", "exaggeration", "appeal"],
    update(t, r, c, i) { const s = i.side, sd = i.seed, h = U.hold(t, 0, 0.1, 0.76, 0.96), f = 4.5 + sd;
      r.rot = 0.1 * s * Math.sin(TAU * f * t) * h; r.x = 1.5 * s * Math.sin(TAU * f * t + 0.6) * h; r.top.rot = 0.22 * s * Math.sin(TAU * f * t - 0.9) * h; r.bottom.rot = -0.18 * s * Math.sin(TAU * f * t - 1.2) * h;
      r.eye.narrow = -0.45 * h; r.eye.size = 0.12 * h; r.eye.glow = 0.7 * h; r.eye.x = 0.2 * Math.sin(TAU * f * 0.5 * t) * h; } });

  P.clip("dock-yawn", { tags: ["wear", "dock-bored"], dur: 2600, weight: 1, cooldown: 12000, calm: true, principles: ["timing", "squash-stretch", "exaggeration", "appeal"],
    update(t, r, c, i) { const sd = i.seed, open = U.hold(t, 0.1, 0.34, 0.46, 0.6), sag = U.hold(t, 0.5, 0.66, 0.82, 0.98);
      r.sq = 0.12 * open - 0.06 * sag; r.y = -2 * open + 1.5 * sag; r.top.len = 0.25 * open; r.top.rot = 0.1 * i.side * open;
      r.eye.narrow = -0.5 * open; r.eye.size = (0.15 + 0.08 * sd) * open; r.eye.lid = 0.85 * U.hold(t, 0.4, 0.5, 0.56, 0.68) + 0.35 * sag; r.eye.droop = 0.3 * sag; r.eye.glow = -0.2 * sag;
      r.disc.drop = 0.12 * open; } });
  P.clip("dock-look-around", { tags: ["wear", "dock-bored"], dur: 3000, weight: 1, cooldown: 9000, calm: true, principles: ["pose-to-pose", "staging", "timing"],
    update(t, r, c, i) { const s = i.side, sd = i.seed, k = U.keys(t, [[0.04, 0], [0.18, 1, "out"], [0.36, 1], [0.48, -0.8, "inOut"], [0.62, -0.8], [0.72, 0.2, "inOut"], [0.8, 0.2], [0.94, 0, "inOut"]]), up = U.hold(t, 0.7, 0.76, 0.82, 0.92);
      r.eye.gaze = -U.hold(t, 0.02, 0.12, 0.88, 0.98); r.eye.x = 1 * s * k; r.eye.y = -(0.8 + 0.2 * sd) * up + 0.2 * Math.abs(k); r.eye.lid = 0.2 * U.hold(t, 0, 0.1, 0.9, 1);
      r.turn = 0.12 * s * k; r.tilt = 0.025 * s * k; } });
  P.clip("dock-sigh", { tags: ["wear", "dock-bored"], dur: 2200, weight: 1, cooldown: 10000, calm: true, principles: ["squash-stretch", "timing", "follow-through", "appeal"],
    update(t, r, c, i) { const s = i.side, inh = U.hold(t, 0.06, 0.3, 0.34, 0.46), out = U.hold(t, 0.4, 0.58, 0.76, 0.96);
      r.sq = 0.08 * inh - 0.1 * out; r.y = -1.5 * inh + 2.5 * out; r.poles.rot = 0.12 * s * out; r.top.bend = 0.3 * s * out; r.top.len = -0.15 * out;
      r.eye.lid = 0.15 * inh + 0.5 * out; r.eye.droop = 0.4 * out; r.eye.lidTilt = 0.35 * s * out; r.eye.glow = -0.25 * out; r.eye.y = 0.3 * out; } });
  P.clip("dock-tap", { tags: ["wear", "dock-bored"], dur: 2400, weight: 1, cooldown: 10000, calm: true, principles: ["timing", "secondary-action", "straight-ahead"],
    update(t, r, c, i) { const s = i.side, sd = i.seed, h = U.hold(t, 0.04, 0.14, 0.8, 0.94), taps = 4 + Math.floor(sd * 2), u = U.clamp((t - 0.14) / 0.66, 0, 1), tap = t > 0.14 && t < 0.8 ? Math.pow(Math.max(0, Math.sin(Math.PI * taps * u)), 3) : 0;
      r.bottom.root = -0.35 * s * h; r.bottom.rot = 0.25 * s * h - 0.22 * s * tap; r.bottom.len = 0.1 * h; r.tilt = 0.03 * s * h + 0.01 * s * tap; r.y = 0.6 * tap;
      r.eye.lid = 0.4 * h; r.eye.gaze = -h; r.eye.x = 0.5 * s * h; r.eye.y = 0.5 * h; r.eye.lidTilt = 0.2 * s * h; } });

  P.clip("dock-lean", { tags: ["wear", "dock-curious"], dur: 1600, weight: 1, cooldown: 3000, calm: true, principles: ["anticipation", "staging", "slow-in-out", "appeal"],
    update(t, r, c, i) { const s = toward(c, i), h = U.hold(t, 0.1, 0.3, 0.66, 0.9);
      r.tilt = 0.12 * s * h; r.x = 2.5 * s * h; r.sq = -0.05 * U.pulse(t, 0, 0.14); r.top.rot = 0.12 * s * h; r.top.len = 0.15 * h;
      r.eye.narrow = -0.45 * h; r.eye.size = 0.12 * h; r.eye.glow = 0.4 * h; r.eye.x = 0.3 * s * h; } });
  P.clip("dock-peer", { tags: ["wear", "dock-curious"], dur: 1800, weight: 1, cooldown: 3500, calm: true, principles: ["staging", "timing", "exaggeration"],
    update(t, r, c, i) { const s = toward(c, i), sq = U.hold(t, 0.06, 0.2, 0.42, 0.5), wide = U.hold(t, 0.46, 0.56, 0.74, 0.92);
      r.eye.narrow = 0.6 * sq - 0.5 * wide; r.eye.size = -0.08 * sq + 0.15 * wide; r.eye.lidTilt = 0.35 * s * sq; r.eye.glow = 0.5 * wide;
      r.rot = 0.08 * s * sq; r.top.aim = 0.22 * U.hold(t, 0.1, 0.24, 0.7, 0.86); r.top.rot = 0.1 * s * sq; r.tilt = 0.06 * s * (sq + wide) * 0.5; } });
  P.clip("dock-sniff", { tags: ["wear", "dock-curious"], dur: 1500, weight: 0.8, cooldown: 4000, calm: true, principles: ["secondary-action", "squash-stretch", "timing", "appeal"],
    update(t, r, c, i) { const s = toward(c, i), h = U.hold(t, 0.06, 0.2, 0.7, 0.9), sn = U.pulse(t, 0.3, 0.4) + U.pulse(t, 0.44, 0.54);
      r.tilt = 0.08 * s * h; r.x = 1.8 * s * h; r.sq = -0.04 * sn; r.cores.scale = 0.06 * sn; r.top.rot = 0.1 * s * h + 0.06 * s * sn;
      r.eye.narrow = -0.3 * h + 0.2 * sn; r.eye.glow = 0.35 * h + 0.3 * sn; r.eye.x = 0.25 * s * h; } });


  let st = "follow";
  P.on("state", d => { if (d && d.state) st = d.state; });
  const dbg = A => { try { return A && A.debug && typeof A.debug.state === "function" ? A.debug.state() : null; } catch (e) { return null; } };

  let quietTo = 90; const quiet = (d, api) => { const s = dbg(api || P); quietTo = (s && s.frames || 0) + 90; };
  P.on("start", quiet); P.on("wake", (d, api) => { if (!d || d.from !== "sleep") quiet(d, api); });
  const BUSY = { press: 1, held: 1, thrown: 1, cling: 1, slide: 1, dizzy: 1, sleep: 1, travel: 1, home: 1, hole: 1, off: 1, visit: 1, assist: 1, fixit: 1, sbar: 1, enter: 1 };
  function onWear(d, api) {
    if (!d || !d.id || typeof d.slot !== "string" || !LOOK[d.slot]) return;
    changedNew = true; const A = api || P, S0 = dbg(A), now = S0 && typeof S0.state === "string" ? S0.state : st; if (BUSY[now] || (S0 && (S0.frames || 0) < quietTo)) return;
    if (now === "calm") { A.play(d.slot === "hat" ? "wear-glance-hat" : d.slot === "blob" ? "wear-watch-blob" : "wear-glance", { slot: d.slot }); return; }
    A.play("wear-on-" + d.slot);
  }
  P.on("wear", onWear); P.on("x-wear", onWear);
})();
} catch (e) { console.warn("companion pack wear", e); } finally { if (window.GSPet) GSPet.debug.setPack(""); }
