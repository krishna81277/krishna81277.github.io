/* ============================================================================
   KRISHNA DWIVEDI — Shared Global Live Palette System
   Drives BOTH CSS custom properties AND all 3 real Three.js WebGL scenes!
   ============================================================================ */

export const PALETTES = {
  cyber: {
    id: "cyber",
    label: "CYBER",
    css: {
      "--green": "#b8ff00",
      "--pink": "#ff006e",
      "--yellow": "#f3cf00",
      "--blue": "#0f1745",
      "--orange": "#ff5500",
    },
    brain: { cerebrum: 0xff006e, cerebellum: 0xff5a00, stem: 0xf2ede4, inner: 0xb8ff00, pulse: 0xffe033, core: 0x0b0509, glow: 0xff006e, dust: 0xf3cf00 },
    dossier: { outer: 0xff006e, inner: 0xb8ff00, ring1: 0xf3cf00, ring2: 0x2649ea, grid: 0xb8ff00 },
    finale: { knot: 0xff006e, core: 0xb8ff00, rings: [0xb8ff00, 0xff006e, 0xf3cf00, 0x3b63ff] },
  },
  neural: {
    id: "neural",
    label: "NEURAL",
    css: {
      "--green": "#00e5ff",
      "--pink": "#9b5cff",
      "--yellow": "#ffdf40",
      "--blue": "#091b3a",
      "--orange": "#ff2ec4",
    },
    brain: { cerebrum: 0x00e5ff, cerebellum: 0x9b5cff, stem: 0xf2ede4, inner: 0xff2ec4, pulse: 0xffffff, core: 0x040914, glow: 0x00e5ff, dust: 0x9b5cff },
    dossier: { outer: 0x00e5ff, inner: 0x9b5cff, ring1: 0xffdf40, ring2: 0x00ffa3, grid: 0x00e5ff },
    finale: { knot: 0x00e5ff, core: 0x9b5cff, rings: [0x00e5ff, 0x9b5cff, 0xff2ec4, 0xffdf40] },
  },
  matrix: {
    id: "matrix",
    label: "MATRIX",
    css: {
      "--green": "#00ff88",
      "--pink": "#b8ff00",
      "--yellow": "#e8ff59",
      "--blue": "#062118",
      "--orange": "#00d4aa",
    },
    brain: { cerebrum: 0x00ff88, cerebellum: 0x00d4aa, stem: 0xf2ede4, inner: 0xe8ff59, pulse: 0xffffff, core: 0x040d08, glow: 0x00ff88, dust: 0xe8ff59 },
    dossier: { outer: 0x00ff88, inner: 0xe8ff59, ring1: 0x00d4aa, ring2: 0x1dbf73, grid: 0x00ff88 },
    finale: { knot: 0x00ff88, core: 0xe8ff59, rings: [0x00ff88, 0xb8ff00, 0x00d4aa, 0x1dbf73] },
  },
};

export function applyCssPalette(id) {
  const pal = PALETTES[id] || PALETTES.cyber;
  const root = document.documentElement;
  Object.entries(pal.css).forEach(([k, v]) => root.style.setProperty(k, v));
  document.documentElement.setAttribute("data-palette", pal.id);
  try { localStorage.setItem("kd-palette", pal.id); } catch (_) {}
  return pal;
}

export function getSavedPaletteId() {
  try {
    const saved = localStorage.getItem("kd-palette");
    if (saved && PALETTES[saved]) return saved;
  } catch (_) {}
  return "cyber";
}
