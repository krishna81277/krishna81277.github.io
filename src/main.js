/* ============================================================================
   KRISHNA DWIVEDI — AI Workflows, Agentic AI, Automations & Video Editing
   ShortsSaathi | B.Tech CSE-AI, MPEC Kanpur | Fiverr: og_radhey | Kannauj, UP
   Zero fake numbers. Zero YouTube references.
   ============================================================================ */

import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/900.css";
import "@fontsource/inter/900-italic.css";
import "./styles.css";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

import { initMainScene } from "./scene.js";
import { initParcelScene } from "./parcel.js";
import { initDossier3D } from "./dossier3d.js";
import { initFinale3D } from "./finale3d.js";
import { initECGCanvas, initPreviewMonitor } from "./visuals.js";
import { PALETTES, applyCssPalette, getSavedPaletteId } from "./palettes.js";

gsap.registerPlugin(ScrollTrigger);

/* -------------------- REAL CONTENT (7 EXACT BRAIN NODES) -------------------- */
const SKILL_NODES = [
  {
    id: 1,
    code: "AIW-01",
    group: "BRAINSTEM",
    title: "AI WORKFLOWS",
    region: "Brainstem // Pipeline Core",
    finding: "End-to-end AI pipelines for ideation, scripting, transcription, captioning, and repeatable content production.",
    output: "Faster, structured creative workflows designed to cut manual bottlenecks.",
  },
  {
    id: 2,
    code: "AGT-02",
    group: "BRAINSTEM",
    title: "AGENTIC AI",
    region: "Brainstem // Autonomous Logic",
    finding: "Multi-step AI agent setups that plan tasks, call tools, verify outputs, and streamline research and editing ops.",
    output: "Practical agent systems built for real creator and developer work.",
  },
  {
    id: 3,
    code: "ATM-03",
    group: "CEREBELLUM",
    title: "AUTOMATIONS",
    region: "Cerebellum // Execution Engine",
    finding: "Automated file handling, batch rendering steps, caption syncing, and connected workflow scripts.",
    output: "Consistent execution with less repetitive manual clicking.",
  },
  {
    id: 4,
    code: "VED-04",
    group: "CEREBELLUM",
    title: "VIDEO EDITING",
    region: "Cerebellum // Timeline Craft",
    finding: "FFmpeg, Remotion, and CapCut pipelines — beat-synced pacing, crisp cuts, retention-first storytelling, and clean audio.",
    output: "Upload-ready edits delivered cleanly for freelance clients via Fiverr (og_radhey).",
  },
  {
    id: 5,
    code: "MTX-05",
    group: "CORTEX",
    title: "MOTION GRAPHICS",
    region: "Cortex // Kinetic Design",
    finding: "GSAP, Three.js, animated typography, dynamic captions, masking, speed ramps, and purposeful transitions.",
    output: "Sharp visual polish that elevates every frame without clutter.",
  },
  {
    id: 6,
    code: "COD-06",
    group: "CORTEX",
    title: "CODING",
    region: "Cortex // B.Tech CSE-AI, MPEC Kanpur",
    finding: "Python, JavaScript, web experiences, and AI-powered utilities including ShortsSaathi and Visual Task Factory.",
    output: "Engineering depth pairing Computer Science & AI directly with visual craft.",
  },
  {
    id: 7,
    code: "REV-07",
    group: "CORTEX",
    title: "REVERSE ENGINEERING",
    region: "Cortex // Systems Analysis",
    finding: "Breaking down editing styles, motion curves, software pipelines, and agent patterns to rebuild them cleanly.",
    output: "Turning complex workflows and visual systems into repeatable original builds.",
  },
];

/* Exact 6 projects (case-study details from verified prompt/resume; GitHub link ONLY on Visual Task Factory!) */
const DEPLOYMENTS = [
  {
    id: "shortssaathi",
    label: "SHORTSSAATHI",
    tag: "AI BUILD",
    cats: ["ai", "auto"],
    caption: "AI-assisted tool for short-form video creators — Build with Google AI Studio (GDG BCET).",
    mode: "grid",
    meta: "Build with Google AI Studio (GDG BCET) • Dec 2026",
    problem: "Short-form creators spend too much time jumping between ideation, scripting, and production prep before editing even begins.",
    built: "Built and submitted ShortsSaathi as an AI-assisted workflow tool tailored for short-form video creators during the GDG BCET programme (participation certificate received).",
    tools: ["Google AI Studio", "Gemini", "AI Workflows", "Prompt Engineering"],
  },
  {
    id: "agentguard",
    label: "AGENTGUARD",
    tag: "HACKINDIA",
    cats: ["ai", "auto"],
    caption: "Zero-trust action control plane for autonomous AI agents — HackIndia 2026 (Team Yugantar).",
    mode: "pulse",
    meta: "HackIndia AI & CyberTech 2026 • Team Yugantar",
    problem: "Autonomous AI agents interacting with untrusted documents, websites, and APIs face prompt-injection risks and unchecked tool calls.",
    built: "Designed a zero-trust action control plane that intercepts agent tool calls before execution and applies Allow / Review / Block security rules.",
    tools: ["Agentic AI", "Python", "Security Rules", "Prompt Guardrails"],
  },
  {
    id: "visual-task-factory",
    label: "VISUAL TASK FACTORY",
    tag: "GITHUB ↗",
    cats: ["ai", "auto", "web"],
    caption: "Visual workflow & task automation project by Krishna Dwivedi. Repository available on GitHub.",
    mode: "timeline",
    url: "https://github.com/krishna81277/visual-task-factory",
    meta: "Open Source Repository • GitHub",
    problem: "Repetitive multi-step digital and production tasks slow down solo creators and developers without structured visual task pipelines.",
    built: "Created Visual Task Factory to organize, automate, and drive repeatable task workflows with clean modular logic.",
    tools: ["Automations", "JavaScript", "Python", "Git / GitHub"],
  },
  {
    id: "temple-dash",
    label: "TEMPLE DASH GAME",
    tag: "GAME",
    cats: ["web"],
    caption: "Interactive browser game built with code-driven movement, timing, and game loop logic.",
    mode: "wave",
    meta: "Browser Game • Interactive Web",
    problem: "Exploring responsive real-time movement, collision timing, and tight game-feel loops directly in the browser.",
    built: "Built a playable Temple Dash web game focusing on clean frame-rate pacing, input responsiveness, and interactive UI feedback.",
    tools: ["JavaScript", "HTML / CSS", "Game Loop", "Web Animation"],
  },
  {
    id: "3d-portfolios",
    label: "3D PORTFOLIO WEBSITES",
    tag: "THREE.JS",
    cats: ["web", "edit"],
    caption: "Interactive WebGL portfolios combining Three.js, GSAP ScrollTrigger, Lenis, and bold typography.",
    mode: "type",
    meta: "Creative Engineering • WebGL & Motion",
    problem: "Standard template portfolios fail to showcase motion-graphics instinct, engineering skill, and visual identity simultaneously.",
    built: "Engineered dark editorial 3D portfolios with real anatomical GLB meshes, custom GLSL particle shaders, GSAP scroll choreography, and responsive mobile layouts.",
    tools: ["Three.js", "GLSL", "GSAP", "Lenis", "Vite"],
  },
  {
    id: "ai-video-edits",
    label: "AI VIDEO EDITS",
    tag: "EDITING",
    cats: ["edit", "ai"],
    caption: "Modern short-form and promo video edits crafted with FFmpeg, Remotion, CapCut, and AI workflows.",
    mode: "shorts",
    meta: "Freelance & Creator Editing • Fiverr: og_radhey",
    problem: "Manual-only editing slows turnaround on short-form content, captions, pacing passes, and repetitive promo formats.",
    built: "Combined hands-on timeline editing with FFmpeg, Remotion, CapCut, and AI-assisted scripting/caption workflows for clean upload-ready deliveries.",
    tools: ["FFmpeg", "Remotion", "CapCut", "DaVinci Resolve", "Hindi Scripting"],
  },
];

