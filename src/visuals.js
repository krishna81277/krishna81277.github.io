/* ============================================================================
   KRISHNA DWIVEDI — Studio Canvas Visuals & Motion-Graphics Monitor
   1. Live P-Q-R-S-T ECG Oscilloscope with glowing trail head
   2. Editorial Halftone Subject Avatar (KD-001 photo slot)
   3. High-FPS Motion-Graphics Preview Monitor with chromatic switch flash
   ============================================================================ */

/* -------------------- 1. LIVE P-Q-R-S-T ECG CANVAS -------------------- */
export function initECGCanvas() {
  const canvas = document.getElementById("ecg-canvas");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");

  const state = { mode: "normal" }; // normal | spike | terminated
  let headX = 0;
  let lastY = 38;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ecgSample(phase) {
    // Realistic cardiac P-Q-R-S-T curve
    if (state.mode === "terminated") return 38;
    const p = phase % 1;
    if (p < 0.12) return 38 - Math.sin((p / 0.12) * Math.PI) * 5;
    if (p >= 0.2 && p < 0.23) return 38 + ((p - 0.2) / 0.03) * 8;
    if (p >= 0.23 && p < 0.27) return 46 - ((p - 0.23) / 0.04) * 38;
    if (p >= 0.27 && p < 0.31) return 8 + ((p - 0.27) / 0.04) * 52;
    if (p >= 0.31 && p < 0.35) return 60 - ((p - 0.31) / 0.04) * 22;
    if (p >= 0.5 && p < 0.66) return 38 - Math.sin(((p - 0.5) / 0.16) * Math.PI) * 9;
    return 38;
  }

  let t = 0;
  function draw() {
    const w = canvas.width, h = canvas.height;
    // Gentle phosphor fade veil so the full P-Q-R-S-T wave reads across the monitor
    ctx.fillStyle = "rgba(18, 16, 14, 0.038)";
    ctx.fillRect(0, 0, w, h);

    const speed = state.mode === "spike" ? 3.2 : state.mode === "terminated" ? 1.8 : 1.7;
    const freq = state.mode === "spike" ? 0.038 : 0.022;

    const nx = (headX + speed) % w;
    t += speed;
    const ny = Math.max(4, Math.min(h - 4, ecgSample(t * freq)));

    const stroke = state.mode === "terminated" ? "#ff1a1a" : state.mode === "spike" ? "#f3cf00" : "#ff006e";
    if (state.mode === "terminated") {
      ctx.strokeStyle = "#ff1a1a";
      ctx.lineWidth = 2.6;
      ctx.shadowColor = "#ff1a1a";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.moveTo(0, 38);
      ctx.lineTo(w, 38);
      ctx.stroke();
      ctx.shadowBlur = 0;
    } else if (nx > headX) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = stroke;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(headX, lastY);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }

    // Glowing head dot
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(nx, ny, 2.8, 0, Math.PI * 2);
    ctx.fill();

    headX = nx;
    lastY = ny;
    if (!reduced) requestAnimationFrame(draw);
  }
  draw();

  return {
    setMode(m) { state.mode = m; },
  };
}

