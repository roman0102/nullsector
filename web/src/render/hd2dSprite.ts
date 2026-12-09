/**
 * NULLSECTOR v0.7 — Cult-of-the-Lamb / Arknights Studio 2.5D Figurine Renderer
 * - Hero: 25-frame (5x5) smooth atlas (5 angles x [1 Idle + 4-Frame Alternating Run Cycle])
 *   with seamless mirroring (full 8-direction turnaround + angle hysteresis, zero flicker!)
 * - Distance-locked 4-frame stride cadence (zero skating, zero 2-frame twitching, zero cartoon squash!)
 * - Calibrated bloom-safe studio anime shading (preserves 100% of Nano Banana 3 hair/face detail
 *   with ZERO white/pink overexposure while casting real directional shadows onto the PBR floor!)
 * - Independent 360° smoothly-aimed 3D cyber weapon orbiter (all 6 weapons visibly swappable on 1-6,
 *   natural 3D depth sorting in front/behind character, decoupled recoil & exact muzzle-tip tracking!)
 */

import * as THREE from "three";

let cachedContactShadowTex: THREE.CanvasTexture | null = null;

function getContactShadowTexture(): THREE.CanvasTexture {
  if (cachedContactShadowTex) return cachedContactShadowTex;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, "rgba(4, 7, 14, 0.76)");
  grad.addColorStop(0.50, "rgba(4, 7, 14, 0.44)");
  grad.addColorStop(0.82, "rgba(4, 7, 14, 0.12)");
  grad.addColorStop(1.0, "rgba(4, 7, 14, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedContactShadowTex = tex;
  return tex;
}

let cachedFacingArcTex: THREE.CanvasTexture | null = null;

function getFacingArcTexture(): THREE.CanvasTexture {
  if (cachedFacingArcTex) return cachedFacingArcTex;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const c = size / 2;

  ctx.beginPath();
  ctx.arc(c, c, 94, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.20)";
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(c, c, 94, Math.PI * 0.5 - 0.50, Math.PI * 0.5 + 0.50);
  ctx.strokeStyle = "rgba(255,255,255,0.92)";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(c, c + 120);
  ctx.lineTo(c - 14, c + 96);
  ctx.lineTo(c + 14, c + 96);
  ctx.closePath();
  ctx.fillStyle = "rgba(255,255,255,0.96)";
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedFacingArcTex = tex;
  return tex;
}

interface WeaponModelEntry {
  group: THREE.Group;
  muzzle: THREE.Object3D;
}

