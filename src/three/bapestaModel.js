import * as THREE from 'three';
import {
  createCityCamoGlowTextures,
  createDubraeTexture,
  createFirstCamoTexture,
  createHeelTabTexture,
  createHeritageCheckTextures,
  createMidsoleEmbossTexture,
  createPerforatedLeatherTextures,
  createTongueLabelTexture,
} from './bapestaTextures.js';

export const BAPESTA_COLORWAYS = {
  vhsChrome: {
    id: 'vhsChrome',
    name: '069 VHS Chrome',
    era: 'VHS DROP · LIQUID CHROME',
    subtitle: 'Liquid Chrome Patent · Matte Black Vamp · Crimson REC STA',
    swatch: ['#d8dee6', '#e12d39', '#111214'],
    camoMode: 'none',
    overlayColor: '#c9d1db',
    quarterColor: '#16181c',
    vampColor: '#17191d',
    staColor: '#d92634',
    eyestayColor: '#c9d1db',
    midsoleColor: '#eceff3',
    outsoleColor: '#111215',
    laceColor: '#181a1e',
    liningColor: '#121316',
    tongueColor: '#191b20',
    heelTabColor: '#d92634',
    heelTabInk: '#f4f6f9',
    metalColor: '#e4eaf0',
    metalEtch: '#121417',
    accentHex: '#e12d39',
    patentClearcoat: 1.0,
    patentRoughness: 0.06,
  },
  heritageCheck: {
    id: 'heritageCheck',
    name: '069 Heritage Check',
    era: 'CRAFT EDITION · CAMEL & DEEP RED',
    subtitle: 'Woven Check Twill · Deep Red Patent STA · Black & Cream Leather',
    swatch: ['#c4935b', '#9e1f2a', '#161412'],
    camoMode: 'heritageCheck',
    overlayColor: '#161412',
    quarterColor: '#ffffff',
    vampColor: '#f5f0e6',
    staColor: '#a31c28',
    eyestayColor: '#c4935b',
    midsoleColor: '#f3ede2',
    outsoleColor: '#141210',
    laceColor: '#f6f1e7',
    liningColor: '#161412',
    tongueColor: '#f4eee3',
    heelTabColor: '#9e1f2a',
    heelTabInk: '#f5f0e6',
    metalColor: '#d2a661',
    metalEtch: '#1c1510',
    accentHex: '#a31c28',
    patentClearcoat: 0.78,
    patentRoughness: 0.20,
  },
  mint069: {
    id: 'mint069',
    name: '069 Mint Patent',
    era: 'SIGNATURE PAIR · @BAPEBOY069',
    subtitle: 'Mint Teal Patent · Crisp White Vamp · Chrome Dubrae',
    swatch: ['#3bc8b6', '#f4f7f6', '#c8d2d0'],
    camoMode: 'none',
    overlayColor: '#36c2b0',
    quarterColor: '#f5f8f7',
    vampColor: '#f5f8f7',
    staColor: '#36c2b0',
    eyestayColor: '#36c2b0',
    midsoleColor: '#f4f7f6',
    outsoleColor: '#2ea898',
    laceColor: '#f7faf9',
    liningColor: '#f1f5f4',
    tongueColor: '#f5f8f7',
    heelTabColor: '#36c2b0',
    heelTabInk: '#f5f8f7',
    metalColor: '#d7dfe2',
    metalEtch: '#243130',
    accentHex: '#4ed8c5',
    patentClearcoat: 1.0,
    patentRoughness: 0.08,
  },
  cityGlow: {
    id: 'cityGlow',
    name: 'City Camo Glow',
    era: 'GLOW-IN-THE-DARK · 069 NIGHT',
    subtitle: 'Urban Grey City Camo · Phosphor Green Glow · Black Outsole',
    swatch: ['#4cff8f', '#5c6266', '#14171a'],
    camoMode: 'cityGlow',
    overlayColor: '#ffffff',
    quarterColor: '#ffffff',
    vampColor: '#24282b',
    staColor: '#e6efec',
    eyestayColor: '#202427',
    midsoleColor: '#e6ecea',
    outsoleColor: '#161a1c',
    laceColor: '#1b1f22',
    liningColor: '#191c1e',
    tongueColor: '#25292d',
    heelTabColor: '#191d20',
    heelTabInk: '#4cff8f',
    metalColor: '#cfd8d5',
    metalEtch: '#15201c',
    accentHex: '#4cff8f',
    patentClearcoat: 1.0,
    patentRoughness: 0.11,
  },
  iceGrey: {
    id: 'iceGrey',
    name: '069 Ice Grey',
    era: 'DAILY ROTATION · PURPLE STACK',
    subtitle: 'Cool Wolf Grey Patent · Crisp White · Silver STA',
    swatch: ['#8c959b', '#f2f4f5', '#2a2e32'],
    camoMode: 'none',
    overlayColor: '#8d969c',
    quarterColor: '#f2f4f5',
    vampColor: '#f2f4f5',
    staColor: '#7a838a',
    eyestayColor: '#8d969c',
    midsoleColor: '#f0f2f3',
    outsoleColor: '#7b848b',
    laceColor: '#f5f7f8',
    liningColor: '#eceff1',
    tongueColor: '#f2f4f5',
    heelTabColor: '#8d969c',
    heelTabInk: '#f2f4f5',
    metalColor: '#dbe0e5',
    metalEtch: '#2b3036',
    accentHex: '#9aa4ab',
    patentClearcoat: 1.0,
    patentRoughness: 0.09,
  },
  camo069: {
    id: 'camo069',
    name: '1st Camo Archive',
    era: '2005 · NIGO ERA',
    subtitle: 'Olive Woodland Patent · Cream STA · Vintage Gum Sole',
    swatch: ['#5d6a3e', '#ede8dc', '#9c6e3b'],
    camoMode: 'firstCamo',
    overlayColor: '#ffffff',
    quarterColor: '#ffffff',
    vampColor: '#ede8dc',
    staColor: '#f0eadb',
    eyestayColor: '#ede8dc',
    midsoleColor: '#ebe4d4',
    outsoleColor: '#9c6c3b',
    laceColor: '#f2ece0',
    liningColor: '#ece5d6',
    tongueColor: '#f1ece0',
    heelTabColor: '#f0eadb',
    heelTabInk: '#1b1d17',
    metalColor: '#d2b05c',
    metalEtch: '#574417',
    accentHex: '#c9a75b',
    patentClearcoat: 1.0,
    patentRoughness: 0.14,
  },
};

