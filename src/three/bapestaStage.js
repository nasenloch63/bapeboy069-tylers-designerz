import * as THREE from 'three';
import { createBapestaSneaker, BAPESTA_COLORWAYS } from './bapestaModel.js';

/**
 * Generates an editorial Harajuku photo-studio reflection environment (PMREM)
 * so the Bapesta's clearcoat patent leather catches liquid studio softbox highlights!
 */
function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#090c0c');

  // Overhead crisp neutral-warm editorial softbox
  const topSoftbox = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 7),
    new THREE.MeshBasicMaterial({ color: '#fbf8f2', side: THREE.DoubleSide })
  );
  topSoftbox.position.set(0, 7.5, 0.5);
  topSoftbox.rotation.x = Math.PI * 0.5;
  envScene.add(topSoftbox);

  // Left crisp studio silver strip
  const leftStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 9),
    new THREE.MeshBasicMaterial({ color: '#edeae4', side: THREE.DoubleSide })
  );
  leftStrip.position.set(-7.5, 1.5, 4);
  leftStrip.lookAt(0, 0, 0);
  envScene.add(leftStrip);

  // Right warm champagne studio strip (eliminates mint reflection bleed on black leather)
  const rightStrip = new THREE.Mesh(
    new THREE.PlaneGeometry(3.5, 8),
    new THREE.MeshBasicMaterial({ color: '#f3e8d8', side: THREE.DoubleSide })
  );
  rightStrip.position.set(7.5, 2.2, 3.5);
  rightStrip.lookAt(0, 0, 0);
  envScene.add(rightStrip);

  // Rear chrome rim bar for crisp silhouette separation
  const backRim = new THREE.Mesh(
    new THREE.PlaneGeometry(11, 2.2),
    new THREE.MeshBasicMaterial({ color: '#ebe6dc', side: THREE.DoubleSide })
  );
  backRim.position.set(0, 3.6, -7.5);
  backRim.lookAt(0, 0, 0);
  envScene.add(backRim);

  const envRT = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return envRT.texture;
}

/** Soft radial studio contact shadow disc underneath the floating sneaker */
function createContactShadowTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
  grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.25)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/**
 * Scroll Keyframes spanning progress 0.0 (Hero) -> 1.0 (Chapter 04 Interactive Vault)
 * Desktop positions frame the sneaker cleanly opposite the editorial text columns.
 */
const KEYFRAMES_DESKTOP = [
  // 0.00 — HERO: Full sculpted 3/4 profile cleanly framed in open right half
  { p: 0.0, posX: 1.35, posY: 0.06, posZ: 0.0, rotX: 0.16, rotY: -0.52, rotZ: 0.07, camZ: 7.45, explode: 0.0 },
  // 0.24 — CH 01 (2002 HARAJUKU SILHOUETTE): Sleek lateral profile showcase right-of-center
  { p: 0.24, posX: 1.06, posY: 0.03, posZ: 0.15, rotX: 0.06, rotY: -0.14, rotZ: 0.03, camZ: 6.55, explode: 0.0 },
  // 0.50 — CH 02 (THE 3D STA BOLT & PATENT GLOSS): Shifts cleanly left to balance right-aligned editorial card
  { p: 0.50, posX: -1.02, posY: 0.02, posZ: 0.35, rotX: 0.09, rotY: 0.22, rotZ: -0.04, camZ: 5.85, explode: 0.06 },
  // 0.75 — CH 03 (LEGIT-CHECK & SOLE PROVENANCE): Shifts right & tilts to showcase midsole emboss, dubrae & outsole
  { p: 0.75, posX: 1.05, posY: 0.12, posZ: 0.18, rotX: 0.42, rotY: -1.08, rotZ: -0.14, camZ: 6.45, explode: 0.18 },
  // 1.00 — CH 04 (360° INTERACTIVE VAULT LAB): Grand center-stage hover clearly above bottom dock
  { p: 1.0, posX: 0.0, posY: 0.42, posZ: 0.1, rotX: 0.15, rotY: -0.44, rotZ: 0.04, camZ: 6.85, explode: 0.0 },
];

