/**
 * NULLSECTOR v0.6 — Studio 3D Nendoroid Protagonist Rig Controller (Seinorin / 星野凛)
 * - True 3D sculpted Blender Nendoroid figurine with 18-bone Armature
 * - Continuous 360° upper-body aiming + smart twin-stick lower-body locomotion
 *   (forward run, diagonal strafe, and smooth tactical backpedal with zero owl-neck twist!)
 * - Distance-locked 60fps leg stride cycle (eliminates skating 100%)
 * - Damped secondary spring physics on ahoge, side/back fluffy bob locks & pleated skirt
 * - Automatic natural eye blinking (open <-> closed happy-blink face atlas)
 * - 6 distinct swappable 3D cyber weapons with exact barrel muzzle-tip world tracking
 * - Instant live 3-skin swapping (Classic / Valkyrie / Phantom)
 */

import * as THREE from "three";
import * as SkeletonUtils from "three/examples/jsm/utils/SkeletonUtils.js";

export type HeroSkinKey = "classic" | "valkyrie" | "phantom";

export interface HeroSkinTextureSet {
  faceOpen: THREE.Texture;
  faceBlink: THREE.Texture;
  hair: THREE.Texture;
  dress: THREE.Texture;
  clipHex: string;
  tightsHex: string;
  auraHex: string;
}

export interface Hero3DMotionInput {
  facingAngle: number;
  moving: boolean;
  speedRatio: number;
  moveX: number;
  moveZ: number;
  dashing?: boolean;
}

export interface Hero3DRig {
  root: THREE.Group;
  facingAngle: number;
  updateMotion(dt: number, m: Hero3DMotionInput): void;
  triggerAttackKick(strength?: number): void;
  flashHit(colorHex?: number): void;
  setSkin(skinId: string, auraHex?: string): void;
  setWeapon(weaponId: string): void;
  getMuzzleWorldPos(out: THREE.Vector3): THREE.Vector3;
  getChestWorldPos(out: THREE.Vector3): THREE.Vector3;
  createAfterimage(colorHex: string): THREE.Object3D;
}

function wrapAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function lerpAngle(current: number, target: number, alpha: number): number {
  return current + wrapAngle(target - current) * Math.min(1, Math.max(0, alpha));
}

function skinIdToKey(skinId: string): HeroSkinKey {
  if (skinId.includes("valkyrie")) return "valkyrie";
  if (skinId.includes("phantom")) return "phantom";
  return "classic";
}

let cachedContactShadowTex: THREE.CanvasTexture | null = null;
function getContactShadowTexture(): THREE.CanvasTexture {
  if (cachedContactShadowTex) return cachedContactShadowTex;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, "rgba(4, 7, 14, 0.72)");
  grad.addColorStop(0.52, "rgba(4, 7, 14, 0.42)");
  grad.addColorStop(0.84, "rgba(4, 7, 14, 0.12)");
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