// =========================================================================
// Parametric Sneaker Last Math (Heel u=0 at x=-1.52 -> Toe u=1 at x=+1.72)
// =========================================================================
const X_HEEL = -1.52;
const X_TOE = 1.72;
const SHOE_LEN = X_TOE - X_HEEL;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Half-width of the sneaker footprint at longitudinal fraction u in [0, 1] */
function footHalfWidth(u) {
  const t = clamp(u, 0, 1);
  if (t < 0.14) {
    // Rounded heel cup
    const k = t / 0.14;
    return 0.49 * Math.sqrt(Math.max(0.0001, 1 - (1 - k) * (1 - k)));
  }
  if (t > 0.78) {
    // Iconic rounded chunky Bapesta toebox dome
    const k = (t - 0.78) / 0.22;
    return 0.615 * Math.sqrt(Math.max(0.0001, 1 - k * k));
  }
  // Waist tuck to wide forefoot ball
  const mid = (t - 0.14) / (0.78 - 0.14);
  const waistDip = -0.055 * Math.sin(mid * Math.PI) * (1 - mid * 0.45);
  const forefootFlare = 0.125 * smoothstep(0.28, 0.88, mid);
  return 0.49 + waistDip + forefootFlare;
}

/** Subtle anatomical medial/lateral curve along length */
function footCenterZ(u) {
  const t = clamp(u, 0, 1);
  return Math.sin(t * Math.PI * 1.15) * 0.045 - 0.015;
}

/** Upper silhouette roof height at longitudinal fraction u */
function upperRoofY(u) {
  const t = clamp(u, 0, 1);
  const soleTop = 0.43;

  // Toe bumper roll
  if (t > 0.91) {
    const k = (t - 0.91) / 0.09;
    return soleTop + 0.30 * Math.sqrt(Math.max(0.0001, 1 - k * k));
  }
  // Toebox gently sloping up toward throat
  if (t >= 0.68) {
    const k = (t - 0.68) / (0.91 - 0.68);
    return 0.84 - 0.11 * smoothstep(0, 1, k);
  }
  // Lace throat climbing up to ankle top eyestay peak
  if (t >= 0.35) {
    const k = (t - 0.35) / (0.68 - 0.35);
    return 1.25 - 0.41 * smoothstep(0, 1, k);
  }
  // Ankle collar scoop dipping gracefully then rising to heel tab crest
  const k = t / 0.35; // 0 at heel, 1 at eyestay peak
  const scoop = -0.25 * Math.sin(k * Math.PI);
  const baseLine = 1.14 + 0.11 * k;
  return baseLine + scoop;
}

/** Evaluate 3D point on sculpted upper surface for (u in [0,1], angle in [-pi/2, +pi/2]) */
function sampleUpperSurface(u, angle, radialOffset = 0) {
  const x = X_HEEL + u * SHOE_LEN;
  const hw = footHalfWidth(u);
  const cz = footCenterZ(u);
  const soleTop = 0.425;
  const roof = upperRoofY(u);
  const h = Math.max(0.04, roof - soleTop);

  // s = sin(angle) in [-1, 1], c = cos(angle) in [0, 1]
  const s = Math.sin(angle);
  const c = Math.cos(angle);

  // Athletic AF1/Bapesta boxy-yet-rounded cross section
  const sideSign = s < 0 ? -1 : 1;
  const zFactor = sideSign * Math.pow(Math.abs(s), 0.72);
  // Subtle inward taper toward top collar/vamp
  const collarTaper = 1 - 0.24 * Math.pow(c, 1.35) * (1 - smoothstep(0.75, 0.96, u) * 0.45);
  const z = cz + zFactor * (hw * collarTaper + radialOffset);

  const yCurve = Math.pow(c, 0.68);
  const y = soleTop + yCurve * h + c * radialOffset * 0.75;

  return new THREE.Vector3(x, y, z);
}