/** Build all 6 sleek sculpted 3D cyber weapons pointing cleanly along +Z from grip origin */
function build3DWeaponArsenal(): Map<string, WeaponModelEntry> {
  const arsenal = new Map<string, WeaponModelEntry>();
  const darkSteel = new THREE.MeshStandardMaterial({ color: "#2b3242", roughness: 0.36, metalness: 0.68 });
  const lightAlloy = new THREE.MeshStandardMaterial({ color: "#64748b", roughness: 0.32, metalness: 0.55 });
  const gunGrip = new THREE.MeshStandardMaterial({ color: "#151922", roughness: 0.68, metalness: 0.18 });

  const makeGlowMat = (hex: string, intensity = 1.45) =>
    new THREE.MeshStandardMaterial({
      color: hex,
      emissive: new THREE.Color(hex),
      emissiveIntensity: intensity,
      roughness: 0.22,
      metalness: 0.1,
    });

  const addBox = (
    parent: THREE.Group,
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material,
    rx = 0
  ) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.rotation.x = rx;
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  const addCyl = (
    parent: THREE.Group,
    rt: number,
    rb: number,
    len: number,
    x: number,
    y: number,
    z: number,
    mat: THREE.Material
  ) => {
    const geo = new THREE.CylinderGeometry(rt, rb, len, 10);
    geo.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    parent.add(m);
    return m;
  };

  const finalize = (id: string, g: THREE.Group, muzzleZ: number, muzzleY = 0.025) => {
    const muzzle = new THREE.Object3D();
    muzzle.position.set(0, muzzleY, muzzleZ);
    g.add(muzzle);
    g.visible = false;
    arsenal.set(id, { group: g, muzzle });
  };

  // 1) hornet_smg
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#fde047", 1.35);
    addBox(g, 0.095, 0.12, 0.38, 0, 0.02, 0.14, darkSteel);
    addBox(g, 0.104, 0.036, 0.26, 0, 0.072, 0.16, glow);
    addBox(g, 0.06, 0.12, 0.07, 0, -0.065, 0.02, gunGrip, 0.25);
    addBox(g, 0.052, 0.16, 0.06, 0, -0.085, 0.20, lightAlloy, -0.18);
    addCyl(g, 0.026, 0.026, 0.18, 0, 0.025, 0.39, lightAlloy);
    addBox(g, 0.056, 0.045, 0.09, 0, 0.11, 0.10, gunGrip);
    finalize("hornet_smg", g, 0.50, 0.025);
  }

  // 2) kestrel_rifle
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#38bdf8", 1.55);
    addBox(g, 0.09, 0.115, 0.52, 0, 0.02, 0.20, darkSteel);
    addBox(g, 0.104, 0.028, 0.42, 0, 0.048, 0.26, glow);
    addBox(g, 0.06, 0.09, 0.18, 0, 0.0, -0.12, gunGrip);
    addBox(g, 0.056, 0.115, 0.065, 0, -0.065, 0.02, gunGrip, 0.22);
    addCyl(g, 0.022, 0.022, 0.26, -0.024, 0.03, 0.52, lightAlloy);
    addCyl(g, 0.022, 0.022, 0.26, 0.024, 0.03, 0.52, lightAlloy);
    addBox(g, 0.062, 0.06, 0.15, 0, 0.115, 0.14, lightAlloy);
    addBox(g, 0.044, 0.034, 0.022, 0, 0.115, 0.22, glow);
    finalize("kestrel_rifle", g, 0.68, 0.03);
  }

  // 3) breaker_shotgun
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#fb923c", 1.5);
    addBox(g, 0.13, 0.135, 0.46, 0, 0.025, 0.18, darkSteel);
    addBox(g, 0.144, 0.054, 0.28, 0, 0.058, 0.26, glow);
    addCyl(g, 0.082, 0.082, 0.09, 0, -0.072, 0.20, lightAlloy);
    addBox(g, 0.06, 0.115, 0.07, 0, -0.065, 0.01, gunGrip, 0.25);
    addCyl(g, 0.036, 0.036, 0.20, -0.034, 0.036, 0.46, darkSteel);
    addCyl(g, 0.036, 0.036, 0.20, 0.034, 0.036, 0.46, darkSteel);
    finalize("breaker_shotgun", g, 0.58, 0.036);
  }

  // 4) lance_railgun
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#a855f7", 1.75);
    addBox(g, 0.105, 0.12, 0.40, 0, 0.02, 0.12, darkSteel);
    addBox(g, 0.056, 0.115, 0.07, 0, -0.065, 0.01, gunGrip, 0.22);
    addBox(g, 0.036, 0.046, 0.58, -0.046, 0.038, 0.50, lightAlloy);
    addBox(g, 0.036, 0.046, 0.58, 0.046, 0.038, 0.50, lightAlloy);
    addCyl(g, 0.025, 0.025, 0.56, 0, 0.038, 0.48, glow);
    addBox(g, 0.07, 0.054, 0.15, 0, 0.115, 0.14, darkSteel);
    finalize("lance_railgun", g, 0.80, 0.038);
  }

  // 5) cryo_smg
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#67e8f9", 1.55);
    addBox(g, 0.105, 0.125, 0.40, 0, 0.02, 0.16, lightAlloy);
    addCyl(g, 0.04, 0.04, 0.24, -0.072, 0.02, 0.20, glow);
    addCyl(g, 0.04, 0.04, 0.24, 0.072, 0.02, 0.20, glow);
    addBox(g, 0.056, 0.115, 0.065, 0, -0.065, 0.01, gunGrip, 0.22);
    addCyl(g, 0.046, 0.032, 0.15, 0, 0.025, 0.42, darkSteel);
    finalize("cryo_smg", g, 0.52, 0.025);
  }

  // 6) nova_launcher
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#f97316", 1.65);
    addCyl(g, 0.095, 0.088, 0.50, 0, 0.04, 0.24, darkSteel);
    addCyl(g, 0.074, 0.074, 0.09, 0, 0.04, 0.51, glow);
    addCyl(g, 0.048, 0.048, 0.26, -0.092, 0.01, 0.14, glow);
    addCyl(g, 0.048, 0.048, 0.26, 0.092, 0.01, 0.14, glow);
    addBox(g, 0.062, 0.115, 0.072, 0, -0.06, 0.01, gunGrip, 0.22);
    finalize("nova_launcher", g, 0.58, 0.04);
  }

  return arsenal;
}

