/**
 * Preloads all 12 Kirino-verified Blender GLB models and OpenAI zone textures,
 * wrapping every 3D instance in Hollowcore's 2-tone cel shading + black ink outline.
 */

import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { applyAnimeCelOutline } from "../render/animeCelMaterials";
import { all3dAssetIds, resolveAssetUrl, ZONES, type ZoneDef } from "../game/data";

export interface LoadedModelTemplate {
  assetId: string;
  scene: THREE.Group;
  animations: THREE.AnimationClip[];
}

export interface MaterialPaletteEntry {
  color: string;
  emissive?: string;
  emissiveIntensity?: number;
}

export interface SpawnedRigInstance {
  root: THREE.Group;
  mixer: THREE.AnimationMixer | null;
  actions: Map<string, THREE.AnimationAction>;
  currentAnim: string;
  muzzleNode: THREE.Object3D | null;
  chestNode: THREE.Object3D | null;
  laserLeftNode: THREE.Object3D | null;
  laserRightNode: THREE.Object3D | null;
  play(name: "idle" | "run" | "attack", fadeSec?: number): void;
  flashHit(colorHex?: number): void;
  updateFlash(dt: number): void;
  applyPalette(palette: Record<string, MaterialPaletteEntry>): void;
}

export interface ZoneTextureBundle {
  floorA: THREE.Texture;
  floorB: THREE.Texture;
  wallA: THREE.Texture;
  wallB: THREE.Texture;
  sign: THREE.Texture | null;
}

export class GameAssetLibrary {
  private gltfLoader = new GLTFLoader();
  private texLoader = new THREE.TextureLoader();
  private models = new Map<string, LoadedModelTemplate>();
  private zoneTextures = new Map<string, ZoneTextureBundle>();

  public async preloadAll(onProgress?: (msg: string) => void): Promise<void> {
    const ids = all3dAssetIds();
    let loaded = 0;

    await Promise.all(
      ids.map(async (id) => {
        const url = resolveAssetUrl(id);
        const gltf = await this.loadGltf(url);
        this.models.set(id, {
          assetId: id,
          scene: gltf.scene,
          animations: gltf.animations ?? [],
        });
        loaded++;
        onProgress?.(`Loaded 3D rigs (${loaded}/${ids.length}): ${id}`);
      })
    );

    // Preload zone textures (gracefully fallback to B1 if a zone texture is still absent)
    const fallbackZone = ZONES[0];
    const fbFloorA = await this.loadTextureSafe(fallbackZone.floorAPath);
    const fbFloorB = await this.loadTextureSafe(fallbackZone.floorBPath);
    const fbWallA = await this.loadTextureSafe(fallbackZone.wallAPath);
    const fbWallB = await this.loadTextureSafe(fallbackZone.wallBPath);

    await Promise.all(
      ZONES.map(async (z: ZoneDef) => {
        const [fa, fb, wa, wb, sign] = await Promise.all([
          this.loadTextureSafe(z.floorAPath),
          this.loadTextureSafe(z.floorBPath),
          this.loadTextureSafe(z.wallAPath),
          this.loadTextureSafe(z.wallBPath),
          this.loadTextureSafe(z.signPath),
        ]);
        this.zoneTextures.set(z.id, {
          floorA: fa ?? fbFloorA ?? this.makeFallbackTex("#384448"),
          floorB: fb ?? fbFloorB ?? this.makeFallbackTex("#263136"),
          wallA: wa ?? fbWallA ?? this.makeFallbackTex("#4a5559"),
          wallB: wb ?? fbWallB ?? this.makeFallbackTex("#3c464a"),
          sign: sign ?? null,
        });
      })
    );
    onProgress?.(`Ready — ${ids.length} Blender 3D rigs + ${ZONES.length} painted sectors loaded.`);
  }

  public getZoneTextures(zoneId: string): ZoneTextureBundle {
    return (
      this.zoneTextures.get(zoneId) ??
      this.zoneTextures.values().next().value!
    );
  }

