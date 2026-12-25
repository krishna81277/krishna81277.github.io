/* ============================================================================
   KRISHNA DWIVEDI — Grand Finale Real Three.js 3D Hyperspace Core & Warp Tunnel
   Matches the Hero's extreme WebGL energy at the bottom of the portfolio:
   - Rotating 3D wireframe TorusKnot + inner glowing octahedron core
   - 18 receding 3D neon warp-tunnel rings zooming toward camera on scroll
   - 1,000 additive glowing 3D warp particles reacting to mouse & scroll!
   ============================================================================ */

import * as THREE from "three";

export function initFinale3D() {
  const canvas = document.getElementById("finale-gl");
  const section = document.getElementById("finale");
  if (!canvas || !section) return null;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0907, 0.045);

  const camera = new THREE.PerspectiveCamera(48, 16 / 9, 0.1, 120);
  camera.position.set(0, 0, 12.5);

  /* ---------- Central Dramatic 3D Wireframe TorusKnot Core ---------- */
  const core = new THREE.Group();
  scene.add(core);

  const knotGeo = new THREE.TorusKnotGeometry(2.35, 0.56, 128, 18, 2, 3);
  const knotCore = new THREE.Mesh(
    knotGeo,
    new THREE.MeshBasicMaterial({ color: 0x0b0509, depthWrite: true, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 })
  );
  knotCore.scale.setScalar(0.96);
  knotCore.renderOrder = 1;
  core.add(knotCore);

  const knotWire = new THREE.LineSegments(
    new THREE.WireframeGeometry(knotGeo),
    new THREE.LineBasicMaterial({ color: 0xff006e, transparent: true, opacity: 0.72 })
  );
  knotWire.renderOrder = 2;
  core.add(knotWire);

  const innerCore = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.15, 1)),
    new THREE.LineBasicMaterial({ color: 0xb8ff00, transparent: true, opacity: 0.9 })
  );
  innerCore.renderOrder = 3;
  core.add(innerCore);

  /* ---------- 16 3D Perspective Warp Tunnel Rings ---------- */
  const tunnelGroup = new THREE.Group();
  scene.add(tunnelGroup);

  const rings = [];
  const ringColors = [0xb8ff00, 0xff006e, 0xf3cf00, 0x3b63ff];
  for (let i = 0; i < 16; i++) {
    const geo = new THREE.RingGeometry(4.8, 4.92, 6); // futuristic hex portal!
    const mat = new THREE.MeshBasicMaterial({
      color: ringColors[i % ringColors.length],
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.z = -i * 2.4 + 6;
    mesh.rotation.z = i * 0.22;
    tunnelGroup.add(mesh);
    rings.push({ mesh, mat, baseZ: mesh.position.z });
  }

  /* ---------- 1,000 Additive Hyperspace Warp Particles ---------- */
  const pCount = 1000;
  const pPos = new Float32Array(pCount * 3);
  const pCol = new Float32Array(pCount * 3);
  const pPalette = [new THREE.Color(0xb8ff00), new THREE.Color(0xff006e), new THREE.Color(0xf3cf00), new THREE.Color(0xf2ede4)];

  for (let i = 0; i < pCount; i++) {
    const r = 1.8 + Math.random() * 11;
    const a = Math.random() * Math.PI * 2;
    pPos[i * 3] = Math.cos(a) * r;
    pPos[i * 3 + 1] = Math.sin(a) * r;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 46 - 4;
    const c = pPalette[i % pPalette.length];
    pCol[i * 3] = c.r;
    pCol[i * 3 + 1] = c.g;
    pCol[i * 3 + 2] = c.b;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.095,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const stars = new THREE.Points(pGeo, pMat);
  scene.add(stars);

  const state = {
    scrollProgress: 0, // 0 entering -> 1 locked bottom
    mx: 0,
    my: 0,
    smx: 0,
    smy: 0,
    visible: false,
  };

  window.addEventListener("mousemove", (e) => {
    state.mx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    state.my = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
  });

  const io = new IntersectionObserver(
    (entries) => { state.visible = entries.some((e) => e.isIntersecting); },
    { rootMargin: "250px 0px" }
  );
  io.observe(section);

  function resize() {
    const w = Math.max(1, section.clientWidth);
    const h = Math.max(1, section.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  const clock = new THREE.Clock();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function tick() {
    requestAnimationFrame(tick);
    if (!state.visible) return;
    const t = reduced ? 0.6 : clock.getElapsedTime();
    state.smx += (state.mx - state.smx) * 0.07;
    state.smy += (state.my - state.smy) * 0.07;

    const p = THREE.MathUtils.clamp(state.scrollProgress, 0, 1);

    // Core expands dramatically and accelerates spin as you scroll into #finale!
    const targetScale = THREE.MathUtils.lerp(0.28, 1.18, p);
    core.scale.setScalar(targetScale);
    core.rotation.y = t * 0.45 + p * 3.4 + state.smx * 0.7;
    core.rotation.x = t * 0.28 + p * 1.4 + state.smy * 0.4;
    innerCore.rotation.z = -t * 0.9 - p * 4.0;
    innerCore.rotation.x = t * 0.6;

    knotWire.material.opacity = THREE.MathUtils.lerp(0.25, 0.78, p);
    innerCore.material.opacity = THREE.MathUtils.lerp(0.3, 0.95, p);

    // Receding hyperspace hex rings zoom continuously toward camera
    const speed = 2.6 + p * 5.2;
    for (let i = 0; i < rings.length; i++) {
      const r = rings[i];
      r.mesh.position.z = ((r.baseZ + t * speed + 30) % 38) - 28;
      r.mesh.rotation.z = i * 0.22 + t * 0.25 * (i % 2 === 0 ? 1 : -1) + p * 1.5;
      const distNorm = THREE.MathUtils.clamp((r.mesh.position.z + 28) / 36, 0, 1);
      r.mat.opacity = Math.sin(distNorm * Math.PI) * THREE.MathUtils.lerp(0.2, 0.62, p);
    }

    // Streaming warp stars
    stars.rotation.z = t * 0.08 + state.smx * 0.2;
    stars.position.z = ((t * 4.5) % 18) - 6;

    camera.position.x = state.smx * 1.25;
    camera.position.y = -state.smy * 0.85;
    camera.position.z = THREE.MathUtils.lerp(16.5, 11.2, p);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);

  return {
    setProgress(p) { state.scrollProgress = p; },
    setPalette(fp) {
      if (!fp) return;
      knotWire.material.color.setHex(fp.knot);
      innerCore.material.color.setHex(fp.core);
      rings.forEach((r, i) => r.mat.color.setHex(fp.rings[i % fp.rings.length]));
    },
  };
}