/* -------------------- INIT VISUAL ENGINES -------------------- */
const ecg = initECGCanvas();
const subjectPhotoEl = document.getElementById("subject-photo");
const portrait = {
  setAlert(v) { subjectPhotoEl?.classList.toggle("is-alt", v); },
};
const previewMon = initPreviewMonitor();
initParcelScene();
const dossier3d = initDossier3D();
const finale3d = initFinale3D();

/* -------------------- 3D SCENE + 6 PINS -------------------- */
const incisionSection = document.getElementById("incision");
const brainNodesWrap = document.getElementById("brain-nodes");
const pinButtons = SKILL_NODES.map((n) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "brain-node-pin";
  b.textContent = String(n.id);
  b.setAttribute("aria-label", `Inspect ${n.title}`);
  b.setAttribute("data-cursor", `> PROBE [${n.id}]`);
  b.setAttribute("data-cursor-theme", "yellow");
  b.addEventListener("click", () => selectNode(n.id));
  brainNodesWrap?.appendChild(b);
  return { id: n.id, el: b };
});

let brainLoadPct = 0;
let brainReady = false;
let timerDone = false;
let loaderFinished = false;

const sceneApi = initMainScene(
  (coords) => {
    if (!incisionSection) return;
    const rect = incisionSection.getBoundingClientRect();
    coords.forEach((c) => {
      const p = pinButtons.find((item) => item.id === c.id);
      if (!p) return;
      p.el.style.left = `${c.x - rect.left}px`;
      p.el.style.top = `${c.y - rect.top}px`;
      p.el.style.opacity = c.z > 0.92 ? "0.62" : "1";
    });
  },
  (progress) => {
    brainLoadPct = Math.max(brainLoadPct, progress);
    if (progress >= 100) brainReady = true;
    maybeFinishLoader();
  }
);

/* -------------------- LENIS + GSAP SCROLLTRIGGER SYNC -------------------- */
const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false });
lenis.on("scroll", ScrollTrigger.update);

const tickerTrack = document.getElementById("ticker-track");
lenis.on("scroll", ({ velocity }) => {
  if (!tickerTrack) return;
  const skew = gsap.utils.clamp(-8, 8, velocity * 0.45);
  gsap.to(tickerTrack, { skewX: skew, duration: 0.25, overwrite: "auto" });
});

gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { duration: 1.25 });
  });
});

/* -------------------- SHUTTER PRELOADER + HERO CHOREOGRAPHY -------------------- */
const loader = document.getElementById("loader");
const loaderPct = document.getElementById("loader-pct");
const loaderTop = document.querySelector(".loader-top");
const loaderBottom = document.querySelector(".loader-bottom");
const loaderReadout = document.querySelector(".loader-readout");

gsap.set(".title-word", { yPercent: 118 });
gsap.set(".anim-hero", { y: 24, autoAlpha: 0 });

let pctObj = { v: 0 };

function maybeFinishLoader() {
  if (loaderFinished) return;
  const shown = Math.round(Math.max(pctObj.v * 0.65, brainLoadPct));
  if (loaderPct) loaderPct.textContent = String(Math.min(100, shown)).padStart(3, "0");
  if (!brainReady || !timerDone) return;
  loaderFinished = true;
  if (loaderPct) loaderPct.textContent = "100";
  const tl = gsap.timeline({
    onComplete: () => {
      loader?.classList.add("is-done");
      document.body.classList.remove("is-loading");
    },
  });
  tl.to(loaderReadout, { autoAlpha: 0, scale: 0.94, duration: 0.22, ease: "power2.in" })
    .to(loaderTop, { yPercent: -102, duration: 0.62, ease: "power4.inOut" }, "<0.05")
    .to(loaderBottom, { yPercent: 102, duration: 0.62, ease: "power4.inOut" }, "<")
    .to(".title-word", { yPercent: 0, duration: 0.85, stagger: 0.12, ease: "power4.out" }, "-=0.35")
    .to(".anim-hero", { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08, ease: "power3.out" }, "-=0.6")
    .to(sceneApi?.state || {}, { heroIntroScale: 1, duration: 0.9, ease: "power3.out" }, "-=0.8");
}

