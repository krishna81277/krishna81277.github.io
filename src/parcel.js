/* ============================================================================
   KRISHNA DWIVEDI — Three.js PBR Textured 3D Delivery Parcel Box
   Procedural corrugated kraft cardboard CanvasTexture + bumpMap + roughnessMap,
   yellow/black hazard tape, stencil stamp, barcode sticker & studio 3-point light.
   ============================================================================ */

import * as THREE from "three";

function makeCardboardTexture(variant = "side") {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  // Warm matte kraft cardboard base
  ctx.fillStyle = "#9c7a54";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle horizontal corrugated fluting ridges
  for (let y = 0; y < 512; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? "rgba(62, 44, 24, 0.14)" : "rgba(210, 178, 136, 0.09)";
    ctx.fillRect(0, y, 512, 3);
  }

  // Recycled paper fibers & organic flecks
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const w = 1 + Math.random() * 4;
    ctx.fillStyle = Math.random() > 0.5 ? "rgba(55,36,18,0.18)" : "rgba(225,196,158,0.14)";
    ctx.fillRect(x, y, w, 1);
  }

  // Soft edge crease vignette
  const g = ctx.createRadialGradient(256, 256, 120, 256, 256, 360);
  g.addColorStop(0, "rgba(0,0,0,0)");
  g.addColorStop(1, "rgba(32,20,10,0.42)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  if (variant === "top") {
    // Center flap seam shadow
    ctx.fillStyle = "rgba(30,20,10,0.65)";
    ctx.fillRect(0, 252, 512, 8);

    // Yellow hazard tape strip across seam
    ctx.fillStyle = "#f3cf00";
    ctx.fillRect(0, 214, 512, 84);
    ctx.fillStyle = "#0a0907";
    for (let x = -40; x < 560; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 214);
      ctx.lineTo(x + 22, 214);
      ctx.lineTo(x - 10, 298);
      ctx.lineTo(x - 32, 298);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = "#f3cf00";
    ctx.fillRect(104, 232, 304, 48);
    ctx.fillStyle = "#0a0907";
    ctx.font = "900 28px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("FRAGILE // EDIT LAB", 256, 266);
  }

  if (variant === "front") {
    // Vertical yellow packing tape
    ctx.fillStyle = "rgba(243, 207, 0, 0.9)";
    ctx.fillRect(228, 0, 56, 98);

    // Crisp shipping label sticker
    ctx.fillStyle = "#f2ede4";
    ctx.fillRect(46, 130, 420, 252);
    ctx.strokeStyle = "#0a0907";
    ctx.lineWidth = 4;
    ctx.strokeRect(46, 130, 420, 252);

    ctx.fillStyle = "#0a0907";
    ctx.fillRect(46, 130, 420, 48);
    ctx.fillStyle = "#b8ff00";
    ctx.font = "900 26px Inter, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("KD-001 // OG_RADHEY", 64, 163);

    ctx.fillStyle = "#0a0907";
    ctx.font = "900 22px Inter, sans-serif";
    ctx.fillText("KRISHNA DWIVEDI", 64, 216);
    ctx.font = "700 16px Inter, sans-serif";
    ctx.fillText("CSE-AI • MPEC KANPUR", 64, 244);
    ctx.fillText("KANNAUJ, UP // SHORTSSAATHI", 64, 270);

    // Pink stamp
    ctx.save();
    ctx.translate(382, 234);
    ctx.rotate(-0.18);
    ctx.strokeStyle = "#ff006e";
    ctx.lineWidth = 4;
    ctx.strokeRect(-54, -22, 108, 44);
    ctx.fillStyle = "#ff006e";
    ctx.font = "900 18px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("READY", 0, 7);
    ctx.restore();

    // Barcode lines
    let bx = 64;
    for (let i = 0; i < 48; i++) {
      const bw = [2, 4, 2, 6, 3, 5, 2, 7][i % 8];
      ctx.fillStyle = "#0a0907";
      ctx.fillRect(bx, 298, bw, 62);
      bx += bw + 4;
      if (bx > 440) break;
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBumpTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? "#666666" : "#9c9c9c";
    ctx.fillRect(0, y, 256, 2);
  }
  return new THREE.CanvasTexture(c);
}

export function initParcelScene() {
  const canvas = document.getElementById("parcel-gl-canvas");
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.1, 50);
  camera.position.set(0, 1.35, 4.9);
  camera.lookAt(0, 0, 0);

  // Studio 3-point lighting matching portfolio palette
  scene.add(new THREE.AmbientLight(0xf2ede4, 0.9));
  const key = new THREE.DirectionalLight(0xfff4df, 1.8);
  key.position.set(4, 6, 5);
  scene.add(key);

  const rimLime = new THREE.DirectionalLight(0xb8ff00, 0.85);
  rimLime.position.set(-5, 2, -3);
  scene.add(rimLime);

  const rimPink = new THREE.DirectionalLight(0xff006e, 0.65);
  rimPink.position.set(3, -3, -4);
  scene.add(rimPink);

  const bump = makeBumpTexture();
  const sideTex = makeCardboardTexture("side");
  const topTex = makeCardboardTexture("top");
  const frontTex = makeCardboardTexture("front");

  const mkMat = (map) => new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 0.03, roughness: 0.86, metalness: 0.04 });

  const boxGeo = new THREE.BoxGeometry(2.35, 1.48, 1.78);
  const materials = [
    mkMat(sideTex),  // +x
    mkMat(sideTex),  // -x
    mkMat(topTex),   // +y
    mkMat(sideTex),  // -y
    mkMat(frontTex), // +z
    mkMat(sideTex),  // -z
  ];

  const box = new THREE.Mesh(boxGeo, materials);
  scene.add(box);

  // Crisp outer wireframe bounding edge
  const edgeGeo = new THREE.EdgesGeometry(boxGeo);
  const edgeMat = new THREE.LineBasicMaterial({ color: 0xf3cf00, transparent: true, opacity: 0.35 });
  box.add(new THREE.LineSegments(edgeGeo, edgeMat));

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clock = new THREE.Clock();

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const w = Math.max(120, parent.clientWidth);
    const h = Math.max(100, parent.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  function render() {
    const t = reduced ? 0.45 : clock.getElapsedTime();
    box.rotation.y = t * 0.48 + 0.4;
    box.rotation.x = Math.sin(t * 0.65) * 0.1;
    box.position.y = Math.sin(t * 1.1) * 0.06;
    renderer.render(scene, camera);
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
}
