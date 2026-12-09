/**
 * Kirino Go 单一事实源（KIRINO_DB）强类型访问层
 */

import { KIRINO_DB, getAsset, getAssetUrl, getElementMultiplier } from "../kirino/kirino.db";
import type { KirinoEntity, KirinoSpritesheet, KirinoStoryNode } from "../kirino/kirino.types";

export interface WeaponDef {
  id: string;
  name: string;
  slot: number;
  element: string;
  fireMode: string;
  damage: number;
  fireRate: number;
  pellets: number;
  spreadDeg: number;
  magSize: number;
  reloadSec: number;
  projectileSpeed: number;
  projectileColor: string;
  slowPct: number;
  splashRadiusM: number;
  iconPath: string;
}

export interface SkillDef {
  id: string;
  name: string;
  hotkey: string;
  element: string;
  cooldownSec: number;
  energyCost: number;
  damage: number;
  radiusM: number;
  chainTargets: number;
  stunSec: number;
  duckAudioSec: number;
  iconPath: string;
}

export interface UnitDef {
  id: string;
  name: string;
  role: string;
  floorTier: number;
  isBoss: boolean;
  element: string;
  baseHp: number;
  baseEnergy: number;
  moveSpeed: number;
  chargeSpeed: number;
  firePattern: string;
  projectileColor: string;
  scoreValue: number;
  collisionRadius: number;
  assetId: string;
  spriteAssetId: string;
  spritePath: string;
  portraitPath: string;
  portraitHurtPath: string;
  portraitOverdrivePath: string;
}

export interface ZoneDef {
  id: string;
  name: string;
  floorIndex: number;
  ambientHex: string;
  accentHex: string;
  fogHex: string;
  bgmBpm: number;
  conceptPath: string;
  floorAPath: string;
  floorBPath: string;
  wallAPath: string;
  wallBPath: string;
  signPath: string;
}

export interface PropDef {
  id: string;
  name: string;
  destructible: boolean;
  blocksBullets: boolean;
  hp: number;
  explosionDamage: number;
  explosionRadiusM: number;
  uplinkRadiusM: number;
  collisionRadius: number;
  assetId: string;
}

export interface ImplantDef {
  id: string;
  name: string;
  slot: string;
  element: string;
  scrapCost: number;
  damageMult: number;
  extraPellets: number;
  spreadBonusDeg: number;
  burnDps: number;
  burnDurationSec: number;
  armorPen: number;
  pierceCount: number;
  maxEnergyBonus: number;
  cooldownMult: number;
  slowPct: number;
  slowDurationSec: number;
  killHealHp: number;
  moveSpeedMult: number;
  iconPath: string;
}

export interface MetaUpgradeDef {
  id: string;
  name: string;
  category: string;
  accentHex: string;
  maxRank: number;
  baseCoreCost: number;
  costStep: number;
  bonusMaxHp: number;
  bonusDamagePct: number;
  dashCdReductionPct: number;
  dashIframesBonus: number;
  bonusStartScrap: number;
  bonusScrapPct: number;
  iconPath: string;
}

export interface SkinDef {
  id: string;
  name: string;
  tagline: string;
  coreCost: number;
  outfitHex: string;
  hairHex: string;
  tipHex: string;
  accentHex: string;
  gunHex: string;
  auraHex: string;
  portraitPath: string;
  spriteAssetId: string;
  spritePath: string;
}

export function resolveAssetUrl(assetId: string): string {
  return getAssetUrl(assetId) ?? "";
}

export function resolveAssetSpritesheet(assetId: string): KirinoSpritesheet | undefined {
  return getAsset(assetId)?.spritesheet;
}

function num(e: KirinoEntity, key: string, fallback = 0): number {
  const v = e.fields[key];
  return typeof v === "number" ? v : fallback;
}

function str(e: KirinoEntity, key: string, fallback = ""): string {
  const v = e.fields[key];
  return typeof v === "string" ? v : fallback;
}

function bool(e: KirinoEntity, key: string, fallback = false): boolean {
  const v = e.fields[key];
  return typeof v === "boolean" ? v : fallback;
}

export const ELEMENT_LABELS_ZH: Record<string, string> = {
  kinetic: "动能",
  arc: "电弧",
  blaze: "灼热",
  cryo: "极寒",
};

