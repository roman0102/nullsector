/**
 * NULLSECTOR v0.5 — HD-2D Designer-Toy Character & Enemy Renderer
 * - 8-direction turnaround (5 painted Nano Banana 3 angles + seamless horizontal mirroring)
 * - Decoupled 2-frame run stride + squash-and-stretch + movement lean + independent recoil kick
 * - Real Three.js lighting response (MeshStandardMaterial), custom alpha shadow casting,
 *   grounded radial contact shadow disc, glowing facing arc indicator, and dash afterimages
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
  grad.addColorStop(0.0, "rgba(4, 7, 14, 0.78)");
  grad.addColorStop(0.48, "rgba(4, 7, 14, 0.48)");
  grad.addColorStop(0.8, "rgba(4, 7, 14, 0.14)");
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

  // Subtle full foot ring
  ctx.beginPath();
  ctx.arc(c, c, 94, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 4;
  ctx.stroke();

  // Bright directional pointer arc at +Z (canvas bottom = angle +PI/2)
  ctx.beginPath();
  ctx.arc(c, c, 94, Math.PI * 0.5 - 0.52, Math.PI * 0.5 + 0.52);
  ctx.strokeStyle = "rgba(255,255,255,0.95)";
  ctx.lineWidth = 9;
  ctx.lineCap = "round";
  ctx.stroke();

  // Sharp chevron tip pointing along +Z
  ctx.beginPath();
  ctx.moveTo(c, c + 122);
  ctx.lineTo(c - 15, c + 96);
  ctx.lineTo(c + 15, c + 96);
  ctx.closePath();
  ctx.fillStyle = "rgba(255,255,255,0.98)";
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedFacingArcTex = tex;
  return tex;
}

export interface HD2DSpriteOptions {
  /** World height of the character figurine in meters (e.g. 2.15 for hero, 3.8 for boss). */
  height: number;
  /** True for Seinorin's 5x2 (cols: S,SE,E,NE,N; rows: idle,run) atlas; false for single-frame enemy/boss. */
  isHeroAtlas: boolean;
  /** Contact shadow footprint radius in meters. */
  shadowRadius: number;
  /** Hover height above ground (for floating drones & Matriarch). */
  hoverHeight?: number;
  /** Whether to show a sleek glowing ground facing-direction ring (player). */
  showFacingRing?: boolean;
  /** Ring / aura color hex. */
  accentHex?: string;
}

export interface HD2DSpriteRig {
  root: THREE.Group;
  isHeroAtlas: boolean;
  height: number;
  /** Current facing angle in world XZ plane (atan2(dx, dz)). */
  facingAngle: number;
  /** Update 8-direction frame, decoupled run stride, squash/stretch, lean, recoil, hover & shadows. */
  updateMotion(
    dt: number,
    opts: {
      facingAngle: number;
      moving: boolean;
      speedRatio: number;
      moveX: number;
      moveZ: number;
      chilled?: boolean;
      burning?: boolean;
    }
  ): void;
  /** Non-blocking firing kick / attack lunge impulse (NEVER freezes legs!). */
  triggerAttackKick(strength?: number): void;
  /** Brief pure-white hit flash + subtle knockback jolt. */
  flashHit(colorHex?: number): void;
  /** Swap sprite sheet texture live (for Seinorin's Classic / Valkyrie / Phantom skins). */
  setSpriteTexture(tex: THREE.Texture, auraHex?: string): void;
  /** Compute world muzzle coordinates matching the current 8-dir gun orientation. */
  getMuzzleWorldPos(out: THREE.Vector3): THREE.Vector3;
  /** Compute world chest center coordinates. */
  getChestWorldPos(out: THREE.Vector3): THREE.Vector3;
  /** Spawn a translucent glowing ghost afterimage at the character's current pose & frame. */
  createAfterimage(colorHex: string): THREE.Mesh;
}

const STAND_TILT_RAD = -0.52; // Tilted ~30° back to face the 45° isometric camera crisply