/** Build a smooth lofted curved panel mesh over a subregion of the sneaker last */
function createLastPanelGeometry({
  uMin = 0.01,
  uMax = 0.995,
  uSegs = 48,
  vMin = -Math.PI * 0.5,
  vMax = Math.PI * 0.5,
  vSegs = 28,
  radialOffset = 0,
  collarCutout = false,
  sidewallMaxV = null,
}) {
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iu = 0; iu <= uSegs; iu++) {
    const uFrac = iu / uSegs;
    const u = uMin + uFrac * (uMax - uMin);

    for (let iv = 0; iv <= vSegs; iv++) {
      const vFrac = iv / vSegs;
      let angle = vMin + vFrac * (vMax - vMin);

      // Optional sidewall clipping (for mudguard / heel foxing)
      if (sidewallMaxV !== null) {
        const limit = typeof sidewallMaxV === 'function' ? sidewallMaxV(u) : sidewallMaxV;
        if (Math.abs(angle) < limit) {
          angle = angle < 0 ? -limit : limit;
        }
      }

      // Collar + lace throat opening on main shell
      if (collarCutout && u > 0.07 && u < 0.66) {
        const openingWidth =
          u < 0.36
            ? 0.68 * Math.sin(((u - 0.07) / (0.36 - 0.07)) * Math.PI * 0.5 + Math.PI * 0.12)
            : 0.56 * (1 - smoothstep(0.36, 0.66, u)) + 0.16;
        if (Math.abs(angle) < openingWidth) {
          angle = angle < 0 ? -openingWidth : openingWidth;
        }
      }

      const pt = sampleUpperSurface(u, angle, radialOffset);
      positions.push(pt.x, pt.y, pt.z);
      uvs.push(u, (angle + Math.PI * 0.5) / Math.PI);
    }
  }

  const stride = vSegs + 1;
  for (let iu = 0; iu < uSegs; iu++) {
    for (let iv = 0; iv < vSegs; iv++) {
      const a = iu * stride + iv;
      const b = (iu + 1) * stride + iv;
      const c = (iu + 1) * stride + (iv + 1);
      const d = iu * stride + (iv + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  geom.computeVertexNormals();
  return geom;
}

/** Build footprint 2D THREE.Shape for sole & midsole extrusion */
function createSoleFootprintShape(scale = 1.0) {
  const shape = new THREE.Shape();
  const samples = 44;
  const pts = [];

  // Lateral perimeter (heel -> toe)
  for (let i = 0; i <= samples; i++) {
    const u = i / samples;
    const x = X_HEEL + u * SHOE_LEN;
    const z = footCenterZ(u) + footHalfWidth(u) * scale;
    pts.push(new THREE.Vector2(x, z));
  }
  // Medial perimeter (toe -> heel)
  for (let i = samples - 1; i >= 1; i--) {
    const u = i / samples;
    const x = X_HEEL + u * SHOE_LEN;
    const z = footCenterZ(u) - footHalfWidth(u) * scale;
    pts.push(new THREE.Vector2(x, z));
  }

  shape.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i].x, pts[i].y);
  }
  shape.closePath();
  return shape;
}

/**
 * Creates the iconic 3D Bapesta Shooting-Star Lightning Bolt ("STA") emblem
 * and conformally wraps it onto the lateral (+1) or medial (-1) curved quarter panel!
 */
function createConformalSTAGeometry(side = 1) {
  const shape = new THREE.Shape();
  // Iconic 5-point shooting star + sweeping double-stepped lightning bolt tail
  // Coordinates in shoe space: X along length, Y vertical height
  const starCx = 0.22;
  const starCy = 0.72;
  const rOut = 0.265;
  const rIn = 0.112;

  // Star vertices (starting top point, going clockwise, then branching into bolt tail toward heel)
  const pt = (deg, r) => [
    starCx + Math.cos((deg * Math.PI) / 180) * r,
    starCy + Math.sin((deg * Math.PI) / 180) * r,
  ];

  const [pTopX, pTopY] = pt(82, rOut);
  const [pTopRightInX, pTopRightInY] = pt(46, rIn);
  const [pRightX, pRightY] = pt(10, rOut);
  const [pBotRightInX, pBotRightInY] = pt(-26, rIn);
  const [pBotRightX, pBotRightY] = pt(-62, rOut);
  const [pBotInX, pBotInY] = pt(-98, rIn);
  const [pBotLeftX, pBotLeftY] = pt(-134, rOut);
  const [pLeftInX, pLeftInY] = pt(-170, rIn);

  shape.moveTo(pTopX, pTopY);
  shape.lineTo(pTopRightInX, pTopRightInY);
  shape.lineTo(pRightX, pRightY);
  shape.lineTo(pBotRightInX, pBotRightInY);
  shape.lineTo(pBotRightX, pBotRightY);
  shape.lineTo(pBotInX, pBotInY);
  shape.lineTo(pBotLeftX, pBotLeftY);

  // Lower edge of sweeping lightning tail flowing back flush into heel collar
  shape.lineTo(-0.32, 0.70);
  shape.lineTo(-0.27, 0.77);
  shape.lineTo(-0.76, 0.78);
  shape.lineTo(-1.20, 0.90);

  // Tail end curving seamlessly into heel
  shape.lineTo(-1.16, 0.99);

  // Upper edge of sweeping lightning bolt tail returning to star's upper-left notch
  shape.lineTo(-0.72, 0.87);
  shape.lineTo(-0.39, 0.86);
  shape.lineTo(-0.44, 0.80);
  shape.lineTo(pLeftInX, pLeftInY + 0.08);
  shape.closePath();

  const extrudeGeom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.032,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 2,
    bevelSize: 0.01,
    bevelThickness: 0.01,
    curveSegments: 16,
  });

  // Project smoothly along sneaker waist & gentle heel taper so STA hugs the upper seamlessly from 360°
  const pos = extrudeGeom.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vz = pos.getZ(i);

    const u = clamp((vx - X_HEEL) / SHOE_LEN, 0.08, 0.88);
    const hw = footHalfWidth(u);
    const cz = footCenterZ(u);
    const heelHug = 0.89 - 0.09 * smoothstep(0.32, 0.08, u);
    const surfaceHalfZ = hw * heelHug + 0.008;
    const finalZ = cz + side * (surfaceHalfZ + vz);
    pos.setZ(i, finalZ);
  }

  // Flip winding if on medial (-1) side so normals point outward
  if (side < 0) {
    const idx = extrudeGeom.index;
    if (idx) {
      for (let i = 0; i < idx.count; i += 3) {
        const tmp = idx.getX(i + 1);
        idx.setX(i + 1, idx.getX(i + 2));
        idx.setX(i + 2, tmp);
      }
      idx.needsUpdate = true;
    } else {
      for (let i = 0; i < pos.count; i += 3) {
        const x1 = pos.getX(i + 1), y1 = pos.getY(i + 1), z1 = pos.getZ(i + 1);
        pos.setXYZ(i + 1, pos.getX(i + 2), pos.getY(i + 2), pos.getZ(i + 2));
        pos.setXYZ(i + 2, x1, y1, z1);
      }
    }
  }

  pos.needsUpdate = true;
  extrudeGeom.computeVertexNormals();
  return extrudeGeom;
}