export const WEAPONS: WeaponDef[] = KIRINO_DB.entities
  .filter((e) => e.kind === "weapon")
  .map((e) => ({
    id: e.id,
    name: e.displayName,
    slot: num(e, "slot", 1),
    element: str(e, "element", "kinetic"),
    fireMode: str(e, "fire_mode", "高速连射"),
    damage: num(e, "damage", 15),
    fireRate: num(e, "fire_rate", 4),
    pellets: Math.max(1, Math.round(num(e, "pellets", 1))),
    spreadDeg: num(e, "spread_deg", 4),
    magSize: Math.max(1, Math.round(num(e, "mag_size", 20))),
    reloadSec: num(e, "reload_sec", 1.4),
    projectileSpeed: num(e, "projectile_speed", 28),
    projectileColor: str(e, "projectile_color", "#fde047"),
    slowPct: num(e, "slow_pct", 0),
    splashRadiusM: num(e, "splash_radius_m", 0),
    iconPath: resolveAssetUrl(str(e, "icon_asset_id")),
  }))
  .sort((a, b) => a.slot - b.slot);

export const SKILLS: SkillDef[] = KIRINO_DB.entities
  .filter((e) => e.kind === "skill")
  .map((e) => ({
    id: e.id,
    name: e.displayName,
    hotkey: str(e, "hotkey", "Q"),
    element: str(e, "element", "arc"),
    cooldownSec: num(e, "cooldown_sec", 6),
    energyCost: num(e, "energy_cost", 25),
    damage: num(e, "damage", 80),
    radiusM: num(e, "radius_m", 6),
    chainTargets: Math.round(num(e, "chain_targets", 0)),
    stunSec: num(e, "stun_sec", 0),
    duckAudioSec: num(e, "duck_audio_sec", 0.45),
    iconPath: resolveAssetUrl(str(e, "icon_asset_id")),
  }));

export const IMPLANTS: ImplantDef[] = KIRINO_DB.entities
  .filter((e) => e.kind === "implant")
  .map((e) => ({
    id: e.id,
    name: e.displayName,
    slot: str(e, "slot", "weapon_mod"),
    element: str(e, "element", "kinetic"),
    scrapCost: Math.round(num(e, "scrap_cost", 100)),
    damageMult: num(e, "damage_mult", 1.0),
    extraPellets: Math.round(num(e, "extra_pellets", 0)),
    spreadBonusDeg: num(e, "spread_bonus_deg", 0),
    burnDps: num(e, "burn_dps", 0),
    burnDurationSec: num(e, "burn_duration_sec", 0),
    armorPen: num(e, "armor_pen", 0),
    pierceCount: Math.round(num(e, "pierce_count", 0)),
    maxEnergyBonus: Math.round(num(e, "max_energy_bonus", 0)),
    cooldownMult: num(e, "cooldown_mult", 1.0),
    slowPct: num(e, "slow_pct", 0),
    slowDurationSec: num(e, "slow_duration_sec", 0),
    killHealHp: Math.round(num(e, "kill_heal_hp", 0)),
    moveSpeedMult: num(e, "move_speed_mult", 1.0),
    iconPath: resolveAssetUrl(str(e, "icon_asset_id")),
  }));

export const META_UPGRADES: MetaUpgradeDef[] = KIRINO_DB.entities
  .filter((e) => e.kind === "meta_upgrade")
  .map((e) => ({
    id: e.id,
    name: e.displayName,
    category: str(e, "category", "core"),
    accentHex: str(e, "accent_hex", "#34d399"),
    maxRank: Math.max(1, Math.round(num(e, "max_rank", 4))),
    baseCoreCost: Math.round(num(e, "base_core_cost", 25)),
    costStep: Math.round(num(e, "cost_step", 20)),
    bonusMaxHp: Math.round(num(e, "bonus_max_hp", 0)),
    bonusDamagePct: num(e, "bonus_damage_pct", 0),
    dashCdReductionPct: num(e, "dash_cd_reduction_pct", 0),
    dashIframesBonus: num(e, "dash_iframes_bonus", 0),
    bonusStartScrap: Math.round(num(e, "bonus_start_scrap", 0)),
    bonusScrapPct: num(e, "bonus_scrap_pct", 0),
    iconPath: resolveAssetUrl(str(e, "icon_asset_id")),
  }));

export const SKINS: SkinDef[] = KIRINO_DB.entities
  .filter((e) => e.kind === "skin")
  .map((e) => {
    const spriteAssetId = str(e, "sprite_asset_id", "sprite_hero_rin_classic");
    return {
      id: e.id,
      name: e.displayName,
      tagline: str(e, "tagline", ""),
      coreCost: Math.round(num(e, "core_cost", 0)),
      outfitHex: str(e, "outfit_hex", "#201e29"),
      hairHex: str(e, "hair_hex", "#efedf5"),
      tipHex: str(e, "tip_hex", "#b688f8"),
      accentHex: str(e, "accent_hex", "#7c3aed"),
      gunHex: str(e, "gun_hex", "#39424f"),
      auraHex: str(e, "aura_hex", "#a855f7"),
      portraitPath: resolveAssetUrl(str(e, "portrait_asset_id")),
      spriteAssetId,
      spritePath: resolveAssetUrl(spriteAssetId),
    };
  });

