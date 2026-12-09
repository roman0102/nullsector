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

export interface SpritesheetMetadata {
  cols: number;
  rows: number;
  fps?: number;
  pivot?: readonly [number, number];
  colLabels?: readonly string[];
  rowLabels?: readonly string[];
}

export interface HD2DSpriteOptions {
  height: number;
  /** True for Seinorin's 5x8 (5 angles x [Idle, Blink, 4-Frame Sprint, Aero Dash, Skill Cast]) master action atlas. */
  isHeroAtlas: boolean;
  /** Authoritative spritesheet layout compiled from `nullsector.kirino/assets/*.toml` (`KIRINO_DB.assets[id].spritesheet`). */
  spritesheet?: SpritesheetMetadata;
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
      reloading?: boolean;
      chilled?: boolean;
      burning?: boolean;
      onFootstep?: (stepIdx: number) => void;
      onDashLand?: () => void;
      onRunStart?: () => void;
      onRunStop?: () => void;
    }
  ): void;
  triggerAttackKick(strength?: number): void;
  triggerSkillCast?(durationSec?: number): void;
  triggerHurt?(knockX?: number, knockZ?: number): void;
  flashHit(colorHex?: number): void;
  setSpriteTexture(tex: THREE.Texture, auraHex?: string): void;
  setWeapon?(weaponId: string): void;
  getMuzzleWorldPos(out: THREE.Vector3): THREE.Vector3;
  getEjectWorldPos?(out: THREE.Vector3): THREE.Vector3;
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
  const sheetCols = Math.max(1, opts.spritesheet?.cols ?? (opts.isHeroAtlas ? 5 : 1));
  const sheetRows = Math.max(1, opts.spritesheet?.rows ?? (opts.isHeroAtlas ? 8 : 1));
  const rowIndexOf = (label: string, fallback: number): number => {
    const idx = opts.spritesheet?.rowLabels?.indexOf(label) ?? -1;
    return idx >= 0 && idx < sheetRows ? idx : fallback;
  };
  const ROW_IDLE = rowIndexOf("idle", 0);
  const ROW_BLINK = rowIndexOf("blink", 1);
  const ROW_RUN_START = rowIndexOf("run_0", 2);
  const ROW_DASH = rowIndexOf("dash", 6);
  const ROW_CAST = rowIndexOf("cast", 7);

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
  if (opts.isHeroAtlas || sheetCols > 1 || sheetRows > 1) {
    tex.repeat.set(1 / sheetCols, 1 / sheetRows);
    tex.offset.set(0, 1 - 1 / sheetRows);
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
  let weaponMountHalo: THREE.Mesh | null = null;
  let weaponMountHaloMat: THREE.MeshBasicMaterial | null = null;
  let arsenal: Map<string, WeaponModelEntry> | null = null;
  let activeWeaponId = opts.initialWeaponId ?? "hornet_smg";
  let baseAuraColor = new THREE.Color(opts.accentHex ?? "#a855f7");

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
      color: baseAuraColor.clone(),
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    weaponMountHalo = new THREE.Mesh(haloGeo, weaponMountHaloMat);
    weaponMountHalo.position.set(0, -0.09, 0.12);
    weaponRecoilGroup.add(weaponMountHalo);

    arsenal = build3DWeaponArsenal();
    for (const entry of arsenal.values()) {
      weaponRecoilGroup.add(entry.group);
    }
    const initEntry = arsenal.get(activeWeaponId) ?? arsenal.get("hornet_smg");
    if (initEntry) initEntry.group.visible = true;
  }

  // Rich Pro Animation State Machine Variables
  let facingAngle = 0;
  let clock = Math.random() * 6.28;
  let strideAccum = 0;
  let lastStepHalf = -1;
  let stepCounter = 0;
  let prevPos = new THREE.Vector3();
  let hasPrevPos = false;
  let wasMoving = false;
  let wasDashing = false;
  let lastMoveX = 0;

  // Expressive Secondary Motion Timers
  let recoilTimer = 0;
  let recoilStrength = 0;
  let combatFocusTimer = 0;
  let skillCastTimer = 0;
  let skillCastDur = 0.38;
  let hurtTimer = 0;
  let hurtTiltSign = 1;
  let turnPopTimer = 0;
  let runStartTimer = 0;
  let stopSettleTimer = 0;
  let stopTiltSign = 0;
  let landSquashTimer = 0;
  let footSquishTimer = 0;
  let weaponSwapTimer = 0;
  let reloadSpinPhase = 0;

  // Natural Idle Blinking Scheduler (single & occasional double blinks!)
  let blinkCooldown = 2.4 + Math.random() * 2.2;
  let blinkHold = 0;
  let doubleBlinkQueued = false;

  // Smooth spring-damped secondary motion state
  let smoothTiltZ = 0;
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
    if (opts.isHeroAtlas || sheetCols > 1 || sheetRows > 1) {
      const uW = 1 / sheetCols;
      const vH = 1 / sheetRows;
      const vOff = 1 - (row + 1) * vH;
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

      // Decay action & secondary motion timers
      if (combatFocusTimer > 0) combatFocusTimer = Math.max(0, combatFocusTimer - cdt);
      if (skillCastTimer > 0) skillCastTimer = Math.max(0, skillCastTimer - cdt);
      if (hurtTimer > 0) hurtTimer = Math.max(0, hurtTimer - cdt);
      if (turnPopTimer > 0) turnPopTimer = Math.max(0, turnPopTimer - cdt);
      if (runStartTimer > 0) runStartTimer = Math.max(0, runStartTimer - cdt);
      if (stopSettleTimer > 0) stopSettleTimer = Math.max(0, stopSettleTimer - cdt);
      if (landSquashTimer > 0) landSquashTimer = Math.max(0, landSquashTimer - cdt);
      if (footSquishTimer > 0) footSquishTimer = Math.max(0, footSquishTimer - cdt);
      if (weaponSwapTimer > 0) weaponSwapTimer = Math.max(0, weaponSwapTimer - cdt);

      const isDashing = Boolean(m.dashing);
      if (opts.isHeroAtlas) {
        // Detect state transitions for tactile anticipation, braking & landing juice!
        if (!wasDashing && isDashing) {
          stopSettleTimer = 0;
        } else if (wasDashing && !isDashing) {
          landSquashTimer = 0.19;
          m.onDashLand?.();
        }
        if (!wasMoving && m.moving && !isDashing) {
          runStartTimer = 0.13;
          stopSettleTimer = 0;
          lastStepHalf = -1;
          m.onRunStart?.();
        } else if (wasMoving && !m.moving && !wasDashing) {
          stopSettleTimer = 0.16;
          stopTiltSign = Math.abs(lastMoveX) > 0.1 ? Math.sign(lastMoveX) : 0;
          m.onRunStop?.();
        }
        if (m.moving) lastMoveX = m.moveX;
        wasMoving = m.moving;
        wasDashing = isDashing;
      }

      // Natural Idle Blink Scheduler
      if (opts.isHeroAtlas) {
        if (blinkHold > 0) {
          blinkHold -= cdt;
          if (blinkHold <= 0 && doubleBlinkQueued) {
            doubleBlinkQueued = false;
            blinkCooldown = 0.10;
          }
        } else {
          blinkCooldown -= cdt;
          if (blinkCooldown <= 0) {
            blinkHold = 0.13;
            if (!doubleBlinkQueued && Math.random() < 0.24) {
              doubleBlinkQueued = true;
            } else {
              blinkCooldown = 2.6 + Math.random() * 2.4;
            }
          }
        }
      }

      // 1) Select directional column + expressive action row (driven by Kirino spritesheet rowLabels!)
      if (opts.isHeroAtlas) {
        const { col, flipX } = pickHeroColumn(a);
        if (col !== currentCol || flipX !== currentFlipX) {
          turnPopTimer = 0.095;
        }

        let row = ROW_IDLE;
        if (isDashing) {
          row = ROW_DASH;
        } else if (skillCastTimer > 0) {
          row = ROW_CAST;
        } else if (m.moving) {
          // Twin-stick smart backpedal detection: reverse run stride when backing away from aim!
          const moveDot = m.moveX * Math.sin(facingAngle) + m.moveZ * Math.cos(facingAngle);
          const strideDir = moveDot < -0.25 ? -1 : 1;
          const stepAdv = Math.max(distMoved * 1.56, cdt * 8.6 * Math.max(0.75, m.speedRatio));
          strideAccum = (strideAccum + stepAdv * strideDir + 40.0) % 4.0;
          const runIdx = Math.floor(strideAccum); // 0, 1, 2, 3
          row = ROW_RUN_START + runIdx;

          // Trigger exact boot-plant squish + footstep dust/audio on stride contact frames (0 & 2)!
          const halfIdx = runIdx < 2 ? 0 : 1;
          if (halfIdx !== lastStepHalf && (runIdx === 0 || runIdx === 2)) {
            lastStepHalf = halfIdx;
            stepCounter++;
            footSquishTimer = 0.085;
            m.onFootstep?.(stepCounter);
          }
        } else if (combatFocusTimer > 0) {
          strideAccum = 0;
          row = ROW_CAST;
        } else {
          strideAccum = 0;
          row = blinkHold > 0 ? ROW_BLINK : ROW_IDLE;
        }
        applyFrameUV(col, row, flipX);
      } else {
        const sx = Math.sin(a);
        const flipX = sx < -0.12 ? true : sx > 0.12 ? false : currentFlipX;
        if (flipX !== currentFlipX) {
          turnPopTimer = 0.09;
        }
        applyFrameUV(0, 0, flipX);
        if (m.moving) {
          strideAccum += cdt * (7.2 + m.speedRatio * 2.2);
        }
      }

      // 2) Tactile Secondary Motion: Waddle Lean, Hop Arc, Start/Stop Cushion, Dash Swoop, Skill Pop & Hurt Flinch
      let bobY = hoverBase;
      let scaleX = 1.0;
      let scaleY = 1.0;
      let targetTiltZ = 0;

      // Weapon/attack recoil decay
      let recoil = 0;
      if (recoilTimer > 0) {
        recoilTimer = Math.max(0, recoilTimer - cdt);
        const u = recoilTimer / 0.12;
        recoil = u * u * recoilStrength;
      }

      if (hoverBase > 0.05) {
        bobY = hoverBase + Math.sin(clock * 3.4) * 0.15;
        targetTiltZ = m.moving ? -m.moveX * 0.11 : Math.sin(clock * 2.1) * 0.03;
      } else if (opts.isHeroAtlas) {
        if (isDashing) {
          // Dramatic aerodynamic swoop lift + directional speed-stretch!
          bobY = 0.15;
          targetTiltZ = -m.moveX * 0.28;
          scaleX = 1.11;
          scaleY = 0.90;
        } else if (skillCastTimer > 0) {
          // Joyful energetic chibi cast hop arc + anticipation/landing elasticity!
          const u = 1 - skillCastTimer / Math.max(0.01, skillCastDur);
          const arc = Math.sin(u * Math.PI);
          bobY = arc * 0.24;
          const stretch = Math.sin(u * Math.PI * 2.0) * 0.08;
          scaleY = 1.0 + stretch;
          scaleX = 1.0 - stretch * 0.85;
          targetTiltZ = (currentFlipX ? 1 : -1) * arc * 0.08;
        } else if (m.moving) {
          // Rhythmic chibi waddle sway + subtle forward travel lean + synced hop & boot-plant squish!
          const stridePhase = strideAccum * Math.PI * 0.5;
          const hopWave = Math.abs(Math.sin(stridePhase));
          bobY = hopWave * 0.075;
          const waddleRock = Math.sin(stridePhase) * 0.068;
          const travelLean = -m.moveX * 0.075;
          targetTiltZ = waddleRock + travelLean;

          // Subtle airy stretch at hop peak
          scaleY = 1.0 + hopWave * 0.035;
          scaleX = 1.0 - hopWave * 0.025;
        } else {
          // Cozy living breath + gentle playful idle sway!
          const breath = Math.sin(clock * 2.7);
          scaleY = 1.0 + breath * 0.018;
          scaleX = 1.0 - breath * 0.012;
          targetTiltZ = Math.sin(clock * 1.65) * 0.022;
        }

        // Layer elastic micro-impulses cleanly (multiply so they blend naturally!)
        if (footSquishTimer > 0) {
          const f = Math.sin((footSquishTimer / 0.085) * Math.PI);
          scaleX *= 1.0 + f * 0.055;
          scaleY *= 1.0 - f * 0.050;
        }
        if (runStartTimer > 0) {
          const u = 1 - runStartTimer / 0.13;
          const burst = Math.sin(u * Math.PI);
          scaleX *= 1.0 + burst * 0.08;
          scaleY *= 1.0 - burst * 0.06;
        }
        if (stopSettleTimer > 0) {
          const u = 1 - stopSettleTimer / 0.16;
          const damped = Math.sin(u * Math.PI * 1.5) * (1 - u);
          scaleX *= 1.0 + damped * 0.09;
          scaleY *= 1.0 - damped * 0.08;
          targetTiltZ += -stopTiltSign * damped * 0.11;
        }
        if (landSquashTimer > 0) {
          const u = 1 - landSquashTimer / 0.19;
          const rebound = Math.sin(u * Math.PI * 1.6) * (1 - u);
          scaleX *= 1.0 + rebound * 0.15;
          scaleY *= 1.0 - rebound * 0.14;
        }
        if (turnPopTimer > 0) {
          const u = 1 - turnPopTimer / 0.095;
          const squish = Math.sin(u * Math.PI);
          scaleX *= 1.0 - squish * 0.14;
          scaleY *= 1.0 + squish * 0.07;
        }
        if (recoil > 0.01) {
          scaleX *= 1.0 + recoil * 0.048;
          scaleY *= 1.0 - recoil * 0.044;
          targetTiltZ += Math.sin(a) * recoil * 0.075;
        }
        if (hurtTimer > 0) {
          const u = hurtTimer / 0.24;
          const flinch = Math.sin(u * Math.PI);
          scaleX *= 1.0 + flinch * 0.14;
          scaleY *= 1.0 - flinch * 0.13;
          targetTiltZ += hurtTiltSign * flinch * 0.28;
        }
      } else if (m.moving) {
        // Enemies (single-frame designer-toy sprites): lively toy-hop gait + waddle lean!
        const hop = Math.abs(Math.sin(strideAccum));
        bobY = hop * 0.10;
        scaleY = 0.96 + hop * 0.06;
        scaleX = 1.04 - hop * 0.05;
        targetTiltZ = Math.sin(strideAccum) * 0.085 - m.moveX * 0.06;
        if (turnPopTimer > 0) {
          const sq = Math.sin((1 - turnPopTimer / 0.09) * Math.PI);
          scaleX *= 1.0 - sq * 0.13;
          scaleY *= 1.0 + sq * 0.06;
        }
      } else {
        const breath = Math.sin(clock * 2.5);
        scaleY = 1.0 + breath * 0.020;
        scaleX = 1.0 - breath * 0.014;
        targetTiltZ = Math.sin(clock * 1.8) * 0.025;
      }

      if (!opts.isHeroAtlas && hurtTimer > 0) {
        const fl = Math.sin((hurtTimer / 0.22) * Math.PI);
        scaleX *= 1.0 + fl * 0.14;
        scaleY *= 1.0 - fl * 0.12;
        targetTiltZ += hurtTiltSign * fl * 0.24;
      }

      // Critically smooth tilt damping (zero jarring snapping!)
      smoothTiltZ += (targetTiltZ - smoothTiltZ) * Math.min(1, cdt * 20);

      // 3) Independent 360° 3D Weapon Orbiter + Swap Spin + Reload Flip + Recoil Kickback!
      if (weaponOrbitPivot && weaponRecoilGroup) {
        weaponOrbitPivot.rotation.y = facingAngle;
        const floatY = Math.sin(clock * 3.8) * 0.038 + bobY * 0.55;
        const sideSign = Math.sin(a) < -0.15 ? 1.0 : -1.0;

        let wRotX = -recoil * 0.30;
        let wRotY = 0;
        let wRotZ = smoothTiltZ * 0.35;
        let wScale = 1.0;
        let extraY = 0;

        if (weaponSwapTimer > 0) {
          const u = 1 - weaponSwapTimer / 0.24;
          const easeOut = 1 - Math.pow(1 - u, 3);
          wRotX += (1 - easeOut) * Math.PI * 2.0;
          wScale = 0.45 + easeOut * 0.55 + Math.sin(u * Math.PI) * 0.18;
          extraY += Math.sin(u * Math.PI) * 0.16;
        } else if (m.reloading) {
          reloadSpinPhase += cdt * 11.5;
          wRotX += 0.52 + Math.sin(reloadSpinPhase) * 0.22;
          wRotZ += Math.cos(reloadSpinPhase) * 0.42;
          extraY += 0.09 + Math.sin(reloadSpinPhase * 2) * 0.03;
          if (weaponMountHaloMat && weaponMountHalo) {
            weaponMountHaloMat.color.setHex(0x38bdf8);
            weaponMountHaloMat.opacity = 0.55 + Math.abs(Math.sin(reloadSpinPhase)) * 0.42;
            weaponMountHalo.scale.setScalar(1.18 + Math.sin(reloadSpinPhase * 2) * 0.15);
          }
        } else {
          reloadSpinPhase = 0;
          if (weaponMountHaloMat && weaponMountHalo) {
            weaponMountHaloMat.color.copy(baseAuraColor);
            weaponMountHaloMat.opacity = 0.52 + recoil * 0.35;
            weaponMountHalo.scale.setScalar(1.0 + recoil * 0.22);
          }
        }

        if (isDashing) {
          // Streamline weapon back alongside her aero-dash!
          wRotX += 0.32;
          extraY += 0.08;
        }

        weaponRecoilGroup.position.set(
          sideSign * 0.18,
          floatY + extraY,
          0.62 - recoil * 0.17
        );
        weaponRecoilGroup.rotation.set(wRotX, wRotY, wRotZ);
        weaponRecoilGroup.scale.setScalar(wScale);
      }

      // Directional hero kickback on shots & hurt shudder
      const heroRecoilX = opts.isHeroAtlas && recoil > 0.01 ? -Math.sin(a) * recoil * 0.055 : 0;
      const heroRecoilZ = opts.isHeroAtlas && recoil > 0.01 ? -Math.cos(a) * recoil * 0.055 : 0;
      const spriteKickZ = !opts.enable3DWeaponOrbiter ? -recoil * 0.11 : heroRecoilZ;
      const hurtJitterX = flashTimer > 0 ? (Math.random() - 0.5) * 0.085 : 0;

      spritePivot.position.set(
        heroRecoilX + hurtJitterX,
        bobY,
        spriteKickZ
      );
      spritePivot.scale.set(scaleX, scaleY, 1.0);
      spritePivot.rotation.z = smoothTiltZ;

      const shadowShrink = Math.max(0.68, 1.0 - bobY * 0.45);
      contactShadow.scale.set(shadowShrink, 1, shadowShrink);
      shadowMat.opacity = Math.max(0.42, 0.90 - bobY * 0.55);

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
      } else if (recoil > 0.20) {
        mat.color.copy(STUDIO_NORMAL_TINT).lerp(new THREE.Color("#f5eedc"), recoil * 0.32);
      } else {
        mat.color.copy(STUDIO_NORMAL_TINT);
      }
    },

    triggerAttackKick(strength = 1.0) {
      recoilTimer = 0.12;
      recoilStrength = Math.min(1.5, Math.max(0.55, strength));
      combatFocusTimer = Math.max(combatFocusTimer, 0.28);
    },

    triggerSkillCast(durationSec = 0.38) {
      skillCastDur = Math.max(0.24, durationSec);
      skillCastTimer = skillCastDur;
      combatFocusTimer = Math.max(combatFocusTimer, skillCastDur + 0.18);
    },

    triggerHurt(knockX = 0, _knockZ = 0) {
      hurtTimer = opts.isHeroAtlas ? 0.24 : 0.22;
      hurtTiltSign = Math.abs(knockX) > 0.05 ? -Math.sign(knockX) : (Math.random() < 0.5 ? 1 : -1);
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
        baseAuraColor.set(auraHex);
        if (facingRingMat) facingRingMat.color.set(auraHex);
        if (weaponMountHaloMat) weaponMountHaloMat.color.set(auraHex);
      }
    },

    setWeapon(weaponId: string) {
      if (!arsenal) return;
      const nextId = arsenal.has(weaponId) ? weaponId : "hornet_smg";
      const changed = nextId !== activeWeaponId;
      activeWeaponId = nextId;
      for (const [k, v] of arsenal) {
        v.group.visible = k === activeWeaponId;
      }
      if (changed) {
        weaponSwapTimer = 0.24;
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

    getEjectWorldPos(out: THREE.Vector3): THREE.Vector3 {
      if (weaponRecoilGroup) {
        root.updateMatrixWorld(true);
        weaponRecoilGroup.getWorldPosition(out);
        out.y += 0.06;
        return out;
      }
      out.set(root.position.x, hoverBase + h * 0.36, root.position.z);
      return out;
    },

    getChestWorldPos(out: THREE.Vector3): THREE.Vector3 {
      out.set(root.position.x, hoverBase + h * 0.48, root.position.z);
      return out;
    },

    createAfterimage(colorHex: string): THREE.Mesh {
      const ghostTex = activeTex.clone();
      ghostTex.repeat.copy(activeTex.repeat);
      ghostTex.offset.copy(activeTex.offset);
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
      ghost.position.set(
        root.position.x + spritePivot.position.x,
        spritePivot.position.y,
        root.position.z + spritePivot.position.z
      );
      ghost.rotation.set(STAND_TILT_RAD, 0, spritePivot.rotation.z);
      ghost.scale.copy(spritePivot.scale);
      return ghost;
    },
  };

  return rig;
}
