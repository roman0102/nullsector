/**
 * NULLSECTOR v0.6 — Seamless Lit Cyber PBR Floor, Wall, Prop & Bokeh Materials
 * - `createLitBlendedPbrMaterial(texA, texB)`: Builds a seamless 1024x1024 2x2 macro
 *   super-tile with smooth low-frequency noise blending, subtle roughness variation, and
 *   clean bump relief (zero half-cut grate blotches, zero pixel-sparkle aliasing!).
 * - `applyToyPropMaterial(root)`: Upgrades 3D Blender cover props to clean matte-resin /
 *   brushed-metal designer-toy PBR with real shadows and subtle bloom trims.
 * - `createSoftBokehTexture()`: Soft radial circular sprite texture so ambient floating
 *   dust motes look like luminous bokeh orbs instead of square WebGL pixels.
 */

import * as THREE from "three";

export interface LitSurfaceOptions {
  repeatX?: number;
  repeatY?: number;
  roughness?: number;
  metalness?: number;
  brightnessLift?: number;
  tintHex?: string;
  bumpScale?: number;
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
 * Tileably blends two painted textures across a 1024x1024 (2x2 tiled) macro super-tile
 * with subtle roughness/bump derivation so large floor & wall expanses stay crisp,
 * seamless, and free of repetitive stamping or harsh specular sparkle.
 */
function buildBlendedCanvasTexture(
  texA: THREE.Texture,
  texB: THREE.Texture,
  brightnessLift: number
): {
  colorTex: THREE.CanvasTexture;
  bumpTex: THREE.CanvasTexture;
  roughTex: THREE.CanvasTexture;
} {
  const size = 1024;
  const tile = 512;
  const cA = document.createElement("canvas");
  const cB = document.createElement("canvas");
  cA.width = cB.width = size;
  cA.height = cB.height = size;
  const ctxA = cA.getContext("2d")!;
  const ctxB = cB.getContext("2d")!;

  const imgA = texA.image as CanvasImageSource | undefined;
  const imgB = texB.image as CanvasImageSource | undefined;

  const fill2x2 = (ctx: CanvasRenderingContext2D, img: CanvasImageSource | undefined, fallback: string) => {
    if (img) {
      for (let ty = 0; ty < 2; ty++) {
        for (let tx = 0; tx < 2; tx++) {
          ctx.drawImage(img, tx * tile, ty * tile, tile, tile);
        }
      }
    } else {
      ctx.fillStyle = fallback;
      ctx.fillRect(0, 0, size, size);
    }
  };

  fill2x2(ctxA, imgA, "#364454");
  fill2x2(ctxB, imgB, "#2b3746");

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

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const roughCtx = roughCanvas.getContext("2d")!;
  const roughImg = roughCtx.createImageData(size, size);
  const rd = roughImg.data;

  // Low-frequency periodic mask over the 2x2 super-tile (strictly seamless wrap!)
  const period = 2;
  for (let y = 0; y < size; y++) {
    const ny = (y / size) * period;
    for (let x = 0; x < size; x++) {
      const nx = (x / size) * period;
      const n =
        smoothNoise(nx, ny, period) * 0.72 +
        smoothNoise(nx * 2, ny * 2, period * 2) * 0.28;
      // Gently favor clean primary surface (texA ~68%) with organic pockets of detail (texB ~32%)
      let t = Math.max(0, Math.min(1, (n - 0.44) / 0.24));
      t = t * t * (3 - 2 * t);
      const idx = (y * size + x) * 4;

      const r = Math.min(255, (dA[idx] * (1 - t) + dB[idx] * t) * brightnessLift + 12);
      const g = Math.min(255, (dA[idx + 1] * (1 - t) + dB[idx + 1] * t) * brightnessLift + 14);
      const b = Math.min(255, (dA[idx + 2] * (1 - t) + dB[idx + 2] * t) * brightnessLift + 18);

      od[idx] = r;
      od[idx + 1] = g;
      od[idx + 2] = b;
      od[idx + 3] = 255;

      const luma = Math.min(255, Math.round(r * 0.3 + g * 0.59 + b * 0.11));
      bd[idx] = bd[idx + 1] = bd[idx + 2] = luma;
      bd[idx + 3] = 255;

      // Subtle roughness map: weathered pockets slightly glossier, clean tiles pleasantly matte (0.58..0.86)
      const roughVal = Math.round((0.84 - t * 0.22 - (luma / 255) * 0.08) * 255);
      const rc = Math.max(115, Math.min(235, roughVal));
      rd[idx] = rd[idx + 1] = rd[idx + 2] = rc;
      rd[idx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  bumpCtx.putImageData(bumpImg, 0, 0);
  roughCtx.putImageData(roughImg, 0, 0);

  const configureTex = (c: HTMLCanvasElement, isColor: boolean): THREE.CanvasTexture => {
    const tex = new THREE.CanvasTexture(c);
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 8;
    tex.generateMipmaps = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return tex;
  };

  return {
    colorTex: configureTex(outCanvas, true),
    bumpTex: configureTex(bumpCanvas, false),
    roughTex: configureTex(roughCanvas, false),
  };
}

/**
 * Full-PBR lit floor/wall material supporting real shadows, point lights, bump relief & fog!
 */
export function createLitBlendedPbrMaterial(
  texA: THREE.Texture,
  texB: THREE.Texture,
  opts: LitSurfaceOptions = {}
): THREE.MeshStandardMaterial {
  const { colorTex, bumpTex, roughTex } = buildBlendedCanvasTexture(
    texA,
    texB,
    opts.brightnessLift ?? 1.22
  );
  const rx = opts.repeatX ?? 1;
  const ry = opts.repeatY ?? 1;
  colorTex.repeat.set(rx, ry);
  bumpTex.repeat.set(rx, ry);
  roughTex.repeat.set(rx, ry);

  return new THREE.MeshStandardMaterial({
    map: colorTex,
    bumpMap: bumpTex,
    bumpScale: opts.bumpScale ?? 0.022,
    roughnessMap: roughTex,
    color: new THREE.Color(opts.tintHex ?? "#e6eef8"),
    roughness: opts.roughness ?? 0.88,
    metalness: opts.metalness ?? 0.16,
  });
}

let cachedBokehTex: THREE.CanvasTexture | null = null;

/** Soft circular radial bokeh texture for atmospheric dust motes (eliminates square GPU pixels!) */
export function createSoftBokehTexture(): THREE.CanvasTexture {
  if (cachedBokehTex) return cachedBokehTex;
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  grad.addColorStop(0.0, "rgba(255, 255, 255, 1.0)");
  grad.addColorStop(0.35, "rgba(235, 225, 255, 0.65)");
  grad.addColorStop(0.75, "rgba(196, 181, 253, 0.15)");
  grad.addColorStop(1.0, "rgba(196, 181, 253, 0.0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cachedBokehTex = tex;
  return tex;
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
          emissiveIntensity: 1.45,
          roughness: 0.28,
          metalness: 0.1,
        });
      }
      const baseCol = std.color ? std.color.clone() : new THREE.Color("#94a3b8");
      baseCol.lerp(new THREE.Color("#eef4ff"), 0.12);
      return new THREE.MeshStandardMaterial({
        name: src.name,
        color: baseCol,
        map: std.map ?? null,
        roughness: 0.48,
        metalness: 0.30,
      });
    };

    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(upgrade)
      : upgrade(mesh.material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
  });
}

