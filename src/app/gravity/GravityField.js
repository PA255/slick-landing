"use client";

import { useEffect, useRef } from "react";

/* ─── Gravity field ─────────────────────────────────────────
 * Full-screen WebGL field of glossy spheres. Scroll progress
 * (control.progress, in viewport heights) drives four modes:
 *   0 hero float → 1 drop & bounce → 2 assemble into the Slick logo → 3 fly into the lens.
 * The cursor repels spheres everywhere, with a momentum boost on fast flicks.
 * Three.js is imported lazily so it stays out of the initial bundle. */

// Scroll-driven palettes: hero periwinkle → coral (chaos) → brand indigo (logo).
const PALETTES = {
  hero:  { pastel: "#F1F3FF", light: "#C7CEFF", medium: "#8C97FF", deep: "#5560F0", glass: "#A9B3FF" },
  chaos: { pastel: "#FFF4E8", light: "#FFD3A8", medium: "#FF9F4A", deep: "#F2672E", glass: "#FFB36B" },
  brand: { pastel: "#E9E8FF", light: "#8F8CF2", medium: "#3431CC", deep: "#1E1B8F", glass: "#5B58F0" },
};
const ROLES = ["pastel", "light", "medium", "deep", "glass"];

// Slick logo: three diagonal capsules, from the 56×48 SVG mark.
const LOGO_SEGMENTS = [
  [12, 36, 44, 4],
  [23, 42, 55, 10],
  [34, 48, 56, 26],
];
// Targets hug each bar's centre line and spheres shrink to ~2.5 units, so the
// three bars stay visibly separate (their centre lines are only ~12 units apart).
const LOGO_SAMPLE_RADIUS = 2.6;
const LOGO_BALL_RADIUS = 2.5;
const LOGO_CENTER = { x: 34, y: 26 };

const distToSegment = (px, py, [x1, y1, x2, y2]) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy)));
  const cx = x1 + t * dx - px;
  const cy = y1 + t * dy - py;
  return Math.sqrt(cx * cx + cy * cy);
};
const inLogo = (x, y) => LOGO_SEGMENTS.some(seg => distToSegment(x, y, seg) <= LOGO_SAMPLE_RADIUS);

const clamp01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

export default function GravityField({ controlRef, onReady }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    const reportReady = () => onReadyRef.current?.();

    import("three")
      .then(THREE => {
        if (disposed) return;
        try {
          cleanup = buildScene(THREE, containerRef.current, canvasRef.current, controlRef, reportReady);
        } catch {
          // No WebGL (old device, blocked GPU): the page still works without the field.
          reportReady();
        }
      })
      .catch(reportReady);

    return () => {
      disposed = true;
      cleanup();
    };
  }, [controlRef]);

  return (
    <div ref={containerRef} className="gravity-canvas-wrap" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}