export interface HD2DSpriteOptions {
  height: number;
  /** True for Seinorin's 5x5 (5 angles x [1 Idle + 4-frame alternating run]) atlas; false for single-frame enemy/boss. */
  isHeroAtlas: boolean;
  shadowRadius: number;
  hoverHeight?: number;
  showFacingRing?: boolean;
  accentHex?: string;
  /** True to mount the independent 360° aiming 6-weapon 3D arsenal around Seinorin! */
  enable3DWeaponOrbiter?: boolean;
  initialWeaponId?: string;
}

export interface HD2DSpriteRig {
  root: THREE.Group;
  isHeroAtlas: boolean;
  height: number;
  facingAngle: number;
  updateMotion(
    dt: number,
    opts: {
      facingAngle: number;
      moving: boolean;
      speedRatio: number;
      moveX: number;
      moveZ: number;
      dashing?: boolean;
      chilled?: boolean;
      burning?: boolean;
    }
  ): void;
  triggerAttackKick(strength?: number): void;
  flashHit(colorHex?: number): void;
  setSpriteTexture(tex: THREE.Texture, auraHex?: string): void;
  setWeapon?(weaponId: string): void;
  getMuzzleWorldPos(out: THREE.Vector3): THREE.Vector3;
  getChestWorldPos(out: THREE.Vector3): THREE.Vector3;
  createAfterimage(colorHex: string): THREE.Mesh;
}

// Gentle standing tilt harmonized cleanly with our 38° diorama camera (zero paper-trapezoid squish!)
const STAND_TILT_RAD = -0.34;
// Calibrated base tint strictly below Bloom threshold (0.85) so silver hair & face NEVER blow out!
const STUDIO_NORMAL_TINT = new THREE.Color("#dedfe8");
const STUDIO_CHILL_TINT = new THREE.Color("#9be7f8");
const STUDIO_BURN_TINT = new THREE.Color("#fbc99d");