gsap.to(pctObj, {
  v: 100,
  duration: 0.72,
  ease: "power2.inOut",
  onUpdate: () => {
    const shown = Math.round(Math.max(pctObj.v * 0.65, brainLoadPct));
    if (loaderPct) loaderPct.textContent = String(Math.min(100, shown)).padStart(3, "0");
  },
  onComplete: () => {
    timerDone = true;
    maybeFinishLoader();
    setTimeout(() => { brainReady = true; maybeFinishLoader(); }, 5000);
  },
});

/* -------------------- SCROLL-DRIVEN PARALLAX -------------------- */
gsap.to("#outline-track", {
  xPercent: -26,
  ease: "none",
  scrollTrigger: { trigger: "#incision", start: "top bottom", end: "bottom top", scrub: 0.6 },
});

gsap.fromTo(
  "#harvest-bg",
  { yPercent: 16 },
  {
    yPercent: -12,
    ease: "none",
    scrollTrigger: { trigger: "#harvest", start: "top bottom", end: "bottom top", scrub: 0.8 },
  }
);

gsap.from(".harvest-title span", {
  yPercent: 40,
  autoAlpha: 0,
  stagger: 0.12,
  duration: 0.8,
  ease: "power3.out",
  scrollTrigger: { trigger: "#harvest", start: "top 72%", once: true },
});

/* -------------------- LIVE SCROLL PROGRESS BAR -------------------- */
gsap.to("#scroll-progress", {
  scaleX: 1,
  ease: "none",
  scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 0.15 },
});

/* -------------------- #DOSSIER 3D SCROLL & TILT CHOREOGRAPHY -------------------- */
gsap.to("#dossier-bg-track", {
  xPercent: -24,
  ease: "none",
  scrollTrigger: { trigger: "#dossier", start: "top bottom", end: "bottom top", scrub: 0.7 },
});

gsap.from(".d-word", {
  yPercent: 112,
  duration: 0.85,
  stagger: 0.12,
  ease: "power4.out",
  scrollTrigger: { trigger: "#dossier", start: "top 74%", once: true },
});

gsap.from(".dossier-reveal", {
  y: 22,
  autoAlpha: 0,
  stagger: 0.1,
  duration: 0.7,
  ease: "power3.out",
  scrollTrigger: { trigger: "#dossier", start: "top 76%", once: true },
});

gsap.fromTo(
  ".skill-chips span",
  { y: 24, rotationX: -52, transformPerspective: 800, autoAlpha: 0 },
  {
    y: 0,
    rotationX: 0,
    autoAlpha: 1,
    stagger: 0.04,
    duration: 0.55,
    ease: "back.out(1.4)",
    clearProps: "transform",
    scrollTrigger: { trigger: ".skill-chips", start: "top 88%", once: true },
  }
);

gsap.from(".dossier-exp", {
  x: -44,
  rotationY: 7,
  transformPerspective: 1100,
  autoAlpha: 0,
  duration: 0.8,
  ease: "power3.out",
  clearProps: "transform",
  scrollTrigger: { trigger: ".dossier-grid", start: "top 80%", once: true },
});

gsap.from(".dossier-ach", {
  x: 44,
  rotationY: -7,
  transformPerspective: 1100,
  autoAlpha: 0,
  duration: 0.8,
  ease: "power3.out",
  clearProps: "transform",
  scrollTrigger: { trigger: ".dossier-grid", start: "top 80%", once: true },
});

gsap.from(".dossier-panel .record-list li:not(.exp-rail)", {
  x: -16,
  autoAlpha: 0,
  stagger: 0.055,
  duration: 0.48,
  ease: "power2.out",
  scrollTrigger: { trigger: ".dossier-grid", start: "top 74%", once: true },
});

gsap.to("#exp-rail-fill", {
  scaleY: 1,
  ease: "none",
  scrollTrigger: { trigger: ".record-timeline", start: "top 78%", end: "bottom 55%", scrub: 0.45 },
});

gsap.fromTo(
  ".link-card",
  { y: 46, rotationX: -38, scale: 0.92, transformPerspective: 950, autoAlpha: 0 },
  {
    y: 0,
    rotationX: 0,
    scale: 1,
    autoAlpha: 1,
    stagger: 0.085,
    duration: 0.68,
    ease: "power3.out",
    clearProps: "transform",
    scrollTrigger: { trigger: ".links-grid", start: "top 90%", once: true },
  }
);

/* ==================== GRAND FINALE REAL 3D SCROLL OUTRO ==================== */
ScrollTrigger.create({
  trigger: "#finale",
  start: "top bottom",
  end: "bottom bottom",
  scrub: true,
  onUpdate: (self) => finale3d?.setProgress(self.progress),
});

gsap.fromTo(
  "#f-line-1",
  { xPercent: 38, skewX: -12, rotationZ: -3, autoAlpha: 0.1 },
  {
    xPercent: 0,
    skewX: 0,
    rotationZ: 0,
    autoAlpha: 1,
    ease: "none",
    scrollTrigger: { trigger: "#finale", start: "top bottom", end: "bottom bottom", scrub: 0.55 },
  }
);
gsap.fromTo(
  "#f-line-2",
  { scale: 0.36, rotationX: -58, transformPerspective: 900, autoAlpha: 0.1 },
  {
    scale: 1,
    rotationX: 0,
    autoAlpha: 1,
    ease: "none",
    scrollTrigger: { trigger: "#finale", start: "top bottom", end: "bottom bottom", scrub: 0.55 },
  }
);
gsap.fromTo(
  "#f-line-3",
  { xPercent: -38, skewX: 12, rotationZ: 3, autoAlpha: 0.1 },
  {
    xPercent: 0,
    skewX: 0,
    rotationZ: 0,
    autoAlpha: 1,
    ease: "none",
    scrollTrigger: { trigger: "#finale", start: "top bottom", end: "bottom bottom", scrub: 0.55 },
  }
);

/* Hide floating scroll cue once Finale enters */
const scrollCue = document.getElementById("scroll-cue");
ScrollTrigger.create({
  trigger: "#finale",
  start: "top 85%",
  onEnter: () => scrollCue?.classList.add("is-hidden"),
  onLeaveBack: () => scrollCue?.classList.remove("is-hidden"),
});

