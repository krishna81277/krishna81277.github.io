/* ============================================================================
   KRISHNA DWIVEDI — #dwivedi editz Portfolio Main WebGL2 Scene
   Powered by the REAL anatomical human brain (/models/brain.glb — Z-Anatomy,
   CC BY-SA 4.0) with Draco decoding, 178k+ triangles, solid occlusion cores,
   color-coded anatomical wireframe, and ~49k glowing GLSL synaptic particles!

   One continuous WebGL brain seamlessly transitions across the entire site:
   - Hero (#hero): Proudly rotates inside the right chamfered vector frame
   - Edit Lab (#incision): Glides center-stage, scales up, reacts to hover
   - Active Dissection: Zooms in, rotates to probed lobe, glows active region,
     projects all 7 interactive hazard pins [1]–[7] in exact 3D→2D screen space
   - Done: Ghosts subtly behind the 7 specimen cards
   - Work Dossier (#harvest): Fades cleanly into background
   ============================================================================ */

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const CYBER = {
  cerebrum: 0xff006e,
  cerebellum: 0xff5a00,
  stem: 0xf2ede4,
  inner: 0xb8ff00,
  pulse: 0xffe033,
  core: 0x0b0509,
  glow: 0xff006e,
};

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

function makeGlowSprite(hexColor) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 128);
  const col = new THREE.Color(hexColor);
  g.addColorStop(0, `rgba(${Math.round(col.r * 255)}, ${Math.round(col.g * 255)}, ${Math.round(col.b * 255)}, 0.3)`);
  g.addColorStop(0.45, `rgba(${Math.round(col.r * 255)}, ${Math.round(col.g * 255)}, ${Math.round(col.b * 255)}, 0.09)`);
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function buildParticleMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uHoverBoost: { value: 0 },
      uOpacity: { value: 1 },
      uPulseColor: { value: new THREE.Color(CYBER.pulse) },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aSeed;
      attribute float aSize;
      uniform float uTime;
      uniform float uHoverBoost;
      uniform float uPixelRatio;
      uniform vec3 uPulseColor;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        vec3 p = position;
        float spd = mix(2.5, 5.2, uHoverBoost);
        float wave1 = sin(p.x * 2.8 + p.z * 2.4 - uTime * spd);
        float wave2 = sin(p.y * 4.2 - p.x * 2.1 + uTime * 1.9 + aSeed * 6.2831);
        float spark = smoothstep(0.75, 1.0, wave1) * 0.72 + smoothstep(0.84, 1.0, wave2) * 0.52;
        spark = clamp(spark + uHoverBoost * 0.32, 0.0, 1.0);

        p += normalize(p + vec3(0.0001)) * (spark * 0.016 + sin(uTime * 1.3 + aSeed * 12.0) * 0.003);

        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float sz = aSize * (1.0 + spark * 0.92);
        gl_PointSize = clamp(sz * uPixelRatio * (11.5 / max(1.2, -mvPosition.z)), 1.2, 9.2);

        vColor = mix(aColor, uPulseColor, clamp(spark * 0.72, 0.0, 0.78));
        vAlpha = clamp(0.48 + spark * 0.45, 0.38, 0.92);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying vec3 vColor;
      varying float vAlpha;

      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float core = smoothstep(0.5, 0.08, d);
        float hot = smoothstep(0.22, 0.0, d) * 0.32;
        gl_FragColor = vec4(vColor + hot, core * vAlpha * uOpacity);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

/* 7 Anatomical Pin Anchors in normalized brain local space */
const PINS = [
  { id: 1, pos: new THREE.Vector3(0.02, -0.92, -0.18), part: "stem" },        // AIW-01 AI Workflows
  { id: 2, pos: new THREE.Vector3(-0.08, -0.56, 0.04), part: "stem" },        // AGT-02 Agentic AI
  { id: 3, pos: new THREE.Vector3(0.46, -0.44, -0.52), part: "cerebellum" },  // ATM-03 Automations
  { id: 4, pos: new THREE.Vector3(-0.44, -0.46, -0.48), part: "cerebellum" }, // VED-04 Video Editing
  { id: 5, pos: new THREE.Vector3(0.76, 0.36, 0.56), part: "cerebrum" },      // MTX-05 Motion Graphics
  { id: 6, pos: new THREE.Vector3(-0.62, 0.58, -0.18), part: "cerebrum" },    // COD-06 Coding
  { id: 7, pos: new THREE.Vector3(0.18, 0.84, 0.14), part: "cerebrum" },      // REV-07 Reverse Engineering
];