const KEYFRAMES_MOBILE = [
  { p: 0.0, posX: 0.0, posY: 1.05, posZ: 0.0, rotX: 0.18, rotY: -0.45, rotZ: 0.05, camZ: 9.4, explode: 0.0 },
  { p: 0.24, posX: 0.0, posY: 0.92, posZ: 0.1, rotX: 0.06, rotY: -0.12, rotZ: 0.02, camZ: 8.6, explode: 0.0 },
  { p: 0.50, posX: 0.0, posY: 0.86, posZ: 0.2, rotX: 0.11, rotY: 0.28, rotZ: -0.04, camZ: 7.9, explode: 0.06 },
  { p: 0.75, posX: 0.0, posY: 0.92, posZ: 0.12, rotX: 0.42, rotY: -1.05, rotZ: -0.12, camZ: 8.5, explode: 0.18 },
  { p: 1.0, posX: 0.0, posY: 0.78, posZ: 0.1, rotX: 0.15, rotY: -0.40, rotZ: 0.04, camZ: 8.6, explode: 0.0 },
];

function sampleKeyframes(frames, progress) {
  const p = clamp(progress, 0, 1);
  for (let i = 0; i < frames.length - 1; i++) {
    const a = frames[i];
    const b = frames[i + 1];
    if (p >= a.p && p <= b.p) {
      const local = easeInOutCubic((p - a.p) / (b.p - a.p));
      return {
        posX: lerp(a.posX, b.posX, local),
        posY: lerp(a.posY, b.posY, local),
        posZ: lerp(a.posZ, b.posZ, local),
        rotX: lerp(a.rotX, b.rotX, local),
        rotY: lerp(a.rotY, b.rotY, local),
        rotZ: lerp(a.rotZ, b.rotZ, local),
        camZ: lerp(a.camZ, b.camZ, local),
        explode: lerp(a.explode, b.explode, local),
      };
    }
  }
  return frames[frames.length - 1];
}