/* Smooth Lenis Back-to-Top hazard CTA */
["back-to-top-btn", "back-to-top-hazard"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", () => {
    playTone(540, 960, 0.2, "triangle", 0.04);
    lenis.scrollTo(0, { duration: 1.8 });
  });
});

/* Interactive 3D perspective tilt + cursor spotlight glare on desktop */
if (window.matchMedia("(pointer: fine) and (hover: hover)").matches) {
  document.querySelectorAll(".tilt-card, .link-card").forEach((card) => {
    const rxTo = gsap.quickTo(card, "rotationX", { duration: 0.35, ease: "power3.out" });
    const ryTo = gsap.quickTo(card, "rotationY", { duration: 0.35, ease: "power3.out" });
    const isLink = card.classList.contains("link-card");
    const maxDeg = isLink ? 9 : 4.5;

    gsap.set(card, { transformPerspective: 1000 });
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      rxTo((0.5 - py) * maxDeg * 2);
      ryTo((px - 0.5) * maxDeg * 2);
      card.style.setProperty("--gx", `${px * 100}%`);
      card.style.setProperty("--gy", `${py * 100}%`);
    });
    card.addEventListener("pointerleave", () => {
      rxTo(0);
      ryTo(0);
    });
  });
}

/* -------------------- LIVE CLOCK -------------------- */
const clockEl = document.getElementById("topbar-clock");
function updateClock() {
  if (!clockEl) return;
  const d = new Date();
  const p = (n) => String(n).padStart(2, "0");
  clockEl.textContent = `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} - ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}
updateClock();
setInterval(updateClock, 1000);

/* -------------------- WEB AUDIO SFX SYNTH -------------------- */
let audioCtx = null;
let soundOn = false;
function playTone(f0, f1, dur, type = "sine", peak = 0.04) {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), audioCtx.currentTime + dur);
    gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(peak, audioCtx.currentTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur + 0.02);
  } catch (_) {}
}

const soundToggle = document.getElementById("sound-toggle");
const soundLbl = document.getElementById("sound-toggle-label");
soundToggle?.addEventListener("click", () => {
  soundOn = !soundOn;
  soundToggle.classList.toggle("is-on", soundOn);
  soundToggle.setAttribute("aria-pressed", String(soundOn));
  if (soundLbl) soundLbl.textContent = soundOn ? "SOUND ON" : "ENABLE SOUND";
  if (soundOn) playTone(520, 920, 0.14, "triangle", 0.05);
});

/* -------------------- CUSTOM RETICLE CURSOR -------------------- */
const cursor = document.getElementById("cursor");
const cursorLabel = document.getElementById("cursor-label");
const cursorLabelText = document.getElementById("cursor-label-text");
if (window.matchMedia("(pointer: fine) and (hover: hover)").matches && cursor) {
  const xTo = gsap.quickTo(cursor, "x", { duration: 0.22, ease: "power3.out" });
  const yTo = gsap.quickTo(cursor, "y", { duration: 0.22, ease: "power3.out" });
  window.addEventListener("mousemove", (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
  });

  document.addEventListener("mouseover", (e) => {
    const el = e.target.closest("[data-cursor], a, button, label");
    if (!el) {
      cursor.classList.remove("is-hover", "is-pink", "on-brain");
      if (cursorLabel) cursorLabel.hidden = true;
      return;
    }
    const txt = el.getAttribute("data-cursor");
    const theme = el.getAttribute("data-cursor-theme");
    const mode = el.getAttribute("data-cursor-mode");
    cursor.classList.add("is-hover");
    cursor.classList.toggle("is-pink", theme === "pink");
    cursor.classList.toggle("on-brain", mode === "on-brain");
    if (txt && cursorLabel && cursorLabelText) {
      cursorLabelText.textContent = txt;
      cursorLabel.hidden = false;
    } else if (cursorLabel) {
      cursorLabel.hidden = true;
    }
  });
}

/* -------------------- CHROME STATUS SYNC -------------------- */
const crumbEl = document.getElementById("topbar-breadcrumb");
const railEl = document.getElementById("rail-text");
const railStatus = document.getElementById("rail-status");
const setStatus = (c, r, s) => {
  if (crumbEl) crumbEl.textContent = c;
  if (railEl) railEl.textContent = r;
  if (railStatus) railStatus.textContent = s;
};

["hero", "incision", "harvest", "dossier", "finale"].forEach((id) => {
  const el = document.getElementById(id);
  if (!el) return;
  ScrollTrigger.create({
    trigger: el,
    start: "top 55%",
    end: "bottom 55%",
    onEnter: () => syncChrome(id),
    onEnterBack: () => syncChrome(id),
  });
});

function syncChrome(id) {
  if (id === "hero") {
    setStatus("FILE 001-KD // CLASSIFIED // SHORTSSAATHI", "SPECIMEN 001-KD // AI WORKFLOW LAB - UNFOLDING", "LIVE");
  } else if (id === "incision") {
    const st = incisionSection?.getAttribute("data-stage");
    if (st === "active") setStatus("FILE 001-KD // NEURAL SCAN // ACTIVE", "PROCEDURE - PROBING //", "ACTIVE");
    else if (st === "done") setStatus("FILE 001-KD // DISSECTION COMPLETE // READY", "PROCEDURE - TERMINATED //", "REPORT");
    else setStatus("FILE 001-KD // DISSECTION // AWAITING", "PROCEDURE - INCISION //", "AWAITING");
  } else if (id === "harvest") {
    setStatus("FILE 001-KD // PROJECTS DOSSIER // OG_RADHEY", "REPORT - READY TO DELIVER //", "OPEN");
  } else if (id === "dossier") {
    setStatus("FILE 001-KD // EXPERIENCE & CREDENTIALS // KANNAUJ, UP", "PERSONNEL RECORD - VERIFIED //", "OPEN");
  } else {
    setStatus("FILE 001-KD // END OF FILE // READY TO SHIP", "SIGNAL LOCKED //", "TOP ↑");
  }
}

/* -------------------- EDIT & AI LAB INTERACTIONS -------------------- */
const brainHitbox = document.getElementById("brain-hitbox");
const slashOverlay = document.getElementById("slash-overlay");
const vitals = document.getElementById("vitals");
const vStatus = document.getElementById("vitals-status");
const vSync = document.getElementById("v-sync");
const vMode = document.getElementById("v-mode");
const vHr = document.getElementById("v-hr");
const vStamp = document.getElementById("vitals-stamp");
const subLines = document.getElementById("sub-lines");

const probeIndex = document.getElementById("probe-index");
const probeEndBtn = document.getElementById("probe-end-btn");
const probeCta = document.getElementById("probe-cta");
const probeReport = document.getElementById("probe-report");
const reportId = document.getElementById("report-id");
const reportTitle = document.getElementById("report-title");
const reportRegion = document.getElementById("report-region");
const reportFinding = document.getElementById("report-finding");
const reportOutput = document.getElementById("report-output");
const reportClose = document.getElementById("report-close");
const hazardTxt = document.getElementById("hazard-status-text");
const brainFiles = document.getElementById("brain-files");
const brainFilesGrid = document.getElementById("brain-files-grid");
const reopenBtn = document.getElementById("reopen-scan-btn");

// Build 6 specimen bag cards
SKILL_NODES.forEach((n) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "specimen-bag";
  b.setAttribute("data-cursor", `> OPEN ${n.code}`);
  b.setAttribute("data-cursor-theme", "pink");
  b.innerHTML = `<div class="specimen-bag-code">${n.code} // ${n.group}</div><div class="specimen-bag-title">${n.title}</div><div class="specimen-bag-desc">${n.output}</div>`;
  b.addEventListener("click", () => lenis.scrollTo("#harvest", { duration: 1.2 }));
  brainFilesGrid?.appendChild(b);
});