/**
 * Builds the complete sculptural 3D Vintage Bapesta Low Sneaker with live colorway switching
 * and exploded-layer animation handles!
 */
export function createBapestaSneaker(initialColorwayId = 'heritageCheck', onTextureReady = null) {
  const root = new THREE.Group();
  root.name = 'BapestaLowFS001';

  // Explodable architectural sub-groups for subtle scroll/inspect separation
  const soleGroup = new THREE.Group();
  const upperGroup = new THREE.Group();
  const staGroup = new THREE.Group();
  const hardwareGroup = new THREE.Group();
  root.add(soleGroup, upperGroup, staGroup, hardwareGroup);

  // Shared procedural + woven textures
  const camoTexture = createFirstCamoTexture();
  const cityGlowTextures = createCityCamoGlowTextures();
  const heritageTextures = createHeritageCheckTextures(onTextureReady);
  const perfBase = createPerforatedLeatherTextures('#f5f0e6');
  let activeColorwayId = initialColorwayId;
  let glowActive = false;

  // Materials registry for instant smooth colorway updates
  const mats = {
    outsole: new THREE.MeshStandardMaterial({
      color: '#9c6c3b',
      roughness: 0.76,
      metalness: 0.02,
    }),
    midsole: new THREE.MeshStandardMaterial({
      color: '#ebe4d4',
      roughness: 0.62,
      metalness: 0.02,
    }),
    midsoleEmboss: new THREE.MeshStandardMaterial({
      map: createMidsoleEmbossTexture('#ebe4d4', '#cfc6b3'),
      roughness: 0.58,
      metalness: 0.02,
    }),
    overlay: new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      map: camoTexture,
      roughness: 0.14,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      reflectivity: 0.95,
    }),
    quarter: new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      map: camoTexture,
      roughness: 0.16,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 0.9,
    }),
    vamp: new THREE.MeshPhysicalMaterial({
      color: '#ffffff',
      map: perfBase.map,
      bumpMap: perfBase.bumpMap,
      bumpScale: 0.018,
      roughness: 0.24,
      metalness: 0.02,
      clearcoat: 0.72,
      clearcoatRoughness: 0.14,
    }),
    eyestay: new THREE.MeshPhysicalMaterial({
      color: '#ede8dc',
      roughness: 0.16,
      metalness: 0.03,
      clearcoat: 0.95,
      clearcoatRoughness: 0.09,
    }),
    sta: new THREE.MeshPhysicalMaterial({
      color: '#f0eadb',
      roughness: 0.11,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      reflectivity: 1.0,
    }),
    lining: new THREE.MeshStandardMaterial({
      color: '#ece5d6',
      roughness: 0.92,
      metalness: 0.0,
    }),
    interior: new THREE.MeshStandardMaterial({
      color: '#171814',
      roughness: 0.95,
      side: THREE.DoubleSide,
    }),
    tongue: new THREE.MeshStandardMaterial({
      color: '#f1ece0',
      roughness: 0.78,
      metalness: 0.02,
    }),
    tongueLabel: new THREE.MeshStandardMaterial({
      map: createTongueLabelTexture(),
      roughness: 0.65,
      metalness: 0.04,
    }),
    heelTab: new THREE.MeshPhysicalMaterial({
      map: createHeelTabTexture(),
      roughness: 0.22,
      clearcoat: 0.75,
      clearcoatRoughness: 0.12,
    }),
    laces: new THREE.MeshStandardMaterial({
      color: '#f2ece0',
      roughness: 0.84,
      metalness: 0.0,
    }),
    metal: new THREE.MeshStandardMaterial({
      color: '#d2b05c',
      roughness: 0.22,
      metalness: 0.88,
    }),
    dubrae: new THREE.MeshStandardMaterial({
      map: createDubraeTexture(),
      roughness: 0.24,
      metalness: 0.82,
    }),
  };

  // =========================================================================
  // 1. OUTSOLE + RUBBER TRACTION LUGS + CHUNKY MIDSOLE
  // =========================================================================
  const outsoleShape = createSoleFootprintShape(1.03);
  const outsoleGeom = new THREE.ExtrudeGeometry(outsoleShape, {
    depth: 0.095,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.022,
    bevelSegments: 3,
  });
  outsoleGeom.rotateX(Math.PI * 0.5);
  const outsoleMesh = new THREE.Mesh(outsoleGeom, mats.outsole);
  outsoleMesh.position.y = 0.115;
  outsoleMesh.castShadow = true;
  outsoleMesh.receiveShadow = true;
  soleGroup.add(outsoleMesh);

  // Subtle concentric pivot rings embossed underneath the outsole (for Chapter 03 sole reveal!)
  [0.14, 0.27, 0.39].forEach((radius) => {
    const pivotRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.012, 8, 28),
      mats.outsole
    );
    pivotRing.rotation.x = Math.PI * 0.5;
    pivotRing.position.set(0.74, 0.008, 0.03);
    soleGroup.add(pivotRing);
  });
  [0.14, 0.26].forEach((radius) => {
    const heelRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.012, 8, 24),
      mats.outsole
    );
    heelRing.rotation.x = Math.PI * 0.5;
    heelRing.position.set(-0.92, 0.008, -0.01);
    soleGroup.add(heelRing);
  });

  // Chunky signature Bapesta midsole
  const midsoleShape = createSoleFootprintShape(1.015);
  const midsoleGeom = new THREE.ExtrudeGeometry(midsoleShape, {
    depth: 0.305,
    bevelEnabled: true,
    bevelThickness: 0.024,
    bevelSize: 0.02,
    bevelSegments: 4,
  });
  midsoleGeom.rotateX(Math.PI * 0.5);
  const midsoleMesh = new THREE.Mesh(midsoleGeom, mats.midsole);
  midsoleMesh.position.y = 0.435;
  midsoleMesh.castShadow = true;
  midsoleMesh.receiveShadow = true;
  soleGroup.add(midsoleMesh);

  // Stitched foxing groove running 360° along upper midsole rim
  const foxingPts = [];
  for (let i = 0; i < 64; i++) {
    const tPerimeter = i / 64;
    const uu = tPerimeter <= 0.5 ? tPerimeter * 2 : (1 - tPerimeter) * 2;
    const ss = tPerimeter <= 0.5 ? 1 : -1;
    foxingPts.push(
      new THREE.Vector3(
        X_HEEL + uu * SHOE_LEN,
        0.405,
        footCenterZ(uu) + ss * footHalfWidth(uu) * 1.032
      )
    );
  }
  const foxingCurve = new THREE.CatmullRomCurve3(foxingPts, true);
  const foxingTube = new THREE.Mesh(
    new THREE.TubeGeometry(foxingCurve, 96, 0.011, 8, true),
    mats.midsole
  );
  soleGroup.add(foxingTube);

  // Sculpted lateral "BAPE" embossed midsole heel plaque
  const embossPlane = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.125, 0.028),
    mats.midsoleEmboss
  );
  embossPlane.position.set(-0.78, 0.275, footCenterZ(0.23) + footHalfWidth(0.23) * 1.015);
  embossPlane.rotation.y = -0.05;
  soleGroup.add(embossPlane);

  // =========================================================================
  // 2. MULTI-PANEL SCULPTED UPPER (Vamp, Quarters, Mudguard, Heel, Eyestay)
  // =========================================================================

  // Base inner shell (gives watertight volume & interior dark sockliner depth)
  const innerShell = new THREE.Mesh(
    createLastPanelGeometry({
      uMin: 0.02,
      uMax: 0.992,
      uSegs: 42,
      vSegs: 28,
      radialOffset: -0.018,
      collarCutout: true,
    }),
    mats.interior
  );
  upperGroup.add(innerShell);

  // Perforated Toebox Vamp (u: 0.62 -> 0.96, top arch)
  const vampMesh = new THREE.Mesh(
    createLastPanelGeometry({
      uMin: 0.61,
      uMax: 0.955,
      uSegs: 28,
      vMin: -Math.PI * 0.44,
      vMax: Math.PI * 0.44,
      vSegs: 24,
      radialOffset: 0.0,
    }),
    mats.vamp
  );
  vampMesh.castShadow = true;
  vampMesh.receiveShadow = true;
  upperGroup.add(vampMesh);

  // Midfoot Quarter Panels (Lateral & Medial)
  const quarterLat = new THREE.Mesh(
    createLastPanelGeometry({
      uMin: 0.20,
      uMax: 0.72,
      uSegs: 30,
      vMin: 0.34,
      vMax: Math.PI * 0.5,
      vSegs: 16,
      radialOffset: 0.004,
    }),
    mats.quarter
  );
  quarterLat.castShadow = true;
  quarterLat.receiveShadow = true;
  upperGroup.add(quarterLat);

  const quarterMed = new THREE.Mesh(
    createLastPanelGeometry({
      uMin: 0.20,
      uMax: 0.72,
      uSegs: 30,
      vMin: -Math.PI * 0.5,
      vMax: -0.34,
      vSegs: 16,
      radialOffset: 0.004,
    }),
    mats.quarter
  );
  quarterMed.castShadow = true;
  quarterMed.receiveShadow = true;
  upperGroup.add(quarterMed);

  // Front Mudguard Wrap Overlay (glossy patent / 1st Camo wrapping front toe!)
  const mudguardLat = new THREE.Mesh(
    createLastPanelGeometry({
      uMin: 0.70,
      uMax: 0.996,
      uSegs: 28,
      vMin: 0.56,
      vMax: Math.PI * 0.5,
      vSegs: 14,
      radialOffset: 0.017,
      sidewallMaxV: (u) => 0.96 - 0.62 * smoothstep(0.86, 0.99, u),
    }),
    mats.overlay
  );
  mudguardLat.castShadow = true;
  upperGroup.add(mudguardLat);

  const mudguardMed = new THREE.Mesh(
    createLastPanelGeometry({
      uMin: 0.70,
      uMax: 0.996,
      uSegs: 28,
      vMin: -Math.PI * 0.5,
      vMax: -0.56,
      vSegs: 14,
      radialOffset: 0.017,
      sidewallMaxV: (u) => 0.96 - 0.62 * smoothstep(0.86, 0.99, u),
    }),
    mats.overlay
  );
  mudguardMed.castShadow = true;
  upperGroup.add(mudguardMed);

  // Toe bumper front wrap closing the mudguard seamlessly around the tip
  const toeFrontWrap = new THREE.Mesh(
    createLastPanelGeometry({
      uMin: 0.89,
      uMax: 0.997,
      uSegs: 16,
      vMin: -Math.PI * 0.5,
      vMax: Math.PI * 0.5,
      vSegs: 24,
      radialOffset: 0.017,
    }),
    mats.overlay
  );
  toeFrontWrap.castShadow = true;
  upperGroup.add(toeFrontWrap);

  // Rear Heel Foxing Counter Overlay (glossy 1st Camo / Patent wrap around back)
  const heelWrap = new THREE.Mesh(
    createLastPanelGeometry({
      uMin: 0.008,
      uMax: 0.30,
      uSegs: 24,
      vMin: -Math.PI * 0.5,
      vMax: Math.PI * 0.5,
      vSegs: 28,
      radialOffset: 0.017,
      collarCutout: true,
    }),
    mats.overlay
  );
  heelWrap.castShadow = true;
  upperGroup.add(heelWrap);

  // Sculpted Eyestay Lace Panels (Lateral & Medial strips framing the tongue)
  [1, -1].forEach((side) => {
    const eyestay = new THREE.Mesh(
      createLastPanelGeometry({
        uMin: 0.34,
        uMax: 0.72,
        uSegs: 24,
        vMin: side > 0 ? 0.28 : -0.62,
        vMax: side > 0 ? 0.62 : -0.28,
        vSegs: 10,
        radialOffset: 0.024,
      }),
      mats.eyestay
    );
    eyestay.castShadow = true;
    upperGroup.add(eyestay);
  });

  // =========================================================================
  // 3. PADDED ANKLE COLLAR, PUFFY TONGUE, HEEL MUSTACHE TAB & WOVEN LABEL
  // =========================================================================

  // Plush padded ankle collar tube tracing the U-shaped opening
  const collarPts = [];
  const collarSteps = 34;
  for (let i = 0; i <= collarSteps; i++) {
    const frac = i / collarSteps;
    const theta = (frac - 0.5) * Math.PI * 1.75;
    const u = 0.075 + (1 - Math.cos(theta * 0.55)) * 0.34;
    const side = Math.sin(theta);
    const hw = footHalfWidth(clamp(u, 0.05, 0.45));
    const cz = footCenterZ(clamp(u, 0.05, 0.45));
    const x = X_HEEL + clamp(u, 0.04, 0.44) * SHOE_LEN;
    const y = upperRoofY(clamp(u, 0.04, 0.44)) + 0.012;
    const z = cz + side * hw * 0.78;
    collarPts.push(new THREE.Vector3(x, y, z));
  }
  const collarCurve = new THREE.CatmullRomCurve3(collarPts, false);
  const collarMesh = new THREE.Mesh(
    new THREE.TubeGeometry(collarCurve, 48, 0.068, 12, false),
    mats.lining
  );
  collarMesh.castShadow = true;
  upperGroup.add(collarMesh);

  // Curved Heel Mustache Tab at rear top crest
  const heelTabGeom = new THREE.CylinderGeometry(0.28, 0.29, 0.21, 24, 1, true, Math.PI * 0.72, Math.PI * 0.56);
  const heelTabMesh = new THREE.Mesh(heelTabGeom, mats.heelTab);
  heelTabMesh.position.set(X_HEEL + 0.30, 1.045, footCenterZ(0.06));
  heelTabMesh.rotation.z = 0.16;
  upperGroup.add(heelTabMesh);

  // Sculpted Puffy Tongue rising naturally along the instep
  const tongueGeom = createLastPanelGeometry({
    uMin: 0.30,
    uMax: 0.70,
    uSegs: 24,
    vMin: -0.34,
    vMax: 0.34,
    vSegs: 14,
    radialOffset: 0.032,
  });
  const tPos = tongueGeom.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    const vx = tPos.getX(i);
    const u = clamp((vx - X_HEEL) / SHOE_LEN, 0, 1);
    const tipLift = smoothstep(0.48, 0.30, u) * 0.14;
    tPos.setY(i, tPos.getY(i) + tipLift);
    tPos.setX(i, vx - tipLift * 0.25);
  }
  tPos.needsUpdate = true;
  tongueGeom.computeVertexNormals();
  const tongueMesh = new THREE.Mesh(tongueGeom, mats.tongue);
  tongueMesh.castShadow = true;
  upperGroup.add(tongueMesh);

  // Woven "BAPE STA // 069 ARCHIVE" Tongue Tag
  const tongueTag = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.018, 0.26),
    mats.tongueLabel
  );
  tongueTag.position.set(X_HEEL + 0.33 * SHOE_LEN, 1.375, footCenterZ(0.33));
  tongueTag.rotation.z = -0.78;
  upperGroup.add(tongueTag);

  // =========================================================================
  // 4. EYELETS, CRISSCROSS 3D LACES & METALLIC "BAPE" DUBRAE
  // =========================================================================
  const laceRows = 6;
  const eyeletPositions = [];

  for (let i = 0; i < laceRows; i++) {
    const frac = i / (laceRows - 1);
    const u = 0.67 - frac * 0.28;
    const ptL = sampleUpperSurface(u, 0.42, 0.032);
    const ptR = sampleUpperSurface(u, -0.42, 0.032);
    eyeletPositions.push({ u, ptL, ptR });

    [ptL, ptR].forEach((pt, idx) => {
      const grommet = new THREE.Mesh(
        new THREE.TorusGeometry(0.025, 0.0085, 8, 16),
        mats.metal
      );
      grommet.position.copy(pt);
      grommet.lookAt(pt.x, pt.y + 0.2, pt.z + (idx === 0 ? 1 : -1));
      hardwareGroup.add(grommet);
    });
  }

  // Bottom horizontal bar lace (holds metallic BAPE dubrae!)
  const barMid = eyeletPositions[0].ptL.clone().lerp(eyeletPositions[0].ptR, 0.5);
  barMid.y += 0.068;
  const bottomBarCurve = new THREE.CatmullRomCurve3([
    eyeletPositions[0].ptL,
    barMid,
    eyeletPositions[0].ptR,
  ]);
  const bottomBarLace = new THREE.Mesh(
    new THREE.TubeGeometry(bottomBarCurve, 20, 0.019, 8, false),
    mats.laces
  );
  hardwareGroup.add(bottomBarLace);

  // Metallic Engraved "BAPE" Lace Dubrae plaque right on the bottom lace!
  const dubrae = new THREE.Mesh(
    new THREE.BoxGeometry(0.115, 0.024, 0.24),
    mats.dubrae
  );
  dubrae.position.set(barMid.x + 0.012, barMid.y + 0.022, barMid.z);
  dubrae.rotation.z = -0.56;
  dubrae.castShadow = true;
  hardwareGroup.add(dubrae);

  // Crisscross 3D shoelace strands weaving up the tongue
  for (let i = 0; i < laceRows - 1; i++) {
    const a = eyeletPositions[i];
    const b = eyeletPositions[i + 1];

    const mid1 = a.ptL.clone().lerp(b.ptR, 0.5);
    mid1.y += 0.072;
    const strand1 = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a.ptL, mid1, b.ptR]), 16, 0.02, 7, false),
      mats.laces
    );
    hardwareGroup.add(strand1);

    const mid2 = a.ptR.clone().lerp(b.ptL, 0.5);
    mid2.y += 0.088;
    const strand2 = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a.ptR, mid2, b.ptL]), 16, 0.02, 7, false),
      mats.laces
    );
    hardwareGroup.add(strand2);
  }

  // =========================================================================
  // 5. CONFORMAL 3D SHOOTING-STAR LIGHTNING BOLT ("STA") ON BOTH SIDES
  // =========================================================================
  const staLateral = new THREE.Mesh(createConformalSTAGeometry(1), mats.sta);
  staLateral.castShadow = true;
  staLateral.receiveShadow = true;
  staGroup.add(staLateral);

  const staMedial = new THREE.Mesh(createConformalSTAGeometry(-1), mats.sta);
  staMedial.castShadow = true;
  staMedial.receiveShadow = true;
  staGroup.add(staMedial);

  // Center sneaker nicely in world coordinates
  root.position.set(-0.08, -0.58, 0);

  // =========================================================================
  // LIVE COLORWAY SWITCHER API
  // =========================================================================
  function applyGlowState() {
    const cw = BAPESTA_COLORWAYS[activeColorwayId] || BAPESTA_COLORWAYS.heritageCheck;
    const isCityGlow = cw.camoMode === 'cityGlow';

    if (isCityGlow) {
      mats.overlay.emissive.set('#4cff8f');
      mats.overlay.emissiveMap = cityGlowTextures.emissiveMap;
      mats.overlay.emissiveIntensity = glowActive ? 1.55 : 0.22;

      mats.quarter.emissive.set('#4cff8f');
      mats.quarter.emissiveMap = cityGlowTextures.emissiveMap;
      mats.quarter.emissiveIntensity = glowActive ? 1.45 : 0.20;
    } else {
      mats.overlay.emissive.set('#000000');
      mats.overlay.emissiveMap = null;
      mats.overlay.emissiveIntensity = 0;

      mats.quarter.emissive.set('#000000');
      mats.quarter.emissiveMap = null;
      mats.quarter.emissiveIntensity = 0;
    }

    mats.sta.emissive.set(isCityGlow ? '#4cff8f' : cw.camoMode === 'heritageCheck' ? '#a31c28' : '#4ed8c5');
    mats.sta.emissiveIntensity = glowActive ? (isCityGlow ? 0.55 : 0.35) : 0;

    mats.overlay.needsUpdate = true;
    mats.quarter.needsUpdate = true;
    mats.sta.needsUpdate = true;
  }

  function setColorway(colorwayId) {
    const cw = BAPESTA_COLORWAYS[colorwayId] || BAPESTA_COLORWAYS.vhsChrome;
    activeColorwayId = cw.id;

    const isHeritage = cw.camoMode === 'heritageCheck';
    const isChrome = cw.id === 'vhsChrome';
    const overlayMap =
      cw.camoMode === 'cityGlow'
        ? cityGlowTextures.map
        : cw.camoMode === 'firstCamo'
          ? camoTexture
          : null;
    const quarterMap = isHeritage ? heritageTextures.map : overlayMap;

    mats.overlay.map = overlayMap;
    mats.overlay.bumpMap = null;
    mats.overlay.color.set(cw.overlayColor);
    mats.overlay.clearcoat = cw.patentClearcoat;
    mats.overlay.roughness = cw.patentRoughness;
    mats.overlay.metalness = isChrome ? 0.72 : 0.04;

    mats.quarter.map = quarterMap;
    mats.quarter.bumpMap = isHeritage ? heritageTextures.bumpMap : null;
    mats.quarter.bumpScale = isHeritage ? 0.016 : 0;
    mats.quarter.color.set(cw.quarterColor);
    mats.quarter.clearcoat = isHeritage ? 0.06 : cw.patentClearcoat;
    mats.quarter.roughness = isHeritage ? 0.72 : cw.patentRoughness + 0.02;
    mats.quarter.metalness = 0.04;

    const newPerf = createPerforatedLeatherTextures(cw.vampColor);
    if (mats.vamp.map) mats.vamp.map.dispose();
    if (mats.vamp.bumpMap) mats.vamp.bumpMap.dispose();
    mats.vamp.map = newPerf.map;
    mats.vamp.bumpMap = newPerf.bumpMap;
    mats.vamp.needsUpdate = true;

    mats.eyestay.color.set(cw.eyestayColor);
    mats.eyestay.clearcoat = isHeritage ? 0.48 : 0.95;
    mats.eyestay.roughness = isHeritage ? 0.28 : isChrome ? 0.08 : 0.16;
    mats.eyestay.metalness = isChrome ? 0.68 : 0.03;

    mats.sta.color.set(cw.staColor);
    mats.sta.clearcoat = 1.0;
    mats.sta.roughness = isHeritage || isChrome ? 0.08 : 0.11;

    mats.midsole.color.set(cw.midsoleColor);
    mats.outsole.color.set(cw.outsoleColor);
    mats.laces.color.set(cw.laceColor);
    mats.lining.color.set(cw.liningColor);
    mats.tongue.color.set(cw.tongueColor);
    mats.metal.color.set(cw.metalColor);

    if (mats.midsoleEmboss.map) mats.midsoleEmboss.map.dispose();
    mats.midsoleEmboss.map = createMidsoleEmbossTexture(
      cw.midsoleColor,
      isHeritage ? '#9e1f2a' : isChrome ? '#d92634' : cw.id === 'camo069' ? '#cbc2ae' : '#c6d1cf'
    );
    mats.midsoleEmboss.needsUpdate = true;

    if (mats.heelTab.map) mats.heelTab.map.dispose();
    mats.heelTab.map = createHeelTabTexture(cw.heelTabColor, cw.heelTabInk);
    mats.heelTab.needsUpdate = true;

    if (mats.tongueLabel.map) mats.tongueLabel.map.dispose();
    mats.tongueLabel.map = createTongueLabelTexture(
      cw.tongueColor,
      cw.id === 'cityGlow' || isChrome ? '#f0f3f7' : '#141210',
      cw.accentHex
    );
    mats.tongueLabel.needsUpdate = true;

    if (mats.dubrae.map) mats.dubrae.map.dispose();
    mats.dubrae.map = createDubraeTexture(cw.metalColor, cw.metalEtch);
    mats.dubrae.needsUpdate = true;

    applyGlowState();
  }

  function setGlowMode(enabled) {
    glowActive = Boolean(enabled);
    applyGlowState();
  }

  /** Smooth subtle architectural explode effect (0 = assembled, 1 = showcase separation) */
  function setExplodeAmount(amount) {
    const a = clamp(amount, 0, 1);
    soleGroup.position.y = -a * 0.24;
    upperGroup.position.y = a * 0.04;
    staGroup.position.y = a * 0.08;
    staLateral.position.z = a * 0.14;
    staMedial.position.z = -a * 0.14;
    hardwareGroup.position.y = a * 0.18;
  }

  setColorway(initialColorwayId);

  return {
    root,
    setColorway,
    setGlowMode,
    setExplodeAmount,
    colorways: BAPESTA_COLORWAYS,
  };
}