const medkitMech = KIRINO_DB.mechanics.find((m) => m.id === "implant_scrap_medkit");
const siphonMech = KIRINO_DB.mechanics.find((m) => m.id === "implant_arc_siphon");

export const ECONOMY_RULES = {
  medkitScrapCost: Math.round(medkitMech?.consumes?.scrap ?? 80),
  medkitHpHeal: Math.round(medkitMech?.producesResources?.hp ?? 45),
  arcSiphonEnergy: Math.round(siphonMech?.producesResources?.energy ?? 10),
};

export const UNITS: Map<string, UnitDef> = new Map(
  KIRINO_DB.entities
    .filter((e) => e.kind === "unit")
    .map((e) => {
      const spriteAssetId = str(e, "sprite_asset_id");
      return [
        e.id,
        {
          id: e.id,
          name: e.displayName,
          role: str(e, "role", "enemy"),
          floorTier: num(e, "floor_tier", 1),
          isBoss: num(e, "is_boss", 0) > 0,
          element: str(e, "element", "kinetic"),
          baseHp: num(e, "base_hp", 80),
          baseEnergy: num(e, "base_energy", 100),
          moveSpeed: num(e, "move_speed", 3.5),
          chargeSpeed: num(e, "charge_speed", 12),
          firePattern: str(e, "fire_pattern", "fan_3_burst"),
          projectileColor: str(e, "projectile_color", "#fde047"),
          scoreValue: num(e, "score_value", 150),
          collisionRadius: num(e, "collision_radius", 0.45),
          assetId: str(e, "asset_id"),
          spriteAssetId,
          spritePath: resolveAssetUrl(spriteAssetId),
          portraitPath: resolveAssetUrl(str(e, "portrait_asset_id")),
          portraitHurtPath: resolveAssetUrl(str(e, "portrait_hurt_asset_id")),
          portraitOverdrivePath: resolveAssetUrl(str(e, "portrait_overdrive_asset_id")),
        },
      ];
    })
);

export const ZONES: ZoneDef[] = KIRINO_DB.entities
  .filter((e) => e.kind === "zone")
  .map((e) => ({
    id: e.id,
    name: e.displayName,
    floorIndex: num(e, "floor_index", 1),
    ambientHex: str(e, "ambient_hex", "#2a3b48"),
    accentHex: str(e, "accent_hex", "#7dd3fc"),
    fogHex: str(e, "fog_hex", "#121a24"),
    bgmBpm: num(e, "bgm_bpm", 112),
    conceptPath: resolveAssetUrl(str(e, "concept_asset_id")),
    floorAPath: resolveAssetUrl(str(e, "floor_a_asset_id")),
    floorBPath: resolveAssetUrl(str(e, "floor_b_asset_id")),
    wallAPath: resolveAssetUrl(str(e, "wall_a_asset_id")),
    wallBPath: resolveAssetUrl(str(e, "wall_b_asset_id")),
    signPath: resolveAssetUrl(str(e, "sign_asset_id")),
  }))
  .sort((a, b) => a.floorIndex - b.floorIndex);

export const PROPS: Map<string, PropDef> = new Map(
  KIRINO_DB.entities
    .filter((e) => e.kind === "prop")
    .map((e) => [
      e.id,
      {
        id: e.id,
        name: e.displayName,
        destructible: bool(e, "destructible", false),
        blocksBullets: bool(e, "blocks_bullets", true),
        hp: num(e, "hp", 50),
        explosionDamage: num(e, "explosion_damage", 140),
        explosionRadiusM: num(e, "explosion_radius_m", 3.6),
        uplinkRadiusM: num(e, "uplink_radius_m", 4.6),
        collisionRadius: num(e, "collision_radius", 0.55),
        assetId: str(e, "asset_id"),
      },
    ])
);

export function getStoryLine(nodeId: string): string {
  const node = (KIRINO_DB.storyNodes as readonly KirinoStoryNode[]).find((n) => n.id === nodeId);
  return node?.dialogue[0]?.text ?? "";
}

export function computeDamage(baseDamage: number, attackerEl: string, defenderEl: string): number {
  return Math.round(baseDamage * getElementMultiplier(attackerEl, defenderEl));
}

export function all3dPropAssetIds(): string[] {
  return KIRINO_DB.assets
    .filter((a) => a.assetKind === "3d" && a.category === "prop" && a.runtimeSync && a.status !== "archived")
    .map((a) => a.id);
}

export function allSpriteAssetIds(): string[] {
  return KIRINO_DB.assets
    .filter((a) => a.assetKind === "2d" && a.category === "sprite" && a.runtimeSync && a.status !== "archived")
    .map((a) => a.id);
}