export function createHD2DSpriteRig(
  baseTexture: THREE.Texture,
  opts: HD2DSpriteOptions
): HD2DSpriteRig {
  const root = new THREE.Group();
  const h = opts.height;
  const w = h; // Square frames (512x512 or 768x768)

  // Clone texture wrapper so each spawned instance has independent UV offset/repeat/flip!
  const tex = baseTexture.clone();
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 4;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (opts.isHeroAtlas) {
    tex.repeat.set(0.2, 0.5);
    tex.offset.set(0, 0.5); // Row 0 (top row in UV space is v=0.5..1.0)
  } else {
    tex.repeat.set(1, 1);
    tex.offset.set(0, 0);
  }
  tex.needsUpdate = true;

  // Pivot anchored cleanly at feet (y = 0)
  const spritePivot = new THREE.Group();
  root.add(spritePivot);

  const geo = new THREE.PlaneGeometry(w, h);
  geo.translate(0, h * 0.5, 0); // Bottom edge sits exactly at y = 0

  // Use MeshStandardMaterial with gentle self-illumination so figurine colors stay vibrant
  // while STILL responding dynamically to muzzle flashes, explosions & room neon lights!
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    transparent: false,
    alphaTest: 0.36,
    side: THREE.DoubleSide,
    roughness: 0.78,
    metalness: 0.02,
    color: new THREE.Color("#f0f2f8"),
    emissive: new THREE.Color("#ffffff"),
    emissiveMap: tex,
    emissiveIntensity: 0.16,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = STAND_TILT_RAD;
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  // Alpha-aware shadow caster so directional light projects the real figurine silhouette onto the floor!
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    map: tex,
    alphaTest: 0.36,
  });
  spritePivot.add(mesh);

  // Grounded radial contact shadow disc (instant visual grounding — eliminates floating/skating feel!)
  const shadowGeo = new THREE.PlaneGeometry(opts.shadowRadius * 2.3, opts.shadowRadius * 1.75);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: getContactShadowTexture(),
    transparent: true,
    depthWrite: false,
    opacity: 0.92,
  });
  const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
  contactShadow.position.y = 0.025;
  root.add(contactShadow);

  // Optional player glowing ground facing arc (makes 360° aiming direction crystal clear!)
  let facingRing: THREE.Mesh | null = null;
  let facingRingMat: THREE.MeshBasicMaterial | null = null;
  if (opts.showFacingRing) {
    const ringGeo = new THREE.PlaneGeometry(opts.shadowRadius * 2.85, opts.shadowRadius * 2.85);
    ringGeo.rotateX(-Math.PI / 2);
    facingRingMat = new THREE.MeshBasicMaterial({
      map: getFacingArcTexture(),
      color: new THREE.Color(opts.accentHex ?? "#a855f7"),
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    facingRing = new THREE.Mesh(ringGeo, facingRingMat);
    facingRing.position.y = 0.04;
    root.add(facingRing);
  }

  // Runtime motion state
  let facingAngle = 0;
  let clock = Math.random() * 6.28;
  let stridePhase = 0;
  let recoilTimer = 0;
  let recoilStrength = 0;
  let flashTimer = 0;
  let flashColor = new THREE.Color("#ffffff");
  let currentCol = 0;
  let currentRow = 0;
  let currentFlipX = false;
  let smoothLean = 0;
  let activeTex = tex;

  const hoverBase = opts.hoverHeight ?? 0;

  const applyFrameUV = (col: number, row: number, flipX: boolean) => {
    currentCol = col;
    currentRow = row;
    currentFlipX = flipX;
    if (opts.isHeroAtlas) {
      const uW = 0.2;
      const vH = 0.5;
      const vOff = row === 0 ? 0.5 : 0.0; // Row 0 = idle (top), Row 1 = run (bottom)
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

  const rig: HD2DSpriteRig = {
    root,
    isHeroAtlas: opts.isHeroAtlas,
    height: h,
    facingAngle,

    updateMotion(dt, m) {
      clock += dt;
      facingAngle = m.facingAngle;
      rig.facingAngle = facingAngle;

      // Normalize angle into [-PI, PI]
      let a = facingAngle;
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;

      if (facingRing) {
        facingRing.rotation.y = facingAngle;
      }

      // 1) Update directional frame
      if (opts.isHeroAtlas) {
        const absA = Math.abs(a);
        const isLeft = a < -0.05;
        let col = 0;
        let flipX = false;
        if (absA < Math.PI * 0.125) {
          col = 0; // S (facing camera)
          flipX = false;
        } else if (absA < Math.PI * 0.375) {
          col = 1; // SE / SW
          flipX = isLeft;
        } else if (absA < Math.PI * 0.625) {
          col = 2; // E / W
          flipX = isLeft;
        } else if (absA < Math.PI * 0.875) {
          col = 3; // NE / NW
          flipX = isLeft;
        } else {
          col = 4; // N (back to camera)
          flipX = false;
        }

        // Crisp 2-frame run stride strictly driven by movement (NEVER blocked by shooting!)
        let row = 0;
        if (m.moving) {
          stridePhase += dt * (9.5 + m.speedRatio * 3.5);
          row = Math.sin(stridePhase) >= 0 ? 1 : 0;
        } else {
          // Return immediately to planted stance on stop (zero skating!)
          stridePhase = 0;
          row = 0;
        }
        applyFrameUV(col, row, flipX);
      } else {
        // Enemy / Boss: default art faces 3/4 right (+X), smoothly flip when facing left (-X)
        const sx = Math.sin(a);
        const flipX = sx < -0.12 ? true : sx > 0.12 ? false : currentFlipX;
        applyFrameUV(0, 0, flipX);
        if (m.moving) {
          stridePhase += dt * (7.8 + m.speedRatio * 2.5);
        }
      }

      // 2) Tactile squash/stretch, ground hop, lean & decoupled recoil kick
      let bobY = hoverBase;
      let scaleX = 1.0;
      let scaleY = 1.0;

      if (hoverBase > 0.05) {
        // Floating drone / Matriarch smooth hover wave
        bobY = hoverBase + Math.sin(clock * 3.4) * 0.16;
        scaleY = 1.0 + Math.sin(clock * 3.4 + 0.8) * 0.02;
      } else if (m.moving) {
        const stepWave = Math.abs(Math.sin(stridePhase));
        bobY = stepWave * (opts.isHeroAtlas ? 0.13 : 0.11);
        scaleY = 0.96 + stepWave * 0.07;
        scaleX = 1.04 - stepWave * 0.05;
      } else {
        // Subtle living idle breath
        const breath = Math.sin(clock * 2.8);
        scaleY = 1.0 + breath * 0.018;
        scaleX = 1.0 - breath * 0.012;
      }

      // Movement lean into horizontal velocity for punchy arcade weight
      const targetLean = m.moving ? -m.moveX * (opts.isHeroAtlas ? 0.085 : 0.06) : 0;
      smoothLean += (targetLean - smoothLean) * Math.min(1, dt * 16);

      // Recoil / attack impulse
      let kickZ = 0;
      if (recoilTimer > 0) {
        recoilTimer = Math.max(0, recoilTimer - dt);
        const k = recoilTimer / 0.11;
        scaleY *= 1.0 - k * 0.06 * recoilStrength;
        scaleX *= 1.0 + k * 0.06 * recoilStrength;
        kickZ = -k * 0.09 * recoilStrength;
      }

      spritePivot.position.set(
        flashTimer > 0 ? (Math.random() - 0.5) * 0.08 : 0,
        bobY,
        kickZ
      );
      spritePivot.scale.set(scaleX, scaleY, 1.0);
      spritePivot.rotation.z = smoothLean;

      // Contact shadow tightens slightly when hopping off the floor
      const shadowShrink = Math.max(0.74, 1.0 - bobY * 0.35);
      contactShadow.scale.set(shadowShrink, 1, shadowShrink);
      shadowMat.opacity = Math.max(0.45, 0.92 - bobY * 0.4);

      // 3) Hit flash & status tint (chilled cryo / burning blaze)
      if (flashTimer > 0) {
        flashTimer = Math.max(0, flashTimer - dt);
        if (flashTimer > 0) {
          mat.emissive.copy(flashColor);
          mat.emissiveMap = null;
          mat.emissiveIntensity = 1.35;
          mat.color.set("#ffffff");
        } else {
          mat.emissiveMap = activeTex;
          mat.emissive.set("#ffffff");
          mat.emissiveIntensity = 0.16;
          mat.color.set("#f0f2f8");
        }
      } else {
        mat.emissiveMap = activeTex;
        if (m.chilled) {
          mat.color.set("#a5f3fc");
          mat.emissive.set("#67e8f9");
          mat.emissiveIntensity = 0.35;
        } else if (m.burning) {
          mat.color.set("#fed7aa");
          mat.emissive.set("#fb923c");
          mat.emissiveIntensity = 0.35;
        } else {
          mat.color.set("#f0f2f8");
          mat.emissive.set("#ffffff");
          mat.emissiveIntensity = 0.16;
        }
      }
    },

    triggerAttackKick(strength = 1.0) {
      recoilTimer = 0.11;
      recoilStrength = Math.min(1.6, Math.max(0.5, strength));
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
      if (flashTimer <= 0) {
        mat.emissiveMap = activeTex;
      }
      if (mesh.customDepthMaterial instanceof THREE.MeshDepthMaterial) {
        mesh.customDepthMaterial.map = activeTex;
        mesh.customDepthMaterial.needsUpdate = true;
      }
      mat.needsUpdate = true;
      applyFrameUV(currentCol, currentRow, currentFlipX);
      if (auraHex && facingRingMat) {
        facingRingMat.color.set(auraHex);
      }
    },

    getMuzzleWorldPos(out: THREE.Vector3): THREE.Vector3 {
      const reach = opts.isHeroAtlas ? 0.72 : h * 0.36;
      const muzzleY = opts.isHeroAtlas ? 0.82 : hoverBase + h * 0.46;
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
        opacity: 0.62,
        alphaTest: 0.15,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const ghost = new THREE.Mesh(geo, ghostMat);
      ghost.position.set(root.position.x, spritePivot.position.y, root.position.z);
      ghost.rotation.x = STAND_TILT_RAD;
      ghost.rotation.z = spritePivot.rotation.z;
      ghost.scale.copy(spritePivot.scale);
      return ghost;
    },
  };

  return rig;
}
