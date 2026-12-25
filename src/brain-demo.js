/* ============================================================================
   REAL 3D HUMAN BRAIN — Three.js + GLTFLoader + Draco + Custom GLSL Particles
   Asset: /models/brain.glb (Z-Anatomy / itayinbarr/brainproject — CC BY-SA 4.0)
   Features:
   - Crisp color-coded anatomical wireframe (Cerebrum / Cerebellum / Brainstem)
   - Solid obsidian occlusion core for true volumetric depth (zero spaghetti!)
   - Thousands of glowing surface particles with traveling neural synaptic wave
   - Ambient floating neural dust halo
   - Dual silky interaction: Mouse-follow parallax + OrbitControls drag & zoom
   ============================================================================ */

import "@fontsource/inter/400.css";
import "@fontsource/inter/700.css";
import "@fontsource/inter/900.css";
import "@fontsource/inter/900-italic.css";

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

/* -------------------- PALETTES -------------------- */
const PALETTES = [
  {
    name: "Cyber",
    cerebrum: 0xff006e,
    cerebellum: 0xff5a00,
    stem: 0xf2ede4,
    inner: 0xb8ff00,
    pulse: 0xffe033,
    core: 0x0b0509,
    glow: 0xff006e,
  },
  {
    name: "Neural",
    cerebrum: 0x00e5ff,
    cerebellum: 0x7b61ff,
    stem: 0xb8ff00,
    inner: 0xff00aa,
    pulse: 0xffffff,
    core: 0x040914,
    glow: 0x00e5ff,
  },
  {
    name: "Matrix",
    cerebrum: 0xb8ff00,
    cerebellum: 0x00ffa3,
    stem: 0xf2ede4,
    inner: 0xf3cf00,
    pulse: 0xffffff,
    core: 0x060b04,
    glow: 0xb8ff00,
  },
];

let paletteIdx = 0;

/* -------------------- CLASSIFY ANATOMICAL REGION -------------------- */
function classifyRegion(name = "") {
  const n = name.toLowerCase();
  if (n.includes("cerebell") || n.includes("floccul") || n.includes("vermis")) return "cerebellum";
  if (
    n.includes("stem") ||
    n.includes("pons") ||
    n.includes("medulla") ||
    n.includes("midbrain") ||
    n.includes("spinal") ||
    n.includes("pyram")
  ) {
    return "stem";
  }
  if (
    n.includes("cortex") ||
    n.includes("cerebr") ||
    n.includes("frontal") ||
    n.includes("parietal") ||
    n.includes("temporal") ||
    n.includes("occipital") ||
    n.includes("lobe") ||
    n.includes("gyr") ||
    n.includes("insula") ||
    n.includes("cingul") ||
    n.includes("hemisphere")
  ) {
    return "cerebrum";
  }
  return "inner";
}

/* -------------------- SCENE & RENDERER -------------------- */
const canvas = document.getElementById("brain-canvas");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0907);
scene.fog = new THREE.FogExp2(0x0a0907, 0.09);

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.05, 100);
const DEFAULT_CAM_POS = new THREE.Vector3(0, 0.25, 4.35);
camera.position.copy(DEFAULT_CAM_POS);

/* -------------------- ORBIT CONTROLS -------------------- */
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.055;
controls.enablePan = false;
controls.minDistance = 1.85;
controls.maxDistance = 8.5;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.85;

/* -------------------- SUBTLE AMBIENT NEURAL BACKGLOW -------------------- */
function makeGlowSprite(hexColor) {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 128);
  const col = new THREE.Color(hexColor);
  g.addColorStop(0, `rgba(${Math.round(col.r * 255)}, ${Math.round(col.g * 255)}, ${Math.round(col.b * 255)}, 0.28)`);
  g.addColorStop(0.45, `rgba(${Math.round(col.r * 255)}, ${Math.round(col.g * 255)}, ${Math.round(col.b * 255)}, 0.08)`);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

const backGlow = new THREE.Sprite(
  new THREE.SpriteMaterial({
    map: makeGlowSprite(PALETTES[0].glow),
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
  })
);
backGlow.scale.set(5.4, 4.4, 1);
scene.add(backGlow);

/* -------------------- GROUP HIERARCHY -------------------- */
const brainPivot = new THREE.Group(); // smooth mouse parallax target
const brainRoot = new THREE.Group();  // normalized real GLB container
brainPivot.add(brainRoot);
scene.add(brainPivot);