brainHitbox?.addEventListener("mouseenter", () => {
  sceneApi?.setHoverBrain(true);
  portrait?.setAlert(true);
  ecg?.setMode("spike");
  vitals?.classList.add("is-spiking");
  if (vSync) vSync.textContent = "ARMED";
  if (vHr) vHr.textContent = "PEAK";
  if (subLines) subLines.innerHTML = `<p>"Core armed."</p><p>"Click to open all 7 nodes."</p><p>"AI + Editing stack."</p>`;
  playTone(170, 290, 0.12, "sawtooth", 0.025);
});

brainHitbox?.addEventListener("mouseleave", () => {
  sceneApi?.setHoverBrain(false);
  portrait?.setAlert(false);
  if (incisionSection?.getAttribute("data-stage") === "standby") {
    ecg?.setMode("normal");
    vitals?.classList.remove("is-spiking");
    if (vSync) vSync.textContent = "LOCK";
    if (vHr) vHr.textContent = "LIVE";
  }
});

let typeTimer = null;
function typeInto(el, text) {
  if (!el) return;
  if (typeTimer) clearTimeout(typeTimer);
  el.textContent = "";
  let i = 0;
  const tick = () => {
    el.textContent = text.slice(0, i);
    i += 2;
    if (i <= text.length) typeTimer = setTimeout(tick, 11);
  };
  tick();
}

function selectNode(id) {
  const n = SKILL_NODES.find((item) => item.id === id);
  if (!n) return;
  sceneApi?.setActiveNode(id);
  playTone(460, 800, 0.12, "triangle", 0.04);
  pinButtons.forEach((p) => p.el.classList.toggle("is-active", p.id === id));
  document.querySelectorAll(".probe-item").forEach((el) => el.classList.toggle("is-active", Number(el.dataset.node) === id));
  if (probeCta) probeCta.hidden = true;
  if (probeReport) probeReport.hidden = false;
  gsap.fromTo(probeReport, { autoAlpha: 0, x: 24 }, { autoAlpha: 1, x: 0, duration: 0.35, ease: "power3.out", overwrite: "auto" });
  if (reportId) reportId.textContent = n.code;
  if (reportTitle) reportTitle.textContent = n.title;
  if (reportRegion) reportRegion.textContent = n.region;
  typeInto(reportFinding, n.finding);
  if (reportOutput) reportOutput.textContent = n.output;
}

document.querySelectorAll(".probe-item").forEach((el) => {
  el.addEventListener("click", () => selectNode(Number(el.dataset.node)));
});

reportClose?.addEventListener("click", () => {
  sceneApi?.setActiveNode(null);
  if (probeReport) probeReport.hidden = true;
  if (probeCta) probeCta.hidden = false;
  pinButtons.forEach((p) => p.el.classList.remove("is-active"));
  document.querySelectorAll(".probe-item").forEach((el) => el.classList.remove("is-active"));
});

brainHitbox?.addEventListener("click", () => {
  playTone(110, 960, 0.28, "sawtooth", 0.06);
  slashOverlay?.classList.remove("is-active");
  void slashOverlay?.offsetWidth;
  slashOverlay?.classList.add("is-active");

  gsap.fromTo("#main-content", { x: -8, y: 4 }, { x: 0, y: 0, duration: 0.34, ease: "elastic.out(1.2, 0.3)", clearProps: "transform" });

  setTimeout(() => {
    incisionSection?.setAttribute("data-stage", "active");
    sceneApi?.setStage("active");
    sceneApi?.setActiveNode(null);
    if (probeIndex) probeIndex.hidden = false;
    if (brainNodesWrap) brainNodesWrap.hidden = false;
    if (probeCta) probeCta.hidden = false;
    if (probeReport) probeReport.hidden = true;
    if (brainFiles) brainFiles.hidden = true;
    gsap.fromTo(probeIndex, { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, duration: 0.45, ease: "power3.out" });
    if (hazardTxt) hazardTxt.textContent = "ACTIVE SCAN — SELECT ANY PIN TO PROBE";
    syncChrome("incision");
  }, 190);
});

