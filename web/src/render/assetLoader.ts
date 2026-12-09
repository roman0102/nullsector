/**
 * NULLSECTOR v0.6 — Unified 3D Nendoroid Hero + HD-2D Enemy/Boss + 3D Prop Asset Library
 * Preloads:
 * - Sculpted 3D Nendoroid protagonist (`mesh_hero_rin.glb`) + 12 high-res skin/blink textures
 * - 11 Nano Banana 3 designer-toy enemy & boss sprites
 * - 4 Blender 3D cover props + 4 painted zone texture packs
 */

import * as THREE from "three";
import { GLTFLoader, type GLTF } from "three/examples/jsm/loaders/GLTFLoader.js";
import { applyToyPropMaterial } from "../render/animeCelMaterials";
import { createHD2DSpriteRig, type HD2DSpriteRig } from "../render/hd2dSprite";
import {
  createHero3DRig,
  type Hero3DRig,
  type HeroSkinKey,
  type HeroSkinTextureSet,
} from "../render/hero3dRig";
import {
  all3dPropAssetIds,
  allSpriteAssetIds,
  resolveAssetUrl,
  ZONES,
  type UnitDef,
  type ZoneDef,
} from "../game/data";

export interface LoadedPropTemplate {
  assetId: string;
  scene: THREE.Group;
}

export interface ZoneTextureBundle {
  floorA: THREE.Texture;
  floorB: THREE.Texture;
  wallA: THREE.Texture;
  wallB: THREE.Texture;
  sign: THREE.Texture | null;
}

/** Per-unit visual sizing & hover tuning for HD-2D designer-toy enemies/bosses in 45° diorama camera */
const UNIT_SPRITE_METRICS: Record<
  string,
  { height: number; shadowRadius: number; hoverHeight?: number }
> = {
  hero_rin: { height: 2.25, shadowRadius: 0.56 },
  enemy_skitter: { height: 1.55, shadowRadius: 0.52 },
  enemy_kite: { height: 1.75, shadowRadius: 0.50, hoverHeight: 0.55 },
  enemy_ram: { height: 2.35, shadowRadius: 0.72 },
  enemy_warden: { height: 2.15, shadowRadius: 0.56 },
  enemy_hollow_blade: { height: 2.10, shadowRadius: 0.54 },
  enemy_ox_mech: { height: 2.85, shadowRadius: 0.85 },
  enemy_sniper: { height: 2.25, shadowRadius: 0.54 },
  enemy_pyro: { height: 2.28, shadowRadius: 0.62 },
  boss_kurogane: { height: 3.35, shadowRadius: 0.98 },
  boss_vermilion: { height: 3.75, shadowRadius: 1.15 },
  boss_matriarch: { height: 4.15, shadowRadius: 1.05, hoverHeight: 0.45 },
};

const HERO_SKIN_META: Record<
  HeroSkinKey,
  { clipHex: string; tightsHex: string; auraHex: string }
> = {
  classic: { clipHex: "#6d42f8", tightsHex: "#2b2436", auraHex: "#a855f7" },
  valkyrie: { clipHex: "#06b6d4", tightsHex: "#20344c", auraHex: "#38bdf8" },
  phantom: { clipHex: "#f43f5e", tightsHex: "#26141e", auraHex: "#f43f5e" },
};

export class GameAssetLibrary {
  private gltfLoader = new GLTFLoader();
  private texLoader = new THREE.TextureLoader();
  private heroGlbScene: THREE.Group | null = null;
  private heroSkinSets: Record<HeroSkinKey, HeroSkinTextureSet> | null = null;
  private props = new Map<string, LoadedPropTemplate>();
  private sprites = new Map<string, THREE.Texture>();
  private zoneTextures = new Map<string, ZoneTextureBundle>();

  public async preloadAll(onProgress?: (msg: string) => void): Promise<void> {
    const spriteIds = allSpriteAssetIds();
    const propIds = all3dPropAssetIds();
    const total = spriteIds.length + propIds.length + 1;
    let loaded = 0;

    // 1) Preload Sculpted 3D Nendoroid Protagonist GLB + 12 Skin/Blink Textures (flipY=false for glTF!)
    const heroUrl = resolveAssetUrl("mesh_hero_rin") || "./assets/models/mesh_hero_rin.glb";
    const [heroGltf, skinSets] = await Promise.all([
      this.loadGltf(heroUrl),
      this.preloadHeroSkinTextures(),
    ]);
    this.heroGlbScene = heroGltf.scene;
    this.heroSkinSets = skinSets;
    loaded++;
    onProgress?.(`正在加载主角3D模型 (${loaded}/${total})...`);

    // 2) Preload Enemy & Boss Designer-Toy Sprites
    await Promise.all(
      spriteIds.map(async (id) => {
        const url = resolveAssetUrl(id);
        const tex = await this.loadTextureSafe(url);
        if (tex) {
          tex.colorSpace = THREE.SRGBColorSpace;
          this.sprites.set(id, tex);
        }
        loaded++;
        onProgress?.(`正在加载角色美术资源 (${loaded}/${total})...`);
      })
    );

    // 3) Preload 4 3D Cover Props (crate, fuel barrel, uplink terminal, bio-vat)
    await Promise.all(
      propIds.map(async (id) => {
        const url = resolveAssetUrl(id);
        const gltf = await this.loadGltf(url);
        this.props.set(id, { assetId: id, scene: gltf.scene });
        loaded++;
        onProgress?.(`正在加载场景构件 (${loaded}/${total})...`);
      })
    );

    // 4) Preload 4 Zone Texture Packs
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
    onProgress?.("资源已就绪");
  }