/** Shared uniform updated each frame so walls near/in front of the player fade cleanly translucent! */
export const wallCutawayUniforms = {
  uPlayerPos: { value: new THREE.Vector3(0, 0, 0) },
};

/**
 * Injects a crisp AAA 4x4 Bayer ordered-dither wall cutaway shader into any MeshStandardMaterial
 * (works seamlessly with InstancedMesh walls + real shadows + zero alpha-sorting artifacts!).
 * Leaves a sleek 0.34m base curb solid so room collision boundaries stay crystal clear.
 */
export function applyWallCutawayShader(mat: THREE.MeshStandardMaterial): void {
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uPlayerPos = wallCutawayUniforms.uPlayerPos;
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vCutawayWorldPos;`
      )
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
        vec4 cwPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          cwPos = instanceMatrix * cwPos;
        #endif
        cwPos = modelMatrix * cwPos;
        vCutawayWorldPos = cwPos.xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform vec3 uPlayerPos;
        varying vec3 vCutawayWorldPos;
        float bayer4x4(vec2 p) {
          vec2 c = floor(mod(p, 4.0));
          int x = int(c.x);
          int y = int(c.y);
          int idx = y * 4 + x;
          if (idx == 0) return 0.0 / 16.0;
          if (idx == 1) return 8.0 / 16.0;
          if (idx == 2) return 2.0 / 16.0;
          if (idx == 3) return 10.0 / 16.0;
          if (idx == 4) return 12.0 / 16.0;
          if (idx == 5) return 4.0 / 16.0;
          if (idx == 6) return 14.0 / 16.0;
          if (idx == 7) return 6.0 / 16.0;
          if (idx == 8) return 3.0 / 16.0;
          if (idx == 9) return 11.0 / 16.0;
          if (idx == 10) return 1.0 / 16.0;
          if (idx == 11) return 9.0 / 16.0;
          if (idx == 12) return 15.0 / 16.0;
          if (idx == 13) return 7.0 / 16.0;
          if (idx == 14) return 13.0 / 16.0;
          return 5.0 / 16.0;
        }`
      )
      .replace(
        "#include <dithering_fragment>",
        `#include <dithering_fragment>
        float cwDz = vCutawayWorldPos.z - uPlayerPos.z;
        float cwDx = abs(vCutawayWorldPos.x - uPlayerPos.x);
        if (cwDz > -0.75 && vCutawayWorldPos.y > 0.34) {
          float ell = length(vec2(cwDx * 0.62, max(0.0, cwDz + 0.65) * 0.40));
          float zoneFade = smoothstep(3.15, 1.15, ell);
          float hFade = smoothstep(0.34, 0.85, vCutawayWorldPos.y);
          float cutAlpha = zoneFade * hFade * 0.78;
          if (cutAlpha > bayer4x4(gl_FragCoord.xy)) {
            discard;
          }
        }`
      );
  };
  mat.customProgramCacheKey = () => "nullsector_wall_cutaway_v1";
  mat.needsUpdate = true;
}

export const applyAnimeCelOutline = applyToyPropMaterial;