probeEndBtn?.addEventListener("click", () => {
  playTone(300, 72, 0.35, "sine", 0.05);
  incisionSection?.setAttribute("data-stage", "done");
  sceneApi?.setStage("done");
  sceneApi?.setActiveNode(null);
  if (probeIndex) probeIndex.hidden = true;
  if (brainNodesWrap) brainNodesWrap.hidden = true;
  if (probeReport) probeReport.hidden = true;
  if (probeCta) probeCta.hidden = true;
  if (brainFiles) brainFiles.hidden = false;
  gsap.from(".specimen-bag", { y: 22, autoAlpha: 0, stagger: 0.06, duration: 0.48, ease: "power3.out" });

  ecg?.setMode("terminated");
  vitals?.classList.remove("is-spiking");
  vitals?.classList.add("is-terminated");
  if (vStatus) vStatus.innerHTML = "SCAN<br />COMPLETE";
  if (vSync) vSync.textContent = "DONE";
  if (vMode) vMode.textContent = "END";
  if (vHr) vHr.textContent = "OFF";
  if (vStamp) vStamp.textContent = "SPECIMEN FILES RELEASED";
  if (hazardTxt) hazardTxt.textContent = "DISSECTION COMPLETE — SCROLL DOWN FOR WORK DOSSIER";
  syncChrome("incision");
});

reopenBtn?.addEventListener("click", () => {
  incisionSection?.setAttribute("data-stage", "standby");
  sceneApi?.setStage("standby");
  ecg?.setMode("normal");
  vitals?.classList.remove("is-terminated", "is-spiking");
  if (vStatus) vStatus.innerHTML = "CORE<br />STANDBY";
  if (vSync) vSync.textContent = "LOCK";
  if (vMode) vMode.textContent = "LAB";
  if (vHr) vHr.textContent = "LIVE";
  if (vStamp) vStamp.textContent = "SIGNAL SIM // LAB";
  if (brainFiles) brainFiles.hidden = true;
  if (hazardTxt) hazardTxt.textContent = "PROCEDURE STANDBY — CLICK CORE TO DISSECT";
  syncChrome("incision");
});

/* -------------------- HARVEST: FILTER & DEPLOYMENTS -------------------- */
const harvestFiling = document.getElementById("harvest-filing");
const filingBar = document.getElementById("filing-bar");
const harvestFormWrap = document.getElementById("harvest-form-wrap");
const harvestForm = document.getElementById("harvest-form");
const releaseBtn = document.getElementById("release-btn");
const harvestReport = document.getElementById("harvest-report");
const deployList = document.getElementById("deploy-list");
const deployCaption = document.getElementById("deploy-caption");
const previewBadge = document.getElementById("preview-badge");

const deployRepoLink = document.getElementById("deploy-repo-link");
const openCaseBtn = document.getElementById("open-case-btn");
let activeProject = DEPLOYMENTS[0];