export function createHD2DSpriteRig(
  baseTexture: THREE.Texture,
  opts: HD2DSpriteOptions
): HD2DSpriteRig {
  const root = new THREE.Group();
  const h = opts.height;
  const w = opts.isHeroAtlas ? h * 1.08 : h;

  const tex = baseTexture.clone();
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (opts.isHeroAtlas) {
    // 5 cols (S, SE, E, NE, N) x 5 rows (row 0 = Idle at top v=0.8..1.0; rows 1..4 = 4-frame run!)
    tex.repeat.set(0.2, 0.2);
    tex.offset.set(0, 0.8);
  } else {
    tex.repeat.set(1, 1);
    tex.offset.set(0, 0);
  }
  tex.needsUpdate = true;

  const spritePivot = new THREE.Group();
  root.add(spritePivot);

  const geo = new THREE.PlaneGeometry(w, h);
  geo.translate(0, h * 0.5, 0);

  // Calibrated bloom-safe studio anime material (MeshBasicMaterial keeps 100% faithful
  // Nano Banana 3 studio lighting & silky hair gradients with ZERO overexposure!),
  // paired with alpha-aware MeshDepthMaterial for real directional floor shadow casting!
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    color: STUDIO_NORMAL_TINT.clone(),
    transparent: false,
    alphaTest: 0.36,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = STAND_TILT_RAD;
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    map: tex,
    alphaTest: 0.36,
  });
  spritePivot.add(mesh);

  // Grounded radial contact shadow disc
  const shadowGeo = new THREE.PlaneGeometry(opts.shadowRadius * 2.35, opts.shadowRadius * 1.80);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: getContactShadowTexture(),
    transparent: true,
    depthWrite: false,
    opacity: 0.90,
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.position.y = 0.024;
  root.add(contactShadow);

  // Sleek glowing ground facing arc
  let facingRing: THREE.Mesh | null = null;
  let facingRingMat: THREE.MeshBasicMaterial | null = null;
  if (opts.showFacingRing) {
    const ringGeo = new THREE.PlaneGeometry(opts.shadowRadius * 2.85, opts.shadowRadius * 2.85);
    ringGeo.rotateX(-Math.PI / 2);
    facingRingMat = new THREE.MeshBasicMaterial({
      map: getFacingArcTexture(),
      color: new THREE.Color(opts.accentHex ?? "#a855f7"),
      transparent: true,
      opacity: 0.80,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    facingRing = new THREE.Mesh(ringGeo, facingRingMat);
    facingRing.position.y = 0.038;
    root.add(facingRing);
  }

  // Independent 360° smoothly-aiming 3D Weapon Orbiter (all 6 swappable weapons!)
  let weaponOrbitPivot: THREE.Group | null = null;
  let weaponRecoilGroup: THREE.Group | null = null;
  let weaponMountHaloMat: THREE.MeshBasicMaterial | null = null;
  let arsenal: Map<string, WeaponModelEntry> | null = null;
  let activeWeaponId = opts.initialWeaponId ?? "hornet_smg";

  if (opts.enable3DWeaponOrbiter) {
    weaponOrbitPivot = new THREE.Group();
    weaponOrbitPivot.position.set(0, h * 0.34, 0); // Tiny mini-bean waist/arm hover level!
    root.add(weaponOrbitPivot);

    weaponRecoilGroup = new THREE.Group();
    weaponRecoilGroup.position.set(-0.18, 0.0, 0.62);
    weaponOrbitPivot.add(weaponRecoilGroup);

    // Subtle tactical stabilizer glow ring beneath grip (Arknights / Blue Archive floating weapon tech!)
    const haloGeo = new THREE.RingGeometry(0.11, 0.16, 20);
    haloGeo.rotateX(-Math.PI / 2);
    weaponMountHaloMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(opts.accentHex ?? "#a855f7"),
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(haloGeo, weaponMountHaloMat);
    halo.position.set(0, -0.09, 0.12);
    weaponRecoilGroup.add(halo);

    arsenal = build3DWeaponArsenal();
    for (const entry of arsenal.values()) {
      weaponRecoilGroup.add(entry.group);
    }
    const initEntry = arsenal.get(activeWeaponId) ?? arsenal.get("hornet_smg");
    if (initEntry) initEntry.group.visible = true;
  }

  // Runtime animation state
  let facingAngle = 0;
  let clock = Math.random() * 6.28;
  let strideAccum = 0;
  let prevPos = new THREE.Vector3();
  let hasPrevPos = false;
  let recoilTimer = 0;
  let recoilStrength = 0;
  let flashTimer = 0;
  let flashColor = new THREE.Color("#ffffff");
  let currentCol = 0;
  let currentRow = 0;
  let currentFlipX = false;
  let activeTex = tex;
  const hoverBase = opts.hoverHeight ?? 0;

  const applyFrameUV = (col: number, row: number, flipX: boolean) => {
    currentCol = col;
    currentRow = row;
    currentFlipX = flipX;
    if (opts.isHeroAtlas) {
      const uW = 0.2;
      const vH = 0.2;
      // Row 0 = Idle (top row -> v = 0.8); Rows 1..4 = Run frames 1..4 (v = 0.6, 0.4, 0.2, 0.0)
      const vOff = 0.8 - row * 0.2;
      if (flipX) {
        activeTex.repeat.set(-uW, vH);
        activeTex.offset.set((col + 1) * uW, vOff);
      } else {
        activeTex.repeat.set(uW, vH);
        activeTex.offset.set(col * uW, vOff);
      }
    } else {
      if (flipX) {
        activeTex.repeat.set(-1, 1);
        activeTex.offset.set(1, 0);
      } else {
        activeTex.repeat.set(1, 1);
        activeTex.offset.set(0, 0);
      }
    }
  };

  // Hysteresis direction picker (prevents diagonal-edge flickering!)
  const pickHeroColumn = (a: number): { col: number; flipX: boolean } => {
    const absA = Math.abs(a);
    const hyst = 0.08;
    const isLeft = a < -0.05 ? true : a > 0.05 ? false : currentFlipX;
    // Standard 5-sector centers: 0 (S), PI/4 (SE), PI/2 (E), 3PI/4 (NE), PI (N)
    const edges = [Math.PI * 0.125, Math.PI * 0.375, Math.PI * 0.625, Math.PI * 0.875];
    let col = currentCol;
    if (absA < edges[0] - (currentCol === 0 ? -hyst : hyst)) {
      col = 0;
    } else if (absA < edges[1] - (currentCol === 1 ? -hyst : hyst)) {
      col = 1;
    } else if (absA < edges[2] - (currentCol === 2 ? -hyst : hyst)) {
      col = 2;
    } else if (absA < edges[3] - (currentCol === 3 ? -hyst : hyst)) {
      col = 3;
    } else {
      col = 4;
    }
    const flipX = col === 0 || col === 4 ? false : isLeft;
    return { col, flipX };
  };

  const rig: HD2DSpriteRig = {
    root,
    isHeroAtlas: opts.isHeroAtlas,
    height: h,
    facingAngle,

    updateMotion(dt, m) {
      const cdt = Math.min(0.05, Math.max(0.001, dt));
      clock += cdt;
      facingAngle = m.facingAngle;
      rig.facingAngle = facingAngle;

      let a = facingAngle;
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;

      if (facingRing) {
        facingRing.rotation.y = facingAngle;
      }

      // Measure actual world travel distance for distance-locked zero-skating 4-frame cadence!
      let distMoved = 0;
      if (hasPrevPos) {
        distMoved = Math.hypot(root.position.x - prevPos.x, root.position.z - prevPos.z);
      }
      prevPos.copy(root.position);
      hasPrevPos = true;

      // 1) Update directional frame + smooth 4-frame alternating run cycle
      if (opts.isHeroAtlas) {
        // When moving cleanly without actively back-aiming, face look angle (already smartly blended in engine.ts!)
        const { col, flipX } = pickHeroColumn(a);
        let row = 0;
        if (m.moving) {
          // Distance-locked smooth 4-frame loop (1 -> 2 -> 3 -> 4 -> 1)
          const stepAdv = Math.max(distMoved * 1.48, cdt * 7.8 * Math.max(0.7, m.speedRatio));
          strideAccum = (strideAccum + stepAdv) % 4.0;
          row = 1 + Math.floor(strideAccum); // 1, 2, 3, or 4
        } else {
          strideAccum = 0;
          row = 0; // Crisp standing idle stance!
        }
        applyFrameUV(col, row, flipX);
      } else {
        const sx = Math.sin(a);
        const flipX = sx < -0.12 ? true : sx > 0.12 ? false : currentFlipX;
        applyFrameUV(0, 0, flipX);
        if (m.moving) {
          strideAccum += cdt * (7.2 + m.speedRatio * 2.2);
        }
      }

      // 2) Refined, grounded organic micro-motion (NO rubbery squash distortion or flat-card tilting!)
      let bobY = hoverBase;
      let scaleX = 1.0;
      let scaleY = 1.0;

      if (hoverBase > 0.05) {
        bobY = hoverBase + Math.sin(clock * 3.4) * 0.15;
      } else if (opts.isHeroAtlas) {
        if (m.moving) {
          // Real 4-frame art already has foot bounce; add only a delicate 0.035m tactile lift!
          bobY = Math.abs(Math.sin(strideAccum * Math.PI * 0.5)) * 0.035;
        } else {
          // Whisper-subtle living breath (1.2%)
          const breath = Math.sin(clock * 2.6);
          scaleY = 1.0 + breath * 0.012;
          scaleX = 1.0 - breath * 0.008;
        }
      } else if (m.moving) {
        // Enemies (single-frame designer-toy sprites): subtle crisp toy-hop gait
        const hop = Math.abs(Math.sin(strideAccum));
        bobY = hop * 0.095;
        scaleY = 0.97 + hop * 0.05;
        scaleX = 1.03 - hop * 0.04;
      } else {
        const breath = Math.sin(clock * 2.5);
        scaleY = 1.0 + breath * 0.015;
        scaleX = 1.0 - breath * 0.010;
      }

      // 3) Independent 360° 3D Weapon Orbiter + Decoupled Recoil Kickback!
      let recoil = 0;
      if (recoilTimer > 0) {
        recoilTimer = Math.max(0, recoilTimer - cdt);
        const u = recoilTimer / 0.11;
        recoil = u * u * recoilStrength;
      }

      if (weaponOrbitPivot && weaponRecoilGroup) {
        weaponOrbitPivot.rotation.y = facingAngle;
        const floatY = Math.sin(clock * 3.8) * 0.035 + bobY * 0.6;
        // Keep gun crisply in front of the billboard & along aim ray, clear of chubby skirt/boots!
        const sideSign = Math.sin(a) < -0.15 ? 1.0 : -1.0;
        weaponRecoilGroup.position.set(
          sideSign * 0.18,
          floatY,
          0.62 - recoil * 0.14
        );
        weaponRecoilGroup.rotation.set(-recoil * 0.18, 0, 0);
      }

      // Enemies get tiny body recoil kick; hero recoil lives cleanly on her 3D weapon!
      const spriteKickZ = !opts.enable3DWeaponOrbiter ? -recoil * 0.08 : 0;
      spritePivot.position.set(
        flashTimer > 0 ? (Math.random() - 0.5) * 0.07 : 0,
        bobY,
        spriteKickZ
      );
      spritePivot.scale.set(scaleX, scaleY, 1.0);
      spritePivot.rotation.z = 0;

      const shadowShrink = Math.max(0.76, 1.0 - bobY * 0.35);
      contactShadow.scale.set(shadowShrink, 1, shadowShrink);
      shadowMat.opacity = Math.max(0.48, 0.90 - bobY * 0.4);

      // 4) Calibrated bloom-safe color modulation (hit flash, muzzle warm glint, status tint)
      if (flashTimer > 0) {
        flashTimer = Math.max(0, flashTimer - cdt);
        if (flashTimer > 0) {
          mat.color.copy(flashColor);
        } else {
          mat.color.copy(STUDIO_NORMAL_TINT);
        }
      } else if (m.chilled) {
        mat.color.copy(STUDIO_CHILL_TINT);
      } else if (m.burning) {
        mat.color.copy(STUDIO_BURN_TINT);
      } else if (recoil > 0.25) {
        // Subtle warm muzzle bounce on firing without blowing out hair!
        mat.color.copy(STUDIO_NORMAL_TINT).lerp(new THREE.Color("#f5eedc"), recoil * 0.35);
      } else {
        mat.color.copy(STUDIO_NORMAL_TINT);
      }
    },

    triggerAttackKick(strength = 1.0) {
      recoilTimer = 0.11;
      recoilStrength = Math.min(1.5, Math.max(0.5, strength));
    },

    flashHit(colorHex = 0xffffff) {
      flashTimer = 0.085;
      flashColor.setHex(colorHex);
    },

    setSpriteTexture(newBaseTex: THREE.Texture, auraHex?: string) {
      const cloned = newBaseTex.clone();
      cloned.colorSpace = THREE.SRGBColorSpace;
      cloned.minFilter = THREE.LinearMipmapLinearFilter;
      cloned.magFilter = THREE.LinearFilter;
      cloned.anisotropy = 4;
      cloned.wrapS = THREE.RepeatWrapping;
      cloned.wrapT = THREE.RepeatWrapping;
      cloned.needsUpdate = true;
      activeTex.dispose();
      activeTex = cloned;
      mat.map = activeTex;
      if (mesh.customDepthMaterial instanceof THREE.MeshDepthMaterial) {
        mesh.customDepthMaterial.map = activeTex;
        mesh.customDepthMaterial.needsUpdate = true;
      }
      mat.needsUpdate = true;
      applyFrameUV(currentCol, currentRow, currentFlipX);
      if (auraHex) {
        if (facingRingMat) facingRingMat.color.set(auraHex);
        if (weaponMountHaloMat) weaponMountHaloMat.color.set(auraHex);
      }
    },

    setWeapon(weaponId: string) {
      if (!arsenal) return;
      activeWeaponId = arsenal.has(weaponId) ? weaponId : "hornet_smg";
      for (const [k, v] of arsenal) {
        v.group.visible = k === activeWeaponId;
      }
    },

    getMuzzleWorldPos(out: THREE.Vector3): THREE.Vector3 {
      if (arsenal) {
        const entry = arsenal.get(activeWeaponId);
        if (entry) {
          root.updateMatrixWorld(true);
          entry.muzzle.getWorldPosition(out);
          return out;
        }
      }
      const reach = opts.isHeroAtlas ? 0.78 : h * 0.36;
      const muzzleY = opts.isHeroAtlas ? 0.84 : hoverBase + h * 0.46;
      out.set(
        root.position.x + Math.sin(facingAngle) * reach,
        muzzleY,
        root.position.z + Math.cos(facingAngle) * reach
      );
      return out;
    },

    getChestWorldPos(out: THREE.Vector3): THREE.Vector3 {
      out.set(root.position.x, hoverBase + h * 0.48, root.position.z);
      return out;
    },

    createAfterimage(colorHex: string): THREE.Mesh {
      const ghostTex = activeTex.clone();
      ghostTex.needsUpdate = true;
      const ghostMat = new THREE.MeshBasicMaterial({
        map: ghostTex,
        color: new THREE.Color(colorHex),
        transparent: true,
        opacity: 0.58,
        alphaTest: 0.15,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const ghost = new THREE.Mesh(geo, ghostMat);
      ghost.position.set(root.position.x, spritePivot.position.y, root.position.z);
      ghost.rotation.x = STAND_TILT_RAD;
      ghost.scale.copy(spritePivot.scale);
      return ghost;
    },
  };

  return rig;
}
