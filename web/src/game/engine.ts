/**
 * 零号扇区（NULLSECTOR v0.7）核心游戏引擎
 * 25帧精绘 2.5D 手办主角（4帧流畅交替跑动+无过曝+独立360°6把3D实装武器）× 墙边动态透视 × 无缝PBR地牢
 */

import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ProceduralAudioEngine, type SkillSfxId, type WeaponSfxId } from "../audio/proceduralAudio";
import { createSoftBokehTexture, wallCutawayUniforms } from "../render/animeCelMaterials";
import { GameAssetLibrary } from "../render/assetLoader";
import type { HD2DSpriteRig } from "../render/hd2dSprite";
import {
  createBossLaserBeam,
  createRamTelegraphStrip,
  getMuzzleFlashTexture,
  type BossLaserBeamHandle,
} from "../render/combatVfx";
import {
  computeDamage,
  ECONOMY_RULES,
  ELEMENT_LABELS_ZH,
  getStoryLine,
  IMPLANTS,
  META_UPGRADES,
  SKILLS,
  SKINS,
  UNITS,
  WEAPONS,
  ZONES,
  type ImplantDef,
  type MetaUpgradeDef,
  type SkillDef,
  type UnitDef,
  type WeaponDef,
  type ZoneDef,
} from "./data";
import { buildDungeonFloor, type DungeonFloor, type RoomRect } from "./dungeon";
import { MetaProgressionStore } from "./metaStore";

interface Bullet {
  fromPlayer: boolean;
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  damage: number;
  element: string;
  radius: number;
  pierce: number;
  armorPen: number;
  burnDps: number;
  burnDuration: number;
  slowPct: number;
  slowDuration: number;
  splashRadius: number;
  life: number;
  mesh: THREE.Object3D;
}

interface EnemyActor {
  id: number;
  def: UnitDef;
  roomId: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  hp: number;
  maxHp: number;
  fireCd: number;
  stunTimer: number;
  phaseTimer: number;
  chargeState: "idle" | "rev" | "dash" | "stun";
  chargeDirX: number;
  chargeDirZ: number;
  spiralAngle: number;
  burnTimer: number;
  burnDps: number;
  burnTickAcc: number;
  slowTimer: number;
  slowFactor: number;
  sniperState: "reposition" | "lock" | "recover";
  sniperTimer: number;
  sniperAngle: number;
  sniperBeam?: BossLaserBeamHandle;
  flameBurstLeft: number;
  bossPhase2: boolean;
  laserState: "cooldown" | "telegraph" | "sweep";
  laserTimer: number;
  laserBaseAngle: number;
  laserSweepDir: number;
  laserDamageCd: number;
  laserBeams?: [BossLaserBeamHandle, BossLaserBeamHandle];
  rig: HD2DSpriteRig;
  telegraphLine?: THREE.Mesh;
}

interface BuildModifiers {
  extraPellets: number;
  spreadBonusDeg: number;
  damageMult: number;
  burnDps: number;
  burnDurationSec: number;
  armorPen: number;
  extraPierce: number;
  maxEnergyBonus: number;
  cooldownMult: number;
  slowPct: number;
  slowDurationSec: number;
  killHealHp: number;
  moveSpeedMult: number;
  hasArcSiphon: boolean;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  mesh: THREE.Mesh;
  kind?: "spark" | "puff" | "casing";
  gravity?: number;
  bounce?: number;
  spinX?: number;
  spinZ?: number;
  baseScale?: number;
  growTo?: number;
}

interface BeamFx {
  mesh: THREE.Line | THREE.Mesh;
  life: number;
  maxLife: number;
}

interface AfterimageFx {
  mesh: THREE.Object3D;
  life: number;
  maxLife: number;
}

interface PickupOrb {
  x: number;
  z: number;
  kind: "scrap" | "med";
  value: number;
  life: number;
  mesh: THREE.Mesh;
}

export interface HudCallbacks {
  onObjective(text: string): void;
  onUplinkProgress(pct: number, visible: boolean): void;
  onAlert(title: string, sub: string, durationSec?: number): void;
  onRadio(text: string): void;
  onFloorChanged(zone: ZoneDef): void;
  onGameEnd(victory: boolean, score: number, kills: number, floorIdx: number): void;
}