const wireGroups = [];   // { mat, region }
const coreGroups = [];   // { mat }
let particleSystem = null;
let particleMat = null;
let dustSystem = null;
let totalTriangles = 0;
let totalParticles = 0;

/* -------------------- PARTICLE SHADER (SYNAPTIC WAVE!) -------------------- */
function buildParticleMaterial(palette) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulseOn: { value: 1.0 },
      uPulseColor: { value: new THREE.Color(palette.pulse) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSeed;
      attribute float aSize;
      uniform float uTime;
      uniform float uPulseOn;
      uniform vec3 uPulseColor;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec3 p = position;

        // Traveling synaptic energy wave sweeping front-to-back & upward
        float wave1 = sin(p.x * 2.8 + p.z * 2.4 - uTime * 2.6);
        float wave2 = sin(p.y * 4.2 - p.x * 2.1 + uTime * 1.9 + aSeed * 6.2831);
        float spark = smoothstep(0.76, 1.0, wave1) * 0.7 + smoothstep(0.84, 1.0, wave2) * 0.55;
        spark *= uPulseOn;

        // Subtle organic breathing micro-lift
        p += normalize(p + vec3(0.0001)) * (spark * 0.018 + sin(uTime * 1.4 + aSeed * 12.0) * 0.004);

        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float sz = aSize * (1.0 + spark * 0.95);
        gl_PointSize = clamp(sz * uPixelRatio * (11.5 / max(1.2, -mvPosition.z)), 1.2, 9.5);

        vColor = mix(aColor, uPulseColor, clamp(spark * 0.72, 0.0, 0.78));
        vAlpha = clamp(0.5 + spark * 0.42, 0.38, 0.92);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        // Soft glowing circular bokeh core without white blowout
        float core = smoothstep(0.5, 0.08, d);
        float hot = smoothstep(0.22, 0.0, d) * 0.32;
        gl_FragColor = vec4(vColor + hot, core * vAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

/* -------------------- LOAD REAL ANATOMICAL BRAIN GLB -------------------- */
const loaderEl = document.getElementById("loader");
const loaderPct = document.getElementById("loader-pct");
const statPts = document.getElementById("stat-pts");
const statTris = document.getElementById("stat-tris");

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath("./draco/");

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

const particlePositions = [];
const particleRegions = [];
const particleSeeds = [];
const particleSizes = [];

gltfLoader.load(
  "./models/brain.glb",
  (gltf) => {
    const raw = gltf.scene;
    const palette = PALETTES[paletteIdx];

    // Keep the crisp iconic brain anatomy (skip long dangling cranial/peripheral nerves & vessels)
    const SKIP_RE = /(nerve|plexus|ganglion|arter|vein|sinus|duct|cranial|vagus|trigemin|facial|optic|oculomotor|trochlear|abducen|vestibul|glossopharyng|hypogloss|accessory|olfactor|chiasm|tract|mening|dura|arachn|falx|tentori)/i;
    const allMeshes = [];
    raw.traverse((obj) => {
      if (obj.isMesh && obj.geometry?.attributes?.position) {
        allMeshes.push(obj);
      }
    });

    let meshes = allMeshes.filter((m) => {
      const label = `${m.name || ""} ${m.parent?.name || ""} ${m.userData?.name || ""}`;
      if (SKIP_RE.test(label)) return false;
      const r = classifyRegion(label);
      return r === "cerebrum" || r === "cerebellum" || r === "stem";
    });
    // Safety fallback if GLB names differ
    if (meshes.length < 3) meshes = allMeshes;

    // Recompute clean tight bounding box around ONLY the brain (fills viewport dramatically!)
    const brainBox = new THREE.Box3();
    meshes.forEach((m) => brainBox.expandByObject(m));
    const bSize = new THREE.Vector3();
    const bCenter = new THREE.Vector3();
    brainBox.getSize(bSize);
    brainBox.getCenter(bCenter);

    const bMax = Math.max(bSize.x, bSize.y, bSize.z) || 1;
    const bScale = 2.65 / bMax;

    // Transform matrix mapping centered brain directly to origin at crisp scale
    const normMat = new THREE.Matrix4()
      .makeScale(bScale, bScale, bScale)
      .multiply(new THREE.Matrix4().makeTranslation(-bCenter.x, -bCenter.y, -bCenter.z));

    const tmpV = new THREE.Vector3();
    const meshContainer = new THREE.Group();

    // Target ~34k crisp evenly-spaced surface particles
    let totalVerts = 0;
    meshes.forEach((m) => (totalVerts += m.geometry.attributes.position.count));
    const sampleStride = Math.max(1, Math.floor(totalVerts / 34000));

    meshes.forEach((m) => {
      const name = `${m.name || ""} ${m.parent?.name || ""} ${m.userData?.name || ""}`;
      const region = classifyRegion(name);

      // Compute normalized world geometry copy so wireframe & core share exact coords
      const g = m.geometry.clone();
      g.applyMatrix4(m.matrixWorld);
      g.applyMatrix4(normMat);
      g.computeVertexNormals();

      const posAttr = g.attributes.position;
      const triCount = g.index ? g.index.count / 3 : posAttr.count / 3;
      totalTriangles += Math.round(triCount);

      // 1) Solid dark inner occlusion core (gives real 3D volumetric readability!)
      const coreMat = new THREE.MeshBasicMaterial({
        color: palette.core,
        depthWrite: true,
        polygonOffset: true,
        polygonOffsetFactor: 2,
        polygonOffsetUnits: 2,
      });
      const coreMesh = new THREE.Mesh(g, coreMat);
      coreMesh.scale.setScalar(0.992);
      coreMesh.renderOrder = 1;
      meshContainer.add(coreMesh);
      coreGroups.push({ mat: coreMat });

      // 2) Crisp anatomical wireframe right on top of the surface
      const wireMat = new THREE.MeshBasicMaterial({
        color: palette[region],
        wireframe: true,
        transparent: true,
        opacity: region === "inner" ? 0.14 : region === "cerebrum" ? 0.24 : 0.38,
        depthWrite: false,
      });
      const wireMesh = new THREE.Mesh(g, wireMat);
      wireMesh.renderOrder = 2;
      meshContainer.add(wireMesh);
      wireGroups.push({ mat: wireMat, region });

      // 3) Sample real surface vertices for glowing particle cloud
      const localStride = region === "inner" ? sampleStride * 2 : sampleStride;
      for (let i = 0; i < posAttr.count; i += localStride) {
        tmpV.fromBufferAttribute(posAttr, i);
        particlePositions.push(tmpV.x, tmpV.y, tmpV.z);
        particleRegions.push(region);
        particleSeeds.push(Math.random());
        particleSizes.push(region === "cerebrum" ? 0.72 + Math.random() * 0.65 : 0.85 + Math.random() * 0.65);
      }
    });

    brainRoot.add(meshContainer);

    // Build GPU-accelerated glowing particle cloud
    totalParticles = particlePositions.length / 3;
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.Float32BufferAttribute(particlePositions, 3));
    pGeo.setAttribute("aSeed", new THREE.Float32BufferAttribute(particleSeeds, 1));
    pGeo.setAttribute("aSize", new THREE.Float32BufferAttribute(particleSizes, 1));

    const colArr = new Float32Array(totalParticles * 3);
    pGeo.setAttribute("aColor", new THREE.BufferAttribute(colArr, 3));

    particleMat = buildParticleMaterial(palette);
    particleSystem = new THREE.Points(pGeo, particleMat);
    particleSystem.renderOrder = 3;
    brainRoot.add(particleSystem);

    // Apply initial color palette to particles
    applyPalette(paletteIdx);

    // Orbiting ambient neural dust halo
    const dustCount = 900;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const r = 1.65 + Math.random() * 1.9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = r * Math.cos(phi) * 0.85;
      dustPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xf3cf00,
      size: 0.018,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    dustSystem = new THREE.Points(dustGeo, dustMat);
    scene.add(dustSystem);

    // Initial flattering angle (3/4 front-side showing cerebrum, cerebellum & brainstem!)
    brainRoot.rotation.set(-0.08, -0.58, 0);

    // Update live stats readout
    if (statPts) statPts.textContent = totalParticles.toLocaleString();
    if (statTris) statTris.textContent = totalTriangles.toLocaleString();

    if (loaderPct) loaderPct.textContent = "100%";
    setTimeout(() => loaderEl?.classList.add("is-done"), 220);
  },
  (xhr) => {
    if (xhr.total && loaderPct) {
      const p = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
      loaderPct.textContent = `${p}%`;
    }
  },
  (err) => {
    console.error("Brain GLB load error:", err);
    if (loaderPct) loaderPct.textContent = "ERR";
  }
);

/* -------------------- PALETTE SWITCHER -------------------- */
function applyPalette(idx) {
  const pal = PALETTES[idx];
  wireGroups.forEach((wg) => {
    wg.mat.color.setHex(pal[wg.region]);
  });
  coreGroups.forEach((cg) => {
    cg.mat.color.setHex(pal.core);
  });
  if (particleSystem) {
    const colAttr = particleSystem.geometry.attributes.aColor;
    const c = new THREE.Color();
    for (let i = 0; i < totalParticles; i++) {
      c.setHex(pal[particleRegions[i]]);
      colAttr.setXYZ(i, c.r, c.g, c.b);
    }
    colAttr.needsUpdate = true;
  }
  if (particleMat) {
    particleMat.uniforms.uPulseColor.value.setHex(pal.pulse);
  }
  backGlow.material.map.dispose();
  backGlow.material.map = makeGlowSprite(pal.glow);
  backGlow.material.needsUpdate = true;

  const btnPal = document.getElementById("btn-palette");
  if (btnPal) btnPal.textContent = `${pal.name} Palette`;
}

/* -------------------- MOUSE PARALLAX ("MOUSE PAR GHUME") -------------------- */
let targetMX = 0, targetMY = 0;
let smoothMX = 0, smoothMY = 0;

window.addEventListener("pointermove", (e) => {
  targetMX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
  targetMY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
});

window.addEventListener("resize", () => {
  const w = window.innerWidth, h = window.innerHeight;
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  if (particleMat) particleMat.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
});

/* -------------------- CONTROLS -------------------- */
let wireOn = true, ptsOn = true, pulseOn = true, spinOn = true;

document.getElementById("toggle-wire")?.addEventListener("click", (e) => {
  wireOn = !wireOn;
  e.currentTarget.classList.toggle("is-active", wireOn);
  wireGroups.forEach((wg) => { wg.mat.visible = wireOn; });
});

document.getElementById("toggle-pts")?.addEventListener("click", (e) => {
  ptsOn = !ptsOn;
  e.currentTarget.classList.toggle("is-active", ptsOn);
  if (particleSystem) particleSystem.visible = ptsOn;
});

document.getElementById("toggle-pulse")?.addEventListener("click", (e) => {
  pulseOn = !pulseOn;
  e.currentTarget.classList.toggle("is-active", pulseOn);
  if (particleMat) particleMat.uniforms.uPulseOn.value = pulseOn ? 1.0 : 0.0;
});

document.getElementById("btn-palette")?.addEventListener("click", () => {
  paletteIdx = (paletteIdx + 1) % PALETTES.length;
  applyPalette(paletteIdx);
});

document.getElementById("toggle-spin")?.addEventListener("click", (e) => {
  spinOn = !spinOn;
  e.currentTarget.classList.toggle("is-active", spinOn);
  controls.autoRotate = spinOn;
});

document.getElementById("btn-reset")?.addEventListener("click", () => {
  camera.position.copy(DEFAULT_CAM_POS);
  controls.target.set(0, 0, 0);
  controls.update();
});

/* -------------------- ANIMATE LOOP -------------------- */
const clock = new THREE.Clock();
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animate() {
  requestAnimationFrame(animate);
  const t = reduced ? 0.4 : clock.getElapsedTime();

  // Smooth mouse-follow tilt (immediate interactive feel even without dragging!)
  smoothMX += (targetMX - smoothMX) * 0.065;
  smoothMY += (targetMY - smoothMY) * 0.065;
  brainPivot.rotation.y = smoothMX * 0.55;
  brainPivot.rotation.x = smoothMY * 0.35;
  brainPivot.position.y = Math.sin(t * 0.85) * 0.04;

  if (particleMat) particleMat.uniforms.uTime.value = t;
  if (dustSystem) {
    dustSystem.rotation.y = t * 0.045;
    dustSystem.rotation.x = Math.sin(t * 0.25) * 0.08;
  }

  controls.update();
  renderer.render(scene, camera);
}
animate();