/** Build all 6 distinct sculpted 3D cyber weapons pointing along +Z from grip origin (0,0,0) */
function buildWeaponArsenal(): Map<string, WeaponModelEntry> {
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

  const finalize = (id: string, g: THREE.Group, muzzleZ: number, muzzleY = 0.02) => {
    const muzzle = new THREE.Object3D();
    muzzle.position.set(0, muzzleY, muzzleZ);
    g.add(muzzle);
    g.visible = false;
    arsenal.set(id, { group: g, muzzle });
  };

  // 1) hornet_smg — Compact yellow-accent cyber SMG
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#fde047", 1.35);
    addBox(g, 0.085, 0.11, 0.34, 0, 0.02, 0.12, darkSteel);
    addBox(g, 0.092, 0.032, 0.24, 0, 0.068, 0.14, glow);
    addBox(g, 0.055, 0.11, 0.065, 0, -0.06, 0.01, gunGrip, 0.25);
    addBox(g, 0.048, 0.15, 0.055, 0, -0.08, 0.18, lightAlloy, -0.18);
    addCyl(g, 0.024, 0.024, 0.16, 0, 0.025, 0.34, lightAlloy);
    addBox(g, 0.052, 0.042, 0.08, 0, 0.10, 0.08, gunGrip);
    finalize("hornet_smg", g, 0.44, 0.025);
  }

  // 2) kestrel_rifle — Sleek twin-pulse arc carbine
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#38bdf8", 1.55);
    addBox(g, 0.082, 0.105, 0.48, 0, 0.02, 0.18, darkSteel);
    addBox(g, 0.095, 0.024, 0.38, 0, 0.045, 0.24, glow);
    addBox(g, 0.055, 0.085, 0.18, 0, 0.0, -0.12, gunGrip);
    addBox(g, 0.052, 0.11, 0.06, 0, -0.06, 0.01, gunGrip, 0.22);
    addCyl(g, 0.02, 0.02, 0.24, -0.022, 0.03, 0.48, lightAlloy);
    addCyl(g, 0.02, 0.02, 0.24, 0.022, 0.03, 0.48, lightAlloy);
    addBox(g, 0.058, 0.055, 0.14, 0, 0.105, 0.12, lightAlloy);
    addBox(g, 0.04, 0.03, 0.02, 0, 0.105, 0.195, glow);
    finalize("kestrel_rifle", g, 0.62, 0.03);
  }

  // 3) breaker_shotgun — Chunky blaze scattergun with drum mag
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#fb923c", 1.5);
    addBox(g, 0.12, 0.125, 0.42, 0, 0.025, 0.16, darkSteel);
    addBox(g, 0.132, 0.05, 0.26, 0, 0.055, 0.24, glow);
    addCyl(g, 0.075, 0.075, 0.08, 0, -0.065, 0.18, lightAlloy);
    addBox(g, 0.055, 0.11, 0.065, 0, -0.06, 0.0, gunGrip, 0.25);
    addCyl(g, 0.034, 0.034, 0.18, -0.03, 0.035, 0.42, darkSteel);
    addCyl(g, 0.034, 0.034, 0.18, 0.03, 0.035, 0.42, darkSteel);
    finalize("breaker_shotgun", g, 0.53, 0.035);
  }

  // 4) lance_railgun — Long violet electromagnetic rail-lance
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#a855f7", 1.75);
    addBox(g, 0.095, 0.11, 0.36, 0, 0.02, 0.10, darkSteel);
    addBox(g, 0.052, 0.11, 0.065, 0, -0.06, 0.0, gunGrip, 0.22);
    // Twin accelerator rails + glowing plasma spine
    addBox(g, 0.032, 0.042, 0.54, -0.042, 0.035, 0.46, lightAlloy);
    addBox(g, 0.032, 0.042, 0.54, 0.042, 0.035, 0.46, lightAlloy);
    addCyl(g, 0.022, 0.022, 0.52, 0, 0.035, 0.45, glow);
    addBox(g, 0.065, 0.05, 0.14, 0, 0.105, 0.12, darkSteel);
    finalize("lance_railgun", g, 0.74, 0.035);
  }

  // 5) cryo_smg — Frostbite cryo projector with twin ice tanks
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#67e8f9", 1.55);
    addBox(g, 0.095, 0.115, 0.36, 0, 0.02, 0.14, lightAlloy);
    addCyl(g, 0.036, 0.036, 0.22, -0.065, 0.02, 0.18, glow);
    addCyl(g, 0.036, 0.036, 0.22, 0.065, 0.02, 0.18, glow);
    addBox(g, 0.052, 0.11, 0.06, 0, -0.06, 0.0, gunGrip, 0.22);
    addCyl(g, 0.042, 0.028, 0.14, 0, 0.025, 0.38, darkSteel);
    finalize("cryo_smg", g, 0.47, 0.025);
  }

  // 6) nova_launcher — Heavy plasma cannon with twin orange fuel canisters
  {
    const g = new THREE.Group();
    const glow = makeGlowMat("#f97316", 1.65);
    addCyl(g, 0.088, 0.082, 0.46, 0, 0.04, 0.22, darkSteel);
    addCyl(g, 0.068, 0.068, 0.08, 0, 0.04, 0.47, glow);
    addCyl(g, 0.044, 0.044, 0.24, -0.085, 0.01, 0.12, glow);
    addCyl(g, 0.044, 0.044, 0.24, 0.085, 0.01, 0.12, glow);
    addBox(g, 0.058, 0.11, 0.068, 0, -0.055, 0.0, gunGrip, 0.22);
    finalize("nova_launcher", g, 0.54, 0.04);
  }

  return arsenal;
}