export function initMainScene(onPinsUpdate, onLoadProgress) {
  const canvas = document.getElementById("gl-canvas");
  if (!canvas) return null;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.05, 100);
  camera.position.set(0, 0, 7.6);

  const brainPivot = new THREE.Group();
  const brainContent = new THREE.Group();
  brainPivot.add(brainContent);
  scene.add(brainPivot);

  const backGlowMat = new THREE.SpriteMaterial({
    map: makeGlowSprite(CYBER.glow),
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    opacity: 0.9,
  });
  const backGlow = new THREE.Sprite(backGlowMat);
  backGlow.scale.set(5.2, 4.4, 1);
  brainPivot.add(backGlow);

  // Orbiting gold synaptic dust halo
  const dustCount = 380;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    const r = 1.45 + Math.random() * 1.45;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    dustPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    dustPos[i * 3 + 1] = r * Math.cos(ph) * 0.85;
    dustPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xf3cf00,
    size: 0.022,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  brainPivot.add(dust);

  const wireGroups = [];
  const coreGroups = [];
  let particleMat = null;
  let loaded = false;

  const state = {
    mouseX: 0,
    mouseY: 0,
    smoothMX: 0,
    smoothMY: 0,
    stage: "standby", // standby | active | done
    hoverBrain: false,
    activeNode: null,
    heroIntroScale: 0.82,
    hoverSmooth: 0,
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  };

  /* -------------------- LOAD REAL ANATOMICAL BRAIN GLB -------------------- */
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath("./draco/");
  const gltfLoader = new GLTFLoader();
  gltfLoader.setDRACOLoader(dracoLoader);

  let pointsGeo = null;
  const pointRegions = [];

  gltfLoader.load(
    "./models/brain.glb",
    (gltf) => {
      const raw = gltf.scene;
      raw.updateMatrixWorld(true);

      const SKIP_RE = /(nerve|plexus|ganglion|arter|vein|sinus|duct|cranial|vagus|trigemin|facial|optic|oculomotor|trochlear|abducen|vestibul|glossopharyng|hypogloss|accessory|olfactor|chiasm|tract|mening|dura|arachn|falx|tentori)/i;
      const allMeshes = [];
      raw.traverse((obj) => {
        if (obj.isMesh && obj.geometry?.attributes?.position) allMeshes.push(obj);
      });

      let meshes = allMeshes.filter((m) => {
        const label = `${m.name || ""} ${m.parent?.name || ""} ${m.userData?.name || ""}`;
        if (SKIP_RE.test(label)) return false;
        const r = classifyRegion(label);
        return r === "cerebrum" || r === "cerebellum" || r === "stem";
      });
      if (meshes.length < 3) meshes = allMeshes;

      // Tight centered bounding box strictly around cortex + cerebellum + brainstem
      const box = new THREE.Box3();
      meshes.forEach((m) => box.expandByObject(m));
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const bScale = 2.65 / (Math.max(size.x, size.y, size.z) || 1);
      const normMat = new THREE.Matrix4()
        .makeScale(bScale, bScale, bScale)
        .multiply(new THREE.Matrix4().makeTranslation(-center.x, -center.y, -center.z));

      const tmpV = new THREE.Vector3();
      const pPositions = [];
      const pColors = [];
      const pSeeds = [];
      const pSizes = [];

      let totalVerts = 0;
      meshes.forEach((m) => (totalVerts += m.geometry.attributes.position.count));
      const sampleStride = Math.max(1, Math.floor(totalVerts / 34000));
      const colHelper = new THREE.Color();

      meshes.forEach((m) => {
        const label = `${m.name || ""} ${m.parent?.name || ""} ${m.userData?.name || ""}`;
        const region = classifyRegion(label);

        const g = m.geometry.clone();
        g.applyMatrix4(m.matrixWorld);
        g.applyMatrix4(normMat);
        g.computeVertexNormals();

        // 1) Solid dark obsidian occlusion core for clean 3D volumetric form
        const coreMat = new THREE.MeshBasicMaterial({
          color: CYBER.core,
          depthWrite: true,
          transparent: true,
          opacity: 0.96,
          polygonOffset: true,
          polygonOffsetFactor: 2,
          polygonOffsetUnits: 2,
        });
        const coreMesh = new THREE.Mesh(g, coreMat);
        coreMesh.scale.setScalar(0.992);
        coreMesh.renderOrder = 1;
        brainContent.add(coreMesh);
        coreGroups.push({ mat: coreMat, region });

        // 2) Razor-sharp anatomical wireframe right on the surface
        const baseWireOp = region === "cerebrum" ? 0.25 : 0.4;
        const wireMat = new THREE.MeshBasicMaterial({
          color: CYBER[region],
          wireframe: true,
          transparent: true,
          opacity: baseWireOp,
          depthWrite: false,
        });
        const wireMesh = new THREE.Mesh(g, wireMat);
        wireMesh.renderOrder = 2;
        brainContent.add(wireMesh);
        wireGroups.push({ mat: wireMat, region, baseOp: baseWireOp });

        // 3) Glowing surface particle vertices
        const posAttr = g.attributes.position;
        colHelper.setHex(CYBER[region]);
        for (let i = 0; i < posAttr.count; i += sampleStride) {
          tmpV.fromBufferAttribute(posAttr, i);
          pPositions.push(tmpV.x, tmpV.y, tmpV.z);
          pColors.push(colHelper.r, colHelper.g, colHelper.b);
          pointRegions.push(region);
          pSeeds.push(Math.random());
          pSizes.push(region === "cerebrum" ? 0.72 + Math.random() * 0.65 : 0.85 + Math.random() * 0.65);
        }
      });

      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.Float32BufferAttribute(pPositions, 3));
      pGeo.setAttribute("aColor", new THREE.Float32BufferAttribute(pColors, 3));
      pGeo.setAttribute("aSeed", new THREE.Float32BufferAttribute(pSeeds, 1));
      pGeo.setAttribute("aSize", new THREE.Float32BufferAttribute(pSizes, 1));
      pointsGeo = pGeo;

      particleMat = buildParticleMaterial();
      const points = new THREE.Points(pGeo, particleMat);
      points.renderOrder = 3;
      brainContent.add(points);

      loaded = true;
      if (typeof onLoadProgress === "function") onLoadProgress(100);
    },
    (xhr) => {
      if (xhr.total && typeof onLoadProgress === "function") {
        onLoadProgress(Math.min(98, Math.round((xhr.loaded / xhr.total) * 100)));
      }
    },
    (err) => {
      console.error("Failed to load /models/brain.glb:", err);
      if (typeof onLoadProgress === "function") onLoadProgress(100);
    }
  );

  const heroFrame = document.getElementById("hero-frame-box");
  const projVec = new THREE.Vector3();

  window.addEventListener("mousemove", (e) => {
    state.mouseX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    state.mouseY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
  });

  function screenToWorld(sx, sy, z = 0) {
    const ndc = new THREE.Vector3((sx / window.innerWidth) * 2 - 1, -(sy / window.innerHeight) * 2 + 1, 0.5);
    ndc.unproject(camera);
    const dir = ndc.sub(camera.position).normalize();
    const dist = (z - camera.position.z) / dir.z;
    return camera.position.clone().add(dir.multiplyScalar(dist));
  }

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / Math.max(1, h);
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    if (particleMat) particleMat.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
  }
  window.addEventListener("resize", resize);

  const clock = new THREE.Clock();

  function render() {
    requestAnimationFrame(render);
    const t = state.reducedMotion ? 0.45 : clock.getElapsedTime();
    state.smoothMX += (state.mouseX - state.smoothMX) * 0.08;
    state.smoothMY += (state.mouseY - state.smoothMY) * 0.08;
    state.hoverSmooth += ((state.hoverBrain ? 1 : 0) - state.hoverSmooth) * 0.09;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const isMobile = w <= 768;
    const vh = Math.max(1, h);

    // Continuous scroll progress across Hero (0) -> Edit Lab (1) -> Harvest (2)
    const pIncision = THREE.MathUtils.clamp(window.scrollY / vh, 0, 1);
    const pHarvest = THREE.MathUtils.clamp((window.scrollY - vh) / vh, 0, 1);

    const vis = loaded
      ? (1 - THREE.MathUtils.clamp(pHarvest * 1.45, 0, 1)) * (state.stage === "done" ? 0.16 : 1.0)
      : 0;
    brainPivot.visible = vis > 0.02;

    if (brainPivot.visible) {
      // Hero anchor = exact center of chamfered right frame
      let hx = isMobile ? w * 0.5 : w * 0.72;
      let hy = isMobile ? h * 0.65 : h * 0.5;
      let hScale = isMobile ? 0.92 : 1.24;

      if (heroFrame) {
        const r = heroFrame.getBoundingClientRect();
        if (r.width > 40 && r.height > 40) {
          hx = r.left + r.width * 0.5;
          hy = r.top + r.height * 0.52;
          const span = Math.min(r.width, r.height) / vh;
          hScale = THREE.MathUtils.clamp(span * 2.15, 0.72, 1.42);
        }
      }

      // Edit Lab center anchor
      const ix = w * 0.5;
      const iy = isMobile ? h * 0.38 : h * 0.49;
      const stageBoost = state.stage === "active" ? (state.activeNode ? 1.2 : 1.08) : 1.0;
      const hoverBoost = state.hoverBrain && state.stage === "standby" ? 1.06 : 1.0;
      const iScale = (isMobile ? 0.96 : 1.44) * stageBoost * hoverBoost;

      const worldPos = screenToWorld(
        THREE.MathUtils.lerp(hx, ix, pIncision),
        THREE.MathUtils.lerp(hy, iy, pIncision),
        0
      );
      brainPivot.position.copy(worldPos);
      brainPivot.scale.setScalar(THREE.MathUtils.lerp(hScale, iScale, pIncision) * state.heroIntroScale);

      // Gentle auto rotation + silky mouse parallax ("mouse par ghume"!)
      const jitter = state.hoverBrain && state.stage === "standby" && !state.reducedMotion
        ? Math.sin(t * 28) * 0.015
        : 0;

      let targetRY = -0.62 + t * 0.24 * (1 - pIncision * 0.55) - pIncision * 0.92 + state.smoothMX * 0.65 + jitter;
      let targetRX = -0.06 + state.smoothMY * 0.32;

      if (state.stage === "active" && state.activeNode) {
        const pin = PINS.find((p) => p.id === state.activeNode);
        if (pin) {
          targetRY = Math.atan2(-pin.pos.x, pin.pos.z) + state.smoothMX * 0.25;
          targetRX = pin.pos.y * 0.32 + state.smoothMY * 0.16;
        }
      }

      brainContent.rotation.y += (targetRY - brainContent.rotation.y) * 0.075;
      brainContent.rotation.x += (targetRX - brainContent.rotation.x) * 0.075;
      brainContent.position.y = Math.sin(t * 0.9) * 0.035;

      dust.rotation.y = t * 0.06;
      dustMat.opacity = 0.42 * vis;
      backGlowMat.opacity = (0.78 + state.hoverSmooth * 0.35) * vis;

      if (particleMat) {
        particleMat.uniforms.uTime.value = t;
        particleMat.uniforms.uHoverBoost.value = state.hoverSmooth;
        particleMat.uniforms.uOpacity.value = vis;
      }

      // Active anatomical lobe glow highlight vs dim inactive lobes
      const activePart = state.activeNode ? PINS.find((p) => p.id === state.activeNode)?.part : null;
      wireGroups.forEach((wg) => {
        const hit = activePart ? (activePart === wg.region ? 1.45 : 0.26) : 1.0;
        wg.mat.opacity = Math.min(0.85, wg.baseOp * vis * hit);
      });
      coreGroups.forEach((cg) => {
        cg.mat.opacity = vis * (activePart && activePart !== cg.region ? 0.38 : 0.96);
      });

      // Project 7 anatomical pins directly onto real brain surface in screen coords
      if (state.stage === "active" && typeof onPinsUpdate === "function") {
        brainContent.updateMatrixWorld(true);
        const coords = PINS.map((pin) => {
          projVec.copy(pin.pos).applyMatrix4(brainContent.matrixWorld).project(camera);
          return {
            id: pin.id,
            x: (projVec.x * 0.5 + 0.5) * w,
            y: (-projVec.y * 0.5 + 0.5) * h,
            z: projVec.z,
          };
        });
        onPinsUpdate(coords);
      }
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(render);

  function applyBrainPalette(bp) {
    if (!bp) return;
    wireGroups.forEach((wg) => wg.mat.color.setHex(bp[wg.region]));
    coreGroups.forEach((cg) => cg.mat.color.setHex(bp.core));
    dustMat.color.setHex(bp.dust);
    if (particleMat) particleMat.uniforms.uPulseColor.value.setHex(bp.pulse);
    if (pointsGeo) {
      const colAttr = pointsGeo.attributes.aColor;
      const c = new THREE.Color();
      for (let i = 0; i < pointRegions.length; i++) {
        c.setHex(bp[pointRegions[i]]);
        colAttr.setXYZ(i, c.r, c.g, c.b);
      }
      colAttr.needsUpdate = true;
    }
    backGlowMat.map.dispose();
    backGlowMat.map = makeGlowSprite(bp.glow);
    backGlowMat.needsUpdate = true;
  }

  return {
    state,
    setStage(s) { state.stage = s; },
    setHoverBrain(v) { state.hoverBrain = v; },
    setActiveNode(id) { state.activeNode = id; },
    setPalette(bp) { applyBrainPalette(bp); },
  };
}
