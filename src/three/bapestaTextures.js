import * as THREE from 'three';

/**
 * Deterministic PRNG so procedural vintage 1st-Camo patterns remain consistent across frames & sessions
 */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Generates an organic Harajuku 1st-Camo woodland olive texture on an offscreen HTMLCanvas
 */
export function createFirstCamoTexture(palette = ['#5d6a3e', '#3c4928', '#7d8452', '#26231c', '#4a3d2a']) {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = mulberry32(692005);

  // Warm olive base
  ctx.fillStyle = palette[0];
  ctx.fillRect(0, 0, size, size);

  const drawOrganicBlob = (cx, cy, rx, ry, color) => {
    const points = 11;
    const angles = [];
    for (let i = 0; i < points; i++) {
      const a = (i / points) * Math.PI * 2;
      const jitter = 0.62 + rand() * 0.65;
      angles.push({
        x: cx + Math.cos(a) * rx * jitter,
        y: cy + Math.sin(a) * ry * jitter,
      });
    }

    // Wrap across tile edges for seamless UV repeat
    for (let ox = -size; ox <= size; ox += size) {
      for (let oy = -size; oy <= size; oy += size) {
        ctx.beginPath();
        const last = angles[angles.length - 1];
        const first = angles[0];
        ctx.moveTo((last.x + first.x) * 0.5 + ox, (last.y + first.y) * 0.5 + oy);
        for (let i = 0; i < angles.length; i++) {
          const curr = angles[i];
          const next = angles[(i + 1) % angles.length];
          const mx = (curr.x + next.x) * 0.5;
          const my = (curr.y + next.y) * 0.5;
          ctx.quadraticCurveTo(curr.x + ox, curr.y + oy, mx + ox, my + oy);
        }
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
  };

  // Layer 1: Wide sage/khaki fields
  for (let i = 0; i < 24; i++) {
    drawOrganicBlob(rand() * size, rand() * size, 75 + rand() * 85, 55 + rand() * 75, palette[2]);
  }
  // Layer 2: Deep woodland olive shapes
  for (let i = 0; i < 30; i++) {
    drawOrganicBlob(rand() * size, rand() * size, 58 + rand() * 78, 42 + rand() * 68, palette[1]);
  }
  // Layer 3: Earthy bark brown accents
  for (let i = 0; i < 22; i++) {
    drawOrganicBlob(rand() * size, rand() * size, 48 + rand() * 64, 38 + rand() * 52, palette[4]);
  }
  // Layer 4: Crisp dark charcoal/espresso silhouettes (iconic Harajuku contrast)
  for (let i = 0; i < 26; i++) {
    drawOrganicBlob(rand() * size, rand() * size, 32 + rand() * 48, 26 + rand() * 42, palette[3]);
  }

  // Subtle glossy micro-leather grain
  ctx.globalAlpha = 0.045;
  for (let i = 0; i < 4200; i++) {
    ctx.fillStyle = rand() > 0.5 ? '#ffffff' : '#000000';
    ctx.fillRect(rand() * size, rand() * size, 2, 2);
  }
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1.35, 1.15);
  texture.anisotropy = 8;
  return texture;
}

/**
 * Generates Jeremy's signature City Camo texture + synchronized Glow-in-the-Dark emissiveMap
 * (Grey/Charcoal/White City Camo by day -> Phosphor Green #4CFF8F glow by night, inspired by IMG_7426)
 */
export function createCityCamoGlowTextures() {
  const size = 1024;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = size;
  glowCanvas.height = size;
  const gCtx = glowCanvas.getContext('2d');

  const rand = mulberry32(697426);

  // Mid-slate grey base
  cCtx.fillStyle = '#5c6266';
  cCtx.fillRect(0, 0, size, size);
  gCtx.fillStyle = '#000000';
  gCtx.fillRect(0, 0, size, size);

  const drawBlob = (ctx, cx, cy, rx, ry, color) => {
    const points = 11;
    const angles = [];
    for (let i = 0; i < points; i++) {
      const a = (i / points) * Math.PI * 2;
      const jitter = 0.62 + rand() * 0.62;
      angles.push({
        x: cx + Math.cos(a) * rx * jitter,
        y: cy + Math.sin(a) * ry * jitter,
      });
    }
    for (let ox = -size; ox <= size; ox += size) {
      for (let oy = -size; oy <= size; oy += size) {
        ctx.beginPath();
        const last = angles[angles.length - 1];
        const first = angles[0];
        ctx.moveTo((last.x + first.x) * 0.5 + ox, (last.y + first.y) * 0.5 + oy);
        for (let i = 0; i < angles.length; i++) {
          const curr = angles[i];
          const next = angles[(i + 1) % angles.length];
          ctx.quadraticCurveTo(curr.x + ox, curr.y + oy, (curr.x + next.x) * 0.5 + ox, (curr.y + next.y) * 0.5 + oy);
        }
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
  };

  // Dark charcoal urban patches
  for (let i = 0; i < 28; i++) {
    drawBlob(cCtx, rand() * size, rand() * size, 64 + rand() * 76, 48 + rand() * 68, '#2b2f33');
  }
  // Obsidian contrast shapes
  for (let i = 0; i < 22; i++) {
    drawBlob(cCtx, rand() * size, rand() * size, 42 + rand() * 52, 32 + rand() * 44, '#14171a');
  }
  // Light/white phosphor blobs (drawn identically onto BOTH colorCanvas & glowCanvas!)
  for (let i = 0; i < 24; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const rx = 44 + rand() * 56;
    const ry = 32 + rand() * 46;
    const points = 11;
    const angles = [];
    for (let k = 0; k < points; k++) {
      const a = (k / points) * Math.PI * 2;
      const jitter = 0.65 + rand() * 0.58;
      angles.push({ x: cx + Math.cos(a) * rx * jitter, y: cy + Math.sin(a) * ry * jitter });
    }
    [
      [cCtx, '#e4ece9'],
      [gCtx, '#4cff8f'],
    ].forEach(([ctx, col]) => {
      for (let ox = -size; ox <= size; ox += size) {
        for (let oy = -size; oy <= size; oy += size) {
          ctx.beginPath();
          const last = angles[angles.length - 1];
          const first = angles[0];
          ctx.moveTo((last.x + first.x) * 0.5 + ox, (last.y + first.y) * 0.5 + oy);
          for (let k = 0; k < angles.length; k++) {
            const curr = angles[k];
            const next = angles[(k + 1) % angles.length];
            ctx.quadraticCurveTo(curr.x + ox, curr.y + oy, (curr.x + next.x) * 0.5 + ox, (curr.y + next.y) * 0.5 + oy);
          }
          ctx.closePath();
          ctx.fillStyle = col;
          ctx.fill();
        }
      }
    });
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1.35, 1.15);
  map.anisotropy = 8;

  const emissiveMap = new THREE.CanvasTexture(glowCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.RepeatWrapping;
  emissiveMap.repeat.set(1.35, 1.15);
  emissiveMap.anisotropy = 8;

  return { map, emissiveMap };
}

/**
 * Generates the authentic Heritage Check woven twill fabric texture
 * (loaded from /images/heritage-check-tile.jpg with instant procedural fallback + diagonal twill bumpMap)
 */
export function createHeritageCheckTextures(onLoad) {
  // 1. Crisp diagonal wool-cashmere twill weave bump map
  const bSize = 256;
  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = bSize;
  bumpCanvas.height = bSize;
  const bCtx = bumpCanvas.getContext('2d');
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, bSize, bSize);
  const rand = mulberry32(692026);
  // Diagonal 45° twill ribs
  for (let i = -bSize; i < bSize * 2; i += 4) {
    bCtx.strokeStyle = i % 8 === 0 ? 'rgba(235,235,235,0.52)' : 'rgba(30,30,30,0.48)';
    bCtx.lineWidth = 1.6;
    bCtx.beginPath();
    bCtx.moveTo(i, 0);
    bCtx.lineTo(i + bSize, bSize);
    bCtx.stroke();
  }
  // Subtle yarn fiber micro-speckle
  for (let i = 0; i < 3000; i++) {
    bCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.14)';
    bCtx.fillRect(rand() * bSize, rand() * bSize, 1.5, 1.5);
  }
  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(9, 7);
  bumpMap.anisotropy = 8;

  // 2. Instant procedural Camel/Khaki/Black/White/Deep-Red check canvas (replaced via drawImage once JPG loads)
  const fSize = 1024;
  const fallbackCanvas = document.createElement('canvas');
  fallbackCanvas.width = fSize;
  fallbackCanvas.height = fSize;
  const fCtx = fallbackCanvas.getContext('2d');
  fCtx.fillStyle = '#bd8e56';
  fCtx.fillRect(0, 0, fSize, fSize);
  // Khaki alternate squares
  fCtx.fillStyle = '#827756';
  fCtx.fillRect(fSize * 0.5, 0, fSize * 0.5, fSize * 0.5);
  fCtx.fillRect(0, fSize * 0.5, fSize * 0.5, fSize * 0.5);
  // Black & crisp white check bands
  const drawBands = (isHoriz) => {
    const drawBar = (pos, thick, col) => {
      fCtx.fillStyle = col;
      if (isHoriz) fCtx.fillRect(0, pos, fSize, thick);
      else fCtx.fillRect(pos, 0, thick, fSize);
    };
    drawBar(fSize * 0.42, 48, '#151311');
    drawBar(fSize * 0.47, 72, '#f4efe4');
    drawBar(fSize * 0.54, 48, '#151311');
    drawBar(fSize * 0.495, 16, '#9e1f2a');
    drawBar(0, 28, '#f4efe4');
    drawBar(6, 12, '#9e1f2a');
  };
  drawBands(false);
  drawBands(true);

  const map = new THREE.CanvasTexture(fallbackCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  // Quarter panel UVs span ~0.52 x 0.39 -> repeat 2.2 x 2.2 shows crisp check cells, knots & monkeys!
  map.repeat.set(2.2, 2.2);
  map.offset.set(0.08, 0.12);
  map.anisotropy = 8;

  // 3. Draw actual high-res seamless woven Heritage Check tile directly onto CanvasTexture
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    fCtx.clearRect(0, 0, fSize, fSize);
    fCtx.drawImage(img, 0, 0, fSize, fSize);
    map.needsUpdate = true;
    if (onLoad) onLoad();
  };
  img.src = '/images/heritage-check-tile.jpg';

  return { map, bumpMap };
}

/**
 * Generates perforated vintage leather texture for the Bapesta toebox vamp
 */
export function createPerforatedLeatherTextures(baseHex = '#ede8dc') {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  cCtx.fillStyle = baseHex;
  cCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#cfcfcf';
  bCtx.fillRect(0, 0, size, size);

  // Subtle tumbled leather micro-grain
  const rand = mulberry32(991069);
  for (let i = 0; i < 3200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1 + rand() * 2.2;
    bCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.14)' : 'rgba(90,90,90,0.14)';
    bCtx.beginPath();
    bCtx.arc(x, y, r, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Signature radiating fan of Bapesta toebox perforations
  const rows = [
    { y: 155, count: 5, spread: 130 },
    { y: 205, count: 7, spread: 195 },
    { y: 255, count: 8, spread: 235 },
    { y: 305, count: 7, spread: 215 },
    { y: 355, count: 5, spread: 160 },
  ];

  rows.forEach((row) => {
    for (let i = 0; i < row.count; i++) {
      const frac = row.count === 1 ? 0.5 : i / (row.count - 1);
      const x = size * 0.5 + (frac - 0.5) * row.spread;
      const archOffset = Math.cos((frac - 0.5) * Math.PI) * 18;
      const y = row.y - archOffset;

      // Dark subtle hole on color map
      cCtx.fillStyle = 'rgba(20, 18, 15, 0.62)';
      cCtx.beginPath();
      cCtx.arc(x, y, 4.3, 0, Math.PI * 2);
      cCtx.fill();

      // Recessed dimple on bump map
      const grad = bCtx.createRadialGradient(x, y, 1, x, y, 6.5);
      grad.addColorStop(0, '#121212');
      grad.addColorStop(0.65, '#424242');
      grad.addColorStop(1, '#cfcfcf');
      bCtx.fillStyle = grad;
      bCtx.beginPath();
      bCtx.arc(x, y, 6.5, 0, Math.PI * 2);
      bCtx.fill();
    }
  });

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 8;

  return { map, bumpMap };
}

/**
 * Generates woven vintage tongue label texture ("BAPE STA // 069 ARCHIVE")
 */
export function createTongueLabelTexture(bgHex = '#f1ece0', fgHex = '#151612', accentHex = '#c9a75b') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven horizontal threads
  ctx.fillStyle = 'rgba(0,0,0,0.045)';
  for (let y = 0; y < 512; y += 6) {
    ctx.fillRect(0, y, 512, 2);
  }

  // Border framing
  ctx.strokeStyle = fgHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, 464, 464);

  // Shooting star mark top
  ctx.fillStyle = accentHex;
  ctx.beginPath();
  ctx.moveTo(212, 82);
  ctx.lineTo(226, 118);
  ctx.lineTo(265, 120);
  ctx.lineTo(234, 144);
  ctx.lineTo(245, 182);
  ctx.lineTo(212, 160);
  ctx.lineTo(179, 182);
  ctx.lineTo(190, 144);
  ctx.lineTo(159, 120);
  ctx.lineTo(198, 118);
  ctx.closePath();
  ctx.fill();

  // Tail bolt
  ctx.beginPath();
  ctx.moveTo(238, 126);
  ctx.lineTo(352, 98);
  ctx.lineTo(318, 142);
  ctx.lineTo(368, 134);
  ctx.lineTo(256, 168);
  ctx.closePath();
  ctx.fill();

  // Bold typographic mark
  ctx.fillStyle = fgHex;
  ctx.textAlign = 'center';
  ctx.font = '900 84px "Arial Black", Impact, sans-serif';
  ctx.fillText('BAPE', 256, 286);

  ctx.font = '800 54px "Arial Black", Impact, sans-serif';
  ctx.fillText('STA', 256, 352);

  // Vintage archive code
  ctx.fillStyle = accentHex;
  ctx.fillRect(92, 386, 328, 4);

  ctx.fillStyle = fgHex;
  ctx.font = '700 28px monospace';
  ctx.fillText('069 · BAPEBOY069', 256, 444);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates heel mustache stitched emblem texture
 */
export function createHeelTabTexture(bgHex = '#f1ece0', fgHex = '#151612') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 256);

  // Stitched border dash
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.setLineDash([12, 8]);
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 476, 220);
  ctx.setLineDash([]);

  ctx.fillStyle = fgHex;
  ctx.textAlign = 'center';
  ctx.font = '900 72px "Arial Black", Impact, sans-serif';
  ctx.fillText('BAPE STA', 256, 152);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates lateral midsole embossed "BAPE" relief texture
 */
export function createMidsoleEmbossTexture(bgHex = '#eae3d2', textHex = '#cec5b2') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 128);

  // Subtle rubber stipple
  const rand = mulberry32(42069);
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(rand() * 512, rand() * 128, 2, 2);
  }

  // Raised bar + classic BAPE lettering
  ctx.fillStyle = textHex;
  ctx.fillRect(28, 56, 130, 14);
  ctx.fillRect(354, 56, 130, 14);

  ctx.font = '900 58px "Arial Black", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BAPE', 256, 65);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/**
 * Generates crisp metallic dubrae engraving ("BAPE")
 */
export function createDubraeTexture(metalHex = '#d5b568', etchHex = '#59461a') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 192);
  grad.addColorStop(0, metalHex);
  grad.addColorStop(0.5, '#f5e2a8');
  grad.addColorStop(1, metalHex);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = etchHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(18, 18, 476, 156);

  ctx.fillStyle = etchHex;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 84px "Arial Black", Impact, sans-serif';
  ctx.fillText('BAPE', 256, 102);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