export function initBapestaStage({ onColorwayChange, onChapterChange }) {
  const canvas = document.getElementById('bapestaCanvas');
  const track = document.getElementById('experienceTrack');
  const fallbackEl = document.getElementById('webglFallback');
  if (!canvas || !track) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    console.warn('WebGL unavailable, falling back to high-res archive visual:', err);
    if (fallbackEl) fallbackEl.hidden = false;
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvas.clientWidth || window.innerWidth, canvas.clientHeight || window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const studioEnv = createStudioEnvironment(renderer);
  scene.environment = studioEnv;

  const camera = new THREE.PerspectiveCamera(
    34,
    (canvas.clientWidth || window.innerWidth) / Math.max(1, canvas.clientHeight || window.innerHeight),
    0.1,
    100
  );
  camera.position.set(0, 0.25, 7.45);

  // 069 Editorial Studio Lighting Rig
  const ambientLight = new THREE.AmbientLight('#eef7f6', 0.72);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight('#f8fcfb', 2.25);
  keyLight.position.set(4.5, 6.5, 5.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight);

  const mintRim = new THREE.SpotLight('#4ed8c5', 4.6, 18, Math.PI * 0.36, 0.7, 1.1);
  mintRim.position.set(-5.2, 3.4, -3.5);
  scene.add(mintRim);

  const coolFill = new THREE.DirectionalLight('#a7e2da', 0.88);
  coolFill.position.set(-4.0, -1.8, 3.5);
  scene.add(coolFill);

  // Mount sculpted 3D Bapesta inside a pivot rig (Default: 069 VHS Chrome!)
  const sneaker = createBapestaSneaker('vhsChrome', () => {
    renderer.render(scene, camera);
  });
  const rig = new THREE.Group();
  rig.add(sneaker.root);
  scene.add(rig);

  // Soft studio contact shadow floating beneath sneaker
  const shadowDisc = new THREE.Mesh(
    new THREE.PlaneGeometry(4.4, 2.6),
    new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    })
  );
  shadowDisc.rotation.x = -Math.PI * 0.5;
  shadowDisc.position.set(0, -1.02, 0);
  rig.add(shadowDisc);

  // State
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentColorway = 'vhsChrome';
  let currentTheme = 'vhs';
  let isGlowMode = false;
  let scrollProgress = 0;
  let smoothProgress = 0;
  let activeChapter = 0;

  // Interactive 360° orbit & exploded-view controls (active in Chapter 04 + subtle parallax everywhere)
  let isDragging = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let userYaw = 0;
  let userPitch = 0;
  let targetUserYaw = 0;
  let targetUserPitch = 0;
  let pointerParallaxX = 0;
  let pointerParallaxY = 0;
  let userExplodeToggle = false;
  let autoSpin = true;
  let spinAngle = 0;

  // Compute scroll progress across the sticky experience track
  function updateScrollProgress() {
    const rect = track.getBoundingClientRect();
    const totalScrollable = Math.max(1, track.offsetHeight - window.innerHeight);
    const scrolled = -rect.top;
    scrollProgress = clamp(scrolled / totalScrollable, 0, 1);

    // Determine active chapter (0 = Hero, 1..4 = Chapters)
    let nextChapter = 0;
    if (scrollProgress >= 0.86) nextChapter = 4;
    else if (scrollProgress >= 0.62) nextChapter = 3;
    else if (scrollProgress >= 0.37) nextChapter = 2;
    else if (scrollProgress >= 0.14) nextChapter = 1;
    else nextChapter = 0;

    if (nextChapter !== activeChapter) {
      activeChapter = nextChapter;
      if (onChapterChange) onChapterChange(activeChapter, scrollProgress);
    }

    // Update thin scroll telemetry bar
    const progressBar = document.getElementById('stageProgressFill');
    if (progressBar) {
      progressBar.style.transform = `scaleX(${scrollProgress.toFixed(4)})`;
    }

    // Enable interactive canvas drag specifically in Chapter 4 (or allow drag whenever grabbing canvas)
    const stickyLayer = document.getElementById('webglStickyLayer');
    if (stickyLayer) {
      stickyLayer.classList.toggle('is-interactive', scrollProgress >= 0.84);
    }
  }

  // Pointer parallax & 360° drag
  window.addEventListener(
    'pointermove',
    (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerParallaxX = nx;
      pointerParallaxY = ny;

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
        targetUserYaw += dx * 0.011;
        targetUserPitch = clamp(targetUserPitch + dy * 0.008, -0.75, 0.75);
      }
    },
    { passive: true }
  );

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    autoSpin = false;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
    canvas.classList.add('is-dragging');
  });

  const endDrag = () => {
    isDragging = false;
    canvas.classList.remove('is-dragging');
  };
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  window.addEventListener('resize', () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = Math.max(1, canvas.clientHeight || window.innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    updateScrollProgress();
  });

  updateScrollProgress();
  if (onChapterChange) onChapterChange(activeChapter, scrollProgress);

  // Main 60fps animation loop (pauses cleanly when offscreen for battery/SEO performance)
  const clock = new THREE.Clock();
  let isVisible = true;
  const observer = new IntersectionObserver(
    (entries) => {
      isVisible = entries[0]?.isIntersecting ?? true;
    },
    { rootMargin: '250px' }
  );
  observer.observe(track);

  function animate() {
    requestAnimationFrame(animate);
    if (!isVisible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.getElapsedTime();

    // Brisk silky damped scroll interpolation
    smoothProgress = lerp(smoothProgress, scrollProgress, reducedMotion ? 1 : 0.16);

    const isMobile = window.innerWidth < 960;
    const target = sampleKeyframes(isMobile ? KEYFRAMES_MOBILE : KEYFRAMES_DESKTOP, smoothProgress);

    // Smoothly blend user drag rotation in Chapter 4 (or decay back while scrolling away)
    const vaultFactor = clamp((smoothProgress - 0.80) / 0.16, 0, 1);
    if (vaultFactor < 0.25 && !isDragging) {
      targetUserYaw = lerp(targetUserYaw, 0, 0.08);
      targetUserPitch = lerp(targetUserPitch, 0, 0.08);
    }

    userYaw = lerp(userYaw, targetUserYaw, 0.14);
    userPitch = lerp(userPitch, targetUserPitch, 0.14);

    if (!reducedMotion && autoSpin && vaultFactor > 0.5) {
      spinAngle += dt * 0.42;
    } else if (!reducedMotion && vaultFactor <= 0.5) {
      spinAngle = lerp(spinAngle, 0, 0.06);
    }

    const hoverBob = reducedMotion ? 0 : Math.sin(elapsed * 1.45) * 0.05;
    const idleSway = reducedMotion ? 0 : Math.cos(elapsed * 0.9) * 0.04;

    rig.position.set(
      target.posX,
      target.posY + hoverBob,
      target.posZ
    );

    rig.rotation.set(
      target.rotX + userPitch + (reducedMotion ? 0 : pointerParallaxY * 0.07),
      target.rotY + userYaw + spinAngle + idleSway + (reducedMotion ? 0 : pointerParallaxX * 0.14),
      target.rotZ
    );

    // Keep contact shadow subtle & grounded relative to bob height
    shadowDisc.position.y = -0.96 - hoverBob * 0.7;
    shadowDisc.material.opacity = clamp(0.66 - Math.abs(target.rotX) * 0.45, 0.22, 0.70);

    // Camera zoom interpolation
    camera.position.z = lerp(camera.position.z, target.camZ, 0.14);
    camera.lookAt(0, isMobile ? 0.55 : 0.05, 0);

    // Exploded view interpolation (combines scroll chapter highlight + optional Lab toggle)
    const explodeVal = userExplodeToggle ? Math.max(target.explode, 0.65) : target.explode;
    sneaker.setExplodeAmount(explodeVal);

    renderer.render(scene, camera);
  }
  animate();

  function syncLighting() {
    const isLight = currentTheme === 'light';
    const isHeritage = currentTheme === 'heritage';
    const isVhs = currentTheme === 'vhs';
    if (isGlowMode && !isLight) {
      ambientLight.color.set('#d9fff0');
      ambientLight.intensity = 0.28;
      keyLight.color.set('#e8fff4');
      keyLight.intensity = 0.85;
      mintRim.color.set('#4cff8f');
      mintRim.intensity = 6.2;
      coolFill.color.set('#4ed8c5');
      coolFill.intensity = 0.55;
      renderer.toneMappingExposure = 1.05;
      shadowDisc.material.opacity = 0.80;
    } else if (isLight) {
      ambientLight.color.set('#eef7f6');
      ambientLight.intensity = 1.08;
      keyLight.color.set('#ffffff');
      keyLight.intensity = 2.35;
      mintRim.color.set('#4ed8c5');
      mintRim.intensity = 3.2;
      coolFill.color.set('#d8ece9');
      coolFill.intensity = 0.95;
      renderer.toneMappingExposure = 1.24;
      shadowDisc.material.opacity = 0.32;
    } else if (isHeritage) {
      ambientLight.color.set('#fff5e6');
      ambientLight.intensity = 0.92;
      keyLight.color.set('#fff9ef');
      keyLight.intensity = 2.40;
      mintRim.color.set('#d6a465');
      mintRim.intensity = 4.6;
      coolFill.color.set('#c4505b');
      coolFill.intensity = 0.52;
      renderer.toneMappingExposure = 1.22;
      shadowDisc.material.opacity = 0.72;
    } else if (isVhs) {
      ambientLight.color.set('#e6ecf4');
      ambientLight.intensity = 0.88;
      keyLight.color.set('#ffffff');
      keyLight.intensity = 2.65;
      mintRim.color.set('#e12d39');
      mintRim.intensity = 5.4;
      coolFill.color.set('#cbd6e6');
      coolFill.intensity = 1.05;
      renderer.toneMappingExposure = 1.24;
      shadowDisc.material.opacity = 0.76;
    } else {
      ambientLight.color.set('#eef7f6');
      ambientLight.intensity = 0.72;
      keyLight.color.set('#f8fcfb');
      keyLight.intensity = 2.25;
      mintRim.color.set('#4ed8c5');
      mintRim.intensity = 4.6;
      coolFill.color.set('#a7e2da');
      coolFill.intensity = 0.88;
      renderer.toneMappingExposure = 1.18;
      shadowDisc.material.opacity = 0.66;
    }
    sneaker.setGlowMode(isGlowMode && !isLight);
    // Force immediate synchronous render regardless of reducedMotion or scroll visibility!
    renderer.render(scene, camera);
  }

  return {
    syncScroll: updateScrollProgress,
    setColorway(id) {
      if (!BAPESTA_COLORWAYS[id]) return;
      currentColorway = id;
      sneaker.setColorway(id);
      syncLighting();
      if (onColorwayChange) onColorwayChange(BAPESTA_COLORWAYS[id]);
    },
    getColorway() {
      return BAPESTA_COLORWAYS[currentColorway];
    },
    toggleExplode() {
      userExplodeToggle = !userExplodeToggle;
      renderer.render(scene, camera);
      return userExplodeToggle;
    },
    resetOrbit() {
      targetUserYaw = 0;
      targetUserPitch = 0;
      spinAngle = 0;
      autoSpin = true;
      userExplodeToggle = false;
      renderer.render(scene, camera);
    },
    setTheme(theme) {
      currentTheme = theme === 'light' || theme === 'heritage' || theme === 'vhs' ? theme : 'dark';
      syncLighting();
    },
    setGlow(enabled) {
      isGlowMode = Boolean(enabled);
      syncLighting();
    },
  };
}