function lerpAngle(current: number, target: number, alpha: number): number {
  let diff = target - current;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

export class NullsectorEngine {
  private canvas: HTMLCanvasElement;
  private minimapCanvas: HTMLCanvasElement;
  private minimapCtx: CanvasRenderingContext2D;
  private renderer: THREE.WebGLRenderer;
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private assets: GameAssetLibrary;
  private audio = new ProceduralAudioEngine();
  private cb: HudCallbacks;

  // Dynamic floor world
  private floor: DungeonFloor | null = null;
  private floorIndex = 1;
  private runSeed = 248;

  // Lights, Aim Guide, Ambient Dust & Muzzle Flash VFX
  private hemiLight: THREE.HemisphereLight;
  private ambientLight: THREE.AmbientLight;
  private keyLight: THREE.DirectionalLight;
  private playerLight: THREE.PointLight;
  private muzzleLight: THREE.PointLight;
  private muzzleFlashSprite: THREE.Sprite;
  private muzzleFlashTimer = 0;
  private aimGuideLine: THREE.Line;
  private aimGuideMat: THREE.LineBasicMaterial;
  private objectiveArrow: THREE.Mesh;
  private objectiveArrowMat: THREE.MeshBasicMaterial;
  private ambientMotes: THREE.Points;
  private moteOffsets: Float32Array;

  // Player (清野凛 25-frame HD-2D + 360° 3D Weapon Orbiter)
  private playerDef: UnitDef;
  private playerRig: HD2DSpriteRig | null = null;
  private playerPos = new THREE.Vector3(0, 0, 0);
  private playerAimAngle = 0; // 0 = South facing camera (adorable hero reveal on spawn!)
  private playerHp = 150;
  private playerMaxHp = 150;
  private playerEnergy = 100;
  private playerMaxEnergy = 100;
  private invulnTimer = 0;
  private dashTimer = 0;
  private dashCooldown = 0;
  private dashDirX = 0;
  private dashDirZ = 1;
  private dashTrailAcc = 0;
  private lastMouseMoveMs = 0;

  // Weapons, Skills & Implants
  private weaponIdx = 0;
  private ammo: number[] = [];
  private fireCooldown = 0;
  private reloadTimer = 0;
  private skillCooldowns: number[] = [];
  private installedImplants = new Map<string, number>();
  private draftChoices: ImplantDef[] = [];
  private draftIsFree = false;
  private pendingFloorAdvance: number | null = null;
  private paused = false;

  // Entities & VFX
  private enemies: EnemyActor[] = [];
  private bullets: Bullet[] = [];
  private particles: Particle[] = [];
  private beams: BeamFx[] = [];
  private afterimages: AfterimageFx[] = [];
  private pickups: PickupOrb[] = [];
  private fxGroup = new THREE.Group();
  private nextEnemyId = 1;

  // Floor objective state
  private uplinkProgress = 0;
  private uplinkDone = false;
  private uplinkSpawnTimer = 0;
  private bossAlive = false;
  private bossDefeated = false;
  private liftUnlocked = false;
  private lockedLiftToastCd = 0;
  private ramWarningShown = false;

  // Score & juice
  private score = 0;
  private scrap = 0;
  private kills = 0;
  private combo = 0;
  private comboTimer = 0;
  private shake = 0;
  private hitstop = 0;
  private slowmoTimer = 0;
  private slowmoScale = 1.0;

  // Input
  private keys = new Set<string>();
  private mouseNdc = new THREE.Vector2(0, -0.15);
  private mouseDown = false;
  private raycaster = new THREE.Raycaster();
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private aimWorld = new THREE.Vector3(0, 0, 3);
  private muted = false;

  // Shared geometries for luminous dual-layer bullets & particles
  private bulletCorePlayerGeo = new THREE.CapsuleGeometry(0.075, 0.34, 4, 8);
  private bulletHaloPlayerGeo = new THREE.CapsuleGeometry(0.145, 0.42, 4, 8);
  private bulletCoreEnemyGeo = new THREE.SphereGeometry(0.125, 10, 8);
  private bulletHaloEnemyGeo = new THREE.SphereGeometry(0.24, 12, 8);
  private bulletCoreWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  private particleGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  private puffGeo = new THREE.SphereGeometry(0.17, 8, 6);
  private casingGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.095, 6);
  private pickupGeo = new THREE.OctahedronGeometry(0.24, 0);

  // Lifecycle & Persistent Core Lab Store
  private running = false;
  private ended = false;
  private lastTime = 0;
  private rafId = 0;
  private portraitHurtTimer = 0;
  private portraitOverdriveTimer = 0;
  private meta = new MetaProgressionStore();
  private metaLabOpen = false;

  // HUD, Crosshair, Implant & Core Lab DOM refs
  private elCrosshair = document.getElementById("custom-crosshair")!;
  private elTitleHeroImg = document.querySelector(".title-hero-img") as HTMLImageElement | null;
  private elPortraitFrame = document.getElementById("portrait-frame")!;
  private elPortraitBase = document.getElementById("hud-portrait-base") as HTMLImageElement;
  private elPortraitValkyrie = document.getElementById("hud-portrait-valkyrie") as HTMLImageElement;
  private elPortraitPhantom = document.getElementById("hud-portrait-phantom") as HTMLImageElement;
  private elPortraitHurt = document.getElementById("hud-portrait-hurt") as HTMLImageElement;
  private elPortraitOverdrive = document.getElementById("hud-portrait-overdrive") as HTMLImageElement;
  private elPortraitTag = document.getElementById("hud-portrait-tag")!;
  private elDashPill = document.getElementById("hud-dash")!;
  private elDashStatus = document.getElementById("hud-dash-status")!;
  private elDamageLayer = document.getElementById("damage-layer")!;
  private elImplantsHud = document.getElementById("hud-implants")!;
  private elImplantOverlay = document.getElementById("implant-overlay")!;
  private elImplantEyebrow = document.getElementById("implant-eyebrow")!;
  private elImplantTitle = document.getElementById("implant-title")!;
  private elImplantSubtitle = document.getElementById("implant-subtitle")!;
  private elImplantScrap = document.getElementById("implant-scrap-val")!;
  private elImplantCards = document.getElementById("implant-cards")!;
  private elBtnMedkit = document.getElementById("btn-medkit") as HTMLButtonElement;
  private elBtnReroll = document.getElementById("btn-reroll") as HTMLButtonElement;
  private elBtnImplantClose = document.getElementById("btn-implant-close") as HTMLButtonElement;
  private elMetaOverlay = document.getElementById("meta-overlay")!;
  private elMetaCoresVal = document.getElementById("meta-cores-val")!;
  private elMetaUpgradeCards = document.getElementById("meta-upgrade-cards")!;
  private elMetaSkinCards = document.getElementById("meta-skin-cards")!;
  private elBtnMetaClose = document.getElementById("btn-meta-close") as HTMLButtonElement;
  private elScore = document.getElementById("hud-score")!;
  private elScrap = document.getElementById("hud-scrap")!;
  private elCores = document.getElementById("hud-cores")!;
  private elCombo = document.getElementById("hud-combo")!;
  private elComboMult = document.getElementById("hud-combo-mult")!;
  private elHpFill = document.getElementById("hud-hp-fill") as HTMLElement;
  private elHpVal = document.getElementById("hud-hp-val")!;
  private elEnFill = document.getElementById("hud-en-fill") as HTMLElement;
  private elEnVal = document.getElementById("hud-en-val")!;
  private elWeaponIcons: HTMLImageElement[] = [];
  private elWeaponMode = document.getElementById("hud-weapon-mode")!;
  private elWeaponName = document.getElementById("hud-weapon-name")!;
  private elAmmo = document.getElementById("hud-ammo")!;
  private elAmmoMax = document.getElementById("hud-ammo-max")!;
  private elReloading = document.getElementById("hud-reloading")!;
  private elBoss = document.getElementById("hud-boss")!;
  private elBossName = document.getElementById("hud-boss-name")!;
  private elBossPct = document.getElementById("hud-boss-pct")!;
  private elBossFill = document.getElementById("hud-boss-fill") as HTMLElement;
  private elSkillSlots: HTMLElement[] = [];
  private elWeaponSlots: HTMLElement[] = [];

  constructor(
    canvas: HTMLCanvasElement,
    minimapCanvas: HTMLCanvasElement,
    assets: GameAssetLibrary,
    cb: HudCallbacks
  ) {
    this.canvas = canvas;
    this.minimapCanvas = minimapCanvas;
    this.minimapCtx = minimapCanvas.getContext("2d")!;
    this.assets = assets;
    this.cb = cb;
    this.playerDef = UNITS.get("hero_rin")!;

    // Align capsule bullets horizontally along +Z flight axis
    this.bulletCorePlayerGeo.rotateX(Math.PI / 2);
    this.bulletHaloPlayerGeo.rotateX(Math.PI / 2);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color("#121a24");
    this.scene.fog = new THREE.FogExp2("#121a24", 0.017);
    this.scene.add(this.fxGroup);

    // Cinematic 38° Nendoroid diorama camera (reveals full adorable face, pleated dress, 3D weapon & boots!)
    this.camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.5, 140);
    this.camera.position.set(0, 9.2, 11.4);
    this.camera.lookAt(0, 0.82, 0);

    // Balanced studio designer-toy lighting rig (sculpted 3D volume, crisp shadows, zero hair blowout)
    this.hemiLight = new THREE.HemisphereLight(0xdcecff, 0x1d2438, 0.96);
    this.scene.add(this.hemiLight);

    this.ambientLight = new THREE.AmbientLight(0x9bb8d4, 0.44);
    this.scene.add(this.ambientLight);

    this.keyLight = new THREE.DirectionalLight(0xfff6ec, 1.42);
    this.keyLight.position.set(10, 21, 11);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(1024, 1024);
    this.keyLight.shadow.bias = -0.0005;
    const sc = this.keyLight.shadow.camera;
    sc.left = -15;
    sc.right = 15;
    sc.top = 15;
    sc.bottom = -15;
    this.scene.add(this.keyLight);

    this.playerLight = new THREE.PointLight(0xa855f7, 7.2, 13, 1.5);
    this.scene.add(this.playerLight);

    // Dynamic muzzle flash billboard + momentary dynamic muzzle light
    this.muzzleLight = new THREE.PointLight(0xfde047, 0, 10, 1.7);
    this.scene.add(this.muzzleLight);
    const flashMat = new THREE.SpriteMaterial({
      map: getMuzzleFlashTexture(),
      color: 0xffffff,
      transparent: true,
      opacity: 0.96,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.muzzleFlashSprite = new THREE.Sprite(flashMat);
    this.muzzleFlashSprite.visible = false;
    this.scene.add(this.muzzleFlashSprite);

    // Sleek ground tactical aiming laser guide (from Seinorin toward cursor)
    const aimGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, 0.08, 0),
      new THREE.Vector3(0, 0.08, 3.5),
    ]);
    this.aimGuideMat = new THREE.LineBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.aimGuideLine = new THREE.Line(aimGeo, this.aimGuideMat);
    this.scene.add(this.aimGuideLine);

    // 3D floating glowing objective compass chevron orbiting Seinorin (blue -> relay, purple -> boss, green -> B2+ elevator!)
    const arrowShape = new THREE.Shape();
    arrowShape.moveTo(0, 0.42);
    arrowShape.lineTo(-0.26, -0.18);
    arrowShape.lineTo(0, -0.02);
    arrowShape.lineTo(0.26, -0.18);
    arrowShape.closePath();
    const arrowGeo = new THREE.ShapeGeometry(arrowShape);
    arrowGeo.rotateX(Math.PI / 2); // Tip points cleanly along +Z!
    this.objectiveArrowMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.objectiveArrow = new THREE.Mesh(arrowGeo, this.objectiveArrowMat);
    this.objectiveArrow.position.set(0, 0.12, 1.5);
    this.scene.add(this.objectiveArrow);

    // Soft circular bokeh dust motes (eliminates square white pixel dots on floor!)
    const moteCount = 36;
    this.moteOffsets = new Float32Array(moteCount * 3);
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      this.moteOffsets[i * 3] = (Math.random() - 0.5) * 24;
      this.moteOffsets[i * 3 + 1] = 0.6 + Math.random() * 4.0;
      this.moteOffsets[i * 3 + 2] = (Math.random() - 0.5) * 20;
      motePos[i * 3] = this.moteOffsets[i * 3];
      motePos[i * 3 + 1] = this.moteOffsets[i * 3 + 1];
      motePos[i * 3 + 2] = this.moteOffsets[i * 3 + 2];
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xc4b5fd,
      map: createSoftBokehTexture(),
      size: 0.24,
      transparent: true,
      opacity: 0.42,
      alphaTest: 0.02,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    this.ambientMotes = new THREE.Points(moteGeo, moteMat);
    this.scene.add(this.ambientMotes);

    // Half-resolution hardware-adaptive UnrealBloom post-processing (60fps on GPUs, instant fallback on SwiftShader)
    try {
      const gl = this.renderer.getContext();
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      const gpuName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? "") : "";
      const isSoftwareGpu = /swiftshader|llvmpipe|software/i.test(gpuName);
      if (!isSoftwareGpu) {
        const composer = new EffectComposer(this.renderer);
        composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        composer.addPass(new RenderPass(this.scene, this.camera));
        const bloom = new UnrealBloomPass(
          new THREE.Vector2(Math.floor(window.innerWidth * 0.5), Math.floor(window.innerHeight * 0.5)),
          0.36,
          0.52,
          0.85
        );
        composer.addPass(bloom);
        composer.addPass(new OutputPass());
        this.composer = composer;
        this.bloomPass = bloom;
      }
    } catch {
      this.composer = null;
      this.bloomPass = null;
    }

    this.buildStaticHudSlots();
    this.bindImplantTerminal();
    this.bindMetaLab();
    this.bindInput();
    this.applyActiveSkin();
  }

  private renderScene(): void {
    if (this.composer) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  public startRun(startFloor = 1, seed = Math.floor(Math.random() * 9000) + 100): void {
    const mb = this.meta.getBonuses();
    this.runSeed = seed;
    this.score = 0;
    this.scrap = (startFloor >= 4 ? 160 : 60) + mb.bonusStartScrap;
    this.kills = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.ended = false;
    this.paused = false;
    this.metaLabOpen = false;
    this.pendingFloorAdvance = null;
    this.hitstop = 0;
    this.slowmoTimer = 0;
    this.slowmoScale = 1.0;
    this.portraitHurtTimer = 0;
    this.portraitOverdriveTimer = 0;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.dashTrailAcc = 0;
    this.playerAimAngle = 0; // Start facing camera so Seinorin greets the player cleanly!
    this.installedImplants.clear();
    this.elImplantOverlay.classList.add("hidden");
    this.elMetaOverlay.classList.add("hidden");
    this.elDamageLayer.innerHTML = "";
    this.elCrosshair.classList.remove("hidden");
    this.syncImplantHud();
    this.playerMaxHp = this.playerDef.baseHp + mb.bonusMaxHp;
    this.playerHp = this.playerMaxHp;
    this.playerMaxEnergy = this.playerDef.baseEnergy;
    this.playerEnergy = this.playerMaxEnergy;
    this.ammo = WEAPONS.map((w) => w.magSize);
    this.skillCooldowns = SKILLS.map(() => 0);
    this.weaponIdx = 0;
    this.reloadTimer = 0;
    this.fireCooldown = 0;

    const skin = this.meta.getEquippedSkin();
    if (!this.playerRig) {
      this.playerRig = this.assets.spawnUnitSprite(
        this.playerDef,
        skin.spriteAssetId,
        skin.auraHex,
        this.currentWeapon().id
      );
      this.scene.add(this.playerRig.root);
    }
    this.playerRig.setWeapon?.(this.currentWeapon().id);
    this.applyActiveSkin();

    this.audio.unlock();
    this.loadFloor(startFloor);

    if (!this.running) {
      this.running = true;
      this.lastTime = performance.now();
      this.rafId = requestAnimationFrame((t) => this.loop(t));
    }
  }

  public jumpToFloor(floorNum: number): void {
    if (!this.running || this.ended) return;
    this.closeImplantShop(false);
    this.closeMetaLab();
    this.loadFloor(Math.max(1, Math.min(ZONES.length, floorNum)));
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    this.audio.setMuted(this.muted);
    return this.muted;
  }

  public getDataCores(): number {
    return this.meta.getDataCores();
  }

  public applyActiveSkin(): void {
    const skin = this.meta.getEquippedSkin();
    this.playerLight.color.set(skin.auraHex);
    this.aimGuideMat.color.set(skin.auraHex);
    if (this.elTitleHeroImg && skin.portraitPath) {
      this.elTitleHeroImg.src = skin.portraitPath;
    }
    if (this.playerRig) {
      this.playerRig.setSpriteTexture(this.assets.getSpriteTexture(skin.spriteAssetId), skin.auraHex);
    }
    if (this.running) {
      this.syncHud();
    }
  }

  public openMetaLab(): void {
    if (this.metaLabOpen) return;
    if (this.running && !this.ended) {
      this.closeImplantShop(false);
      this.paused = true;
      this.mouseDown = false;
      this.keys.clear();
    }
    this.metaLabOpen = true;
    this.elCrosshair.classList.add("hidden");
    this.renderMetaLab();
    this.elMetaOverlay.classList.remove("hidden");
    this.audio.playRadioBeep();
  }

  public closeMetaLab(): void {
    if (!this.metaLabOpen && this.elMetaOverlay.classList.contains("hidden")) return;
    this.metaLabOpen = false;
    this.elMetaOverlay.classList.add("hidden");
    if (this.running && !this.ended && this.elImplantOverlay.classList.contains("hidden")) {
      this.paused = false;
      this.elCrosshair.classList.remove("hidden");
    }
  }

  public toggleMetaLab(): void {
    if (this.metaLabOpen) {
      this.closeMetaLab();
    } else {
      this.openMetaLab();
    }
  }

  public triggerDash(): boolean {
    if (!this.running || this.ended || this.paused) return false;
    if (this.dashCooldown > 0 || this.dashTimer > 0) return false;

    let dx = 0;
    let dz = 0;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) dz -= 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) dz += 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) dx -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) dx += 1;
    const len = Math.hypot(dx, dz);
    if (len > 0.01) {
      this.dashDirX = dx / len;
      this.dashDirZ = dz / len;
      this.playerAimAngle = Math.atan2(this.dashDirX, this.dashDirZ);
    } else {
      this.dashDirX = Math.sin(this.playerAimAngle);
      this.dashDirZ = Math.cos(this.playerAimAngle);
    }

    const mb = this.meta.getBonuses();
    const skin = this.meta.getEquippedSkin();
    this.dashTimer = 0.21;
    this.dashCooldown = 1.35 * mb.dashCdMult;
    this.dashTrailAcc = 0;
    this.invulnTimer = Math.max(this.invulnTimer, 0.28 + mb.dashIframesBonus);
    this.audio.playDash();
    this.playerRig?.flashHit(new THREE.Color(skin.auraHex).getHex());
    this.spawnAfterimage(skin.auraHex);
    this.spawnSparks(this.playerPos.x, 0.7, this.playerPos.z, skin.auraHex, 10);
    this.spawnShockRing(this.playerPos.x, this.playerPos.z, 1.65, new THREE.Color(skin.auraHex).getHex(), 0.22);
    this.spawnDamagePop(this.playerPos.x, 2.0, this.playerPos.z, "相位冲刺", "chill");
    return true;
  }

  private spawnAfterimage(colorHex: string): void {
    if (!this.playerRig) return;
    const ghost = this.playerRig.createAfterimage(colorHex);
    this.fxGroup.add(ghost);
    this.afterimages.push({ mesh: ghost, life: 0.24, maxLife: 0.24 });
  }

  public getBuildModifiers(): BuildModifiers {
    let extraPellets = 0;
    let spreadBonusDeg = 0;
    let damageMult = 1.0;
    let burnDps = 0;
    let burnDurationSec = 0;
    let armorPen = 0;
    let extraPierce = 0;
    let maxEnergyBonus = 0;
    let cooldownMult = 1.0;
    let slowPct = 0;
    let slowDurationSec = 0;
    let killHealHp = 0;
    let moveSpeedMult = 1.0;

    for (const imp of IMPLANTS) {
      const stacks = this.installedImplants.get(imp.id) ?? 0;
      if (stacks <= 0) continue;
      extraPellets += imp.extraPellets * stacks;
      spreadBonusDeg += imp.spreadBonusDeg * stacks;
      damageMult *= Math.pow(imp.damageMult, stacks);
      burnDps += imp.burnDps * stacks;
      if (imp.burnDurationSec > burnDurationSec) burnDurationSec = imp.burnDurationSec;
      armorPen += imp.armorPen * stacks;
      extraPierce += imp.pierceCount * stacks;
      maxEnergyBonus += imp.maxEnergyBonus * stacks;
      cooldownMult *= Math.pow(imp.cooldownMult, stacks);
      slowPct += imp.slowPct * stacks;
      if (imp.slowDurationSec > slowDurationSec) slowDurationSec = imp.slowDurationSec;
      killHealHp += imp.killHealHp * stacks;
      moveSpeedMult *= Math.pow(imp.moveSpeedMult, stacks);
    }

    return {
      extraPellets,
      spreadBonusDeg,
      damageMult,
      burnDps,
      burnDurationSec,
      armorPen: Math.min(0.85, armorPen),
      extraPierce,
      maxEnergyBonus,
      cooldownMult: Math.max(0.45, cooldownMult),
      slowPct: Math.min(0.65, slowPct),
      slowDurationSec,
      killHealHp,
      moveSpeedMult: Math.min(1.75, moveSpeedMult),
      hasArcSiphon: (this.installedImplants.get("mod_capacitor_bank") ?? 0) > 0,
    };
  }

  public getInstalledImplants(): Record<string, number> {
    return Object.fromEntries(this.installedImplants.entries());
  }

  public openImplantShop(freeDraft = false, nextFloorOnClose: number | null = null): void {
    if (!this.running || this.ended) return;
    this.closeMetaLab();
    this.paused = true;
    this.mouseDown = false;
    this.keys.clear();
    this.draftIsFree = freeDraft;
    this.pendingFloorAdvance = nextFloorOnClose;
    this.elCrosshair.classList.add("hidden");
    this.rollDraftChoices();
    this.renderImplantTerminal();
    this.elImplantOverlay.classList.remove("hidden");
    this.audio.playRadioBeep();
  }

  public closeImplantShop(advanceIfPending = true): void {
    if (!this.paused && this.elImplantOverlay.classList.contains("hidden")) return;
    this.paused = false;
    this.elImplantOverlay.classList.add("hidden");
    if (this.running && !this.ended && !this.metaLabOpen) {
      this.elCrosshair.classList.remove("hidden");
    }
    const nextFloor = this.pendingFloorAdvance;
    this.pendingFloorAdvance = null;
    if (advanceIfPending && nextFloor !== null && nextFloor <= ZONES.length) {
      this.playerHp = Math.min(this.playerMaxHp, this.playerHp + 40);
      this.loadFloor(nextFloor);
    }
  }

  public toggleImplantShop(): void {
    if (!this.running || this.ended) return;
    if (!this.elImplantOverlay.classList.contains("hidden")) {
      this.closeImplantShop(false);
    } else {
      this.openImplantShop(false, null);
    }
  }

  public installImplant(implantId: string, free = false): boolean {
    const imp = IMPLANTS.find((i) => i.id === implantId);
    if (!imp) return false;
    if (!free && this.scrap < imp.scrapCost) return false;
    if (!free) {
      this.scrap -= imp.scrapCost;
    }
    const prev = this.installedImplants.get(imp.id) ?? 0;
    this.installedImplants.set(imp.id, prev + 1);

    const mods = this.getBuildModifiers();
    const newMaxEn = this.playerDef.baseEnergy + mods.maxEnergyBonus;
    const enDelta = Math.max(0, newMaxEn - this.playerMaxEnergy);
    this.playerMaxEnergy = newMaxEn;
    this.playerEnergy = Math.min(this.playerMaxEnergy, this.playerEnergy + enDelta + 20);

    this.audio.playImplantInstall();
    this.syncImplantHud();
    this.syncHud();
    this.cb.onAlert(`已装载「${imp.name}」`, `当前叠加 ×${prev + 1}`, 2.0);
    return true;
  }

  public getStateSnapshot() {
    const boss = this.enemies.find((e) => e.def.isBoss);
    return {
      floorIndex: this.floorIndex,
      zoneName: this.floor?.zone.name ?? "",
      hp: Math.round(this.playerHp),
      maxHp: Math.round(this.playerMaxHp),
      energy: Math.round(this.playerEnergy),
      maxEnergy: Math.round(this.playerMaxEnergy),
      score: this.score,
      scrap: this.scrap,
      dataCores: this.meta.getDataCores(),
      skinId: this.meta.getEquippedSkin().id,
      kills: this.kills,
      enemiesAlive: this.enemies.length,
      uplinkProgress: Math.round(this.uplinkProgress),
      liftUnlocked: this.liftUnlocked,
      weapon: this.currentWeapon().name,
      weaponSlot: this.weaponIdx + 1,
      dashReady: this.dashCooldown <= 0,
      dashCooldown: Number(this.dashCooldown.toFixed(2)),
      paused: this.paused,
      metaLabOpen: this.metaLabOpen,
      implants: this.getInstalledImplants(),
      bossName: boss?.def.name ?? "",
      bossHp: boss ? Math.round(boss.hp) : 0,
      bossPhase2: boss?.bossPhase2 ?? false,
      bossLaserState: boss?.laserState ?? "none",
    };
  }

  private currentWeapon(): WeaponDef {
    return WEAPONS[this.weaponIdx] ?? WEAPONS[0];
  }

  private loadFloor(floorNum: number): void {
    this.clearDynamicEntities();
    if (this.floor) {
      this.scene.remove(this.floor.group);
    }

    this.floorIndex = floorNum;
    const zone = ZONES[Math.min(ZONES.length - 1, Math.max(0, floorNum - 1))];
    this.floor = buildDungeonFloor(zone, this.runSeed, this.assets);
    this.scene.add(this.floor.group);

    // Diorama cyber lighting & atmosphere per sector
    this.scene.background = new THREE.Color(zone.fogHex);
    this.scene.fog = new THREE.FogExp2(zone.fogHex, 0.016);
    this.hemiLight.color.set(zone.accentHex).lerp(new THREE.Color("#e8f3ff"), 0.72);
    this.hemiLight.groundColor.set(zone.fogHex);
    this.ambientLight.color.set(zone.ambientHex).lerp(new THREE.Color("#ffffff"), 0.55);
    (this.ambientMotes.material as THREE.PointsMaterial).color
      .set(zone.accentHex)
      .lerp(new THREE.Color("#ffffff"), 0.45);
    this.audio.startZoneBgm(zone.floorIndex, zone.bgmBpm);

    // Spawn 清野凛 in Start room facing camera
    const startRoom = this.floor.rooms[0];
    this.playerPos.set(startRoom.x, 0, startRoom.z);
    if (this.playerRig) {
      this.playerRig.root.position.copy(this.playerPos);
      this.playerRig.updateMotion(0.016, {
        facingAngle: this.playerAimAngle,
        moving: false,
        speedRatio: 0,
        moveX: 0,
        moveZ: 0,
      });
    }
    this.camera.position.set(startRoom.x, 9.2, startRoom.z + 11.4);
    this.camera.lookAt(startRoom.x, 0.82, startRoom.z - 0.15);

    // Reset objectives
    this.uplinkProgress = 0;
    this.uplinkDone = false;
    this.uplinkSpawnTimer = 0;
    this.bossAlive = false;
    this.bossDefeated = false;
    this.liftUnlocked = false;
    this.ramWarningShown = false;
    this.elBoss.classList.add("hidden");
    this.cb.onUplinkProgress(0, false);

    // Populate sector enemies per room
    for (const r of this.floor.rooms) {
      if (r.job === "combat" || r.job === "vault") {
        this.populateCombatRoom(r, zone.floorIndex);
      } else if (r.job === "uplink") {
        this.spawnEnemy("enemy_warden", r.id, r.x - 3.5, r.z - 2.5);
        this.spawnEnemy("enemy_skitter", r.id, r.x + 3.5, r.z - 2.5);
        this.spawnEnemy(zone.floorIndex >= 2 ? "enemy_sniper" : "enemy_pyro", r.id, r.x, r.z - 4.0);
      } else if (r.job === "boss") {
        if (zone.floorIndex === 2) {
          this.spawnEnemy("boss_kurogane", r.id, r.x, r.z - 2.5);
          this.spawnEnemy("enemy_hollow_blade", r.id, r.x - 5.2, r.z - 1.5);
          this.spawnEnemy("enemy_hollow_blade", r.id, r.x + 5.2, r.z - 1.5);
        } else if (zone.floorIndex === 3) {
          this.spawnEnemy("boss_vermilion", r.id, r.x, r.z - 2.5);
          this.spawnEnemy("enemy_pyro", r.id, r.x - 5.4, r.z - 1.5);
          this.spawnEnemy("enemy_pyro", r.id, r.x + 5.4, r.z - 1.5);
        } else {
          this.spawnEnemy("boss_matriarch", r.id, r.x, r.z - 3.5);
          this.spawnEnemy("enemy_kite", r.id, r.x - 5.5, r.z - 2.0);
          this.spawnEnemy("enemy_kite", r.id, r.x + 5.5, r.z - 2.0);
        }
        this.bossAlive = true;
      }
    }

    this.cb.onFloorChanged(zone);
    this.cb.onAlert(
      zone.name,
      zone.floorIndex === 4
        ? "击破最终首领「母体」"
        : zone.floorIndex === 3
          ? "占领中继 · 击败「赤炼」"
          : zone.floorIndex === 2
            ? "占领中继 · 击败「黑钢」"
            : "占领中继终端以开启电梯",
      2.6
    );

    const storyMap: Record<number, string> = {
      1: "b1_transit_entry",
      2: "b2_market_vault",
      3: "b3_hydro_ram_warning",
      4: "b4_core_matriarch",
    };
    const line = getStoryLine(storyMap[zone.floorIndex] ?? "b1_transit_entry");
    if (line) {
      this.audio.playRadioBeep();
      this.cb.onRadio(line);
    }
    this.syncWeaponHud();
    this.syncImplantHud();
  }

  private populateCombatRoom(r: RoomRect, floorIdx: number): void {
    const pools: Record<number, string[]> = {
      1: ["enemy_warden", "enemy_skitter", "enemy_sniper", "enemy_pyro", "enemy_kite"],
      2: ["enemy_sniper", "enemy_pyro", "enemy_hollow_blade", "enemy_kite", "enemy_warden"],
      3: ["enemy_ram", "enemy_ox_mech", "enemy_pyro", "enemy_sniper", "enemy_hollow_blade"],
      4: ["enemy_ox_mech", "enemy_pyro", "enemy_sniper", "enemy_ram", "enemy_hollow_blade"],
    };
    const pool = pools[floorIdx] ?? pools[1];
    const count = r.job === "vault" ? 4 : 5;
    for (let i = 0; i < count; i++) {
      const ang = (i / count) * Math.PI * 2 + 0.4;
      const dist = 3.2 + (i % 2) * 1.6;
      const ex = r.x + Math.cos(ang) * dist;
      const ez = r.z + Math.sin(ang) * dist;
      this.spawnEnemy(pool[i % pool.length], r.id, ex, ez);
    }
  }

  private spawnEnemy(unitId: string, roomId: number, x: number, z: number): EnemyActor | null {
    const def = UNITS.get(unitId);
    if (!def) return null;
    const scaleMult = def.isBoss ? 1.0 : 1.0 + (this.floorIndex - 1) * 0.22;
    const maxHp = Math.round(def.baseHp * scaleMult);
    const rig = this.assets.spawnUnitSprite(def);
    rig.root.position.set(x, 0, z);
    this.scene.add(rig.root);

    let telegraphLine: THREE.Mesh | undefined;
    if (def.firePattern === "wall_slam_radial" || def.firePattern === "shogun_iaido_barrage") {
      telegraphLine = createRamTelegraphStrip();
      this.fxGroup.add(telegraphLine);
    }

    let sniperBeam: BossLaserBeamHandle | undefined;
    if (def.firePattern === "laser_rail_snipe") {
      sniperBeam = createBossLaserBeam(0x38bdf8, 0x38bdf8);
      this.fxGroup.add(sniperBeam.group);
    }

    let laserBeams: [BossLaserBeamHandle, BossLaserBeamHandle] | undefined;
    if (def.firePattern === "six_arm_spiral_curtain") {
      const beamL = createBossLaserBeam(0xc084fc, 0xf43f5e);
      const beamR = createBossLaserBeam(0x38bdf8, 0xf43f5e);
      this.fxGroup.add(beamL.group, beamR.group);
      laserBeams = [beamL, beamR];
    } else if (def.firePattern === "hydra_siege_barrage") {
      const beamL = createBossLaserBeam(0xf97316, 0xfacc15);
      const beamR = createBossLaserBeam(0xf43f5e, 0xfacc15);
      this.fxGroup.add(beamL.group, beamR.group);
      laserBeams = [beamL, beamR];
    }

    const actor: EnemyActor = {
      id: this.nextEnemyId++,
      def,
      roomId,
      x,
      z,
      vx: 0,
      vz: 0,
      hp: maxHp,
      maxHp,
      fireCd: 0.7 + Math.random() * 1.1,
      stunTimer: 0,
      phaseTimer: 0,
      chargeState: "idle",
      chargeDirX: 0,
      chargeDirZ: 1,
      spiralAngle: 0,
      burnTimer: 0,
      burnDps: 0,
      burnTickAcc: 0,
      slowTimer: 0,
      slowFactor: 1.0,
      sniperState: "reposition",
      sniperTimer: 0.9 + Math.random() * 0.6,
      sniperAngle: 0,
      sniperBeam,
      flameBurstLeft: 0,
      bossPhase2: false,
      laserState: "cooldown",
      laserTimer: 2.2,
      laserBaseAngle: 0,
      laserSweepDir: 1,
      laserDamageCd: 0,
      laserBeams,
      telegraphLine,
      rig,
    };
    this.enemies.push(actor);
    return actor;
  }

  private clearDynamicEntities(): void {
    for (const e of this.enemies) {
      this.scene.remove(e.rig.root);
      if (e.telegraphLine) this.fxGroup.remove(e.telegraphLine);
      if (e.sniperBeam) {
        this.fxGroup.remove(e.sniperBeam.group);
        e.sniperBeam.dispose();
      }
      if (e.laserBeams) {
        this.fxGroup.remove(e.laserBeams[0].group, e.laserBeams[1].group);
        e.laserBeams[0].dispose();
        e.laserBeams[1].dispose();
      }
    }
    this.enemies = [];
    for (const b of this.bullets) this.fxGroup.remove(b.mesh);
    this.bullets = [];
    for (const p of this.particles) this.fxGroup.remove(p.mesh);
    this.particles = [];
    for (const bm of this.beams) this.fxGroup.remove(bm.mesh);
    this.beams = [];
    for (const af of this.afterimages) {
      this.fxGroup.remove(af.mesh);
      af.mesh.traverse((c) => {
        const m = (c as THREE.Mesh).material;
        if (m && !Array.isArray(m)) m.dispose();
      });
    }
    this.afterimages = [];
    for (const pk of this.pickups) this.fxGroup.remove(pk.mesh);
    this.pickups = [];
    this.muzzleFlashSprite.visible = false;
    this.muzzleLight.intensity = 0;
  }

  private loop(now: number): void {
    if (!this.running) return;
    this.rafId = requestAnimationFrame((t) => this.loop(t));
    const rawDt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    if (this.ended || this.paused) {
      this.renderScene();
      return;
    }

    if (this.hitstop > 0) {
      this.hitstop -= rawDt;
      this.renderScene();
      return;
    }

    let simDt = rawDt;
    if (this.slowmoTimer > 0) {
      this.slowmoTimer = Math.max(0, this.slowmoTimer - rawDt);
      simDt = rawDt * this.slowmoScale;
      if (this.slowmoTimer <= 0) {
        this.slowmoScale = 1.0;
      }
    }

    this.update(simDt);
    this.renderScene();
    this.drawMinimap();
  }

  private update(dt: number): void {
    if (!this.floor || !this.playerRig) return;

    // Timers & Muzzle Flash Decay
    if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.dashCooldown > 0) this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    if (this.fireCooldown > 0) this.fireCooldown -= dt;
    if (this.portraitHurtTimer > 0) this.portraitHurtTimer = Math.max(0, this.portraitHurtTimer - dt);
    if (this.portraitOverdriveTimer > 0) this.portraitOverdriveTimer = Math.max(0, this.portraitOverdriveTimer - dt);
    if (this.muzzleFlashTimer > 0) {
      this.muzzleFlashTimer -= dt;
      if (this.muzzleFlashTimer <= 0) {
        this.muzzleFlashSprite.visible = false;
        this.muzzleLight.intensity = 0;
        this.elCrosshair.classList.remove("firing");
      } else {
        const f = this.muzzleFlashTimer / 0.065;
        this.muzzleLight.intensity = 16 * f;
        (this.muzzleFlashSprite.material as THREE.SpriteMaterial).opacity = f;
      }
    }
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 0;
    }
    for (let i = 0; i < this.skillCooldowns.length; i++) {
      if (this.skillCooldowns[i] > 0) this.skillCooldowns[i] = Math.max(0, this.skillCooldowns[i] - dt);
    }

    const mods = this.getBuildModifiers();
    this.playerEnergy = Math.min(
      this.playerMaxEnergy,
      this.playerEnergy + dt * (7.5 + (mods.hasArcSiphon ? 2.5 : 0))
    );

    if (this.reloadTimer > 0) {
      this.reloadTimer -= dt;
      if (this.reloadTimer <= 0) {
        this.ammo[this.weaponIdx] = this.currentWeapon().magSize;
        this.audio.playReloadComplete();
        this.syncWeaponHud();
      }
    }

    // 1) Crisp Zero-Skating Movement & Shift Dodge Dash
    let moving = false;
    let moveX = 0;
    let moveZ = 0;
    let speedRatio = 0;

    if (this.dashTimer > 0) {
      this.dashTimer = Math.max(0, this.dashTimer - dt);
      const dashSpd = 19.0 * Math.min(1.25, mods.moveSpeedMult);
      this.playerPos.x += this.dashDirX * dashSpd * dt;
      this.playerPos.z += this.dashDirZ * dashSpd * dt;
      this.floor.resolveCircle(this.playerPos, this.playerDef.collisionRadius);
      moving = true;
      moveX = this.dashDirX;
      moveZ = this.dashDirZ;
      speedRatio = 2.0;
      this.dashTrailAcc += dt;
      if (this.dashTrailAcc >= 0.042) {
        this.dashTrailAcc = 0;
        const skin = this.meta.getEquippedSkin();
        this.spawnAfterimage(skin.auraHex);
        this.spawnDustPuff(this.playerPos.x, 0.25, this.playerPos.z, skin.auraHex, 2, 0.72);
      }
    } else {
      let mx = 0;
      let mz = 0;
      if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) mz -= 1;
      if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) mz += 1;
      if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) mx -= 1;
      if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) mx += 1;
      moving = mx !== 0 || mz !== 0;
      if (moving) {
        const len = Math.hypot(mx, mz);
        mx /= len;
        mz /= len;
        moveX = mx;
        moveZ = mz;
        const speed = this.playerDef.moveSpeed * mods.moveSpeedMult;
        speedRatio = mods.moveSpeedMult;
        this.playerPos.x += mx * speed * dt;
        this.playerPos.z += mz * speed * dt;
        this.floor.resolveCircle(this.playerPos, this.playerDef.collisionRadius);
      }
    }

    // 2) Smart 360° Aiming & Automatic 8-Direction Turnaround
    this.raycaster.setFromCamera(this.mouseNdc, this.camera);
    this.raycaster.ray.intersectPlane(this.groundPlane, this.aimWorld);
    const adx = this.aimWorld.x - this.playerPos.x;
    const adz = this.aimWorld.z - this.playerPos.z;
    const mouseActiveRecently = this.mouseDown || performance.now() - this.lastMouseMoveMs < 420;

    if (this.dashTimer > 0) {
      this.playerAimAngle = Math.atan2(this.dashDirX, this.dashDirZ);
    } else if (mouseActiveRecently && adx * adx + adz * adz > 0.04) {
      this.playerAimAngle = Math.atan2(adx, adz);
    } else if (moving) {
      // Pure WASD exploration smoothly faces the travel direction!
      const travelAngle = Math.atan2(moveX, moveZ);
      this.playerAimAngle = lerpAngle(this.playerAimAngle, travelAngle, Math.min(1, dt * 18));
    }

    // Update 40-frame HD-2D hero state machine + 360° 3D weapon orbiter + real-time wall-edge cutaway!
    this.playerRig.root.position.copy(this.playerPos);
    wallCutawayUniforms.uPlayerPos.value.copy(this.playerPos);
    this.playerRig.updateMotion(dt, {
      facingAngle: this.playerAimAngle,
      moving,
      speedRatio,
      moveX,
      moveZ,
      dashing: this.dashTimer > 0,
      reloading: this.reloadTimer > 0,
      onFootstep: (stepIdx) => {
        // Exact boot-strike synced chibi dust puff + soft pitter-patter foley!
        const lateral = (stepIdx % 2 === 0 ? 1 : -1) * 0.16;
        const perpX = -moveZ * lateral;
        const perpZ = moveX * lateral;
        this.spawnDustPuff(
          this.playerPos.x - moveX * 0.24 + perpX,
          0.11,
          this.playerPos.z - moveZ * 0.24 + perpZ,
          "#e2e8f0",
          2,
          0.62
        );
        this.audio.playFootstep(stepIdx);
      },
      onRunStart: () => {
        this.spawnDustPuff(
          this.playerPos.x - moveX * 0.26,
          0.14,
          this.playerPos.z - moveZ * 0.26,
          "#f1f5f9",
          3,
          0.78
        );
      },
      onRunStop: () => {
        this.spawnDustPuff(this.playerPos.x, 0.11, this.playerPos.z, "#cbd5e1", 3, 0.68);
      },
      onDashLand: () => {
        const skin = this.meta.getEquippedSkin();
        this.spawnDustPuff(this.playerPos.x, 0.14, this.playerPos.z, skin.auraHex, 5, 0.92);
        this.spawnShockRing(this.playerPos.x, this.playerPos.z, 1.15, new THREE.Color(skin.auraHex).getHex(), 0.20);
        this.audio.playFootstep(0);
      },
    });
    this.playerLight.position.set(this.playerPos.x, 2.15, this.playerPos.z + 1.05);

    // Update ground tactical aim guide laser
    const aimDist = Math.min(5.2, Math.hypot(adx, adz));
    const guideLen = mouseActiveRecently ? Math.max(1.8, aimDist) : 2.2;
    const posAttr = this.aimGuideLine.geometry.attributes.position as THREE.BufferAttribute;
    posAttr.setXYZ(
      0,
      this.playerPos.x + Math.sin(this.playerAimAngle) * 0.82,
      0.08,
      this.playerPos.z + Math.cos(this.playerAimAngle) * 0.82
    );
    posAttr.setXYZ(
      1,
      this.playerPos.x + Math.sin(this.playerAimAngle) * guideLen,
      0.08,
      this.playerPos.z + Math.cos(this.playerAimAngle) * guideLen
    );
    posAttr.needsUpdate = true;

    // 3) Firing weapons
    if (this.mouseDown && this.fireCooldown <= 0 && this.reloadTimer <= 0) {
      this.firePlayerWeapon();
    }

    // 4) Cinematic 38° Nendoroid Diorama Camera Follow (reveals full adorable face & pleated dress!)
    const lookX = mouseActiveRecently ? Math.max(-0.95, Math.min(0.95, adx * 0.1)) : 0;
    const lookZ = mouseActiveRecently ? Math.max(-0.85, Math.min(0.85, adz * 0.09)) : 0;
    const targetCamX = this.playerPos.x + lookX;
    const targetCamZ = this.playerPos.z + 11.4 + lookZ;
    const followAlpha = Math.min(1, dt * 18);
    this.camera.position.x += (targetCamX - this.camera.position.x) * followAlpha;
    this.camera.position.z += (targetCamZ - this.camera.position.z) * followAlpha;
    this.camera.position.y = 9.2;
    if (this.shake > 0) {
      this.shake = Math.max(0, this.shake - dt * 3.2);
      this.camera.position.x += (Math.random() - 0.5) * this.shake * 0.72;
      this.camera.position.z += (Math.random() - 0.5) * this.shake * 0.72;
    }
    this.camera.lookAt(
      this.playerPos.x + lookX * 0.45,
      0.82,
      this.playerPos.z - 0.15 + lookZ * 0.45
    );
    this.keyLight.position.set(this.playerPos.x + 11, 22, this.playerPos.z + 10);
    this.keyLight.target.position.copy(this.playerPos);
    this.keyLight.target.updateMatrixWorld();

    // Gently float atmospheric dust motes around the player
    const mAttr = this.ambientMotes.geometry.attributes.position as THREE.BufferAttribute;
    const tSec = performance.now() * 0.001;
    for (let i = 0; i < mAttr.count; i++) {
      const bx = this.moteOffsets[i * 3];
      const by = this.moteOffsets[i * 3 + 1];
      const bz = this.moteOffsets[i * 3 + 2];
      mAttr.setXYZ(
        i,
        this.playerPos.x + bx + Math.sin(tSec * 0.6 + i) * 0.55,
        by + Math.cos(tSec * 0.8 + i * 1.3) * 0.35,
        this.playerPos.z + bz + Math.cos(tSec * 0.5 + i * 0.7) * 0.55
      );
    }
    mAttr.needsUpdate = true;

    // 5) Room discovery & Objectives
    this.updateObjectives(dt);

    // 6) Update Enemies, Bullets, Pickups, Particles, Afterimages & Beams
    this.updateEnemies(dt);
    this.updateBullets(dt);
    this.updatePickups(dt);
    this.updateFx(dt);

    // 7) Refresh HUD
    this.syncHud();
  }

  private updateObjectives(dt: number): void {
    if (!this.floor) return;

    const activeBoss = this.enemies.find((e) => e.def.isBoss);
    const activeBossLabel = activeBoss?.def.name ?? "扇区首领";

    for (const r of this.floor.rooms) {
      if (
        !r.discovered &&
        Math.abs(this.playerPos.x - r.x) < r.w * 0.58 &&
        Math.abs(this.playerPos.z - r.z) < r.d * 0.58
      ) {
        r.discovered = true;
        if (r.job === "uplink" && !this.uplinkDone) {
          this.cb.onAlert("守卫中继终端", "停留在光环内完成同步", 2.4);
        } else if (r.job === "boss" && this.bossAlive) {
          if (this.floorIndex === 2) {
            this.cb.onAlert("黑钢 · 暗市将军", "注意闪避居合突刺路线", 2.8);
            this.audio.playRadioBeep();
            this.cb.onRadio(getStoryLine("b2_boss_kurogane"));
          } else if (this.floorIndex === 3) {
            this.cb.onAlert("赤炼 · 生化九头蛇", "小心双肩热能光束扫射", 2.8);
            this.audio.playRadioBeep();
            this.cb.onRadio(getStoryLine("b3_boss_vermilion"));
          } else {
            this.cb.onAlert("主脑 · 母体", "零号核心封锁已启动", 2.8);
          }
        } else if (r.job === "vault") {
          this.cb.onAlert("资源金库", "肃清守卫获取大量废料", 2.0);
        }
      }
    }

    // Hold the Uplink capture logic
    if (!this.uplinkDone) {
      const distUplink = Math.hypot(
        this.playerPos.x - this.floor.uplinkPos.x,
        this.playerPos.z - this.floor.uplinkPos.z
      );
      const inRing = distUplink <= this.floor.uplinkRadius;
      const ringMat = this.floor.uplinkRing.material as THREE.MeshBasicMaterial;
      if (inRing) {
        this.uplinkProgress = Math.min(100, this.uplinkProgress + dt * 15.5);
        ringMat.color.setHex(0x34d399);
        ringMat.opacity = 0.85 + Math.sin(performance.now() * 0.012) * 0.15;
        const pct = Math.round(this.uplinkProgress);
        this.cb.onUplinkProgress(pct, true);
        this.cb.onObjective(`中继终端同步中 ${pct}%`);

        this.uplinkSpawnTimer += dt;
        if (this.uplinkSpawnTimer > 3.6 && this.enemies.length < 7) {
          this.uplinkSpawnTimer = 0;
          const ang = Math.random() * Math.PI * 2;
          const sx = this.floor.uplinkPos.x + Math.cos(ang) * 5.8;
          const sz = this.floor.uplinkPos.z + Math.sin(ang) * 5.2;
          if (!this.floor.pointHitsWall(sx, sz, 0.7)) {
            this.spawnEnemy(this.floorIndex >= 2 ? "enemy_hollow_blade" : "enemy_skitter", 1, sx, sz);
          }
        }

        if (this.uplinkProgress >= 100) {
          this.uplinkDone = true;
          ringMat.color.setHex(0x10b981);
          ringMat.opacity = 0.35;
          this.score += 500;
          this.scrap += Math.round(60 * this.meta.getBonuses().scrapGainMult);
          this.meta.addDataCores(15);
          this.audio.playRadioBeep();
          this.cb.onUplinkProgress(100, false);
          if (this.floorIndex === 1) {
            this.cb.onRadio(getStoryLine("b1_uplink_cleared"));
          }
          if (!this.bossAlive) {
            this.liftUnlocked = true;
            this.cb.onAlert("中继同步完成 · +15 核心", "前往绿色电梯领取免费芯片", 2.6);
          } else {
            this.cb.onAlert("中继同步完成 · +15 核心", `击败「${activeBossLabel}」开启电梯`, 2.6);
          }
        }
      } else {
        ringMat.color.setHex(0x38bdf8);
        this.cb.onUplinkProgress(Math.round(this.uplinkProgress), this.uplinkProgress > 0);
        this.cb.onObjective(
          this.bossAlive
            ? `占领中继（${Math.round(this.uplinkProgress)}%）并击败「${activeBossLabel}」`
            : `前往并占领蓝色中继终端（${Math.round(this.uplinkProgress)}%）`
        );
      }
    } else if (this.bossAlive) {
      this.cb.onUplinkProgress(100, false);
      this.cb.onObjective(`击败首领「${activeBossLabel}」`);
    } else {
      this.liftUnlocked = true;
      this.cb.onUplinkProgress(100, false);
      this.cb.onObjective(
        this.floorIndex < 4 ? `电梯已开启，前往 B${this.floorIndex + 1} 层` : "核心已净化，前往撤离电梯"
      );
    }

    const uplinkBeamMat = this.floor.uplinkBeam.material as THREE.MeshBasicMaterial;
    uplinkBeamMat.color.setHex(this.uplinkDone ? 0x10b981 : 0x38bdf8);
    uplinkBeamMat.opacity = this.uplinkDone ? 0.05 : 0.14 + Math.sin(performance.now() * 0.005) * 0.04;

    const liftMat = this.floor.liftRing.material as THREE.MeshBasicMaterial;
    liftMat.color.setHex(this.liftUnlocked ? 0x34d399 : 0xf59e0b);
    this.floor.liftRing.rotation.z += dt * (this.liftUnlocked ? 1.8 : 0.4);
    const liftBeamMat = this.floor.liftBeam.material as THREE.MeshBasicMaterial;
    liftBeamMat.color.setHex(this.liftUnlocked ? 0x34d399 : 0xf59e0b);
    liftBeamMat.opacity = this.liftUnlocked ? 0.24 + Math.sin(performance.now() * 0.007) * 0.08 : 0.09;

    // 3D Objective Compass Chevron orbiting Seinorin -> always points straight to next objective!
    let targetX = this.floor.uplinkPos.x;
    let targetZ = this.floor.uplinkPos.z;
    let arrowHex = 0x38bdf8; // Sky-blue -> Uplink Relay
    if (!this.uplinkDone) {
      targetX = this.floor.uplinkPos.x;
      targetZ = this.floor.uplinkPos.z;
      arrowHex = 0x38bdf8;
    } else if (this.bossAlive && activeBoss) {
      targetX = activeBoss.x;
      targetZ = activeBoss.z;
      arrowHex = 0xc084fc; // Violet -> Sector Boss
    } else {
      targetX = this.floor.liftPos.x;
      targetZ = this.floor.liftPos.z;
      arrowHex = 0x34d399; // Emerald Green -> B2+ Elevator!
    }
    const odx = targetX - this.playerPos.x;
    const odz = targetZ - this.playerPos.z;
    const oDist = Math.hypot(odx, odz);
    if (oDist > 3.2) {
      const oAng = Math.atan2(odx, odz);
      const pulseR = 1.48 + Math.sin(performance.now() * 0.008) * 0.14;
      this.objectiveArrow.visible = true;
      this.objectiveArrow.position.set(
        this.playerPos.x + Math.sin(oAng) * pulseR,
        0.12,
        this.playerPos.z + Math.cos(oAng) * pulseR
      );
      this.objectiveArrow.rotation.y = oAng;
      this.objectiveArrowMat.color.setHex(arrowHex);
    } else {
      this.objectiveArrow.visible = false;
    }

    if (this.lockedLiftToastCd > 0) this.lockedLiftToastCd -= dt;
    const distLift = Math.hypot(
      this.playerPos.x - this.floor.liftPos.x,
      this.playerPos.z - this.floor.liftPos.z
    );
    if (this.liftUnlocked) {
      if (distLift < 2.05) {
        if (this.floorIndex < ZONES.length) {
          this.openImplantShop(true, this.floorIndex + 1);
        } else {
          this.finishRun(true);
        }
      }
    } else if (distLift < 2.2 && this.lockedLiftToastCd <= 0) {
      this.lockedLiftToastCd = 3.6;
      const hint = !this.uplinkDone
        ? `请先沿蓝色箭头占领中继终端（当前 ${Math.round(this.uplinkProgress)}%）`
        : `请先击败「${activeBossLabel}」解锁电梯`;
      this.cb.onAlert("电梯尚未解锁", hint, 2.8);
    }
  }

  private firePlayerWeapon(): void {
    const w = this.currentWeapon();
    if (this.ammo[this.weaponIdx] <= 0) {
      this.startReload();
      return;
    }

    const mods = this.getBuildModifiers();
    const metaBonuses = this.meta.getBonuses();
    this.ammo[this.weaponIdx]--;
    this.fireCooldown = 1 / w.fireRate;
    this.audio.playWeapon(w.id as WeaponSfxId);
    // Decoupled recoil kick — NEVER blocks run stride animation!
    this.playerRig?.triggerAttackKick(w.id === "lance_railgun" || w.id === "nova_launcher" ? 1.35 : 0.8);
    this.elCrosshair.classList.add("firing");

    const muzzleWorld = new THREE.Vector3();
    if (this.playerRig) {
      this.playerRig.getMuzzleWorldPos(muzzleWorld);
    } else {
      muzzleWorld.set(
        this.playerPos.x + Math.sin(this.playerAimAngle) * 0.72,
        0.85,
        this.playerPos.z + Math.cos(this.playerAimAngle) * 0.72
      );
    }

    const totalPellets = w.pellets + mods.extraPellets;
    const totalSpreadDeg = w.spreadDeg + mods.spreadBonusDeg;
    const spreadRad = THREE.MathUtils.degToRad(totalSpreadDeg);
    const moddedDamage = Math.max(1, Math.round(w.damage * mods.damageMult * metaBonuses.bonusDamageMult));
    const isRail = w.id === "lance_railgun";
    const isMortar = w.id === "nova_launcher";
    const effSlowPct = Math.min(0.75, Math.max(w.slowPct, mods.slowPct));
    const effSlowDur = w.slowPct > 0 ? Math.max(2.4, mods.slowDurationSec) : mods.slowDurationSec;
    const effSplash = w.splashRadiusM;
    const shotColor =
      mods.burnDps > 0 && w.element === "kinetic"
        ? "#fb923c"
        : mods.slowPct > 0 && w.element === "kinetic"
          ? "#67e8f9"
          : mods.armorPen > 0 && w.element === "kinetic"
            ? "#38bdf8"
            : w.projectileColor;

    // Luminous Muzzle Flash Billboard + Dynamic PointLight!
    const flashScale = isRail || isMortar ? 1.45 : w.id === "breaker_shotgun" ? 1.18 : 0.78;
    this.muzzleFlashSprite.position.set(muzzleWorld.x, Math.max(0.75, muzzleWorld.y), muzzleWorld.z);
    this.muzzleFlashSprite.scale.set(flashScale, flashScale, 1);
    const fm = this.muzzleFlashSprite.material as THREE.SpriteMaterial;
    fm.color.set(shotColor);
    fm.rotation = Math.random() * Math.PI * 2;
    fm.opacity = 0.96;
    this.muzzleFlashSprite.visible = true;
    this.muzzleLight.color.set(shotColor);
    this.muzzleLight.position.set(muzzleWorld.x, Math.max(0.9, muzzleWorld.y), muzzleWorld.z);
    this.muzzleLight.intensity = isRail || isMortar ? 20 : 14;
    this.muzzleFlashTimer = 0.065;

    if (isRail) {
      this.shake = Math.max(this.shake, 0.52);
      this.hitstop = Math.max(this.hitstop, 0.025);
    } else if (isMortar) {
      this.shake = Math.max(this.shake, 0.44);
      this.hitstop = Math.max(this.hitstop, 0.018);
    } else if (w.id === "breaker_shotgun") {
      this.shake = Math.max(this.shake, 0.32);
    }

    for (let i = 0; i < totalPellets; i++) {
      const offset =
        totalPellets === 1
          ? (Math.random() - 0.5) * spreadRad
          : (i / (totalPellets - 1) - 0.5) * spreadRad + (Math.random() - 0.5) * 0.035;
      const ang = this.playerAimAngle + offset;
      const effElement =
        w.element === "kinetic" && mods.burnDps > 0
          ? "blaze"
          : w.element === "kinetic" && mods.slowPct > 0
            ? "cryo"
            : w.element;
      this.spawnBullet({
        fromPlayer: true,
        x: muzzleWorld.x,
        y: Math.max(0.78, muzzleWorld.y),
        z: muzzleWorld.z,
        vx: Math.sin(ang) * w.projectileSpeed,
        vz: Math.cos(ang) * w.projectileSpeed,
        damage: moddedDamage,
        element: effElement,
        color: shotColor,
        radius: isMortar ? 0.28 : isRail ? 0.24 : 0.15,
        pierce: isMortar ? 0 : (isRail ? 5 : 0) + mods.extraPierce,
        armorPen: mods.armorPen,
        burnDps: isMortar ? Math.max(18, mods.burnDps) : mods.burnDps,
        burnDuration: isMortar ? Math.max(2.8, mods.burnDurationSec) : mods.burnDurationSec,
        slowPct: effSlowPct,
        slowDuration: effSlowDur,
        splashRadius: effSplash,
        life: isRail ? 1.1 : isMortar ? 1.05 : 1.5,
      });

      if (isRail) {
        this.spawnBeam(
          new THREE.Vector3(muzzleWorld.x, 0.9, muzzleWorld.z),
          new THREE.Vector3(
            muzzleWorld.x + Math.sin(ang) * 26,
            0.9,
            muzzleWorld.z + Math.cos(ang) * 26
          ),
          0xc084fc,
          0.2
        );
      }
    }

    this.spawnSparks(muzzleWorld.x, muzzleWorld.y, muzzleWorld.z, shotColor, isRail || isMortar ? 10 : 4);
    const ejectWorld = new THREE.Vector3();
    if (this.playerRig?.getEjectWorldPos) {
      this.playerRig.getEjectWorldPos(ejectWorld);
    } else {
      ejectWorld.copy(muzzleWorld);
    }
    const casingColor =
      w.id === "cryo_smg" ? "#67e8f9" : w.id === "lance_railgun" ? "#c084fc" : w.id === "nova_launcher" ? "#fb923c" : "#fbbf24";
    this.spawnShellCasing(ejectWorld.x, ejectWorld.y, ejectWorld.z, this.playerAimAngle, casingColor);

    if (this.ammo[this.weaponIdx] <= 0) {
      this.startReload();
    }
    this.syncWeaponHud();
  }

  private startReload(): void {
    if (this.reloadTimer > 0) return;
    if (this.ammo[this.weaponIdx] >= this.currentWeapon().magSize) return;
    this.reloadTimer = this.currentWeapon().reloadSec;
    this.audio.playReloadStart();
    this.syncWeaponHud();
  }

  public castSkill(idx: number): void {
    const sk: SkillDef | undefined = SKILLS[idx];
    if (!sk || !this.running || this.ended || this.paused) return;
    if (this.skillCooldowns[idx] > 0 || this.playerEnergy < sk.energyCost) return;

    const mods = this.getBuildModifiers();
    this.playerEnergy -= sk.energyCost;
    this.skillCooldowns[idx] = sk.cooldownSec * mods.cooldownMult;
    this.audio.playSkill(sk.id as SkillSfxId, sk.duckAudioSec || 0.45);
    this.playerRig?.triggerSkillCast?.(sk.id === "skill_overdrive" ? 0.48 : 0.36);
    const castTintHex =
      sk.id === "skill_arc" ? 0x38bdf8 : sk.id === "skill_flare" ? 0xfb923c : 0x34d399;
    this.spawnShockRing(this.playerPos.x, this.playerPos.z, 2.2, castTintHex, 0.28);
    this.spawnDustPuff(
      this.playerPos.x,
      0.16,
      this.playerPos.z,
      sk.id === "skill_arc" ? "#38bdf8" : sk.id === "skill_flare" ? "#fb923c" : "#34d399",
      6,
      0.95
    );

    if (sk.id === "skill_arc") {
      // Chain lightning jumping across up to 4 nearest enemies!
      const targets = [...this.enemies]
        .filter((e) => Math.hypot(e.x - this.playerPos.x, e.z - this.playerPos.z) <= sk.radiusM + 4)
        .sort(
          (a, b) =>
            Math.hypot(a.x - this.playerPos.x, a.z - this.playerPos.z) -
            Math.hypot(b.x - this.playerPos.x, b.z - this.playerPos.z)
        )
        .slice(0, Math.max(1, sk.chainTargets));

      let prev = new THREE.Vector3(this.playerPos.x, 1.15, this.playerPos.z);
      for (const t of targets) {
        const next = new THREE.Vector3(t.x, 1.15, t.z);
        this.spawnBeam(prev, next, 0x38bdf8, 0.34);
        this.damageEnemy(t, computeDamage(sk.damage, sk.element, t.def.element), true, "pierce");
        t.stunTimer = Math.max(t.stunTimer, 0.45);
        prev = next;
      }
      // Kirino Go `implant_arc_siphon` mechanic: Capacitor Bank refunds energy on Arc hits!
      if (targets.length > 0 && mods.hasArcSiphon) {
        this.playerEnergy = Math.min(this.playerMaxEnergy, this.playerEnergy + ECONOMY_RULES.arcSiphonEnergy);
        this.spawnDamagePop(this.playerPos.x, 2.0, this.playerPos.z, `+${ECONOMY_RULES.arcSiphonEnergy} 能量`, "pierce");
      }
      this.shake = Math.max(this.shake, 0.3);
    } else if (sk.id === "skill_flare") {
      // Incendiary shock-ring centered on cursor or player + burn DoT!
      const cx =
        this.playerPos.x +
        Math.sin(this.playerAimAngle) *
          Math.min(5.5, Math.hypot(this.aimWorld.x - this.playerPos.x, this.aimWorld.z - this.playerPos.z));
      const cz =
        this.playerPos.z +
        Math.cos(this.playerAimAngle) *
          Math.min(5.5, Math.hypot(this.aimWorld.x - this.playerPos.x, this.aimWorld.z - this.playerPos.z));
      this.spawnShockRing(cx, cz, sk.radiusM, 0xfb923c, 0.42);
      this.spawnSparks(cx, 0.8, cz, "#fb923c", 24);
      for (const e of [...this.enemies]) {
        if (Math.hypot(e.x - cx, e.z - cz) <= sk.radiusM) {
          this.damageEnemy(e, computeDamage(sk.damage, sk.element, e.def.element), true, "burn");
          e.stunTimer = Math.max(e.stunTimer, sk.stunSec || 1.4);
          e.burnDps = Math.max(e.burnDps, 20 + mods.burnDps);
          e.burnTimer = Math.max(e.burnTimer, 3.0);
        }
      }
      this.shake = Math.max(this.shake, 0.65);
    } else if (sk.id === "skill_overdrive") {
      // Massive Overdrive shockwave: vaporizes ALL enemy bullets + huge AoE damage + 0.45s Audio Ducking!
      this.portraitOverdriveTimer = 3.2;
      this.spawnShockRing(this.playerPos.x, this.playerPos.z, sk.radiusM, 0x34d399, 0.55);
      this.spawnSparks(this.playerPos.x, 1.0, this.playerPos.z, "#34d399", 38);
      for (let i = this.bullets.length - 1; i >= 0; i--) {
        const b = this.bullets[i];
        if (!b.fromPlayer && Math.hypot(b.x - this.playerPos.x, b.z - this.playerPos.z) <= sk.radiusM + 3) {
          this.fxGroup.remove(b.mesh);
          this.bullets.splice(i, 1);
        }
      }
      for (const e of [...this.enemies]) {
        if (Math.hypot(e.x - this.playerPos.x, e.z - this.playerPos.z) <= sk.radiusM) {
          this.damageEnemy(e, computeDamage(sk.damage, sk.element, e.def.element), true, "crit");
          e.stunTimer = Math.max(e.stunTimer, 0.9);
        }
      }
      this.shake = Math.max(this.shake, 1.0);
      this.hitstop = 0.05;
    }
  }

  private updateEnemies(dt: number): void {
    if (!this.floor) return;

    let bossRef: EnemyActor | null = null;

    for (const e of [...this.enemies]) {
      if (e.def.isBoss) bossRef = e;

      // Burn DoT tick
      if (e.burnTimer > 0) {
        e.burnTimer -= dt;
        e.burnTickAcc += dt;
        if (e.burnTickAcc >= 0.38) {
          e.burnTickAcc -= 0.38;
          const burnTickDmg = Math.max(2, Math.round(e.burnDps * 0.38));
          this.spawnSparks(e.x, 1.1, e.z, "#fb923c", 3);
          e.rig.flashHit(0xfb923c);
          this.damageEnemy(e, burnTickDmg, false, "burn");
          if (e.hp <= 0) continue;
        }
      }

      // Cryo Chill slow debuff
      let spdMult = 1.0;
      if (e.slowTimer > 0) {
        e.slowTimer = Math.max(0, e.slowTimer - dt);
        spdMult = e.slowFactor;
        if (Math.random() < dt * 4.5) {
          this.spawnSparks(e.x, 1.0, e.z, "#67e8f9", 1);
        }
        if (e.slowTimer <= 0) {
          e.slowFactor = 1.0;
        }
      }
      const actDt = dt * (e.slowTimer > 0 ? 0.72 : 1.0);

      const dx = this.playerPos.x - e.x;
      const dz = this.playerPos.z - e.z;
      const dist = Math.hypot(dx, dz) || 0.001;
      const activeRange = e.def.isBoss ? 24 : e.def.firePattern === "laser_rail_snipe" ? 19.5 : 16.5;
      const toPlayerAngle = Math.atan2(dx, dz);

      if (dist > activeRange) {
        e.rig.updateMotion(dt, {
          facingAngle: toPlayerAngle,
          moving: false,
          speedRatio: 0,
          moveX: 0,
          moveZ: 0,
          chilled: e.slowTimer > 0,
          burning: e.burnTimer > 0,
        });
        if (e.telegraphLine) e.telegraphLine.visible = false;
        if (e.sniperBeam) e.sniperBeam.setMode("off", 0);
        if (e.laserBeams) {
          e.laserBeams[0].setMode("off", 0);
          e.laserBeams[1].setMode("off", 0);
        }
        continue;
      }

      if (e.stunTimer > 0) {
        e.stunTimer -= dt;
        e.rig.updateMotion(dt, {
          facingAngle: toPlayerAngle,
          moving: false,
          speedRatio: 0,
          moveX: 0,
          moveZ: 0,
          chilled: e.slowTimer > 0,
          burning: e.burnTimer > 0,
        });
        if (e.telegraphLine) e.telegraphLine.visible = false;
        if (e.sniperBeam) e.sniperBeam.setMode("off", 0);
        continue;
      }

      const prevX = e.x;
      const prevZ = e.z;
      const posVec = new THREE.Vector3(e.x, 0, e.z);
      let facingAngle = toPlayerAngle;

      if (e.def.firePattern === "wall_slam_radial") {
        if (!this.ramWarningShown) {
          this.ramWarningShown = true;
          this.audio.playRadioBeep();
          this.cb.onRadio(getStoryLine("b3_hydro_ram_warning"));
        }
        e.phaseTimer += actDt;
        if (e.chargeState === "idle") {
          if (e.telegraphLine) e.telegraphLine.visible = false;
          posVec.x += (dx / dist) * e.def.moveSpeed * spdMult * dt;
          posVec.z += (dz / dist) * e.def.moveSpeed * spdMult * dt;
          if (e.phaseTimer > 1.7) {
            e.chargeState = "rev";
            e.phaseTimer = 0;
            e.chargeDirX = dx / dist;
            e.chargeDirZ = dz / dist;
            e.rig.triggerAttackKick(1.2);
          }
        } else if (e.chargeState === "rev") {
          const laneAngle = Math.atan2(e.chargeDirX, e.chargeDirZ);
          facingAngle = laneAngle;
          if (e.telegraphLine) {
            e.telegraphLine.visible = true;
            e.telegraphLine.position.set(e.x, 0, e.z);
            e.telegraphLine.rotation.y = laneAngle;
            const mat = e.telegraphLine.material as THREE.MeshBasicMaterial;
            mat.opacity = 0.28 + 0.36 * Math.abs(Math.sin(e.phaseTimer * 22));
            mat.color.setHex(e.phaseTimer > 0.45 ? 0xf43f5e : 0xfacc15);
          }
          if (e.phaseTimer > 0.72) {
            e.chargeState = "dash";
            e.phaseTimer = 0;
          }
        } else if (e.chargeState === "dash") {
          if (e.telegraphLine) e.telegraphLine.visible = false;
          facingAngle = Math.atan2(e.chargeDirX, e.chargeDirZ);
          posVec.x += e.chargeDirX * e.def.chargeSpeed * spdMult * dt;
          posVec.z += e.chargeDirZ * e.def.chargeSpeed * spdMult * dt;
          const hitWall = this.floor.resolveCircle(posVec, e.def.collisionRadius);
          if (hitWall || e.phaseTimer > 1.35) {
            e.chargeState = "stun";
            e.phaseTimer = 0;
            e.stunTimer = 1.2;
            this.shake = Math.max(this.shake, 0.52);
            this.audio.playExplosion(false);
            this.fireRadialBullets(e, 14, 9.5, 16);
          }
        } else {
          if (e.telegraphLine) e.telegraphLine.visible = false;
          e.chargeState = "idle";
          e.phaseTimer = 0;
        }
      } else if (e.def.firePattern === "laser_rail_snipe") {
        e.phaseTimer += dt;
        e.sniperTimer -= actDt;
        if (e.sniperState === "reposition") {
          e.sniperBeam?.setMode("off", 0);
          if (dist < 6.5) {
            posVec.x -= (dx / dist) * e.def.moveSpeed * spdMult * dt;
            posVec.z -= (dz / dist) * e.def.moveSpeed * spdMult * dt;
          } else if (dist > 11.5) {
            posVec.x += (dx / dist) * e.def.moveSpeed * spdMult * dt;
            posVec.z += (dz / dist) * e.def.moveSpeed * spdMult * dt;
          } else {
            const strafeDir = e.id % 2 === 0 ? 1 : -1;
            posVec.x += (-dz / dist) * strafeDir * e.def.moveSpeed * 0.65 * spdMult * dt;
            posVec.z += (dx / dist) * strafeDir * e.def.moveSpeed * 0.65 * spdMult * dt;
          }
          if (e.sniperTimer <= 0) {
            e.sniperState = "lock";
            e.sniperTimer = 1.05;
            e.sniperAngle = toPlayerAngle;
            e.rig.triggerAttackKick(0.9);
            this.audio.playSniperLock();
            this.spawnDamagePop(e.x, 2.0, e.z, "瞄准锁定", "pierce");
          }
        } else if (e.sniperState === "lock") {
          if (e.sniperTimer > 0.38) {
            e.sniperAngle = toPlayerAngle;
          }
          facingAngle = e.sniperAngle;
          const muzzle = e.rig.getMuzzleWorldPos(new THREE.Vector3());
          const sdx = Math.sin(e.sniperAngle);
          const sdz = Math.cos(e.sniperAngle);
          let beamLen = 20.0;
          for (let step = 0.8; step <= 20.0; step += 0.45) {
            if (this.floor.pointHitsWall(muzzle.x + sdx * step, muzzle.z + sdz * step, 0.2)) {
              beamLen = step;
              break;
            }
          }
          e.sniperBeam?.setMode("telegraph", e.phaseTimer * 1.4);
          e.sniperBeam?.setPose(muzzle, e.sniperAngle, beamLen);

          if (e.sniperTimer <= 0) {
            e.sniperBeam?.setMode("off", 0);
            e.rig.triggerAttackKick(1.3);
            this.spawnBullet({
              fromPlayer: false,
              x: muzzle.x,
              y: muzzle.y,
              z: muzzle.z,
              vx: sdx * 36.0,
              vz: sdz * 36.0,
              damage: 22,
              element: e.def.element,
              color: "#38bdf8",
              radius: 0.19,
              pierce: 0,
              life: 1.2,
            });
            this.spawnBeam(
              muzzle,
              new THREE.Vector3(muzzle.x + sdx * beamLen, muzzle.y, muzzle.z + sdz * beamLen),
              0x67e8f9,
              0.24
            );
            this.spawnSparks(muzzle.x, muzzle.y, muzzle.z, "#38bdf8", 8);
            this.audio.playWeapon("kestrel_rifle");
            e.sniperState = "recover";
            e.sniperTimer = 1.4;
          }
        } else {
          e.sniperBeam?.setMode("off", 0);
          const strafeDir = e.id % 2 === 0 ? -1 : 1;
          posVec.x += (-dz / dist) * strafeDir * e.def.moveSpeed * 0.55 * spdMult * dt;
          posVec.z += (dx / dist) * strafeDir * e.def.moveSpeed * 0.55 * spdMult * dt;
          if (e.sniperTimer <= 0) {
            e.sniperState = "reposition";
            e.sniperTimer = 1.05;
          }
        }
      } else if (e.def.firePattern === "shogun_iaido_barrage") {
        // B2 中首领 黑钢·暗市将军
        e.phaseTimer += actDt;
        const phase2 = e.hp < e.maxHp * 0.55;
        if (phase2 && !e.bossPhase2) {
          e.bossPhase2 = true;
          this.audio.playBossPhase2();
          this.shake = Math.max(this.shake, 0.72);
          this.spawnShockRing(e.x, e.z, 9.5, 0x38bdf8, 0.52);
          this.spawnDamagePop(e.x, 3.0, e.z, "二阶段 · 霜刃解放", "chill");
          this.cb.onAlert("黑钢 · 二阶段", "极速居合斩与双倍寒冰弹幕", 2.6);
        }

        if (e.chargeState === "idle") {
          if (e.telegraphLine) e.telegraphLine.visible = false;
          const strafe = Math.sin(e.phaseTimer * 1.4);
          posVec.x +=
            ((-dz / dist) * strafe * 0.8 + (dx / dist) * (dist > 7.0 ? 0.8 : -0.2)) *
            e.def.moveSpeed *
            spdMult *
            dt;
          posVec.z +=
            ((dx / dist) * strafe * 0.8 + (dz / dist) * (dist > 7.0 ? 0.8 : -0.2)) *
            e.def.moveSpeed *
            spdMult *
            dt;

          e.fireCd -= actDt;
          if (e.fireCd <= 0) {
            e.fireCd = phase2 ? 0.88 : 1.25;
            e.rig.triggerAttackKick(1.1);
            const fanCount = phase2 ? 9 : 7;
            const spread = phase2 ? 1.15 : 0.92;
            for (let k = 0; k < fanCount; k++) {
              const frac = k / (fanCount - 1) - 0.5;
              const a = toPlayerAngle + frac * spread;
              this.spawnBullet({
                fromPlayer: false,
                x: e.x + Math.sin(a) * 0.9,
                y: 1.2,
                z: e.z + Math.cos(a) * 0.9,
                vx: Math.sin(a) * (phase2 ? 12.2 : 10.4),
                vz: Math.cos(a) * (phase2 ? 12.2 : 10.4),
                damage: 13,
                element: e.def.element,
                color: k % 2 === 0 ? "#67e8f9" : "#38bdf8",
                radius: 0.23,
                pierce: 0,
                life: 3.0,
              });
            }
          }

          if (e.phaseTimer > (phase2 ? 2.4 : 3.2)) {
            e.chargeState = "rev";
            e.phaseTimer = 0;
            e.chargeDirX = dx / dist;
            e.chargeDirZ = dz / dist;
            e.rig.triggerAttackKick(1.25);
            this.audio.playSniperLock();
            this.spawnDamagePop(e.x, 2.8, e.z, "居合蓄力！", "chill");
          }
        } else if (e.chargeState === "rev") {
          const laneAngle = Math.atan2(e.chargeDirX, e.chargeDirZ);
          facingAngle = laneAngle;
          if (e.telegraphLine) {
            e.telegraphLine.visible = true;
            e.telegraphLine.position.set(e.x, 0, e.z);
            e.telegraphLine.rotation.y = laneAngle;
            const mat = e.telegraphLine.material as THREE.MeshBasicMaterial;
            mat.opacity = 0.34 + 0.38 * Math.abs(Math.sin(e.phaseTimer * 24));
            mat.color.setHex(e.phaseTimer > 0.42 ? 0xf43f5e : 0x38bdf8);
          }
          if (e.phaseTimer > (phase2 ? 0.55 : 0.72)) {
            e.chargeState = "dash";
            e.phaseTimer = 0;
            this.audio.playDash();
          }
        } else if (e.chargeState === "dash") {
          if (e.telegraphLine) e.telegraphLine.visible = false;
          facingAngle = Math.atan2(e.chargeDirX, e.chargeDirZ);
          const dashV = (e.def.chargeSpeed || 15.5) * (phase2 ? 1.15 : 1.0) * spdMult;
          posVec.x += e.chargeDirX * dashV * dt;
          posVec.z += e.chargeDirZ * dashV * dt;
          if (Math.random() < 0.65) {
            this.spawnSparks(e.x, 1.1, e.z, "#67e8f9", 3);
          }
          const hitWall = this.floor.resolveCircle(posVec, e.def.collisionRadius);
          if (hitWall || e.phaseTimer > 0.68) {
            e.chargeState = "idle";
            e.phaseTimer = 0;
            this.shake = Math.max(this.shake, 0.48);
            this.spawnShockRing(posVec.x, posVec.z, 4.2, 0x38bdf8, 0.34);
            this.fireRadialBullets(e, phase2 ? 14 : 10, phase2 ? 10.8 : 9.2, 14);
          }
        } else {
          if (e.telegraphLine) e.telegraphLine.visible = false;
          e.chargeState = "idle";
          e.phaseTimer = 0;
        }
      } else if (e.def.firePattern === "hydra_siege_barrage") {
        // B3 中首领 赤炼·生化九头蛇
        e.phaseTimer += dt;
        const phase2 = e.hp < e.maxHp * 0.55;
        if (phase2 && !e.bossPhase2) {
          e.bossPhase2 = true;
          e.laserState = "cooldown";
          e.laserTimer = 0.8;
          this.audio.playBossPhase2();
          this.shake = Math.max(this.shake, 0.85);
          this.spawnShockRing(e.x, e.z, 10.5, 0xf97316, 0.55);
          this.spawnDamagePop(e.x, 3.1, e.z, "二阶段 · 反应堆过载", "burn");
          this.cb.onAlert("赤炼 · 核心过载", "双联热能光束与熔岩螺旋弹幕", 2.8);
        }

        const moveFactor = (e.laserState === "sweep" ? 0.2 : 1.0) * spdMult;
        const strafe = Math.sin(e.phaseTimer * 0.75);
        posVec.x +=
          ((-dz / dist) * strafe + (dx / dist) * (dist > 7.5 ? 0.65 : -0.2)) *
          e.def.moveSpeed *
          moveFactor *
          dt;
        posVec.z +=
          ((dx / dist) * strafe + (dz / dist) * (dist > 7.5 ? 0.65 : -0.2)) *
          e.def.moveSpeed *
          moveFactor *
          dt;

        if (e.laserBeams) {
          e.laserTimer -= actDt;
          if (e.laserDamageCd > 0) e.laserDamageCd -= dt;

          if (e.laserState === "cooldown") {
            e.laserBeams[0].setMode("off", 0);
            e.laserBeams[1].setMode("off", 0);
            if (e.laserTimer <= 0) {
              e.laserState = "telegraph";
              e.laserTimer = phase2 ? 0.85 : 1.05;
              e.laserBaseAngle = toPlayerAngle;
              e.laserSweepDir = Math.random() < 0.5 ? 1 : -1;
              this.audio.playLaserCharge();
              this.spawnDamagePop(e.x, 3.0, e.z, "热能锁定", "burn");
            }
          } else if (e.laserState === "telegraph") {
            const startCenter = e.laserBaseAngle - e.laserSweepDir * 0.78;
            facingAngle = startCenter;
            this.positionBossLasers(e, startCenter, "telegraph", e.phaseTimer, false);
            if (e.laserTimer <= 0) {
              e.laserState = "sweep";
              e.laserTimer = phase2 ? 1.85 : 1.65;
              this.audio.playLaserSweep();
              this.shake = Math.max(this.shake, 0.5);
            }
          } else if (e.laserState === "sweep") {
            const sweepDur = phase2 ? 1.85 : 1.65;
            const progress = 1 - Math.max(0, e.laserTimer) / sweepDur;
            const centerAngle = e.laserBaseAngle + e.laserSweepDir * (-0.78 + progress * 1.56);
            facingAngle = centerAngle;
            this.positionBossLasers(e, centerAngle, "fire", e.phaseTimer, true);
            if (e.laserTimer <= 0) {
              e.laserState = "cooldown";
              e.laserTimer = phase2 ? 2.6 : 3.8;
              e.laserBeams[0].setMode("off", 0);
              e.laserBeams[1].setMode("off", 0);
            }
          }
        }

        e.fireCd -= actDt;
        if (e.fireCd <= 0) {
          e.fireCd = e.laserState === "sweep" ? 0.95 : phase2 ? 0.52 : 0.78;
          e.rig.triggerAttackKick(0.85);
          e.spiralAngle += 0.42;
          const count = phase2 ? 14 : 10;
          for (let i = 0; i < count; i++) {
            const a = e.spiralAngle + (i / count) * Math.PI * 2;
            this.spawnBullet({
              fromPlayer: false,
              x: e.x + Math.sin(a) * 1.1,
              y: 1.3,
              z: e.z + Math.cos(a) * 1.1,
              vx: Math.sin(a) * (phase2 ? 9.6 : 8.2),
              vz: Math.cos(a) * (phase2 ? 9.6 : 8.2),
              damage: 14,
              element: e.def.element,
              color: i % 2 === 0 ? "#fb923c" : "#facc15",
              radius: 0.25,
              pierce: 0,
              life: 3.3,
            });
          }
        }
      } else if (e.def.firePattern === "six_arm_spiral_curtain") {
        // B4 最终首领 主脑·母体
        e.phaseTimer += dt;
        const phase2 = e.hp < e.maxHp * 0.55;

        if (phase2 && !e.bossPhase2) {
          e.bossPhase2 = true;
          e.laserState = "cooldown";
          e.laserTimer = 0.85;
          this.audio.playBossPhase2();
          this.shake = Math.max(this.shake, 0.9);
          this.spawnShockRing(e.x, e.z, 11.5, 0xc084fc, 0.55);
          this.spawnDamagePop(e.x, 3.3, e.z, "二阶段 · 圣光超频", "boss");
          this.cb.onAlert("母体 · 二阶段超频", "注意闪避双翼等离子激光扫射", 3.0);
          this.cb.onRadio("核心护盾已破裂！注意躲避母体的双联扫射光束！");
        }

        const moveFactor = (e.laserState === "sweep" ? 0.25 : 1.0) * spdMult;
        const strafe = Math.sin(e.phaseTimer * 0.9);
        posVec.x +=
          ((-dz / dist) * strafe + (dx / dist) * (dist > 8 ? 0.6 : -0.3)) * e.def.moveSpeed * moveFactor * dt;
        posVec.z +=
          ((dx / dist) * strafe + (dz / dist) * (dist > 8 ? 0.6 : -0.3)) * e.def.moveSpeed * moveFactor * dt;

        if (e.bossPhase2 && e.laserBeams) {
          e.laserTimer -= dt;
          if (e.laserDamageCd > 0) e.laserDamageCd -= dt;

          if (e.laserState === "cooldown") {
            e.laserBeams[0].setMode("off", 0);
            e.laserBeams[1].setMode("off", 0);
            if (e.laserTimer <= 0) {
              e.laserState = "telegraph";
              e.laserTimer = 1.05;
              e.laserBaseAngle = toPlayerAngle;
              e.laserSweepDir = Math.random() < 0.5 ? 1 : -1;
              this.audio.playLaserCharge();
              this.spawnDamagePop(e.x, 3.2, e.z, "激光锁定", "boss");
            }
          } else if (e.laserState === "telegraph") {
            const startCenter = e.laserBaseAngle - e.laserSweepDir * 0.92;
            facingAngle = startCenter;
            this.positionBossLasers(e, startCenter, "telegraph", e.phaseTimer, false);
            if (e.laserTimer <= 0) {
              e.laserState = "sweep";
              e.laserTimer = 2.15;
              this.audio.playLaserSweep();
              this.shake = Math.max(this.shake, 0.55);
            }
          } else if (e.laserState === "sweep") {
            const progress = 1 - Math.max(0, e.laserTimer) / 2.15;
            const centerAngle = e.laserBaseAngle + e.laserSweepDir * (-0.92 + progress * 1.84);
            facingAngle = centerAngle;
            this.positionBossLasers(e, centerAngle, "fire", e.phaseTimer, true);
            if (e.laserTimer <= 0) {
              e.laserState = "cooldown";
              e.laserTimer = 3.2;
              e.laserBeams[0].setMode("off", 0);
              e.laserBeams[1].setMode("off", 0);
            }
          }
        }

        e.fireCd -= actDt;
        if (e.fireCd <= 0) {
          e.fireCd = e.laserState === "sweep" ? 0.65 : phase2 ? 0.25 : 0.36;
          e.spiralAngle += phase2 ? 0.34 : 0.26;
          const arms = 6;
          for (let i = 0; i < arms; i++) {
            const a = e.spiralAngle + (i / arms) * Math.PI * 2;
            this.spawnBullet({
              fromPlayer: false,
              x: e.x + Math.sin(a) * 1.0,
              y: 1.45,
              z: e.z + Math.cos(a) * 1.0,
              vx: Math.sin(a) * (phase2 ? 10.5 : 8.5),
              vz: Math.cos(a) * (phase2 ? 10.5 : 8.5),
              damage: 14,
              element: e.def.element,
              color: i % 2 === 0 ? "#c084fc" : "#38bdf8",
              radius: 0.24,
              pierce: 0,
              life: 3.4,
            });
          }
        }
      } else {
        // Standard ranged, flame-trooper & melee enemy AI
        const preferDist =
          e.def.firePattern === "rush_lunge" || e.def.firePattern === "dash_slash_crescent"
            ? 1.6
            : e.def.firePattern === "flame_cone_sweep"
              ? 5.0
              : 6.4;
        if (dist > preferDist) {
          posVec.x += (dx / dist) * e.def.moveSpeed * spdMult * dt;
          posVec.z += (dz / dist) * e.def.moveSpeed * spdMult * dt;
        } else {
          const strafeDir = e.id % 2 === 0 ? 1 : -1;
          posVec.x += (-dz / dist) * strafeDir * e.def.moveSpeed * 0.55 * spdMult * dt;
          posVec.z += (dx / dist) * strafeDir * e.def.moveSpeed * 0.55 * spdMult * dt;
        }

        e.fireCd -= actDt;
        if (e.fireCd <= 0) {
          e.rig.triggerAttackKick(1.0);
          if (e.def.firePattern === "flame_cone_sweep") {
            if (e.flameBurstLeft <= 0) e.flameBurstLeft = 5;
            const stepIdx = 5 - e.flameBurstLeft;
            const sweepOff = -0.38 + (stepIdx / 4) * 0.76 + (Math.random() - 0.5) * 0.08;
            const muzzle = e.rig.getMuzzleWorldPos(new THREE.Vector3());
            for (const jitter of [-0.07, 0.07]) {
              const fa = toPlayerAngle + sweepOff + jitter;
              this.spawnBullet({
                fromPlayer: false,
                x: muzzle.x,
                y: Math.max(0.8, muzzle.y),
                z: muzzle.z,
                vx: Math.sin(fa) * 11.2,
                vz: Math.cos(fa) * 11.2,
                damage: 10,
                element: e.def.element,
                color: stepIdx % 2 === 0 ? "#fb923c" : "#facc15",
                radius: 0.24,
                pierce: 0,
                life: 0.92,
              });
            }
            this.spawnSparks(muzzle.x, muzzle.y, muzzle.z, "#fb923c", 3);
            e.flameBurstLeft--;
            e.fireCd = e.flameBurstLeft > 0 ? 0.11 : 1.55;
          } else if (e.def.firePattern === "fan_3_burst") {
            e.fireCd = 1.45;
            for (const off of [-0.22, 0, 0.22]) {
              this.spawnEnemyShot(e, toPlayerAngle + off, 10.5, 11);
            }
          } else if (e.def.firePattern === "ring_12_orb") {
            e.fireCd = 2.1;
            this.fireRadialBullets(e, 12, 8.2, 12);
          } else if (e.def.firePattern === "heavy_arc_salvo") {
            e.fireCd = 1.8;
            for (const off of [-0.36, -0.18, 0, 0.18, 0.36]) {
              this.spawnEnemyShot(e, toPlayerAngle + off, 9.5, 15);
            }
          } else if (e.def.firePattern === "dash_slash_crescent") {
            e.fireCd = 1.25;
            for (const off of [-0.16, 0, 0.16]) {
              this.spawnEnemyShot(e, toPlayerAngle + off, 12.0, 14);
            }
          } else {
            e.fireCd = 1.3;
            this.spawnEnemyShot(e, toPlayerAngle, 9.5, 9);
          }
        }
      }

      this.floor.resolveCircle(posVec, e.def.collisionRadius);
      e.x = posVec.x;
      e.z = posVec.z;
      const stepDx = e.x - prevX;
      const stepDz = e.z - prevZ;
      const stepDist = Math.hypot(stepDx, stepDz);
      e.rig.root.position.set(e.x, 0, e.z);
      e.rig.updateMotion(dt, {
        facingAngle,
        moving: stepDist > 0.002,
        speedRatio: Math.min(2.0, stepDist / Math.max(0.001, dt * 4.5)),
        moveX: stepDist > 0.002 ? stepDx / stepDist : 0,
        moveZ: stepDist > 0.002 ? stepDz / stepDist : 0,
        chilled: e.slowTimer > 0,
        burning: e.burnTimer > 0,
      });

      if (Math.hypot(e.x - this.playerPos.x, e.z - this.playerPos.z) < e.def.collisionRadius + this.playerDef.collisionRadius) {
        this.damagePlayer(12);
      }
    }

    if (bossRef) {
      this.elBoss.classList.remove("hidden");
      const pct = Math.max(0, Math.round((bossRef.hp / bossRef.maxHp) * 100));
      this.elBossName.textContent = bossRef.bossPhase2
        ? `${bossRef.def.name} · 二阶段`
        : bossRef.def.name;
      this.elBossPct.textContent = `${pct}%`;
      this.elBossFill.style.width = `${pct}%`;
    } else {
      this.elBoss.classList.add("hidden");
    }
  }

  private positionBossLasers(
    e: EnemyActor,
    centerAngle: number,
    mode: "telegraph" | "fire",
    pulse: number,
    checkDamage: boolean
  ): void {
    if (!e.laserBeams) return;
    const beamLen = 17.5;
    const offsets = [-0.24, 0.24];
    const rx = Math.cos(centerAngle) * 0.72;
    const rz = -Math.sin(centerAngle) * 0.72;
    const origins = [
      new THREE.Vector3(e.x - rx, 1.45, e.z - rz),
      new THREE.Vector3(e.x + rx, 1.45, e.z + rz),
    ];

    for (let i = 0; i < 2; i++) {
      const ang = centerAngle + offsets[i];
      const beam = e.laserBeams[i];
      const dx = Math.sin(ang);
      const dz = Math.cos(ang);

      let actualLen = beamLen;
      if (this.floor) {
        for (let step = 0.8; step <= beamLen; step += 0.45) {
          if (this.floor.pointHitsWall(origins[i].x + dx * step, origins[i].z + dz * step, 0.22)) {
            actualLen = step;
            break;
          }
        }
      }

      beam.setMode(mode, pulse);
      beam.setPose(origins[i], ang, actualLen);

      if (checkDamage) {
        if (Math.random() < 0.72) {
          this.spawnSparks(
            origins[i].x + dx * actualLen,
            1.1,
            origins[i].z + dz * actualLen,
            i === 0 ? "#c084fc" : "#38bdf8",
            2
          );
        }
        const px = this.playerPos.x - origins[i].x;
        const pz = this.playerPos.z - origins[i].z;
        const proj = Math.max(0, Math.min(actualLen, px * dx + pz * dz));
        const cx = origins[i].x + dx * proj;
        const cz = origins[i].z + dz * proj;
        if (Math.hypot(this.playerPos.x - cx, this.playerPos.z - cz) < 0.62 && e.laserDamageCd <= 0) {
          e.laserDamageCd = 0.42;
          this.damagePlayer(16);
        }
      }
    }
  }

  private spawnEnemyShot(e: EnemyActor, angle: number, speed: number, damage: number): void {
    const start = e.rig.getMuzzleWorldPos(new THREE.Vector3());
    this.spawnBullet({
      fromPlayer: false,
      x: start.x,
      y: Math.max(0.75, start.y),
      z: start.z,
      vx: Math.sin(angle) * speed,
      vz: Math.cos(angle) * speed,
      damage,
      element: e.def.element,
      color: e.def.projectileColor,
      radius: 0.22,
      pierce: 0,
      life: 3.2,
    });
  }

  private fireRadialBullets(e: EnemyActor, count: number, speed: number, damage: number): void {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      this.spawnBullet({
        fromPlayer: false,
        x: e.x + Math.sin(a) * 0.65,
        y: 1.0,
        z: e.z + Math.cos(a) * 0.65,
        vx: Math.sin(a) * speed,
        vz: Math.cos(a) * speed,
        damage,
        element: e.def.element,
        color: e.def.projectileColor,
        radius: 0.22,
        pierce: 0,
        life: 3.2,
      });
    }
  }

  private spawnBullet(opts: {
    fromPlayer: boolean;
    x: number;
    y: number;
    z: number;
    vx: number;
    vz: number;
    damage: number;
    element: string;
    color: string;
    radius: number;
    pierce: number;
    armorPen?: number;
    burnDps?: number;
    burnDuration?: number;
    slowPct?: number;
    slowDuration?: number;
    splashRadius?: number;
    life: number;
  }): void {
    // Dual-layer luminous bullet: bright white inner core (triggers sleek UnrealBloom) + colored additive halo
    const group = new THREE.Group();
    const core = new THREE.Mesh(
      opts.fromPlayer ? this.bulletCorePlayerGeo : this.bulletCoreEnemyGeo,
      this.bulletCoreWhiteMat
    );
    const halo = new THREE.Mesh(
      opts.fromPlayer ? this.bulletHaloPlayerGeo : this.bulletHaloEnemyGeo,
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(opts.color),
        transparent: true,
        opacity: opts.fromPlayer ? 0.82 : 0.88,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    group.add(core, halo);
    if (opts.fromPlayer) {
      group.rotation.y = Math.atan2(opts.vx, opts.vz);
      if (opts.radius >= 0.26) {
        group.scale.setScalar(1.65);
      }
    }
    group.position.set(opts.x, opts.y, opts.z);
    this.fxGroup.add(group);

    this.bullets.push({
      fromPlayer: opts.fromPlayer,
      x: opts.x,
      y: opts.y,
      z: opts.z,
      vx: opts.vx,
      vz: opts.vz,
      damage: opts.damage,
      element: opts.element,
      radius: opts.radius,
      pierce: opts.pierce,
      armorPen: opts.armorPen ?? 0,
      burnDps: opts.burnDps ?? 0,
      burnDuration: opts.burnDuration ?? 0,
      slowPct: opts.slowPct ?? 0,
      slowDuration: opts.slowDuration ?? 0,
      splashRadius: opts.splashRadius ?? 0,
      life: opts.life,
      mesh: group,
    });
  }

  private updateBullets(dt: number): void {
    if (!this.floor) return;

    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      b.life -= dt;
      b.mesh.position.set(b.x, b.y, b.z);

      let remove = b.life <= 0 || this.floor.pointHitsWall(b.x, b.z, b.radius);

      // Check solid/explosive props
      if (!remove) {
        for (const prop of this.floor.props) {
          if (!prop.alive || !prop.def.blocksBullets) continue;
          if (Math.hypot(b.x - prop.x, b.z - prop.z) < b.radius + prop.def.collisionRadius) {
            remove = true;
            if (prop.def.destructible) {
              prop.hp -= b.damage;
              this.spawnSparks(b.x, b.y, b.z, "#facc15", 5);
              if (prop.hp <= 0) {
                this.detonateBarrel(prop);
              }
            }
            break;
          }
        }
      }

      if (!remove && b.fromPlayer) {
        for (const e of [...this.enemies]) {
          if (Math.hypot(b.x - e.x, b.z - e.z) < b.radius + e.def.collisionRadius + 0.14) {
            if (b.splashRadius > 0) {
              // Plasma Mortar shell explodes on contact via detonatePlasmaMortar!
              remove = true;
              break;
            }
            let dmg = computeDamage(b.damage, b.element, e.def.element);
            const isArmored = e.def.isBoss || e.def.baseHp >= 200;
            const armorPierced = b.armorPen > 0 && isArmored;
            if (armorPierced) {
              dmg = Math.round(dmg * (1 + b.armorPen));
            }
            const isCryo = b.slowPct > 0 && b.element === "cryo";
            const popStyle = armorPierced
              ? "pierce"
              : isCryo
                ? "chill"
                : dmg > b.damage
                  ? "crit"
                  : "normal";
            this.damageEnemy(e, dmg, dmg > b.damage || armorPierced, popStyle);

            // Apply Kirino `mod_blaze_rounds` ignition DoT!
            if (b.burnDps > 0 && b.burnDuration > 0 && e.hp > 0) {
              e.burnDps = Math.max(e.burnDps, b.burnDps);
              e.burnTimer = Math.max(e.burnTimer, b.burnDuration);
            }

            // Apply Cryo chill slow (`VPR-7 Frostbite` or `Cryo Stabilizer`)!
            if (b.slowPct > 0 && b.slowDuration > 0 && e.hp > 0) {
              const newlyChilled = e.slowTimer <= 0;
              e.slowTimer = Math.max(e.slowTimer, b.slowDuration);
              e.slowFactor = Math.min(e.slowFactor, Math.max(0.28, 1 - b.slowPct));
              e.rig.flashHit(0x67e8f9);
              if (newlyChilled) {
                this.spawnDamagePop(e.x, 1.95, e.z, "冰缓", "chill");
              }
            }

            this.spawnSparks(
              b.x,
              b.y,
              b.z,
              armorPierced ? "#38bdf8" : isCryo ? "#67e8f9" : "#fde047",
              armorPierced ? 7 : 5
            );
            if (b.pierce > 0) {
              b.pierce--;
            } else {
              remove = true;
              break;
            }
          }
        }
      } else if (!remove && !b.fromPlayer) {
        if (Math.hypot(b.x - this.playerPos.x, b.z - this.playerPos.z) < b.radius + this.playerDef.collisionRadius) {
          this.damagePlayer(b.damage);
          remove = true;
        }
      }

      if (remove) {
        if (b.fromPlayer && b.splashRadius > 0) {
          this.detonatePlasmaMortar(b);
        }
        this.fxGroup.remove(b.mesh);
        this.bullets.splice(i, 1);
      }
    }
  }

  private detonatePlasmaMortar(b: Bullet): void {
    this.audio.playExplosion(true);
    this.shake = Math.max(this.shake, 0.52);
    this.spawnShockRing(b.x, b.z, b.splashRadius, 0xf97316, 0.38);
    this.spawnSparks(b.x, 0.75, b.z, "#fb923c", 22);
    for (const e of [...this.enemies]) {
      if (e.hp <= 0) continue;
      if (Math.hypot(e.x - b.x, e.z - b.z) <= b.splashRadius + e.def.collisionRadius) {
        let dmg = computeDamage(b.damage, b.element, e.def.element);
        const isArmored = e.def.isBoss || e.def.baseHp >= 200;
        if (b.armorPen > 0 && isArmored) {
          dmg = Math.round(dmg * (1 + b.armorPen));
        }
        this.damageEnemy(e, dmg, true, "burn");
        if (e.hp > 0) {
          e.burnDps = Math.max(e.burnDps, b.burnDps || 18);
          e.burnTimer = Math.max(e.burnTimer, b.burnDuration || 2.8);
          if (b.slowPct > 0 && b.slowDuration > 0) {
            e.slowTimer = Math.max(e.slowTimer, b.slowDuration);
            e.slowFactor = Math.min(e.slowFactor, Math.max(0.28, 1 - b.slowPct));
          }
        }
      }
    }
  }

  private detonateBarrel(prop: DungeonFloor["props"][number]): void {
    prop.alive = false;
    prop.mesh.visible = false;
    this.audio.playExplosion(true);
    this.shake = Math.max(this.shake, 0.78);
    this.hitstop = Math.max(this.hitstop, 0.035);
    this.spawnShockRing(prop.x, prop.z, prop.def.explosionRadiusM, 0xfb923c, 0.42);
    this.spawnSparks(prop.x, 0.8, prop.z, "#f97316", 26);
    for (const e of [...this.enemies]) {
      if (Math.hypot(e.x - prop.x, e.z - prop.z) <= prop.def.explosionRadiusM) {
        this.damageEnemy(e, prop.def.explosionDamage, true, "burn");
      }
    }
  }

  private damageEnemy(
    e: EnemyActor,
    amount: number,
    isCrit: boolean,
    popStyle: "normal" | "crit" | "burn" | "pierce" | "boss" | "chill" | "heal" = isCrit ? "crit" : "normal"
  ): void {
    if (e.hp <= 0) return;
    e.hp -= amount;
    if (popStyle !== "burn") {
      e.rig.flashHit(popStyle === "pierce" ? 0x38bdf8 : popStyle === "chill" ? 0x67e8f9 : 0xffffff);
      e.rig.triggerHurt?.(e.x - this.playerPos.x, e.z - this.playerPos.z);
    }
    this.audio.playHit(isCrit);

    const label =
      popStyle === "burn"
        ? `灼烧 ${amount}`
        : popStyle === "chill"
          ? `冰缓 ${amount}`
          : popStyle === "pierce"
            ? `${amount} 穿甲`
            : isCrit
              ? `${amount}!`
              : `${amount}`;
    this.spawnDamagePop(e.x, e.def.isBoss ? 2.8 : 1.7, e.z, label, popStyle);

    if (e.hp > 0) return;

    const idx = this.enemies.indexOf(e);
    if (idx !== -1) this.enemies.splice(idx, 1);
    this.scene.remove(e.rig.root);
    if (e.telegraphLine) this.fxGroup.remove(e.telegraphLine);
    if (e.sniperBeam) {
      this.fxGroup.remove(e.sniperBeam.group);
      e.sniperBeam.dispose();
    }
    if (e.laserBeams) {
      this.fxGroup.remove(e.laserBeams[0].group, e.laserBeams[1].group);
      e.laserBeams[0].dispose();
      e.laserBeams[1].dispose();
    }

    this.kills++;
    this.combo++;
    this.comboTimer = 4.5;
    const mult = Math.min(15, Math.max(1, this.combo));
    this.score += e.def.scoreValue * mult;
    this.playerEnergy = Math.min(this.playerMaxEnergy, this.playerEnergy + 12);

    const killHeal = this.getBuildModifiers().killHealHp;
    if (killHeal > 0 && this.playerHp < this.playerMaxHp) {
      this.playerHp = Math.min(this.playerMaxHp, this.playerHp + killHeal);
      this.spawnSparks(this.playerPos.x, 1.1, this.playerPos.z, "#34d399", 6);
      this.spawnDamagePop(this.playerPos.x, 2.0, this.playerPos.z, `+${killHeal} 生命`, "heal");
    }

    const isHeavy = e.def.baseHp >= 200;
    this.audio.playExplosion(e.def.isBoss || isHeavy);
    this.shake = Math.max(this.shake, e.def.isBoss ? 1.15 : isHeavy ? 0.55 : 0.22);
    this.spawnSparks(e.x, 0.9, e.z, e.def.projectileColor, e.def.isBoss ? 52 : isHeavy ? 24 : 12);

    if (e.def.firePattern === "flame_cone_sweep") {
      this.spawnShockRing(e.x, e.z, 3.2, 0xf97316, 0.4);
      this.spawnSparks(e.x, 1.0, e.z, "#f97316", 24);
      this.spawnDamagePop(e.x, 2.1, e.z, "燃料罐引爆！", "burn");
      for (const other of [...this.enemies]) {
        if (other.hp > 0 && Math.hypot(other.x - e.x, other.z - e.z) <= 3.2 + other.def.collisionRadius) {
          this.damageEnemy(other, 65, true, "burn");
          if (other.hp > 0) {
            other.burnDps = Math.max(other.burnDps, 18);
            other.burnTimer = Math.max(other.burnTimer, 2.5);
          }
        }
      }
    }

    if (e.def.isBoss) {
      this.hitstop = 0.085;
      this.slowmoTimer = 0.62;
      this.slowmoScale = 0.14;
      this.audio.playKillSlowmo(true);
      this.spawnShockRing(e.x, e.z, 14, 0xc084fc, 0.72);
      this.spawnShockRing(e.x, e.z, 9.5, 0x38bdf8, 0.52);
    } else if (isHeavy) {
      this.hitstop = 0.045;
      this.slowmoTimer = 0.24;
      this.slowmoScale = 0.22;
      this.audio.playKillSlowmo(false);
      this.spawnShockRing(e.x, e.z, 4.5, 0xfacc15, 0.36);
    } else if (this.combo >= 4 && this.combo % 4 === 0) {
      this.hitstop = Math.max(this.hitstop, 0.032);
    }

    const coreReward = e.def.isBoss
      ? e.def.role === "midboss"
        ? 25
        : 50
      : isHeavy
        ? 6
        : 2;
    this.meta.addDataCores(coreReward);

    const scrapDrop = e.def.isBoss ? 160 : isHeavy ? 65 : 28;
    this.spawnPickup(e.x, e.z, Math.random() < 0.22 ? "med" : "scrap", scrapDrop);

    if (e.def.isBoss) {
      this.bossAlive = false;
      this.bossDefeated = true;
      this.liftUnlocked = true;
      this.spawnDamagePop(e.x, 3.0, e.z, `+${coreReward} 数据核心`, "pierce");
      this.cb.onAlert(
        `已击破「${e.def.name}」 · +${coreReward} 核心`,
        this.floorIndex < ZONES.length
          ? `电梯已开启，前往 B${this.floorIndex + 1} 层`
          : "步入撤离电梯即可完成本次行动",
        3.6
      );
    }
  }

  private spawnDamagePop(
    wx: number,
    wy: number,
    wz: number,
    text: string,
    style: "normal" | "crit" | "burn" | "pierce" | "boss" | "chill" | "heal"
  ): void {
    if (this.elDamageLayer.childElementCount > 26) {
      this.elDamageLayer.firstElementChild?.remove();
    }
    const v = new THREE.Vector3(wx, wy, wz).project(this.camera);
    if (v.z > 1) return;
    const sx = (v.x * 0.5 + 0.5) * window.innerWidth + (Math.random() - 0.5) * 24;
    const sy = (-v.y * 0.5 + 0.5) * window.innerHeight + (Math.random() - 0.5) * 14;
    const el = document.createElement("div");
    el.className = style === "normal" ? "dmg-pop" : `dmg-pop ${style}`;
    el.textContent = text;
    el.style.left = `${sx}px`;
    el.style.top = `${sy}px`;
    this.elDamageLayer.appendChild(el);
    window.setTimeout(() => el.remove(), 680);
  }

  private damagePlayer(amount: number): void {
    if (this.invulnTimer > 0 || this.ended) return;
    this.playerHp = Math.max(0, this.playerHp - amount);
    this.invulnTimer = 0.55;
    this.portraitHurtTimer = 0.85;
    this.combo = 0;
    this.shake = Math.max(this.shake, 0.5);
    this.playerRig?.flashHit(0xf43f5e);
    this.playerRig?.triggerHurt?.(Math.sin(this.playerAimAngle), Math.cos(this.playerAimAngle));
    this.audio.playExplosion(false);
    this.spawnSparks(this.playerPos.x, 1.0, this.playerPos.z, "#f43f5e", 10);

    if (this.playerHp <= 0) {
      this.finishRun(false);
    }
  }

  private spawnPickup(x: number, z: number, kind: "scrap" | "med", value: number): void {
    const mesh = new THREE.Mesh(
      this.pickupGeo,
      new THREE.MeshBasicMaterial({ color: kind === "med" ? 0x34d399 : 0xfacc15 })
    );
    mesh.position.set(x, 0.45, z);
    this.fxGroup.add(mesh);
    this.pickups.push({ x, z, kind, value, life: 16, mesh });
  }

  private updatePickups(dt: number): void {
    const scrapMult = this.meta.getBonuses().scrapGainMult;
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      p.life -= dt;
      p.mesh.rotation.y += dt * 3.5;
      const dx = this.playerPos.x - p.x;
      const dz = this.playerPos.z - p.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 4.0) {
        p.x += (dx / Math.max(0.01, dist)) * 10.5 * dt;
        p.z += (dz / Math.max(0.01, dist)) * 10.5 * dt;
        p.mesh.position.set(p.x, 0.45, p.z);
      }
      if (dist < 0.85) {
        if (p.kind === "med") {
          this.playerHp = Math.min(this.playerMaxHp, this.playerHp + 28);
          this.spawnDamagePop(this.playerPos.x, 1.8, this.playerPos.z, "+28 生命", "heal");
        } else {
          const gained = Math.round(p.value * scrapMult);
          this.scrap += gained;
          this.score += gained * 5;
          this.spawnDamagePop(this.playerPos.x, 1.8, this.playerPos.z, `+${gained} 废料`, "crit");
        }
        this.audio.playHit(true);
        this.fxGroup.remove(p.mesh);
        this.pickups.splice(i, 1);
      } else if (p.life <= 0) {
        this.fxGroup.remove(p.mesh);
        this.pickups.splice(i, 1);
      }
    }
  }

  private spawnSparks(x: number, y: number, z: number, colorHex: string, count: number): void {
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(colorHex) });
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(this.particleGeo, mat);
      m.position.set(x, y, z);
      this.fxGroup.add(m);
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.5 + Math.random() * 6.5;
      this.particles.push({
        x,
        y,
        z,
        vx: Math.cos(ang) * spd,
        vy: 2.5 + Math.random() * 4.5,
        vz: Math.sin(ang) * spd,
        life: 0.25 + Math.random() * 0.3,
        maxLife: 0.55,
        mesh: m,
        kind: "spark",
      });
    }
  }

  /** Soft expanding anime chibi dust clouds synced to foot-plants, run bursts, stops & dash landings! */
  private spawnDustPuff(
    x: number,
    y: number,
    z: number,
    colorHex: string,
    count: number,
    scale = 0.72
  ): void {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(colorHex),
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      });
      const m = new THREE.Mesh(this.puffGeo, mat);
      const ox = (Math.random() - 0.5) * 0.26;
      const oz = (Math.random() - 0.5) * 0.26;
      m.position.set(x + ox, y, z + oz);
      const s0 = scale * (0.55 + Math.random() * 0.45);
      m.scale.setScalar(s0);
      this.fxGroup.add(m);
      const ang = Math.random() * Math.PI * 2;
      const spd = 0.5 + Math.random() * 1.1;
      const maxLife = 0.26 + Math.random() * 0.16;
      this.particles.push({
        x: x + ox,
        y,
        z: z + oz,
        vx: Math.cos(ang) * spd,
        vy: 0.55 + Math.random() * 0.65,
        vz: Math.sin(ang) * spd,
        life: maxLife,
        maxLife,
        mesh: m,
        kind: "puff",
        gravity: -1.4,
        baseScale: s0,
        growTo: s0 * 2.15,
      });
    }
  }

  /** Bouncing spinning 3D brass/plasma shell casings ejected from 清野凛's floating cyber-weapon! */
  private spawnShellCasing(
    x: number,
    y: number,
    z: number,
    aimAngle: number,
    colorHex: string
  ): void {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex),
      transparent: true,
      opacity: 0.95,
    });
    const m = new THREE.Mesh(this.casingGeo, mat);
    m.position.set(x, y, z);
    m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    this.fxGroup.add(m);
    const ejectAng = aimAngle - Math.PI * 0.58 + (Math.random() - 0.5) * 0.35;
    const spd = 2.4 + Math.random() * 1.6;
    const maxLife = 0.68 + Math.random() * 0.22;
    this.particles.push({
      x,
      y,
      z,
      vx: Math.sin(ejectAng) * spd,
      vy: 2.3 + Math.random() * 1.3,
      vz: Math.cos(ejectAng) * spd,
      life: maxLife,
      maxLife,
      mesh: m,
      kind: "casing",
      gravity: 17.5,
      bounce: 0.44,
      spinX: (Math.random() - 0.5) * 24,
      spinZ: 12 + Math.random() * 14,
    });
  }

  private spawnBeam(a: THREE.Vector3, b: THREE.Vector3, colorHex: number, dur = 0.25): void {
    const pts: THREE.Vector3[] = [];
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const p = new THREE.Vector3().lerpVectors(a, b, t);
      if (i > 0 && i < steps) {
        p.x += (Math.random() - 0.5) * 0.45;
        p.z += (Math.random() - 0.5) * 0.45;
      }
      pts.push(p);
    }
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    const mat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 1 });
    const line = new THREE.Line(geo, mat);
    this.fxGroup.add(line);
    this.beams.push({ mesh: line, life: dur, maxLife: dur });
  }

  private spawnShockRing(x: number, z: number, maxR: number, colorHex: number, dur = 0.45): void {
    const geo = new THREE.RingGeometry(0.65, 1.0, 40);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.9,
      side: THREE.DoubleSide,
    });
    const ring = new THREE.Mesh(geo, mat);
    ring.position.set(x, 0.14, z);
    ring.userData.maxR = maxR;
    this.fxGroup.add(ring);
    this.beams.push({ mesh: ring, life: dur, maxLife: dur });
  }

  private updateFx(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      const frac = Math.max(0, p.life / p.maxLife);

      if (p.kind === "puff") {
        p.vx *= Math.max(0, 1 - dt * 3.8);
        p.vz *= Math.max(0, 1 - dt * 3.8);
        p.vy += 0.65 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        p.mesh.position.set(p.x, p.y, p.z);
        const s0 = p.baseScale ?? 0.6;
        const s1 = p.growTo ?? 1.4;
        const sc = s0 + (1 - frac) * (s1 - s0);
        p.mesh.scale.set(sc, sc * 0.72, sc);
        const pmat = p.mesh.material as THREE.MeshBasicMaterial;
        pmat.opacity = frac * frac * 0.46;
      } else if (p.kind === "casing") {
        p.vy -= (p.gravity ?? 17.5) * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        if (p.y <= 0.045) {
          p.y = 0.045;
          if (Math.abs(p.vy) > 0.6) {
            p.vy = -p.vy * (p.bounce ?? 0.44);
            p.vx *= 0.68;
            p.vz *= 0.68;
            p.spinX = (p.spinX ?? 0) * 0.65;
            p.spinZ = (p.spinZ ?? 0) * 0.65;
          } else {
            p.vy = 0;
            p.vx *= 0.85;
            p.vz *= 0.85;
            p.spinX = 0;
            p.spinZ = 0;
          }
        }
        p.mesh.position.set(p.x, p.y, p.z);
        p.mesh.rotation.x += (p.spinX ?? 0) * dt;
        p.mesh.rotation.z += (p.spinZ ?? 0) * dt;
        const cmat = p.mesh.material as THREE.MeshBasicMaterial;
        cmat.opacity = Math.min(0.95, frac * 3.2);
      } else {
        p.vy -= 16 * dt;
        p.x += p.vx * dt;
        p.y = Math.max(0.08, p.y + p.vy * dt);
        p.z += p.vz * dt;
        p.mesh.position.set(p.x, p.y, p.z);
        const s = Math.max(0.05, frac);
        p.mesh.scale.setScalar(s);
      }

      if (p.life <= 0) {
        this.fxGroup.remove(p.mesh);
        if (p.kind === "puff" || p.kind === "casing") {
          (p.mesh.material as THREE.Material).dispose();
        }
        this.particles.splice(i, 1);
      }
    }

    for (let i = this.beams.length - 1; i >= 0; i--) {
      const b = this.beams[i];
      b.life -= dt;
      const frac = Math.max(0, b.life / b.maxLife);
      const mat = (b.mesh as THREE.Mesh).material as THREE.Material & { opacity?: number };
      if (typeof mat.opacity === "number") mat.opacity = frac;
      const maxR = b.mesh.userData.maxR as number | undefined;
      if (maxR) {
        b.mesh.scale.setScalar(0.3 + (1 - frac) * maxR);
      }
      if (b.life <= 0) {
        this.fxGroup.remove(b.mesh);
        this.beams.splice(i, 1);
      }
    }

    // Fade dash afterimages smoothly
    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      const af = this.afterimages[i];
      af.life -= dt;
      const frac = Math.max(0, af.life / af.maxLife);
      af.mesh.traverse((c) => {
        const mat = (c as THREE.Mesh).material as THREE.MeshBasicMaterial | undefined;
        if (mat && typeof mat.opacity === "number") {
          mat.opacity = frac * 0.52;
        }
      });
      if (af.life <= 0) {
        this.fxGroup.remove(af.mesh);
        af.mesh.traverse((c) => {
          const mat = (c as THREE.Mesh).material;
          if (mat && !Array.isArray(mat)) mat.dispose();
        });
        this.afterimages.splice(i, 1);
      }
    }
  }

  private finishRun(victory: boolean): void {
    this.ended = true;
    this.paused = false;
    this.elImplantOverlay.classList.add("hidden");
    this.elCrosshair.classList.add("hidden");
    this.audio.stopBgm();
    this.cb.onGameEnd(victory, this.score, this.kills, this.floorIndex);
  }

  private drawMinimap(): void {
    if (!this.floor) return;
    const ctx = this.minimapCtx;
    const W = this.minimapCanvas.width;
    const H = this.minimapCanvas.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#0a101b";
    ctx.fillRect(0, 0, W, H);

    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    for (const r of this.floor.rooms) {
      minX = Math.min(minX, r.x - r.w * 0.5);
      maxX = Math.max(maxX, r.x + r.w * 0.5);
      minZ = Math.min(minZ, r.z - r.d * 0.5);
      maxZ = Math.max(maxZ, r.z + r.d * 0.5);
    }
    const pad = 12;
    const scale = Math.min((W - pad * 2) / Math.max(1, maxX - minX), (H - pad * 2) / Math.max(1, maxZ - minZ));
    const ox = (W - (maxX - minX) * scale) * 0.5 - minX * scale;
    const oz = (H - (maxZ - minZ) * scale) * 0.5 - minZ * scale;
    const tx = (x: number) => ox + x * scale;
    const tz = (z: number) => oz + z * scale;

    ctx.fillStyle = "#192438";
    for (const c of this.floor.corridors) {
      ctx.fillRect(tx(c.x - c.w * 0.5), tz(c.z - c.d * 0.5), c.w * scale, c.d * scale);
    }
    for (const r of this.floor.rooms) {
      ctx.fillStyle =
        r.job === "boss"
          ? "#3b172c"
          : r.job === "uplink"
            ? "#143046"
            : r.job === "lift"
              ? "#15362c"
              : "#1d293e";
      ctx.strokeStyle = r.discovered ? "#38bdf8" : "#2a3952";
      ctx.lineWidth = 1;
      const rx = tx(r.x - r.w * 0.5);
      const rz = tz(r.z - r.d * 0.5);
      ctx.fillRect(rx, rz, r.w * scale, r.d * scale);
      ctx.strokeRect(rx, rz, r.w * scale, r.d * scale);
    }

    const pulse = (Math.sin(performance.now() * 0.007) + 1) * 0.5;
    const ux = tx(this.floor.uplinkPos.x);
    const uz = tz(this.floor.uplinkPos.z);
    const lx = tx(this.floor.liftPos.x);
    const lz = tz(this.floor.liftPos.z);

    // Pulsing radar ring around whichever objective is currently active!
    if (!this.uplinkDone) {
      ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ux, uz, 5.5 + pulse * 4.5, 0, Math.PI * 2);
      ctx.stroke();
    } else if (this.liftUnlocked) {
      ctx.strokeStyle = "rgba(52, 211, 153, 0.9)";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(lx, lz, 6.0 + pulse * 5.0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.fillStyle = this.uplinkDone ? "#34d399" : "#38bdf8";
    ctx.beginPath();
    ctx.arc(ux, uz, 3.6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = this.liftUnlocked ? "#34d399" : "#fbbf24";
    ctx.fillRect(lx - 3.5, lz - 3.5, 7, 7);

    // Crisp Chinese mini-labels so player sees Relay & B2+ Elevator at a glance!
    ctx.font = "bold 9px 'PingFang SC','Microsoft YaHei',sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = this.uplinkDone ? "#6ee7b7" : "#7dd3fc";
    ctx.fillText("中继", ux, uz - 6);
    ctx.fillStyle = this.liftUnlocked ? "#6ee7b7" : "#fde68a";
    ctx.fillText(this.floorIndex < 4 ? `B${this.floorIndex + 1}电梯` : "撤离", lx, lz - 6);

    for (const e of this.enemies) {
      ctx.fillStyle = e.def.isBoss ? "#c084fc" : "#f43f5e";
      ctx.beginPath();
      ctx.arc(tx(e.x), tz(e.z), e.def.isBoss ? 4.4 : 2.1, 0, Math.PI * 2);
      ctx.fill();
      if (e.def.isBoss) {
        ctx.fillStyle = "#e9d5ff";
        ctx.fillText("首领", tx(e.x), tz(e.z) - 6);
      }
    }

    // Player dot + tiny facing direction tick
    const px = tx(this.playerPos.x);
    const pz = tz(this.playerPos.z);
    ctx.strokeStyle = "#a855f7";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(px, pz);
    ctx.lineTo(px + Math.sin(this.playerAimAngle) * 7, pz + Math.cos(this.playerAimAngle) * 7);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(px, pz, 3.0, 0, Math.PI * 2);
    ctx.fill();
  }

  private bindImplantTerminal(): void {
    this.elBtnMedkit.addEventListener("click", () => {
      if (this.scrap < ECONOMY_RULES.medkitScrapCost || this.playerHp >= this.playerMaxHp) return;
      this.scrap -= ECONOMY_RULES.medkitScrapCost;
      this.playerHp = Math.min(this.playerMaxHp, this.playerHp + ECONOMY_RULES.medkitHpHeal);
      this.audio.playImplantInstall();
      this.syncHud();
      this.renderImplantTerminal();
    });

    this.elBtnReroll.addEventListener("click", () => {
      if (this.scrap < 25) return;
      this.scrap -= 25;
      this.rollDraftChoices();
      this.audio.playRadioBeep();
      this.syncHud();
      this.renderImplantTerminal();
    });

    this.elBtnImplantClose.addEventListener("click", () => {
      this.closeImplantShop(true);
    });
  }

  private rollDraftChoices(): void {
    const pool = [...IMPLANTS];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    this.draftChoices = pool.slice(0, 3);
  }

  private formatImplantStats(imp: ImplantDef): string[] {
    const lines: string[] = [];
    if (imp.extraPellets > 0) lines.push(`每次射击额外 +${imp.extraPellets} 枚弹丸`);
    if (imp.spreadBonusDeg > 0) lines.push(`扇面扩散 +${imp.spreadBonusDeg}°`);
    if (imp.damageMult !== 1.0) {
      const pct = Math.round((imp.damageMult - 1) * 100);
      lines.push(`武器伤害 ${pct >= 0 ? "+" : ""}${pct}%`);
    }
    if (imp.burnDps > 0) lines.push(`附加灼烧 ${imp.burnDps}/秒（持续 ${imp.burnDurationSec} 秒）`);
    if (imp.armorPen > 0) lines.push(`对精英与首领护甲穿透 +${Math.round(imp.armorPen * 100)}%`);
    if (imp.pierceCount > 0) lines.push(`弹道穿透目标 +${imp.pierceCount}`);
    if (imp.maxEnergyBonus > 0) lines.push(`能量上限 +${imp.maxEnergyBonus}，电弧命中回能`);
    if (imp.cooldownMult < 1.0) lines.push(`技能冷却缩减 -${Math.round((1 - imp.cooldownMult) * 100)}%`);
    if (imp.slowPct > 0) lines.push(`冰缓减速 -${Math.round(imp.slowPct * 100)}%（持续 ${imp.slowDurationSec} 秒）`);
    if (imp.killHealHp > 0) lines.push(`每次击破回复 +${imp.killHealHp} 生命`);
    if (imp.moveSpeedMult > 1.0) lines.push(`移动与冲刺敏捷 +${Math.round((imp.moveSpeedMult - 1) * 100)}%`);
    return lines;
  }

  private renderImplantTerminal(): void {
    this.elImplantScrap.textContent = String(this.scrap);
    if (this.draftIsFree && this.pendingFloorAdvance !== null) {
      this.elImplantEyebrow.textContent = `B${this.floorIndex} 层通关奖励`;
      this.elImplantTitle.textContent = `免费任选 1 枚芯片前往 B${this.pendingFloorAdvance} 层`;
      this.elImplantSubtitle.textContent = "选择后自动恢复 40 点生命并进入下一扇区";
      this.elBtnImplantClose.textContent = `跳过并前往 B${this.pendingFloorAdvance} 层`;
    } else {
      this.elImplantEyebrow.textContent = "武装改装";
      this.elImplantTitle.textContent = "战术芯片终端";
      this.elImplantSubtitle.textContent = "消耗废料安装可叠加芯片，效果对全部 6 把武器生效";
      this.elBtnImplantClose.textContent = "继续战斗";
    }

    this.elBtnMedkit.textContent = `医疗包 +${ECONOMY_RULES.medkitHpHeal} 生命（${ECONOMY_RULES.medkitScrapCost} 废料）`;
    this.elBtnMedkit.disabled =
      this.scrap < ECONOMY_RULES.medkitScrapCost || this.playerHp >= this.playerMaxHp;
    this.elBtnReroll.disabled = this.scrap < 25;

    this.elImplantCards.innerHTML = "";
    for (const imp of this.draftChoices) {
      const stacks = this.installedImplants.get(imp.id) ?? 0;
      const canAfford = this.draftIsFree || this.scrap >= imp.scrapCost;
      const card = document.createElement("button");
      card.className = `implant-card el-${imp.element}`;
      card.disabled = !canAfford;
      const statsHtml = this.formatImplantStats(imp)
        .map((s) => `<li>${s}</li>`)
        .join("");
      const slotZh = imp.slot === "weapon_mod" ? "武器模组" : "战术芯片";
      const elZh = ELEMENT_LABELS_ZH[imp.element] ?? imp.element;
      card.innerHTML = `
        <div>
          <div class="implant-card-top">
            <span class="implant-slot-tag">${slotZh} · ${elZh}</span>
            <span class="implant-stack-tag">${stacks > 0 ? `已装 ×${stacks}` : "未装备"}</span>
          </div>
          <div class="implant-card-hero">
            <img src="${imp.iconPath}" alt="${imp.name}" />
          </div>
          <div class="implant-name">${imp.name}</div>
          <ul class="implant-stats">${statsHtml}</ul>
        </div>
        <div class="implant-cost ${this.draftIsFree ? "free" : "paid"}">
          <span>${this.draftIsFree ? "免费领取" : `${imp.scrapCost} 废料`}</span>
          <span>${canAfford ? "安装 →" : "废料不足"}</span>
        </div>
      `;
      card.addEventListener("click", () => {
        if (!this.installImplant(imp.id, this.draftIsFree)) return;
        if (this.draftIsFree) {
          this.closeImplantShop(true);
        } else {
          this.renderImplantTerminal();
        }
      });
      this.elImplantCards.appendChild(card);
    }
  }

  private syncImplantHud(): void {
    this.elImplantsHud.innerHTML = "";
    for (const imp of IMPLANTS) {
      const stacks = this.installedImplants.get(imp.id) ?? 0;
      if (stacks <= 0) continue;
      const chip = document.createElement("span");
      chip.className = `implant-chip el-${imp.element}`;
      const shortName = imp.name.slice(0, 4);
      chip.innerHTML = `<img src="${imp.iconPath}" alt="${shortName}" /><span>${shortName} ×${stacks}</span>`;
      this.elImplantsHud.appendChild(chip);
    }
  }

  private buildStaticHudSlots(): void {
    const skillsRow = document.getElementById("skills-row")!;
    skillsRow.innerHTML = "";
    this.elSkillSlots = SKILLS.map((sk, idx) => {
      const div = document.createElement("div");
      div.className = "skill-slot ready";
      const keyLabel = sk.hotkey === "SPACE" ? "空格" : sk.hotkey;
      div.innerHTML = `
        <img src="${sk.iconPath}" alt="${sk.name}" />
        <span class="skill-key">${keyLabel}</span>
        <span class="skill-label">${sk.name}</span>
        <div class="skill-cd hidden"></div>
      `;
      div.addEventListener("click", () => this.castSkill(idx));
      skillsRow.appendChild(div);
      return div;
    });

    const wIconStack = document.getElementById("hud-weapon-icons")!;
    wIconStack.innerHTML = "";
    this.elWeaponIcons = WEAPONS.map((w, idx) => {
      const img = document.createElement("img");
      img.className = idx === 0 ? "weapon-icon" : "weapon-icon hidden";
      img.src = w.iconPath;
      img.alt = w.name;
      wIconStack.appendChild(img);
      return img;
    });

    const wSlots = document.getElementById("weapon-slots")!;
    wSlots.innerHTML = "";
    const shortWeaponNames: Record<string, string> = {
      hornet_smg: "大黄蜂",
      kestrel_rifle: "隼式",
      breaker_shotgun: "破阵",
      lance_railgun: "长枪",
      cryo_smg: "霜牙",
      nova_launcher: "地狱火",
    };
    this.elWeaponSlots = WEAPONS.map((w, idx) => {
      const btn = document.createElement("button");
      btn.className = idx === 0 ? "weapon-slot active" : "weapon-slot";
      btn.textContent = `${w.slot} ${shortWeaponNames[w.id] ?? w.name.slice(0, 3)}`;
      btn.addEventListener("click", () => this.selectWeapon(idx));
      wSlots.appendChild(btn);
      return btn;
    });
  }

  public selectWeapon(idx: number): void {
    if (idx < 0 || idx >= WEAPONS.length || idx === this.weaponIdx) return;
    this.weaponIdx = idx;
    this.reloadTimer = 0;
    this.playerRig?.setWeapon?.(this.currentWeapon().id);
    this.audio.playWeaponSwap();
    this.syncWeaponHud();
  }

  private syncWeaponHud(): void {
    const w = this.currentWeapon();
    this.elWeaponIcons.forEach((img, i) => img.classList.toggle("hidden", i !== this.weaponIdx));
    this.elWeaponMode.textContent = w.fireMode;
    this.elWeaponName.textContent = w.name;
    this.elAmmo.textContent = String(this.ammo[this.weaponIdx] ?? w.magSize);
    this.elAmmoMax.textContent = `/ ${w.magSize}`;
    this.elReloading.classList.toggle("hidden", this.reloadTimer <= 0);
    this.elWeaponSlots.forEach((el, i) => el.classList.toggle("active", i === this.weaponIdx));
  }

  private bindMetaLab(): void {
    this.elBtnMetaClose.addEventListener("click", () => {
      this.closeMetaLab();
    });
  }

  private formatMetaUpgradeDesc(u: MetaUpgradeDef, rank: number): string {
    const parts: string[] = [];
    if (u.bonusMaxHp > 0) parts.push(`每级生命上限 +${u.bonusMaxHp}（当前 +${u.bonusMaxHp * rank}）`);
    if (u.bonusDamagePct > 0)
      parts.push(`每级基础伤害 +${Math.round(u.bonusDamagePct * 100)}%（当前 +${Math.round(u.bonusDamagePct * rank * 100)}%）`);
    if (u.dashCdReductionPct > 0)
      parts.push(`冲刺冷却 -${Math.round(u.dashCdReductionPct * 100)}%/级 · 无敌帧 +${Math.round(u.dashIframesBonus * 1000)}ms`);
    if (u.bonusStartScrap > 0)
      parts.push(`初始废料 +${u.bonusStartScrap}/级 · 废料获取 +${Math.round(u.bonusScrapPct * 100)}%/级`);
    return parts.join(" · ");
  }

  private renderMetaLab(): void {
    const cores = this.meta.getDataCores();
    this.elMetaCoresVal.textContent = String(cores);
    this.elCores.textContent = String(cores);

    this.elMetaUpgradeCards.innerHTML = "";
    for (const u of META_UPGRADES) {
      const rank = this.meta.getRank(u.id);
      const maxed = rank >= u.maxRank;
      const cost = this.meta.getUpgradeCost(u);
      const canAfford = !maxed && cores >= cost;
      const card = document.createElement("button");
      card.className = "meta-card";
      card.style.borderTopColor = u.accentHex;
      card.disabled = maxed || !canAfford;

      const pips = Array.from({ length: u.maxRank }, (_, i) =>
        `<span class="meta-pip ${i < rank ? "filled" : ""}" ${i < rank ? `style="background:${u.accentHex}"` : ""}></span>`
      ).join("");

      card.innerHTML = `
        <div>
          <div class="meta-card-head">
            <img class="meta-card-icon" src="${u.iconPath}" alt="${u.name}" />
            <div>
              <div class="meta-card-name">${u.name}</div>
              <div class="meta-rank-pips">${pips}</div>
            </div>
          </div>
          <div class="meta-card-desc">${this.formatMetaUpgradeDesc(u, rank)}</div>
        </div>
        <div class="meta-card-cost ${maxed ? "maxed" : ""}">
          <span>${maxed ? "已满级" : `${cost} 核心`}</span>
          <span>${maxed ? `Lv.${rank}/${u.maxRank}` : canAfford ? "强化 →" : "核心不足"}</span>
        </div>
      `;

      card.addEventListener("click", () => {
        if (!this.meta.buyUpgrade(u.id)) return;
        if (this.running && !this.ended && u.bonusMaxHp > 0) {
          this.playerMaxHp += u.bonusMaxHp;
          this.playerHp = Math.min(this.playerMaxHp, this.playerHp + u.bonusMaxHp);
        }
        this.audio.playImplantInstall();
        this.renderMetaLab();
        if (this.running) this.syncHud();
      });
      this.elMetaUpgradeCards.appendChild(card);
    }

    const activeSkin = this.meta.getEquippedSkin();
    this.elMetaSkinCards.innerHTML = "";
    for (const sk of SKINS) {
      const unlocked = this.meta.isSkinUnlocked(sk.id);
      const equipped = activeSkin.id === sk.id;
      const canUnlock = !unlocked && cores >= sk.coreCost;
      const card = document.createElement("button");
      card.className = `skin-card ${equipped ? "equipped" : ""}`;
      card.disabled = !unlocked && !canUnlock;

      const swatches = [sk.outfitHex, sk.hairHex, sk.tipHex, sk.accentHex]
        .map((hex) => `<span class="skin-swatch" style="background:${hex}"></span>`)
        .join("");

      card.innerHTML = `
        <img class="skin-portrait" src="${sk.portraitPath}" alt="${sk.name}" style="border-color:${sk.auraHex}" />
        <div class="skin-body">
          <div class="skin-name">${sk.name}</div>
          <div class="skin-swatches">${swatches}</div>
          <div class="skin-tagline">${sk.tagline}</div>
          <div class="skin-status ${equipped ? "equipped" : ""}">
            ${equipped ? "● 已穿戴" : unlocked ? "点击穿戴" : `解锁 · ${sk.coreCost} 核心`}
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        const res = this.meta.unlockOrEquipSkin(sk.id);
        if (!res.ok) return;
        this.audio.playImplantInstall();
        this.applyActiveSkin();
        this.renderMetaLab();
        if (this.running && !this.ended) {
          this.cb.onAlert(`已切换外观「${sk.name}」`, "外观与头像已实时生效", 2.0);
        }
      });
      this.elMetaSkinCards.appendChild(card);
    }
  }

  private syncHud(): void {
    this.elScore.textContent = String(this.score).padStart(6, "0");
    this.elScrap.textContent = String(this.scrap);
    this.elCores.textContent = String(this.meta.getDataCores());
    if (this.combo >= 2) {
      this.elCombo.classList.remove("hidden");
      this.elComboMult.textContent = `×${Math.min(15, this.combo)}`;
    } else {
      this.elCombo.classList.add("hidden");
    }

    this.elHpFill.style.width = `${Math.max(0, (this.playerHp / this.playerMaxHp) * 100)}%`;
    this.elHpVal.textContent = String(Math.ceil(this.playerHp));
    this.elEnFill.style.width = `${Math.max(0, (this.playerEnergy / this.playerMaxEnergy) * 100)}%`;
    this.elEnVal.textContent = String(Math.floor(this.playerEnergy));

    const isDashing = this.dashTimer > 0;
    const dashReady = this.dashCooldown <= 0;
    this.elDashPill.classList.toggle("dashing", isDashing);
    this.elDashPill.classList.toggle("ready", !isDashing && dashReady);
    this.elDashStatus.textContent = isDashing
      ? "相位闪避中"
      : dashReady
        ? "冲刺就绪"
        : `冷却 ${this.dashCooldown.toFixed(1)}s`;

    const isOverdrive = this.portraitOverdriveTimer > 0;
    const isLowHp = this.playerHp / this.playerMaxHp <= 0.45;
    const isHurt = !isOverdrive && (this.portraitHurtTimer > 0 || isLowHp);
    const activeSkin = this.meta.getEquippedSkin();
    const showNormal = !isOverdrive && !isHurt;
    this.elPortraitBase.classList.toggle("hidden", !showNormal || activeSkin.id !== "skin_unit07_classic");
    this.elPortraitValkyrie.classList.toggle("hidden", !showNormal || activeSkin.id !== "skin_cryo_valkyrie");
    this.elPortraitPhantom.classList.toggle("hidden", !showNormal || activeSkin.id !== "skin_crimson_phantom");
    this.elPortraitHurt.classList.toggle("hidden", !isHurt);
    this.elPortraitOverdrive.classList.toggle("hidden", !isOverdrive);
    this.elPortraitFrame.classList.toggle("state-overdrive", isOverdrive);
    this.elPortraitFrame.classList.toggle("state-hurt", isHurt);
    this.elPortraitFrame.style.borderColor = showNormal ? activeSkin.auraHex : "";
    this.elPortraitTag.textContent = isOverdrive
      ? "超频模式"
      : isHurt
        ? isLowHp
          ? "生命危机"
          : "受击"
        : activeSkin.id === "skin_cryo_valkyrie"
          ? "冰霜女武神"
          : activeSkin.id === "skin_crimson_phantom"
            ? "幻影零号"
            : "清野凛";

    this.elSkillSlots.forEach((slot, i) => {
      const cd = this.skillCooldowns[i] ?? 0;
      const cdEl = slot.querySelector(".skill-cd") as HTMLElement;
      const ready = cd <= 0 && this.playerEnergy >= (SKILLS[i]?.energyCost ?? 0);
      slot.classList.toggle("ready", ready);
      if (cd > 0) {
        cdEl.classList.remove("hidden");
        cdEl.textContent = cd.toFixed(1);
      } else {
        cdEl.classList.add("hidden");
      }
    });
  }

  private bindInput(): void {
    window.addEventListener("resize", () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      if (this.composer) {
        this.composer.setSize(window.innerWidth, window.innerHeight);
      }
      if (this.bloomPass) {
        this.bloomPass.setSize(window.innerWidth, window.innerHeight);
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.code === "KeyL") {
        e.preventDefault();
        this.toggleMetaLab();
        return;
      }
      if (e.code === "Tab" && this.running && !this.ended) {
        e.preventDefault();
        this.toggleImplantShop();
        return;
      }
      if (e.code === "Escape") {
        if (this.metaLabOpen) {
          this.closeMetaLab();
          return;
        }
        if (this.paused) {
          this.closeImplantShop(false);
          return;
        }
      }
      if (this.paused || this.metaLabOpen) return;
      this.keys.add(e.code);
      if (!this.running || this.ended) return;
      if (e.code === "Digit1") this.selectWeapon(0);
      if (e.code === "Digit2") this.selectWeapon(1);
      if (e.code === "Digit3") this.selectWeapon(2);
      if (e.code === "Digit4") this.selectWeapon(3);
      if (e.code === "Digit5") this.selectWeapon(4);
      if (e.code === "Digit6") this.selectWeapon(5);
      if (e.code === "ShiftLeft" || e.code === "ShiftRight") {
        e.preventDefault();
        this.triggerDash();
      }
      if (e.code === "KeyR") this.startReload();
      if (e.code === "KeyQ") this.castSkill(0);
      if (e.code === "KeyE") this.castSkill(1);
      if (e.code === "Space") {
        e.preventDefault();
        this.castSkill(2);
      }
    });

    window.addEventListener("keyup", (e) => this.keys.delete(e.code));

    // Bind mousemove globally on window so aiming NEVER stalls over HUD edges!
    window.addEventListener("mousemove", (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseNdc.x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      this.mouseNdc.y = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;
      this.lastMouseMoveMs = performance.now();
      this.elCrosshair.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    });

    this.canvas.addEventListener("mousedown", (e) => {
      if (e.button === 0 && !this.paused && !this.metaLabOpen) {
        this.mouseDown = true;
        this.lastMouseMoveMs = performance.now();
      }
    });
    window.addEventListener("mouseup", (e) => {
      if (e.button === 0) this.mouseDown = false;
    });
  }
}
