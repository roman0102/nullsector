/**
 * NULLSECTOR v0.5 — Designer-Toy Cyber PBR & Lit Surface Materials
 * 1) `createLitBlendedPbrMaterial(texA, texB)`: Pre-blends two painted seamless zone textures
 *    via multi-octave noise into a real Three.js MeshStandardMaterial that receives PCFSoft shadows,
 *    dynamic room/muzzle/player point lights, ACES tone mapping, and atmospheric FogExp2!
 * 2) `applyToyPropMaterial(root)`: Upgrades 3D cover props (crates, fuel barrels, uplink terminals,
 *    bio-vats) to refined matte-resin / brushed-metal PBR with subtle glowing emissive strips and
 *    real cast + receive shadows matching the HD-2D designer-toy characters.
 */

import * as THREE from "three";

export interface LitSurfaceOptions {
  repeatX?: number;
  repeatY?: number;
  roughness?: number;
  metalness?: number;
  brightnessLift?: number;
  tintHex?: string;
}

function hash2(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function smoothNoise(x: number, y: number, period: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % period) + period) % period;
  const y0 = ((yi % period) + period) % period;
  const x1 = (x0 + 1) % period;
  const y1 = (y0 + 1) % period;
  const a = hash2(x0, y0);
  const b = hash2(x1, y0);
  const c = hash2(x0, y1);
  const d = hash2(x1, y1);
  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

/**
 * Tileably blends two painted textures onto a 512x512 canvas with lifted midtones
 * so floors & walls read cleanly under soft studio + neon lighting and cast real shadows.
 */
function buildBlendedCanvasTexture(
  texA: THREE.Texture,
  texB: THREE.Texture,
  brightnessLift: number
): { colorTex: THREE.CanvasTexture; bumpTex: THREE.CanvasTexture } {
  const size = 512;
  const cA = document.createElement("canvas");
  const cB = document.createElement("canvas");
  cA.width = cB.width = size;
  cA.height = cB.height = size;
  const ctxA = cA.getContext("2d")!;
  const ctxB = cB.getContext("2d")!;

  const imgA = texA.image as CanvasImageSource | undefined;
  const imgB = texB.image as CanvasImageSource | undefined;

  if (imgA) {
    ctxA.drawImage(imgA, 0, 0, size, size);
  } else {
    ctxA.fillStyle = "#364454";
    ctxA.fillRect(0, 0, size, size);
  }
  if (imgB) {
    ctxB.drawImage(imgB, 0, 0, size, size);
  } else {
    ctxB.fillStyle = "#2b3746";
    ctxB.fillRect(0, 0, size, size);
  }

  const dA = ctxA.getImageData(0, 0, size, size).data;
  const dB = ctxB.getImageData(0, 0, size, size).data;

  const outCanvas = document.createElement("canvas");
  outCanvas.width = size;
  outCanvas.height = size;
  const outCtx = outCanvas.getContext("2d")!;
  const outImg = outCtx.createImageData(size, size);
  const od = outImg.data;

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bumpCtx = bumpCanvas.getContext("2d")!;
  const bumpImg = bumpCtx.createImageData(size, size);
  const bd = bumpImg.data;

  const period = 4;
  for (let y = 0; y < size; y++) {
    const ny = (y / size) * period;
    for (let x = 0; x < size; x++) {
      const nx = (x / size) * period;
      const n =
        smoothNoise(nx, ny, period) * 0.65 +
        smoothNoise(nx * 2, ny * 2, period * 2) * 0.35;
      const t = Math.max(0, Math.min(1, (n - 0.32) / 0.36));
      const idx = (y * size + x) * 4;

      // Soft midtone lift so dark painted textures stay crisp & collectible-diorama clean
      const r = Math.min(255, (dA[idx] * (1 - t) + dB[idx] * t) * brightnessLift + 14);
      const g = Math.min(255, (dA[idx + 1] * (1 - t) + dB[idx + 1] * t) * brightnessLift + 16);
      const b = Math.min(255, (dA[idx + 2] * (1 - t) + dB[idx + 2] * t) * brightnessLift + 20);

      od[idx] = r;
      od[idx + 1] = g;
      od[idx + 2] = b;
      od[idx + 3] = 255;

      const luma = Math.min(255, Math.round(r * 0.3 + g * 0.59 + b * 0.11));
      bd[idx] = bd[idx + 1] = bd[idx + 2] = luma;
      bd[idx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  bumpCtx.putImageData(bumpImg, 0, 0);

  const colorTex = new THREE.CanvasTexture(outCanvas);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.wrapS = THREE.RepeatWrapping;
  colorTex.wrapT = THREE.RepeatWrapping;
  colorTex.anisotropy = 4;

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;

  return { colorTex, bumpTex };
}

/**
 * Full-PBR lit floor/wall material supporting real shadows, point lights, bump relief & fog!
 */
export function createLitBlendedPbrMaterial(
  texA: THREE.Texture,
  texB: THREE.Texture,
  opts: LitSurfaceOptions = {}
): THREE.MeshStandardMaterial {
  const { colorTex, bumpTex } = buildBlendedCanvasTexture(
    texA,
    texB,
    opts.brightnessLift ?? 1.24
  );
  const rx = opts.repeatX ?? 1;
  const ry = opts.repeatY ?? 1;
  colorTex.repeat.set(rx, ry);
  bumpTex.repeat.set(rx, ry);

  return new THREE.MeshStandardMaterial({
    map: colorTex,
    bumpMap: bumpTex,
    bumpScale: 0.045,
    color: new THREE.Color(opts.tintHex ?? "#e8eff8"),
    roughness: opts.roughness ?? 0.62,
    metalness: opts.metalness ?? 0.24,
  });
}

/**
 * Refines 3D Blender cover props (crates, fuel barrels, uplink relays, bio-vats)
 * into clean matte-resin / brushed-metal designer-toy PBR with real shadows & emissive bloom trims.
 */
export function applyToyPropMaterial(root: THREE.Object3D): void {
  root.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    const upgrade = (src: THREE.Material): THREE.Material => {
      const std = src as THREE.MeshStandardMaterial;
      const emissive = std.emissive ? std.emissive.clone() : new THREE.Color(0x000000);
      const isGlowing = emissive.r + emissive.g + emissive.b > 0.14;
      if (isGlowing) {
        return new THREE.MeshStandardMaterial({
          name: src.name,
          color: emissive.clone(),
          emissive,
          emissiveIntensity: 1.55,
          roughness: 0.28,
          metalness: 0.1,
        });
      }
      const baseCol = std.color ? std.color.clone() : new THREE.Color("#94a3b8");
      // Slight gentle lift so 3D props sit harmoniously beside vibrant designer-toy figurines
      baseCol.lerp(new THREE.Color("#eef4ff"), 0.12);
      return new THREE.MeshStandardMaterial({
        name: src.name,
        color: baseCol,
        map: std.map ?? null,
        roughness: 0.46,
        metalness: 0.34,
      });
    };

    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(upgrade)
      : upgrade(mesh.material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
  });
}

// Keep backward-compatible export name if referenced anywhere
export const applyAnimeCelOutline = applyToyPropMaterial;