function renderDeployments(cats) {
  if (!deployList) return;
  deployList.innerHTML = "";
  const list = cats?.length ? DEPLOYMENTS.filter((d) => d.cats.some((c) => cats.includes(c))) : DEPLOYMENTS;
  list.forEach((d, idx) => {
    const li = document.createElement("li");
    li.className = `deploy-item${d.url ? " is-redacted" : ""}${idx === 0 ? " is-active" : ""}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("data-cursor", d.url ? "> CASE + GITHUB" : "> OPEN CASE STUDY");
    btn.setAttribute("data-cursor-theme", "pink");
    btn.innerHTML = `<span>${d.label}</span><span class="deploy-tag">${d.tag}</span>`;
    const act = () => {
      activeProject = d;
      deployList.querySelectorAll(".deploy-item").forEach((el) => el.classList.remove("is-active"));
      li.classList.add("is-active");
      previewMon?.setItem(d);
      if (previewBadge) previewBadge.textContent = d.tag;
      if (deployCaption) deployCaption.textContent = d.caption;
      if (deployRepoLink) {
        if (d.url) {
          deployRepoLink.href = d.url;
          deployRepoLink.hidden = false;
        } else {
          deployRepoLink.hidden = true;
        }
      }
      playTone(620, 480, 0.06, "sine", 0.02);
    };
    btn.addEventListener("mouseenter", act);
    btn.addEventListener("focus", act);
    btn.addEventListener("click", () => {
      act();
      openCaseDrawer(d);
    });
    li.appendChild(btn);
    deployList.appendChild(li);
  });
  if (list[0]) {
    activeProject = list[0];
    previewMon?.setItem(list[0]);
    if (previewBadge) previewBadge.textContent = list[0].tag;
    if (deployCaption) deployCaption.textContent = list[0].caption;
    if (deployRepoLink) {
      if (list[0].url) {
        deployRepoLink.href = list[0].url;
        deployRepoLink.hidden = false;
      } else {
        deployRepoLink.hidden = true;
      }
    }
  }
}
renderDeployments(["ai", "auto", "edit", "web"]);

/* -------------------- PROJECT CASE-STUDY DRAWER -------------------- */
const caseDrawer = document.getElementById("case-drawer");
const drawerTag = document.getElementById("drawer-tag");
const drawerTitle = document.getElementById("drawer-title");
const drawerMeta = document.getElementById("drawer-meta");
const drawerProblem = document.getElementById("drawer-problem");
const drawerBuilt = document.getElementById("drawer-built");
const drawerTools = document.getElementById("drawer-tools");
const drawerRepoBtn = document.getElementById("drawer-repo-btn");

function openCaseDrawer(item = activeProject) {
  if (!caseDrawer || !item) return;
  if (drawerTag) drawerTag.textContent = item.tag;
  if (drawerTitle) drawerTitle.textContent = item.label;
  if (drawerMeta) drawerMeta.textContent = item.meta || "";
  if (drawerProblem) drawerProblem.textContent = item.problem || item.caption;
  if (drawerBuilt) drawerBuilt.textContent = item.built || "";
  if (drawerTools) {
    drawerTools.innerHTML = (item.tools || []).map((t) => `<span>${t}</span>`).join("");
  }
  if (drawerRepoBtn) {
    if (item.url) {
      drawerRepoBtn.href = item.url;
      drawerRepoBtn.hidden = false;
    } else {
      drawerRepoBtn.hidden = true;
    }
  }
  caseDrawer.hidden = false;
  lenis.stop();
  gsap.fromTo(".drawer-panel", { xPercent: 100 }, { xPercent: 0, duration: 0.42, ease: "power4.out" });
  playTone(420, 760, 0.14, "triangle", 0.035);
  document.getElementById("drawer-close")?.focus();
}

function closeCaseDrawer() {
  if (!caseDrawer || caseDrawer.hidden) return;
  gsap.to(".drawer-panel", {
    xPercent: 100,
    duration: 0.28,
    ease: "power3.in",
    onComplete: () => {
      caseDrawer.hidden = true;
      lenis.start();
    },
  });
}

openCaseBtn?.addEventListener("click", () => openCaseDrawer(activeProject));
document.getElementById("drawer-close")?.addEventListener("click", closeCaseDrawer);
document.getElementById("drawer-dismiss")?.addEventListener("click", closeCaseDrawer);
caseDrawer?.addEventListener("click", (e) => { if (e.target === caseDrawer) closeCaseDrawer(); });

/* -------------------- LIVE GLOBAL PALETTE SWITCHER -------------------- */
const palButtons = document.querySelectorAll("#palette-switch .pal-btn");
function selectGlobalPalette(id) {
  const pal = applyCssPalette(id);
  palButtons.forEach((b) => b.classList.toggle("is-active", b.dataset.pal === pal.id));
  sceneApi?.setPalette(pal.brain);
  dossier3d?.setPalette(pal.dossier);
  finale3d?.setPalette(pal.finale);
  playTone(540, 820, 0.1, "sine", 0.028);
}
palButtons.forEach((btn) => {
  btn.addEventListener("click", () => selectGlobalPalette(btn.dataset.pal));
});
// Apply saved palette once scenes finish initializing
setTimeout(() => {
  const saved = getSavedPaletteId();
  if (saved !== "cyber") selectGlobalPalette(saved);
}, 260);

harvestForm?.addEventListener("change", () => {
  const checked = harvestForm.querySelectorAll("input[name='fmt']:checked");
  if (releaseBtn) releaseBtn.disabled = checked.length === 0;
});

document.getElementById("open-filter-btn")?.addEventListener("click", () => {
  if (harvestReport) harvestReport.hidden = true;
  if (harvestFormWrap) harvestFormWrap.hidden = false;
  gsap.fromTo(".harvest-form", { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, ease: "power3.out" });
});

harvestForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const checked = Array.from(harvestForm.querySelectorAll("input[name='fmt']:checked")).map((i) => i.value);
  if (!checked.length) return;
  if (harvestFormWrap) harvestFormWrap.hidden = true;
  if (harvestFiling) harvestFiling.hidden = false;
  if (filingBar) filingBar.style.width = "0%";
  requestAnimationFrame(() => { if (filingBar) filingBar.style.width = "100%"; });
  playTone(260, 740, 0.22, "triangle", 0.04);
  setTimeout(() => {
    renderDeployments(checked);
    if (harvestFiling) harvestFiling.hidden = true;
    if (harvestReport) harvestReport.hidden = false;
  }, 680);
});

/* -------------------- FOOTER CREDITS & MODAL -------------------- */
const footerDefault = document.getElementById("footer-default");
const footerCredits = document.getElementById("footer-credits");
document.getElementById("open-credits")?.addEventListener("click", () => {
  if (footerDefault) footerDefault.hidden = true;
  if (footerCredits) footerCredits.hidden = false;
});
document.getElementById("close-credits")?.addEventListener("click", () => {
  if (footerCredits) footerCredits.hidden = true;
  if (footerDefault) footerDefault.hidden = false;
});

const modal = document.getElementById("contact-modal");
const modalToast = document.getElementById("modal-toast");
function openModal() {
  if (!modal) return;
  modal.hidden = false;
  lenis.stop();
  gsap.fromTo(".modal-card", { y: 20, scale: 0.96, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.32, ease: "power3.out" });
  document.getElementById("modal-close")?.focus();
}
function closeModal() {
  if (!modal) return;
  modal.hidden = true;
  lenis.start();
  if (modalToast) modalToast.textContent = "";
}
["open-contact-btn", "btn-hire", "footer-contact-btn"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", openModal);
});
document.getElementById("modal-close")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
/* -------------------- DUAL CV PICKER MODAL -------------------- */
const cvModal = document.getElementById("cv-modal");
function openCvModal() {
  if (!cvModal) return;
  cvModal.hidden = false;
  lenis.stop();
  gsap.fromTo("#cv-modal .modal-card", { y: 18, scale: 0.96, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.28, ease: "power3.out" });
  playTone(460, 760, 0.1, "triangle", 0.03);
}
function closeCvModal() {
  if (!cvModal) return;
  cvModal.hidden = true;
  lenis.start();
}
["hero-cv-btn", "footer-cv-btn"].forEach((id) => {
  document.getElementById(id)?.addEventListener("click", openCvModal);
});
document.getElementById("cv-modal-close")?.addEventListener("click", closeCvModal);
cvModal?.addEventListener("click", (e) => { if (e.target === cvModal) closeCvModal(); });

/* -------------------- INTERACTIVE CMD+K COMMAND PALETTE -------------------- */
const cmdkModal = document.getElementById("cmdk-modal");
const cmdkInput = document.getElementById("cmdk-input");
const cmdkList = document.getElementById("cmdk-list");

const COMMANDS = [
  { label: "Jump to Hero — Creative Engineer", group: "NAV", run: () => lenis.scrollTo("#hero", { duration: 1.1 }) },
  { label: "Jump to 3D Brain Dissection Lab", group: "NAV", run: () => lenis.scrollTo("#incision", { duration: 1.1 }) },
  { label: "Jump to Projects Dossier & 3D Parcel", group: "NAV", run: () => lenis.scrollTo("#harvest", { duration: 1.1 }) },
  { label: "Jump to Experience, Skills & Links", group: "NAV", run: () => lenis.scrollTo("#dossier", { duration: 1.1 }) },
  { label: "Jump to Grand Finale Warp Tunnel", group: "NAV", run: () => lenis.scrollTo("#finale", { duration: 1.2 }) },
  { label: "Open Standalone 360° 3D Brain Lab", group: "3D", run: () => { window.location.href = "./brain.html"; } },
  { label: "Download CV (Dual PDF Picker)", group: "CV", run: openCvModal },
  { label: "Switch Palette: CYBER (Lime / Magenta)", group: "THEME", run: () => selectGlobalPalette("cyber") },
  { label: "Switch Palette: NEURAL (Cyan / Violet)", group: "THEME", run: () => selectGlobalPalette("neural") },
  { label: "Switch Palette: MATRIX (Emerald / Lime)", group: "THEME", run: () => selectGlobalPalette("matrix") },
  { label: "Open LinkedIn Profile", group: "LINK", run: () => window.open("https://www.linkedin.com/in/krishna-dwivedi-926379410", "_blank", "noopener") },
  { label: "Open GitHub (krishna81277)", group: "LINK", run: () => window.open("https://github.com/krishna81277", "_blank", "noopener") },
  { label: "Open Instagram (@dwivedi_krishna89)", group: "LINK", run: () => window.open("https://www.instagram.com/dwivedi_krishna89", "_blank", "noopener") },
  { label: "Hire on Fiverr (og_radhey)", group: "LINK", run: () => window.open("https://www.fiverr.com/og_radhey", "_blank", "noopener") },
  { label: "Open Freelancer (krishna8960)", group: "LINK", run: () => window.open("https://www.freelancer.com/u/krishna8960", "_blank", "noopener") },
  { label: "Open Wellfound (krishna-dwivedi-12)", group: "LINK", run: () => window.open("https://wellfound.com/u/krishna-dwivedi-12", "_blank", "noopener") },
];

let cmdkFiltered = COMMANDS;
let cmdkIdx = 0;

function renderCmdk(query = "") {
  if (!cmdkList) return;
  const q = query.trim().toLowerCase();
  cmdkFiltered = q ? COMMANDS.filter((c) => `${c.label} ${c.group}`.toLowerCase().includes(q)) : COMMANDS;
  cmdkIdx = 0;
  cmdkList.innerHTML = "";
  cmdkFiltered.forEach((cmd, idx) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cmdk-item${idx === cmdkIdx ? " is-selected" : ""}`;
    btn.innerHTML = `<span>${cmd.label}</span><span class="cmdk-group">${cmd.group}</span>`;
    btn.addEventListener("mouseenter", () => {
      cmdkIdx = idx;
      cmdkList.querySelectorAll(".cmdk-item").forEach((el, i) => el.classList.toggle("is-selected", i === cmdkIdx));
    });
    btn.addEventListener("click", () => {
      closeCmdk();
      cmd.run();
    });
    li.appendChild(btn);
    cmdkList.appendChild(li);
  });
}

