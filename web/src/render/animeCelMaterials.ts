/**
 * NULLSECTOR — Hollowcore-Style Three.js Visual Engine Helpers
 * 1) `applyAnimeCelOutline(root)`: Converts any imported Blender GLB into
 *    two-tone flat anime cel shading (`MeshToonMaterial` + 2-band nearest gradient)
 *    with crisp black inverted-hull ink outlines while preserving all `socket_*` empties.
 * 2) `createNoiseBlendedSurfaceMaterial(texA, texB)`: Mixes two OpenAI-painted seamless
 *    textures using world-space low-frequency Simplex-like value noise so procedural
 *    dungeon floors & walls never look copy-pasted.
 */

import * as THREE from "three";

let cachedTwoToneMap: THREE.DataTexture | null = null;

/** Crisp 2-tone cel ramp (shadow 58% -> lit 100%) using NearestFilter for hard anime step. */
export function getTwoToneGradientMap(): THREE.DataTexture {
  if (cachedTwoToneMap) return cachedTwoToneMap;
  const data = new Uint8Array([
    148, 148, 148, 255, // Shadow cel band
    255, 255, 255, 255, // Lit cel band
  ]);
  const tex = new THREE.DataTexture(data, 2, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  cachedTwoToneMap = tex;
  return tex;
}

const inkMaterialCache = new Map<string, THREE.MeshBasicMaterial>();

function getInkOutlineMaterial(hex = "#0b0e12"): THREE.MeshBasicMaterial {
  const existing = inkMaterialCache.get(hex);
  if (existing) return existing;
  const mat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(hex),
    side: THREE.BackSide,
  });
  inkMaterialCache.set(hex, mat);
  return mat;
}

export interface AnimeCelOptions {
  outlineScale?: number;
  outlineColor?: string;
}

/**
 * Wraps an imported Kirino/Blender GLB scene with 2-tone cel shading + black ink outline.
 * Preserves hierarchical limb nodes (`hips`, `chest`, `arm_*`) and `socket_*` Empty nodes.
 */
export function applyAnimeCelOutline(
  root: THREE.Object3D,
  opts: AnimeCelOptions = {}
): void {
  const outlineScale = opts.outlineScale ?? 1.045;
  const inkMat = getInkOutlineMaterial(opts.outlineColor ?? "#0b0e12");
  const gradientMap = getTwoToneGradientMap();

  const meshes: THREE.Mesh[] = [];
  root.traverse((node) => {
    if ((node as THREE.Mesh).isMesh && !node.userData.__kirinoOutline) {
      meshes.push(node as THREE.Mesh);
    }
  });

  for (const mesh of meshes) {
    const convert = (src: THREE.Material): THREE.Material => {
      const std = src as THREE.MeshStandardMaterial;
      const emissive = std.emissive ? std.emissive.clone() : new THREE.Color(0x000000);
      const isGlowing = emissive.r + emissive.g + emissive.b > 0.15;
      if (isGlowing) {
        return new THREE.MeshBasicMaterial({
          name: src.name,
          color: emissive.multiplyScalar(1.15),
        });
      }
      return new THREE.MeshToonMaterial({
        name: src.name,
        color: std.color ? std.color.clone() : new THREE.Color(0xd8dee9),
        map: std.map ?? null,
        gradientMap,
      });
    };

    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(convert)
      : convert(mesh.material);
    mesh.castShadow = true;
    mesh.receiveShadow = false;

    // Inverted-hull ink silhouette mesh attached directly to the animated limb node
    const outline = new THREE.Mesh(mesh.geometry, inkMat);
    outline.name = `${mesh.name}__ink`;
    outline.userData.__kirinoOutline = true;
    outline.scale.setScalar(outlineScale);
    mesh.add(outline);
  }
}

/**
 * World-space dual-texture noise-blended material (Hollowcore Step 5 Floors & Walls).
 */
export function createNoiseBlendedSurfaceMaterial(
  texA: THREE.Texture,
  texB: THREE.Texture,
  tileScale = 0.25,
  noiseScale = 0.16,
  tintHex = "#ffffff"
): THREE.ShaderMaterial {
  for (const t of [texA, texB]) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
  }

  return new THREE.ShaderMaterial({
    uniforms: {
      uTexA: { value: texA },
      uTexB: { value: texB },
      uTileScale: { value: tileScale },
      uNoiseScale: { value: noiseScale },
      uTint: { value: new THREE.Color(tintHex) },
      uLightDir: { value: new THREE.Vector3(0.45, 0.85, 0.35).normalize() },
    },
    vertexShader: /* glsl */ `
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D uTexA;
      uniform sampler2D uTexB;
      uniform float uTileScale;
      uniform float uNoiseScale;
      uniform vec3 uTint;
      uniform vec3 uLightDir;
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.55;
        for (int i = 0; i < 3; i++) {
          v += a * vnoise(p);
          p *= 2.05;
          a *= 0.48;
        }
        return v;
      }

      void main() {
        // Tri-planar-like UV choice so floors use XZ and vertical walls use XY/ZY cleanly
        vec3 an = abs(vWorldNormal);
        vec2 uv;
        if (an.y >= an.x && an.y >= an.z) {
          uv = vWorldPos.xz * uTileScale;
        } else if (an.x >= an.z) {
          uv = vec2(vWorldPos.z, vWorldPos.y) * uTileScale;
        } else {
          uv = vec2(vWorldPos.x, vWorldPos.y) * uTileScale;
        }

        vec3 colA = texture2D(uTexA, uv).rgb;
        vec3 colB = texture2D(uTexB, uv * 1.13 + vec2(0.37, 0.19)).rgb;

        float n = fbm(uv * (uNoiseScale / max(0.01, uTileScale)));
        float mask = smoothstep(0.36, 0.64, n);
        vec3 baseCol = mix(colA, colB, mask) * uTint;

        float ndl = max(0.32, dot(normalize(vWorldNormal), uLightDir));
        gl_FragColor = vec4(baseCol * ndl, 1.0);
      }
    `,
  });
}