  private async preloadHeroSkinTextures(): Promise<Record<HeroSkinKey, HeroSkinTextureSet>> {
    const loadGltfTex = async (path: string, fallbackHex: string): Promise<THREE.Texture> => {
      const t = (await this.loadTextureSafe(path)) ?? this.makeFallbackTex(fallbackHex);
      t.colorSpace = THREE.SRGBColorSpace;
      t.flipY = false; // CRITICAL: glTF UV convention (matches Blender export_yup=True!)
      t.wrapS = THREE.ClampToEdgeWrapping;
      t.wrapT = THREE.ClampToEdgeWrapping;
      t.anisotropy = 4;
      t.needsUpdate = true;
      return t;
    };

    const keys: HeroSkinKey[] = ["classic", "valkyrie", "phantom"];
    const entries = await Promise.all(
      keys.map(async (k): Promise<[HeroSkinKey, HeroSkinTextureSet]> => {
        const base = `./assets/art/textures/hero/hero_rin`;
        const [faceOpen, faceBlink, hair, dress] = await Promise.all([
          loadGltfTex(`${base}_face_${k}.png`, "#fde0d4"),
          loadGltfTex(`${base}_face_${k}_blink.png`, "#fde0d4"),
          loadGltfTex(`${base}_hair_${k}.png`, "#efedf5"),
          loadGltfTex(`${base}_dress_${k}.png`, "#201e29"),
        ]);
        hair.wrapS = THREE.RepeatWrapping;
        dress.wrapS = THREE.RepeatWrapping;
        const meta = HERO_SKIN_META[k];
        return [
          k,
          {
            faceOpen,
            faceBlink,
            hair,
            dress,
            clipHex: meta.clipHex,
            tightsHex: meta.tightsHex,
            auraHex: meta.auraHex,
          },
        ];
      })
    );
    return Object.fromEntries(entries) as Record<HeroSkinKey, HeroSkinTextureSet>;
  }

  public getZoneTextures(zoneId: string): ZoneTextureBundle {
    return (
      this.zoneTextures.get(zoneId) ??
      this.zoneTextures.values().next().value!
    );
  }

  public getSpriteTexture(assetId: string): THREE.Texture {
    return this.sprites.get(assetId) ?? this.makeFallbackTex("#a855f7");
  }

  public spawnHero3D(initialSkinId: string, initialWeaponId: string): Hero3DRig {
    const glb = this.heroGlbScene ?? new THREE.Group();
    const sets = this.heroSkinSets ?? {
      classic: {
        faceOpen: this.makeFallbackTex("#fde0d4"),
        faceBlink: this.makeFallbackTex("#fde0d4"),
        hair: this.makeFallbackTex("#efedf5"),
        dress: this.makeFallbackTex("#201e29"),
        ...HERO_SKIN_META.classic,
      },
      valkyrie: {
        faceOpen: this.makeFallbackTex("#fde0d4"),
        faceBlink: this.makeFallbackTex("#fde0d4"),
        hair: this.makeFallbackTex("#f0f9ff"),
        dress: this.makeFallbackTex("#2b4d6e"),
        ...HERO_SKIN_META.valkyrie,
      },
      phantom: {
        faceOpen: this.makeFallbackTex("#fde0d4"),
        faceBlink: this.makeFallbackTex("#fde0d4"),
        hair: this.makeFallbackTex("#f8fafc"),
        dress: this.makeFallbackTex("#140b12"),
        ...HERO_SKIN_META.phantom,
      },
    };
    return createHero3DRig(glb, sets, initialSkinId, initialWeaponId);
  }

  public spawnUnitSprite(unit: UnitDef, overrideSpriteAssetId?: string, accentHex?: string): HD2DSpriteRig {
    const texId = overrideSpriteAssetId ?? unit.spriteAssetId;
    const baseTex = this.getSpriteTexture(texId);
    const isHero = unit.id === "hero_rin";
    const metrics = UNIT_SPRITE_METRICS[unit.id] ?? {
      height: unit.isBoss ? 3.5 : 2.15,
      shadowRadius: unit.collisionRadius * 1.15,
    };
    return createHD2DSpriteRig(baseTex, {
      height: metrics.height,
      isHeroAtlas: isHero,
      shadowRadius: metrics.shadowRadius,
      hoverHeight: metrics.hoverHeight ?? 0,
      showFacingRing: isHero,
      accentHex: accentHex ?? "#a855f7",
    });
  }

  public spawnPropModel(assetId: string, scale = 1.0): THREE.Group {
    const tpl = this.props.get(assetId);
    const root = new THREE.Group();
    if (!tpl) {
      const box = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 1.1, 0.9),
        new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.5, metalness: 0.3 })
      );
      box.position.y = 0.55;
      box.castShadow = true;
      box.receiveShadow = true;
      root.add(box);
      return root;
    }
    const cloned = tpl.scene.clone(true);
    cloned.scale.setScalar(scale);
    applyToyPropMaterial(cloned);
    root.add(cloned);
    return root;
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
        (tex) => resolve(tex),
        undefined,
        () => resolve(null)
      );
    });
  }

  private makeFallbackTex(hex: string): THREE.Texture {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = hex;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
}