function openCmdk() {
  if (!cmdkModal) return;
  cmdkModal.hidden = false;
  lenis.stop();
  if (cmdkInput) { cmdkInput.value = ""; }
  renderCmdk("");
  setTimeout(() => cmdkInput?.focus(), 20);
  playTone(580, 900, 0.1, "sine", 0.025);
}

function closeCmdk() {
  if (!cmdkModal || cmdkModal.hidden) return;
  cmdkModal.hidden = true;
  lenis.start();
}

document.getElementById("cmdk-trigger")?.addEventListener("click", openCmdk);
document.getElementById("cmdk-close")?.addEventListener("click", closeCmdk);
cmdkModal?.addEventListener("click", (e) => { if (e.target === cmdkModal) closeCmdk(); });
cmdkInput?.addEventListener("input", () => renderCmdk(cmdkInput.value));
cmdkInput?.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    cmdkIdx = (cmdkIdx + 1) % Math.max(1, cmdkFiltered.length);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    cmdkIdx = (cmdkIdx - 1 + Math.max(1, cmdkFiltered.length)) % Math.max(1, cmdkFiltered.length);
  } else if (e.key === "Enter" && cmdkFiltered[cmdkIdx]) {
    e.preventDefault();
    const run = cmdkFiltered[cmdkIdx].run;
    closeCmdk();
    run();
    return;
  } else {
    return;
  }
  cmdkList?.querySelectorAll(".cmdk-item").forEach((el, i) => el.classList.toggle("is-selected", i === cmdkIdx));
});

/* -------------------- LIVE PUBLIC GITHUB REPOS FEED -------------------- */
const ghGrid = document.getElementById("gh-repos-grid");
async function loadLiveGitHubRepos() {
  if (!ghGrid) return;
  try {
    const res = await fetch("https://api.github.com/users/krishna81277/repos?sort=updated&per_page=6");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const repos = await res.json();
    if (!Array.isArray(repos) || !repos.length) throw new Error("Empty repos");
    ghGrid.innerHTML = "";
    repos.slice(0, 6).forEach((r) => {
      const a = document.createElement("a");
      a.className = "gh-card";
      a.href = r.html_url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("data-cursor", "> OPEN REPO");
      a.setAttribute("data-cursor-theme", "yellow");
      const name = document.createElement("span");
      name.className = "gh-name";
      name.textContent = r.name;
      const lang = document.createElement("span");
      lang.className = "gh-lang";
      lang.textContent = r.language || "REPO";
      const top = document.createElement("div");
      top.className = "gh-card-top";
      top.append(name, lang);
      const desc = document.createElement("p");
      desc.className = "gh-desc";
      desc.textContent = r.description || "Public repository on github.com/krishna81277";
      a.append(top, desc);
      ghGrid.appendChild(a);
    });
  } catch {
    ghGrid.innerHTML = `<a class="gh-card" href="https://github.com/krishna81277?tab=repositories" target="_blank" rel="noopener noreferrer"><div class="gh-card-top"><span class="gh-name">github.com/krishna81277</span><span class="gh-lang">LIVE ↗</span></div><p class="gh-desc">Open GitHub directly to browse public repositories (live feed pauses offline).</p></a>`;
  }
}
loadLiveGitHubRepos();

window.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdkModal && !cmdkModal.hidden) closeCmdk();
    else openCmdk();
    return;
  }
  if (e.key === "Escape") {
    if (cmdkModal && !cmdkModal.hidden) closeCmdk();
    else if (cvModal && !cvModal.hidden) closeCvModal();
    else if (caseDrawer && !caseDrawer.hidden) closeCaseDrawer();
    else if (modal && !modal.hidden) closeModal();
  }
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.getAttribute("data-copy") || "";
    if (val.startsWith("https://")) { window.open(val, "_blank", "noopener,noreferrer"); return; }
    try { await navigator.clipboard.writeText(val); if (modalToast) modalToast.textContent = "COPIED"; }
    catch { if (modalToast) modalToast.textContent = val; }
  });
});