  public spawnModel(assetId: string, scale = 1.0, outlineScale = 1.045): SpawnedRigInstance {
    const tpl = this.models.get(assetId);
    const root = new THREE.Group();
    if (!tpl) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.8, 1.4, 0.8),
        new THREE.MeshToonMaterial({ color: 0xf43f5e })
      );
      box.position.y = 0.7;
      root.add(box);
      return {
        root,
        mixer: null,
        actions: new Map(),
        currentAnim: "",
        muzzleNode: null,
        chestNode: null,
        laserLeftNode: null,
        laserRightNode: null,
        play() {},
        flashHit() {},
        updateFlash() {},
        applyPalette() {},
      };
    }

    const cloned = tpl.scene.clone(true);
    cloned.scale.setScalar(scale);
    applyAnimeCelOutline(cloned, { outlineScale });
    root.add(cloned);

    let muzzleNode: THREE.Object3D | null = null;
    let chestNode: THREE.Object3D | null = null;
    let laserLeftNode: THREE.Object3D | null = null;
    let laserRightNode: THREE.Object3D | null = null;
    const origState = new Map<
      THREE.MeshToonMaterial | THREE.MeshBasicMaterial,
      { color: THREE.Color; emissive?: THREE.Color; emissiveIntensity?: number }
    >();

    cloned.traverse((obj) => {
      if (obj.name === "socket_muzzle") muzzleNode = obj;
      if (obj.name === "socket_chest" || obj.name === "socket_core") chestNode = obj;
      if (obj.name === "socket_laser_L") laserLeftNode = obj;
      if (obj.name === "socket_laser_R") laserRightNode = obj;
      const m = obj as THREE.Mesh;
      if (m.isMesh && !obj.userData.__kirinoOutline) {
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        // Clone materials per spawned instance so hit-flash & skin swaps only affect THIS unit!
        const clonedMats = mats.map((mt) => {
          const c = mt.clone();
          if (c instanceof THREE.MeshToonMaterial) {
            origState.set(c, {
              color: c.color.clone(),
              emissive: c.emissive.clone(),
              emissiveIntensity: c.emissiveIntensity,
            });
          } else if (c instanceof THREE.MeshBasicMaterial) {
            origState.set(c, {
              color: c.color.clone(),
            });
          }
          return c;
        });
        m.material = Array.isArray(m.material) ? clonedMats : clonedMats[0];
      }
    });

    const mixer = tpl.animations.length > 0 ? new THREE.AnimationMixer(cloned) : null;
    const actions = new Map<string, THREE.AnimationAction>();
    if (mixer) {
      for (const clip of tpl.animations) {
        const act = mixer.clipAction(clip);
        actions.set(clip.name, act);
      }
    }

    let currentAnim = "";
    let flashTimer = 0;

    const inst: SpawnedRigInstance = {
      root,
      mixer,
      actions,
      currentAnim,
      muzzleNode,
      chestNode,
      laserLeftNode,
      laserRightNode,
      play(name, fadeSec = 0.1) {
        if (!mixer || name === currentAnim) return;
        const next = actions.get(name);
        if (!next) return;
        const prev = actions.get(currentAnim);
        next.reset();
        if (name === "attack") {
          next.setLoop(THREE.LoopOnce, 1);
          next.clampWhenFinished = false;
        } else {
          next.setLoop(THREE.LoopRepeat, Infinity);
        }
        next.fadeIn(fadeSec).play();
        if (prev && prev !== next) {
          prev.fadeOut(fadeSec);
        }
        currentAnim = name;
        inst.currentAnim = name;
      },
      flashHit(colorHex = 0xffffff) {
        flashTimer = 0.095;
        for (const mat of origState.keys()) {
          mat.color.setHex(colorHex);
          if (mat instanceof THREE.MeshToonMaterial) {
            mat.emissive.setHex(colorHex);
            mat.emissiveIntensity = colorHex === 0xffffff ? 0.72 : 0.52;
          }
        }
      },
      updateFlash(dt: number) {
        if (flashTimer <= 0) return;
        flashTimer -= dt;
        if (flashTimer <= 0) {
          for (const [mat, st] of origState.entries()) {
            mat.color.copy(st.color);
            if (mat instanceof THREE.MeshToonMaterial && st.emissive) {
              mat.emissive.copy(st.emissive);
              mat.emissiveIntensity = st.emissiveIntensity ?? 0;
            }
          }
        }
      },
      applyPalette(palette) {
        for (const [mat, st] of origState.entries()) {
          const baseName = mat.name.split(".")[0];
          const stripped = baseName.replace(/^mat_/, "");
          const entry = palette[mat.name] ?? palette[baseName] ?? palette[stripped];
          if (!entry) continue;
          st.color.set(entry.color);
          if (mat instanceof THREE.MeshToonMaterial && entry.emissive) {
            st.emissive = new THREE.Color(entry.emissive);
            st.emissiveIntensity = entry.emissiveIntensity ?? 1.15;
          }
          if (flashTimer <= 0) {
            mat.color.copy(st.color);
            if (mat instanceof THREE.MeshToonMaterial && st.emissive) {
              mat.emissive.copy(st.emissive);
              mat.emissiveIntensity = st.emissiveIntensity ?? 0;
            }
          }
        }
      },
    };

    if (actions.has("idle")) {
      inst.play("idle", 0);
    }
    return inst;
  }

  private loadGltf(url: string): Promise<GLTF> {
    return new Promise((resolve, reject) => {
      this.gltfLoader.load(url, resolve, undefined, reject);
    });
  }

  private loadTextureSafe(url: string): Promise<THREE.Texture | null> {
    if (!url) return Promise.resolve(null);
    return new Promise((resolve) => {
      this.texLoader.load(
        url,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          resolve(tex);
        },
        undefined,
        () => resolve(null)
      );
    });
  }

  private makeFallbackTex(hex: string): THREE.DataTexture {
    const c = new THREE.Color(hex);
    const data = new Uint8Array([
      Math.round(c.r * 255),
      Math.round(c.g * 255),
      Math.round(c.b * 255),
      255,
    ]);
    const t = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
    t.needsUpdate = true;
    return t;
  }
}