/* -------------------- 2. EDITORIAL HALFTONE AVATAR -------------------- */
export function initPortraitCanvas() {
  const canvas = document.getElementById("portrait-canvas");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  const state = { alert: false };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function draw(now) {
    const t = reduced ? 0 : now * 0.001;
    const w = canvas.width, h = canvas.height;

    // Dramatic dark studio backdrop
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, state.alert ? "#2a0618" : "#0e1538");
    bg.addColorStop(0.55, "#110f0d");
    bg.addColorStop(1, "#0a0907");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle halftone matrix
    for (let y = 10; y < h; y += 10) {
      for (let x = 10; x < w; x += 10) {
        const dx = (x - w * 0.5) / (w * 0.44);
        const dy = (y - h * 0.43) / (h * 0.36);
        const headMask = Math.exp(-(dx * dx * 2.1 + dy * dy * 1.45));
        const r = Math.max(0.5, headMask * 3.2);
        ctx.fillStyle = state.alert ? "rgba(255,0,110,0.42)" : "rgba(184,255,0,0.22)";
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Crisp rim-lit geometric creator silhouette
    ctx.save();
    ctx.strokeStyle = state.alert ? "#ff006e" : "#b8ff00";
    ctx.lineWidth = 2.2;
    ctx.fillStyle = "rgba(10, 9, 7, 0.72)";

    // Shoulders
    ctx.beginPath();
    ctx.moveTo(32, h);
    ctx.quadraticCurveTo(42, 206, 120, 198);
    ctx.quadraticCurveTo(198, 206, 208, h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.ellipse(120, 118, 48, 58, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Glasses / visor band
    ctx.strokeStyle = state.alert ? "#f3cf00" : "#f2ede4";
    ctx.lineWidth = 2.4;
    ctx.strokeRect(84, 104, 30, 16);
    ctx.strokeRect(126, 104, 30, 16);
    ctx.beginPath(); ctx.moveTo(114, 112); ctx.lineTo(126, 112); ctx.stroke();

    // Magenta rim arc
    ctx.strokeStyle = "#ff006e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(120, 118, 50, -0.7, 0.85);
    ctx.stroke();
    ctx.restore();

    // Animated laser scan bar
    const scanY = (t * 68) % h;
    const sg = ctx.createLinearGradient(0, scanY - 14, 0, scanY + 14);
    sg.addColorStop(0, "rgba(184,255,0,0)");
    sg.addColorStop(0.5, state.alert ? "rgba(255,0,110,0.45)" : "rgba(184,255,0,0.32)");
    sg.addColorStop(1, "rgba(184,255,0,0)");
    ctx.fillStyle = sg;
    ctx.fillRect(0, scanY - 14, w, 28);

    // Bottom dossier label
    ctx.fillStyle = "rgba(10, 9, 7, 0.82)";
    ctx.fillRect(0, h - 54, w, 54);
    ctx.fillStyle = "#f2ede4";
    ctx.font = "900 18px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("KD-001", w / 2, h - 28);
    ctx.fillStyle = state.alert ? "#ff006e" : "#b8ff00";
    ctx.font = "700 10px Inter, sans-serif";
    ctx.fillText("CREATOR DOSSIER", w / 2, h - 12);

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  return {
    setAlert(v) { state.alert = v; },
  };
}

/* -------------------- 3. MOTION-GRAPHICS PREVIEW MONITOR -------------------- */
export function initPreviewMonitor() {
  const canvas = document.getElementById("preview-canvas");
  if (!canvas) return null;
  const ctx = canvas.getContext("2d");

  let active = { label: "SHORTSSAATHI", tag: "PRODUCT", mode: "grid" };
  let switchFlash = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function draw(now) {
    const t = reduced ? 0.8 : now * 0.001;
    const w = canvas.width, h = canvas.height;

    ctx.fillStyle = "#0e0d0b";
    ctx.fillRect(0, 0, w, h);

    // Fine motion grid
    ctx.strokeStyle = "rgba(184,255,0,0.065)";
    ctx.lineWidth = 1;
    const step = 30;
    const drift = (t * 16) % step;
    for (let x = 0; x < w; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = -step; y < h + step; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y + drift); ctx.lineTo(w, y + drift); ctx.stroke();
    }

    const m = active.mode;

    if (m === "shorts") {
      // Dynamic vertical kinetic reel bars + rotating focal reticle
      for (let i = 0; i < 14; i++) {
        const bw = 15;
        const x = 32 + i * 22;
        const amp = 75 + Math.abs(Math.sin(t * 4.2 + i * 0.52)) * 210;
        ctx.fillStyle = i % 4 === 0 ? "#ff006e" : i % 3 === 0 ? "#f3cf00" : "#b8ff00";
        ctx.fillRect(x, h * 0.48 - amp * 0.5, bw, amp);
      }
      ctx.save();
      ctx.translate(w / 2, h * 0.48);
      ctx.rotate(t * 0.9);
      ctx.strokeStyle = "#f2ede4";
      ctx.lineWidth = 2;
      ctx.strokeRect(-64, -64, 128, 128);
      ctx.restore();
    } else if (m === "pulse") {
      // Beat-sync shockwave rings + flash center
      for (let i = 0; i < 6; i++) {
        const r = ((t * 72 + i * 32) % 190) + 14;
        const a = Math.max(0, 1 - r / 205);
        ctx.strokeStyle = i % 2 === 0 ? `rgba(255,0,110,${a})` : `rgba(184,255,0,${a})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(w / 2, h * 0.46, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = "#f3cf00";
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.46, 12 + Math.abs(Math.sin(t * 6)) * 10, 0, Math.PI * 2);
      ctx.fill();
    } else if (m === "type") {
      // Brutalist kinetic typography poster
      const words = ["HOOK", "CUT", "BEAT", "GRADE"];
      ctx.textAlign = "center";
      words.forEach((word, i) => {
        const isHit = Math.floor(t * 1.6) % 4 === i;
        const slide = Math.sin(t * 3.1 + i * 1.05) * 24;
        ctx.font = "900 italic 60px Inter, sans-serif";
        if (isHit) {
          ctx.fillStyle = "rgba(255,0,110,0.6)";
          ctx.fillText(word, w / 2 + slide - 4, 134 + i * 68);
          ctx.fillStyle = "#b8ff00";
        } else {
          ctx.fillStyle = "#f2ede4";
        }
        ctx.fillText(word, w / 2 + slide, 134 + i * 68);
      });
    } else if (m === "timeline") {
      // Multi-track NLE perspective edit blocks + playhead
      const palette = ["#ff006e", "#b8ff00", "#f3cf00", "#2946ea", "#ff5500"];
      for (let r = 0; r < 5; r++) {
        const y = 104 + r * 44;
        ctx.fillStyle = "rgba(255,255,255,0.06)";
        ctx.fillRect(24, y, w - 48, 28);
        for (let c = 0; c < 3; c++) {
          const x = 28 + c * 102 + ((r * 23) % 28);
          ctx.fillStyle = palette[r];
          ctx.fillRect(x, y + 4, 76, 20);
        }
      }
      const px = 24 + ((t * 78) % (w - 48));
      ctx.strokeStyle = "#f2ede4";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(px, 84); ctx.lineTo(px, 344); ctx.stroke();
    } else if (m === "wave") {
      // Dual oscilloscope color/sound grade display
      const drawCurve = (color, freq, amp, phase, lw) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = lw;
        ctx.shadowColor = color;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        for (let x = 18; x < w - 18; x += 3) {
          const env = Math.sin((x / w) * Math.PI);
          const y = h * 0.45 + Math.sin(x * freq + t * phase) * amp * env;
          if (x === 18) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      };
      drawCurve("#b8ff00", 0.048, 72, 4.4, 2.8);
      drawCurve("#ff006e", 0.072, 48, -3.6, 2.2);
      drawCurve("#f3cf00", 0.028, 96, 2.2, 1.5);
    } else if (m === "grid") {
      // Neural AI mesh nodes
      const pts = [];
      for (let i = 0; i < 15; i++) {
        pts.push({
          x: 56 + (i % 3) * 124 + Math.sin(t * 1.3 + i) * 20,
          y: 96 + Math.floor(i / 3) * 58 + Math.cos(t * 1.1 + i) * 14,
        });
      }
      ctx.strokeStyle = "rgba(184,255,0,0.46)";
      ctx.lineWidth = 1.25;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) < 138) {
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
      }
      pts.forEach((p, i) => {
        ctx.fillStyle = i % 3 === 0 ? "#ff006e" : i % 2 === 0 ? "#b8ff00" : "#f3cf00";
        ctx.beginPath(); ctx.arc(p.x, p.y, 5.5, 0, Math.PI * 2); ctx.fill();
      });
    } else {
      // Open slot radar sweep
      const a = t * 2.4;
      [112, 74, 36].forEach((r) => {
        ctx.strokeStyle = "rgba(184,255,0,0.75)";
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(w / 2, h * 0.45, r, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.strokeStyle = "#f3cf00";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(w / 2, h * 0.45);
      ctx.lineTo(w / 2 + Math.cos(a) * 112, h * 0.45 + Math.sin(a) * 112);
      ctx.stroke();
    }

    // Cinema viewfinder brackets + live REC timecode
    ctx.strokeStyle = "rgba(242,237,228,0.5)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(18, 36); ctx.lineTo(18, 18); ctx.lineTo(36, 18);
    ctx.moveTo(w - 18, h - 102); ctx.lineTo(w - 18, h - 84); ctx.lineTo(w - 36, h - 84);
    ctx.stroke();

    ctx.fillStyle = "#ff1a1a";
    ctx.beginPath(); ctx.arc(34, 36, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f2ede4";
    ctx.font = "900 12px Inter, sans-serif";
    ctx.textAlign = "left";
    const secs = Math.floor(t) % 60;
    const frames = Math.floor((t * 24) % 24);
    ctx.fillText(`REC 00:00:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`, 46, 40);

    // Chromatic glitch burst on switch
    if (switchFlash > 0.01) {
      ctx.fillStyle = `rgba(255,0,110,${switchFlash * 0.35})`;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = `rgba(184,255,0,${switchFlash * 0.45})`;
      ctx.fillRect(0, Math.random() * h, w, 14);
      switchFlash *= 0.86;
    }

    // Bottom monitor slate
    ctx.fillStyle = "rgba(10, 9, 7, 0.9)";
    ctx.fillRect(0, h - 76, w, 76);
    ctx.fillStyle = "#f3cf00";
    ctx.font = "900 11px Inter, sans-serif";
    ctx.fillText("SHORTSSAATHI // FORMAT MONITOR", 18, h - 48);
    ctx.fillStyle = "#f2ede4";
    ctx.font = "900 16px Inter, sans-serif";
    ctx.fillText((active.label || "PREVIEW").slice(0, 26), 18, h - 22);

    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  return {
    setItem(item) {
      active = item;
      switchFlash = 1;
    },
  };
}