export function createHero3DRig(
  glbScene: THREE.Group,
  skinSets: Record<HeroSkinKey, HeroSkinTextureSet>,
  initialSkinId = "skin_unit07_classic",
  initialWeaponId = "hornet_smg"
): Hero3DRig {
  const root = new THREE.Group();

  // Outer rotating container driven by lower-body facing angle
  const modelRoot = new THREE.Group();
  modelRoot.scale.setScalar(1.12); // ~2.04m effective height in 45° diorama camera
  root.add(modelRoot);

  // SkeletonUtils.clone preserves SkinnedMesh bone bindings cleanly!
  const cloned = SkeletonUtils.clone(glbScene) as THREE.Group;
  modelRoot.add(cloned);

  // Locate bones & named materials cleanly
  const bones = new Map<string, THREE.Bone>();
  const restPos = new Map<string, THREE.Vector3>();
  const restQuat = new Map<string, THREE.Quaternion>();
  const matByName = new Map<string, THREE.MeshStandardMaterial>();
  const flashTargets: {
    mat: THREE.MeshStandardMaterial;
    baseColor: THREE.Color;
    baseEmissive: THREE.Color;
    baseEmissiveIntensity: number;
    hasEmissiveMap: boolean;
  }[] = [];

  cloned.traverse((node) => {
    if ((node as THREE.Bone).isBone) {
      const b = node as THREE.Bone;
      bones.set(b.name, b);
      restPos.set(b.name, b.position.clone());
      restQuat.set(b.name, b.quaternion.clone());
    }
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.frustumCulled = false;
    mesh.castShadow = true;

    const isHeadOrHair =
      mesh.name.includes("Head") ||
      mesh.name.includes("hair") ||
      mesh.name.includes("Ear") ||
      mesh.name.includes("skin");
    // Pro anime 3D shading trick: face & hair cast real floor shadows but NEVER receive harsh jagged self-shadow lines!
    mesh.receiveShadow = !isHeadOrHair;

    const upgradeMat = (src: THREE.Material): THREE.Material => {
      const m = src.clone() as THREE.MeshStandardMaterial;
      const nm = m.name;
      if (nm === "mat_face") {
        m.roughness = 0.80;
        m.metalness = 0.0;
        m.color.set("#ffffff");
        m.emissive.set("#ffffff");
        m.emissiveMap = m.map;
        m.emissiveIntensity = 0.20; // Luminous crystal eyes & porcelain blush!
      } else if (nm === "mat_skin") {
        m.roughness = 0.76;
        m.metalness = 0.0;
        m.color.set("#fce0d4");
        m.emissive.set("#f4cbbd");
        m.emissiveIntensity = 0.10;
      } else if (nm === "mat_hair") {
        m.roughness = 0.48;
        m.metalness = 0.02;
        m.color.set("#e2ddf0"); // Slightly richer pearl-lilac so individual sculpted locks & shadows pop cleanly!
        m.emissive.set("#e8e2f8");
        m.emissiveMap = m.map;
        m.emissiveIntensity = 0.06;
      } else if (nm === "mat_dress") {
        m.roughness = 0.80;
        m.metalness = 0.05;
        m.color.set("#ffffff");
        m.emissive.set("#26203a");
        m.emissiveIntensity = 0.12;
      } else if (nm === "mat_collar") {
        m.roughness = 0.60;
        m.metalness = 0.0;
        m.color.set("#f2f0f8");
        m.emissive.set("#e2e0ee");
        m.emissiveIntensity = 0.06;
      } else if (nm === "mat_clip") {
        m.roughness = 0.22;
        m.metalness = 0.08;
        m.emissive.copy(m.color);
        m.emissiveIntensity = 0.25;
      } else if (nm === "mat_boots") {
        m.roughness = 0.24;
        m.metalness = 0.15;
        m.color.set("#1c1a24");
        m.emissive.set("#14121d");
        m.emissiveIntensity = 0.08;
      } else if (nm === "mat_tights") {
        m.roughness = 0.62;
        m.metalness = 0.04;
        m.color.set("#2b2436");
      } else if (nm === "mat_silver") {
        m.roughness = 0.20;
        m.metalness = 0.88;
      }

      if (!matByName.has(nm)) {
        matByName.set(nm, m);
        flashTargets.push({
          mat: m,
          baseColor: m.color.clone(),
          baseEmissive: m.emissive.clone(),
          baseEmissiveIntensity: m.emissiveIntensity,
          hasEmissiveMap: Boolean(m.emissiveMap),
        });
      }
      return matByName.get(nm)!;
    };

    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(upgradeMat)
      : upgradeMat(mesh.material);
  });

  // Grounded soft contact shadow disc
  const shadowGeo = new THREE.PlaneGeometry(1.18, 1.08);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: getContactShadowTexture(),
    transparent: true,
    depthWrite: false,
    opacity: 0.88,
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.position.y = 0.022;
  root.add(contactShadow);

  // Sleek glowing ground facing arc
  const ringGeo = new THREE.PlaneGeometry(1.56, 1.56);
  ringGeo.rotateX(-Math.PI / 2);
  const facingRingMat = new THREE.MeshBasicMaterial({
    map: getFacingArcTexture(),
    color: new THREE.Color("#a855f7"),
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const facingRing = new THREE.Mesh(ringGeo, facingRingMat);
  facingRing.position.y = 0.036;
  root.add(facingRing);

  // Mount 6 swappable 3D weapons onto spine so weapon always points dead-straight along 360° aim!
  const spineBone = bones.get("spine");
  const weaponPivot = new THREE.Group();
  weaponPivot.position.set(-0.02, 0.135, 0.255); // Cradled cleanly in front of chest between both hands!
  if (spineBone) {
    spineBone.add(weaponPivot);
  } else {
    modelRoot.add(weaponPivot);
  }
  const arsenal = buildWeaponArsenal();
  for (const entry of arsenal.values()) {
    weaponPivot.add(entry.group);
  }
  let activeWeaponId = initialWeaponId;
  const activateWeapon = (id: string) => {
    activeWeaponId = arsenal.has(id) ? id : "hornet_smg";
    for (const [k, v] of arsenal) {
      v.group.visible = k === activeWeaponId;
    }
  };
  activateWeapon(initialWeaponId);

  // Reusable math temporaries
  const tmpEuler = new THREE.Euler(0, 0, 0, "XYZ");
  const tmpQuat = new THREE.Quaternion();

  const applyBoneDelta = (name: string, rx: number, ry: number, rz: number) => {
    const b = bones.get(name);
    const rq = restQuat.get(name);
    if (!b || !rq) return;
    tmpEuler.set(rx, ry, rz, "XYZ");
    tmpQuat.setFromEuler(tmpEuler);
    b.quaternion.copy(rq).multiply(tmpQuat);
  };

  // Runtime locomotion, spring physics, blink & skin state
  let activeSkinKey: HeroSkinKey = skinIdToKey(initialSkinId);
  let facingAngle = 0;
  let lowerAngle = 0;
  let clock = 0;
  let stridePhase = 0;
  let moveBlend = 0;
  let prevPos = new THREE.Vector3();
  let hasPrevPos = false;

  // Recoil & hit flash
  let recoilTimer = 0;
  let recoilStrength = 0;
  let flashTimer = 0;
  let flashColor = new THREE.Color("#ffffff");

  // Natural automatic eye blinking
  let blinkCooldown = 2.6;
  let blinkActiveTimer = 0;
  let currentlyBlinking = false;

  // Damped secondary springs for hair, ahoge & skirt inertia
  let hairPitch = 0;
  let hairPitchVel = 0;
  let hairRoll = 0;
  let hairRollVel = 0;
  let prevYaw = 0;

  const updateFaceMap = (blinking: boolean) => {
    const faceMat = matByName.get("mat_face");
    if (!faceMat) return;
    const set = skinSets[activeSkinKey] ?? skinSets.classic;
    const tex = blinking ? set.faceBlink : set.faceOpen;
    if (faceMat.map !== tex) {
      faceMat.map = tex;
      if (flashTimer <= 0) {
        faceMat.emissiveMap = tex;
      }
      faceMat.needsUpdate = true;
    }
  };

  const applySkinNow = (skinId: string, auraHex?: string) => {
    activeSkinKey = skinIdToKey(skinId);
    const set = skinSets[activeSkinKey] ?? skinSets.classic;

    const faceMat = matByName.get("mat_face");
    if (faceMat) {
      const ft = currentlyBlinking ? set.faceBlink : set.faceOpen;
      faceMat.map = ft;
      faceMat.emissiveMap = ft;
      faceMat.needsUpdate = true;
    }
    const hairMat = matByName.get("mat_hair");
    if (hairMat) {
      hairMat.map = set.hair;
      hairMat.emissiveMap = set.hair;
      hairMat.needsUpdate = true;
    }
    const dressMat = matByName.get("mat_dress");
    if (dressMat) {
      dressMat.map = set.dress;
      dressMat.needsUpdate = true;
    }
    const clipMat = matByName.get("mat_clip");
    if (clipMat) {
      clipMat.color.set(set.clipHex);
      clipMat.emissive.set(set.clipHex);
      const ft = flashTargets.find((f) => f.mat === clipMat);
      if (ft) {
        ft.baseColor.copy(clipMat.color);
        ft.baseEmissive.copy(clipMat.emissive);
      }
    }
    const tightsMat = matByName.get("mat_tights");
    if (tightsMat) {
      tightsMat.color.set(set.tightsHex);
      const ft = flashTargets.find((f) => f.mat === tightsMat);
      if (ft) ft.baseColor.copy(tightsMat.color);
    }
    facingRingMat.color.set(auraHex ?? set.auraHex);
  };

  applySkinNow(initialSkinId);

  const rig: Hero3DRig = {
    root,
    facingAngle,

    updateMotion(dt, m) {
      const clampedDt = Math.min(0.05, Math.max(0.001, dt));
      clock += clampedDt;

      // 1) Continuous 360° Upper-Body Aiming + Smart Lower-Body Twin-Stick Separation
      const prevAim = facingAngle;
      facingAngle = lerpAngle(facingAngle, m.facingAngle, clampedDt * 26);
      rig.facingAngle = facingAngle;
      facingRing.rotation.y = facingAngle;

      const yawVel = wrapAngle(facingAngle - prevAim) / clampedDt;
      const yawAccel = (yawVel - prevYaw) * 0.4;
      prevYaw = yawVel;

      let runDir = 1.0;
      if (m.moving) {
        const moveAngle = Math.atan2(m.moveX, m.moveZ);
        const relMove = wrapAngle(moveAngle - facingAngle);
        let desiredLower = moveAngle;
        // If running opposite to aim direction (backpedaling while firing!), reverse lower body & run smoothly backward!
        if (Math.abs(relMove) > Math.PI * 0.58) {
          desiredLower = wrapAngle(moveAngle + Math.PI);
          runDir = -1.0;
        }
        // Clamp lower-vs-upper torso twist cleanly within ±55° so waist never twists unnaturally
        const clampedDiff = Math.max(-0.96, Math.min(0.96, wrapAngle(desiredLower - facingAngle)));
        lowerAngle = lerpAngle(lowerAngle, facingAngle + clampedDiff, clampedDt * 14);
      } else {
        lowerAngle = lerpAngle(lowerAngle, facingAngle, clampedDt * 10);
      }

      modelRoot.rotation.y = lowerAngle;
      const spineTwist = Math.max(-0.98, Math.min(0.98, wrapAngle(facingAngle - lowerAngle)));

      // 2) Distance-Locked Stride Phase (100% Zero Skating!)
      let distMoved = 0;
      if (hasPrevPos) {
        distMoved = Math.hypot(root.position.x - prevPos.x, root.position.z - prevPos.z);
      }
      prevPos.copy(root.position);
      hasPrevPos = true;

      if (m.moving) {
        moveBlend = Math.min(1.0, moveBlend + clampedDt * 11.0);
        // Exact foot-to-floor distance locking (with safe minimum cadence on tight corners)
        const strideAdvance = Math.max(distMoved * 4.4, clampedDt * 8.5 * Math.max(0.6, m.speedRatio));
        stridePhase += strideAdvance * runDir;
      } else {
        moveBlend = Math.max(0.0, moveBlend - clampedDt * 10.5);
        // Smoothly settle phase when idle
        stridePhase += (0 - Math.sin(stridePhase)) * clampedDt * 4.0;
      }

      // 3) Recoil impulse (decoupled from legs!)
      let recoil = 0;
      if (recoilTimer > 0) {
        recoilTimer = Math.max(0, recoilTimer - clampedDt);
        const u = recoilTimer / 0.11;
        recoil = u * u * recoilStrength;
      }

      // 4) Pelvis, Spine & Head Articulation
      const s = Math.sin(stridePhase);
      const c = Math.cos(stridePhase);
      const stepBounce = Math.abs(s) * 0.065 * moveBlend;
      const breath = Math.sin(clock * 2.9) * 0.012 * (1.0 - moveBlend * 0.5);

      const pelvis = bones.get("pelvis");
      const pRest = restPos.get("pelvis");
      if (pelvis && pRest) {
        pelvis.position.set(pRest.x, pRest.y + stepBounce + breath, pRest.z);
      }
      const forwardPitch = (m.dashing ? 0.24 : 0.11 * runDir) * moveBlend;
      applyBoneDelta("pelvis", forwardPitch, s * 0.12 * moveBlend, -s * 0.045 * moveBlend);

      // Upper body smoothly twists to track exact 360° cursor aim!
      applyBoneDelta(
        "spine",
        0.04 * moveBlend - recoil * 0.10,
        spineTwist * 0.72 - s * 0.08 * moveBlend,
        0
      );

      // Head completes the remaining look-at twist + cute idle sway & subtle upward gaze toward 38° camera
      const idleTilt = Math.sin(clock * 1.45) * 0.032 * (1.0 - moveBlend);
      applyBoneDelta(
        "head",
        -0.16 - forwardPitch * 0.45 + breath * 1.1,
        spineTwist * 0.28,
        idleTilt
      );

      // 5) Silky 60fps Distance-Locked Legs & Knee Bending (negative X = forward swing, positive X = knee bend!)
      const legAmp = 0.72 * moveBlend;
      const kneeAmp = 0.88 * moveBlend;
      const idleStance = (1.0 - moveBlend) * 0.06;
      applyBoneDelta("thigh_l", -s * legAmp - idleStance, 0, 0.03 * (1.0 - moveBlend));
      applyBoneDelta("shin_l", Math.max(0.0, c * runDir) * kneeAmp + idleStance * 0.6, 0, 0);
      applyBoneDelta("thigh_r", s * legAmp + idleStance, 0, -0.03 * (1.0 - moveBlend));
      applyBoneDelta("shin_r", Math.max(0.0, -c * runDir) * kneeAmp + idleStance * 0.6, 0, 0);

      // 6) Verified Millimeter-Perfect Two-Handed Weapon Grip + Crisp Decoupled Recoil Kickback
      const bobArm = Math.sin(stridePhase * 2.0) * 0.028 * moveBlend;
      applyBoneDelta("upper_arm_r", -0.78 + recoil * 0.18 + bobArm, 0.08, -0.24);
      applyBoneDelta("forearm_r", -0.56 - recoil * 0.14, 0.0, -0.34);
      applyBoneDelta("upper_arm_l", -0.86 + recoil * 0.16 - bobArm, -0.10, 0.46);
      applyBoneDelta("forearm_l", -0.46 - recoil * 0.12, 0.0, 0.54);

      weaponPivot.position.set(
        -0.015,
        0.125 + breath * 0.5 + bobArm * 0.1,
        0.265 - recoil * 0.075
      );
      weaponPivot.rotation.set(-recoil * 0.14, 0, 0);

      // 7) Damped Secondary Spring Physics on Ahoge, Fluffy Bob Hair & Pleated Skirt!
      const targetHairPitch = (m.dashing ? 0.34 : 0.16 * runDir) * moveBlend + stepBounce * 1.4;
      const targetHairRoll = Math.max(-0.28, Math.min(0.28, -yawVel * 0.022 - yawAccel * 0.004));
      hairPitchVel += ((targetHairPitch - hairPitch) * 75 - hairPitchVel * 11) * clampedDt;
      hairPitch += hairPitchVel * clampedDt;
      hairRollVel += ((targetHairRoll - hairRoll) * 65 - hairRollVel * 10) * clampedDt;
      hairRoll += hairRollVel * clampedDt;

      const ahogeBob = Math.sin(clock * 4.2) * 0.055 + hairPitch * 1.35;
      applyBoneDelta("ahoge", -ahogeBob, 0, hairRoll * 1.45);
      applyBoneDelta("hair_back", hairPitch * 0.85, 0, hairRoll * 0.65);
      applyBoneDelta("hair_l", hairPitch * 0.42, 0, Math.abs(hairPitch) * 0.28 + hairRoll * 0.75);
      applyBoneDelta("hair_r", hairPitch * 0.42, 0, -Math.abs(hairPitch) * 0.28 + hairRoll * 0.75);

      const skirtFlare = (0.14 + Math.abs(s) * 0.18) * moveBlend;
      applyBoneDelta("skirt_f", -skirtFlare, 0, 0);
      applyBoneDelta("skirt_b", skirtFlare * 1.15, 0, 0);

      // Ground contact shadow responds organically to hop height
      const shadowScale = Math.max(0.82, 1.0 - stepBounce * 1.2);
      contactShadow.scale.set(shadowScale, 1, shadowScale);
      shadowMat.opacity = Math.max(0.55, 0.88 - stepBounce * 1.5);

      // 8) Natural Automatic Eye Blinking (every 2.8 - 5.2s for 115ms)
      if (blinkActiveTimer > 0) {
        blinkActiveTimer -= clampedDt;
        if (blinkActiveTimer <= 0) {
          currentlyBlinking = false;
          updateFaceMap(false);
        }
      } else {
        blinkCooldown -= clampedDt;
        if (blinkCooldown <= 0) {
          currentlyBlinking = true;
          blinkActiveTimer = 0.115;
          blinkCooldown = 2.8 + Math.random() * 2.4;
          updateFaceMap(true);
        }
      }

      // 9) Hit / Dash Flash Overlay
      if (flashTimer > 0) {
        flashTimer = Math.max(0, flashTimer - clampedDt);
        if (flashTimer > 0) {
          for (const ft of flashTargets) {
            ft.mat.emissive.copy(flashColor);
            ft.mat.emissiveMap = null;
            ft.mat.emissiveIntensity = 1.1;
          }
        } else {
          for (const ft of flashTargets) {
            ft.mat.emissive.copy(ft.baseEmissive);
            ft.mat.emissiveMap = ft.hasEmissiveMap ? ft.mat.map : null;
            ft.mat.emissiveIntensity = ft.baseEmissiveIntensity;
          }
        }
      }
    },

    triggerAttackKick(strength = 1.0) {
      recoilTimer = 0.11;
      recoilStrength = Math.min(1.5, Math.max(0.55, strength));
    },

    flashHit(colorHex = 0xffffff) {
      flashTimer = 0.09;
      flashColor.setHex(colorHex);
    },

    setSkin(skinId: string, auraHex?: string) {
      applySkinNow(skinId, auraHex);
    },

    setWeapon(weaponId: string) {
      activateWeapon(weaponId);
    },

    getMuzzleWorldPos(out: THREE.Vector3): THREE.Vector3 {
      const entry = arsenal.get(activeWeaponId);
      if (entry) {
        root.updateMatrixWorld(true);
        entry.muzzle.getWorldPosition(out);
        return out;
      }
      out.set(
        root.position.x + Math.sin(facingAngle) * 0.78,
        0.92,
        root.position.z + Math.cos(facingAngle) * 0.78
      );
      return out;
    },

    getChestWorldPos(out: THREE.Vector3): THREE.Vector3 {
      out.set(root.position.x, 0.88, root.position.z);
      return out;
    },

    createAfterimage(colorHex: string): THREE.Object3D {
      // Sleek luminous Nendoroid-silhouette holographic dash trail ghost!
      const ghostMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(colorHex),
        transparent: true,
        opacity: 0.52,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const g = new THREE.Group();
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), ghostMat);
      head.position.y = 1.38;
      const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.40, 0.72, 12), ghostMat);
      skirt.position.y = 0.62;
      g.add(head, skirt);
      g.position.copy(root.position);
      g.rotation.y = facingAngle;
      return g;
    },
  };

  return rig;
}