function buildScene(THREE, container, canvas, controlRef, onReady) {
  const mousePos = { x: 99, y: 99, isDown: false };
  const onPointerMove = e => {
    mousePos.x = (e.clientX / window.innerWidth) * 2 - 1;
    mousePos.y = -(e.clientY / window.innerHeight) * 2 + 1;
  };
  const onMouseDown = () => { mousePos.isDown = true; };
  const onMouseUp = () => { mousePos.isDown = false; };
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("mousedown", onMouseDown);
  window.addEventListener("mouseup", onMouseUp);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 11);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const toPalette = p => Object.fromEntries(ROLES.map(r => [r, new THREE.Color(p[r])]));
  const palHero = toPalette(PALETTES.hero);
  const palChaos = toPalette(PALETTES.chaos);
  const palBrand = toPalette(PALETTES.brand);
  const curPal = toPalette(PALETTES.hero);

  const hemiLight = new THREE.HemisphereLight(0xffffff, palHero.medium.clone(), 1.6);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
  keyLight.position.set(-6, 10, 8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 2048;
  keyLight.shadow.mapSize.height = 2048;
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 30;
  keyLight.shadow.camera.left = -8;
  keyLight.shadow.camera.right = 8;
  keyLight.shadow.camera.top = 8;
  keyLight.shadow.camera.bottom = -8;
  keyLight.shadow.bias = -0.0003;
  keyLight.shadow.radius = 12.0;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffffff, 1.25);
  rimLight.position.set(8, 7, -8);
  scene.add(rimLight);

  const frontLight = new THREE.DirectionalLight(0xffffff, 0.4);
  frontLight.position.set(0, 0, 11);
  scene.add(frontLight);

  const sideBounceLight = new THREE.DirectionalLight(0xffffff, 0.3);
  sideBounceLight.position.set(-9, -2, 4);
  scene.add(sideBounceLight);

  let viewportWidth = 10;
  let viewportHeight = 6;
  const updateFrustumBounds = () => {
    const fovRad = THREE.MathUtils.degToRad(camera.fov);
    viewportHeight = 2 * Math.tan(fovRad / 2) * camera.position.z;
    viewportWidth = viewportHeight * (container.clientWidth / container.clientHeight);
  };
  updateFrustumBounds();

  const isMobile = window.innerWidth < 768;
  const ballCount = isMobile ? 54 : 96;

  const sphereGeometry = new THREE.SphereGeometry(1, 48, 48);
  const balls = [];
  for (let i = 0; i < ballCount; i++) {
    let radius;
    const rand = Math.random();
    if (rand < 0.3) radius = 0.27 + Math.random() * 0.12;
    else if (rand < 0.8) radius = 0.42 + Math.random() * 0.18;
    else radius = 0.66 + Math.random() * 0.21;

    const isGlass = Math.random() < 0.22;
    let role = "glass";
    let material;

    if (isGlass) {
      material = new THREE.MeshPhysicalMaterial({
        color: palHero.glass, roughness: 0.08, metalness: 0.0,
        clearcoat: 1.0, clearcoatRoughness: 0.03, transmission: 0.95,
        ior: 1.485, thickness: 2.2,
        specularColor: new THREE.Color("#ffffff"), specularIntensity: 1.0,
        attenuationColor: palHero.pastel, attenuationDistance: 1.0,
        emissive: palHero.glass, emissiveIntensity: 0.12,
        transparent: true,
      });
    } else {
      const colorRand = Math.random();
      role = colorRand < 0.25 ? "pastel" : colorRand < 0.55 ? "light" : colorRand < 0.85 ? "medium" : "deep";
      material = new THREE.MeshPhysicalMaterial({
        color: palHero[role], roughness: 0.44, metalness: 0.0,
        clearcoat: 0.24, clearcoatRoughness: 0.35,
        emissive: palHero[role], emissiveIntensity: 0.08,
        transparent: true,
      });
    }

    const group = new THREE.Group();
    const sphere = new THREE.Mesh(sphereGeometry, material);
    sphere.scale.setScalar(radius);
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    group.add(sphere);
    scene.add(group);

    balls.push({
      id: i, radius, mass: Math.pow(radius, 3),
      position: new THREE.Vector3(),
      velocity: new THREE.Vector3(),
      meshGroup: group, sphere, material, role, isGlass,
      visualScale: radius,
      shapeTarget: new THREE.Vector3(),
    });
  }

  const meanRadius = balls.reduce((sum, b) => sum + b.radius, 0) / balls.length;
  let shapeScale = 1;

  // Fill the logo's capsules by rejection sampling; balls shrink so the strokes stay legible.
  const assignShapeTargets = () => {
    const S = Math.min(viewportWidth * 0.30, viewportHeight * 0.27);
    const unit = Math.min((3.4 * S) / 48, (viewportWidth * 0.85) / 52);
    const baseCY = -viewportHeight * 0.03;
    shapeScale = Math.max(0.3, Math.min(1, (LOGO_BALL_RADIUS * unit) / meanRadius));
    for (const b of balls) {
      let x = 0, y = 0, tries = 0;
      do {
        x = 7 + Math.random() * 54;
        y = Math.random() * 53;
        tries++;
      } while (!inLogo(x, y) && tries < 80);
      b.shapeTarget.set((x - LOGO_CENTER.x) * unit, -(y - LOGO_CENTER.y) * unit + baseCY, (Math.random() - 0.5) * 0.35);
    }
  };
  assignShapeTargets();

  const scatterFar = withInwardVelocity => {
    const R = Math.max(viewportWidth, viewportHeight) * 1.5;
    for (const b of balls) {
      const a = Math.random() * Math.PI * 2;
      const px = Math.cos(a) * R * 1.25;
      const py = Math.sin(a) * R * 0.85;
      const pz = (Math.random() - 0.5) * 4;
      b.position.set(px, py, pz);
      b.meshGroup.position.copy(b.position);
      if (withInwardVelocity) {
        b.velocity.set(-px, -py, -pz).normalize().multiplyScalar(0.08 + Math.random() * 0.05);
      } else {
        b.velocity.set(0, 0, 0);
      }
    }
  };
  scatterFar(false); // parked off-screen until the loader reveals

  const params = {
    rebound: -0.3,
    mouseRepelForce: 0.05, mouseRepelRadius: 4.4,
    centerAttractForce: 0.0035, bounciness: 0.02,
  };

  const mouseProjVec = new THREE.Vector3();
  const mouseWorld3D = new THREE.Vector3();
  const updateMouse3D = () => {
    mouseProjVec.set(mousePos.x, mousePos.y, 0.5);
    mouseProjVec.unproject(camera);
    const dir = mouseProjVec.sub(camera.position).normalize();
    const distance = -camera.position.z / dir.z;
    mouseWorld3D.copy(camera.position).add(dir.multiplyScalar(distance));
  };

  let animationFrameId = 0;
  const clock = new THREE.Clock();
  let localStarted = false;
  let entranceStart = 0;
  let reportedReady = false;

  const diffVec = new THREE.Vector3();
  const collideDiff = new THREE.Vector3();
  const relVel = new THREE.Vector3();
  const deltaPos = new THREE.Vector3();
  const rotAxis = new THREE.Vector3();
  const prevMouseWorld = new THREE.Vector3();
  let mouseSpeed = 0;
  let paused = false;

  const simulateAndRender = () => {
    animationFrameId = requestAnimationFrame(simulateAndRender);

    const time = clock.getElapsedTime();
    updateMouse3D();

    const ctrl = controlRef.current;

    if (ctrl.started && !localStarted) {
      localStarted = true;
      entranceStart = time;
      scatterFar(true);
    }

    if (!localStarted) {
      renderer.render(scene, camera);
      if (!reportedReady) { reportedReady = true; onReady(); }
      return;
    }

    const progress = ctrl.progress;

    // Past the story the field has flown into the lens — skip the work entirely,
    // but wipe the last frame so stray spheres can't peek through rounded corners below.
    if (progress > 3.8) {
      if (!paused) { renderer.clear(); paused = true; }
      return;
    }
    paused = false;

    // --- mode blend factors ---
    const heroF = 1 - smoothstep(0.30, 0.80, progress);
    const dropRaw = smoothstep(0.40, 0.95, progress);
    const flyF = smoothstep(2.7, 3.45, progress);
    const shapeF = smoothstep(1.40, 2.05, progress) * (1 - smoothstep(2.55, 3.0, progress));
    const dropF = dropRaw * (1 - smoothstep(1.25, 1.75, progress));

    // --- scroll-driven palette morph: hero → chaos → brand ---
    const bChaos = smoothstep(0.55, 1.05, progress);
    const bBrand = smoothstep(1.40, 1.95, progress);
    for (const role of ROLES) {
      curPal[role].copy(palHero[role]).lerp(palChaos[role], bChaos).lerp(palBrand[role], bBrand);
    }
    hemiLight.groundColor.copy(curPal.medium);

    const entranceT = easeOutCubic(clamp01((time - entranceStart) / 2.2));
    const attractionBoost = lerp(7.5, 1, entranceT);

    const isMouseInteracting = Math.abs(mousePos.x) < 0.99 || Math.abs(mousePos.y) < 0.99;

    mouseSpeed = isMouseInteracting ? mouseWorld3D.distanceTo(prevMouseWorld) : 0;
    if (mouseSpeed > 3) mouseSpeed = 3;
    prevMouseWorld.copy(mouseWorld3D);

    let damping = 0.91;
    damping = lerp(damping, 0.992, dropF);
    damping = lerp(damping, 0.90, shapeF);
    damping = lerp(damping, 0.985, flyF);

    const camZ = camera.position.z;
    const clusterActive = Math.max(heroF, entranceT < 1 ? 1 : 0);

    // 1. ACCELERATIONS
    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];

      if (heroF > 0.01) {
        b.velocity.x += Math.sin(time * 0.4 + b.id * 1.5) * 0.0004 * b.radius * heroF;
        b.velocity.y += Math.cos(time * 0.5 + b.id * 1.2) * 0.0004 * b.radius * heroF;
        b.velocity.z += Math.sin(time * 0.35 + b.id) * 0.0001 * heroF;
      }

      const clusterStrength = params.centerAttractForce * attractionBoost * clusterActive;
      if (clusterStrength > 0.00001) {
        b.velocity.x += (0 - b.position.x) * clusterStrength * 0.38;
        b.velocity.y += (0 - b.position.y) * clusterStrength * 1.85;
        b.velocity.z += (0 - b.position.z) * clusterStrength * 1.8;
      }

      if (dropF > 0.001) {
        b.velocity.y -= 0.011 * dropF;
      }

      if (shapeF > 0.001) {
        const k = 0.06 * shapeF;
        b.velocity.x += (b.shapeTarget.x - b.position.x) * k;
        b.velocity.y += (b.shapeTarget.y - b.position.y) * k;
        b.velocity.z += (b.shapeTarget.z - b.position.z) * k;
      }

      if (flyF > 0.001) {
        const stagger = (b.id * 0.6180339887) % 1;
        const local = smoothstep(stagger * 0.55, stagger * 0.55 + 0.45, flyF);
        b.velocity.z += 0.05 * local;
        b.velocity.x += b.position.x * 0.006 * local;
        b.velocity.y += b.position.y * 0.006 * local;
      }

      if (isMouseInteracting) {
        diffVec.subVectors(b.position, mouseWorld3D);
        const rawDist = diffVec.length();
        const down = mousePos.isDown;
        const activeRepelRadius = down ? params.mouseRepelRadius * 1.4 : params.mouseRepelRadius;
        const activeRepelForce = down ? params.mouseRepelForce * 1.7 : params.mouseRepelForce;
        if (rawDist < activeRepelRadius && rawDist > 0.0001) {
          const ratio = rawDist / activeRepelRadius;
          const smoothFactor = 1.0 - (ratio * ratio * (3.0 - 2.0 * ratio));
          const speedBoost = 1 + mouseSpeed * 3.2;
          const push = smoothFactor * activeRepelForce * speedBoost;
          diffVec.normalize();
          diffVec.z *= 0.12;
          diffVec.normalize();
          b.velocity.addScaledVector(diffVec, push);
        }
      }

      b.velocity.multiplyScalar(damping);
      b.position.addScaledVector(b.velocity, 1);

      const c = b.isGlass ? curPal.glass : curPal[b.role];
      b.material.color.copy(c);
      b.material.emissive.copy(c);

      b.material.opacity = flyF > 0.001
        ? 1 - smoothstep(camZ - 2.6, camZ - 0.3, b.position.z)
        : 1;

      const targetVis = b.radius * (1 - (1 - shapeScale) * shapeF);
      b.visualScale += (targetVis - b.visualScale) * 0.12;
      b.sphere.scale.setScalar(b.visualScale);
    }

    // 2. PAIRWISE COLLISIONS (nearly disabled in shape mode so balls snap onto the silhouette)
    const collideScale = 0.28 * (1 - 0.93 * shapeF) * (1 - flyF);
    const subSteps = 4;
    for (let step = 0; step < subSteps; step++) {
      for (let i = 0; i < balls.length; i++) {
        for (let j = i + 1; j < balls.length; j++) {
          const b1 = balls[i];
          const b2 = balls[j];
          collideDiff.subVectors(b2.position, b1.position);
          const dist = collideDiff.length();
          const minDist = b1.visualScale + b2.visualScale;
          if (dist < minDist && dist > 0.001) {
            const overlap = minDist - dist;
            collideDiff.multiplyScalar(1 / dist);
            const totalMass = b1.mass + b2.mass;
            const ratio1 = b2.mass / totalMass;
            const ratio2 = b1.mass / totalMass;
            b1.position.addScaledVector(collideDiff, -overlap * ratio1 * collideScale);
            b2.position.addScaledVector(collideDiff, overlap * ratio2 * collideScale);

            relVel.subVectors(b2.velocity, b1.velocity);
            const velAlongNormal = relVel.dot(collideDiff);
            if (velAlongNormal < -0.0001) {
              const impulse = -(1 + params.bounciness) * velAlongNormal / (1 / b1.mass + 1 / b2.mass);
              b1.velocity.addScaledVector(collideDiff, -impulse / b1.mass);
              b2.velocity.addScaledVector(collideDiff, impulse / b2.mass);
            }
          }
        }
      }
    }

    // 3. VIEWPORT WALLS + BOUNCY FLOOR
    const borderPad = 0.2;
    const xBound = viewportWidth / 2 - borderPad;
    const topY = viewportHeight / 2 - 0.05;
    const floorY = -viewportHeight / 2 + 0.05;
    const zBound = 2.0;
    const restitution = 0.30 + 0.35 * dropF;

    const contain = flyF < 0.5;
    const zContain = flyF < 0.02;

    for (let i = 0; i < balls.length; i++) {
      const b = balls[i];
      const r = b.visualScale;

      if (contain) {
        if (b.position.x < -xBound - r) { b.position.x = -xBound - r; b.velocity.x *= params.rebound; }
        else if (b.position.x > xBound + r) { b.position.x = xBound + r; b.velocity.x *= params.rebound; }

        if (b.position.y - r < floorY) {
          b.position.y = floorY + r;
          if (b.velocity.y < 0) b.velocity.y = -b.velocity.y * restitution;
          if (dropF > 0.3) { b.velocity.x *= 0.86; b.velocity.z *= 0.86; }
        }
        if (b.position.y + r > topY) {
          b.position.y = topY - r;
          if (b.velocity.y > 0) b.velocity.y *= params.rebound;
        }
      }

      if (zContain) {
        if (b.position.z < -zBound) { b.position.z = -zBound; b.velocity.z *= params.rebound; }
        else if (b.position.z > zBound) { b.position.z = zBound; b.velocity.z *= params.rebound; }
      }

      deltaPos.copy(b.position).sub(b.meshGroup.position);
      if (deltaPos.lengthSq() > 0.000001) {
        rotAxis.set(deltaPos.y, -deltaPos.x, 0).normalize();
        const rotAngle = (deltaPos.length() / b.radius) * 0.95;
        b.meshGroup.rotateOnWorldAxis(rotAxis, rotAngle);
      }
      b.meshGroup.position.copy(b.position);
    }

    renderer.render(scene, camera);
    if (!reportedReady) { reportedReady = true; onReady(); }
  };

  simulateAndRender();

  const handleResize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    updateFrustumBounds();
    assignShapeTargets();
  };
  const resizeObserver = new ResizeObserver(handleResize);
  resizeObserver.observe(container);

  return () => {
    cancelAnimationFrame(animationFrameId);
    resizeObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("mousedown", onMouseDown);
    window.removeEventListener("mouseup", onMouseUp);
    sphereGeometry.dispose();
    for (const b of balls) b.material.dispose();
    renderer.dispose();
  };
}
