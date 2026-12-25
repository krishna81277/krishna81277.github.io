/* ============================================================================
   KRISHNA DWIVEDI — Dossier Section Ambient 3D WebGL Field
   Lightweight Three.js scene behind #dossier:
   - Rotating nested wireframe cyber-polyhedron + orbital rings
   - 3D floating neural particle constellation
   - Perspective cyber grid floor tilting dynamically with scroll & mouse!
   ============================================================================ */

import * as THREE from "three";

export function initDossier3D() {
  const canvas = document.getElementById("dossier-gl");
  if (!canvas) return null;

  const section = document.getElementById("dossier");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.1, 80);
  camera.position.set(0, 0.4, 9.2);

  // Nested 3D rotating cyber-core geometry
  const coreGroup = new THREE.Group();
  coreGroup.position.set(2.4, 0.5, -1.5);
  scene.add(coreGroup);

  const outerGeo = new THREE.IcosahedronGeometry(2.6, 1);
  const outerWire = new THREE.LineSegments(
    new THREE.WireframeGeometry(outerGeo),
    new THREE.LineBasicMaterial({ color: 0xff006e, transparent: true, opacity: 0.36 })
  );
  coreGroup.add(outerWire);

  const innerGeo = new THREE.OctahedronGeometry(1.45, 0);
  const innerWire = new THREE.LineSegments(
    new THREE.WireframeGeometry(innerGeo),
    new THREE.LineBasicMaterial({ color: 0xb8ff00, transparent: true, opacity: 0.5 })
  );
  coreGroup.add(innerWire);

  const ringGeo = new THREE.TorusGeometry(3.35, 0.015, 8, 96);
  const ring1 = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0xf3cf00, transparent: true, opacity: 0.26 }));
  ring1.rotation.x = Math.PI * 0.38;
  coreGroup.add(ring1);

  const ring2 = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: 0x2649ea, transparent: true, opacity: 0.28 }));
  ring2.rotation.y = Math.PI * 0.44;
  ring2.scale.setScalar(0.84);
  coreGroup.add(ring2);

  // Perspective cyber grid floor
  const grid = new THREE.GridHelper(32, 26, 0xb8ff00, 0x1a2038);
  grid.position.set(0, -3.9, -2.5);
  grid.material.transparent = true;
  grid.material.opacity = 0.24;
  scene.add(grid);

  // 3D Floating Synaptic Particle Field
  const pCount = 460;
  const pPos = new Float32Array(pCount * 3);
  const pCol = new Float32Array(pCount * 3);
  const palette = [new THREE.Color(0xb8ff00), new THREE.Color(0xff006e), new THREE.Color(0xf3cf00), new THREE.Color(0xf2ede4)];

  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 18;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 11;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
    const c = palette[i % palette.length];
    pCol[i * 3] = c.r;
    pCol[i * 3 + 1] = c.g;
    pCol[i * 3 + 2] = c.b;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
  const pMat = new THREE.PointsMaterial({
    size: 0.055,
    vertexColors: true,
    transparent: true,
    opacity: 0.62,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const stars = new THREE.Points(pGeo, pMat);
  scene.add(stars);

  let mx = 0, my = 0, smx = 0, smy = 0;
  let visible = false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  window.addEventListener("mousemove", (e) => {
    mx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    my = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
  });

  if (section) {
    const io = new IntersectionObserver(
      (entries) => { visible = entries.some((e) => e.isIntersecting); },
      { rootMargin: "200px 0px" }
    );
    io.observe(section);
  } else {
    visible = true;
  }

  function resize() {
    if (!section) return;
    const w = Math.max(1, section.clientWidth);
    const h = Math.max(1, section.clientHeight);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener("resize", resize);

  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    const t = reduced ? 0.5 : clock.getElapsedTime();
    smx += (mx - smx) * 0.06;
    smy += (my - smy) * 0.06;

    coreGroup.rotation.y = t * 0.16 + smx * 0.45;
    coreGroup.rotation.x = Math.sin(t * 0.25) * 0.15 + smy * 0.25;
    innerWire.rotation.z = -t * 0.32;
    ring1.rotation.z = t * 0.22;
    ring2.rotation.x = -t * 0.18;

    stars.rotation.y = t * 0.03 + smx * 0.12;
    stars.rotation.x = smy * 0.08;

    grid.position.z = ((t * 0.55) % 1.2) - 2.5;
    camera.position.x = smx * 0.6;
    camera.position.y = 0.4 - smy * 0.35;
    camera.lookAt(0, 0, -1);

    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);

  return {
    setPalette(dp) {
      if (!dp) return;
      outerWire.material.color.setHex(dp.outer);
      innerWire.material.color.setHex(dp.inner);
      ring1.material.color.setHex(dp.ring1);
      ring2.material.color.setHex(dp.ring2);
    },
  };
}
