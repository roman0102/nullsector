/**
 * NULLSECTOR v0.4 — Persistent Core Lab Meta-Progression & Seinorin Tactical Skins Store
 * Persists Data Cores, permanent upgrade ranks, unlocked skins, and equipped skin in localStorage.
 * Every upgrade curve & skin palette reads strictly from Kirino Go (`META_UPGRADES`, `SKINS`).
 */

import { META_UPGRADES, SKINS, type MetaUpgradeDef, type SkinDef } from "./data";

const STORAGE_KEY = "nullsector_meta_v04";

export interface MetaSaveState {
  dataCores: number;
  ranks: Record<string, number>;
  unlockedSkins: string[];
  equippedSkinId: string;
}

export interface MetaBonuses {
  bonusMaxHp: number;
  bonusDamageMult: number;
  dashCdMult: number;
  dashIframesBonus: number;
  bonusStartScrap: number;
  scrapGainMult: number;
}

function defaultState(): MetaSaveState {
  return {
    dataCores: 60, // Tactical Starter Grant so players can test Core Lab upgrades or unlock a skin right away!
    ranks: {},
    unlockedSkins: ["skin_unit07_classic"],
    equippedSkinId: "skin_unit07_classic",
  };
}

export class MetaProgressionStore {
  private state: MetaSaveState;

  constructor() {
    this.state = this.load();
  }

  private load(): MetaSaveState {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw) as Partial<MetaSaveState>;
      const base = defaultState();
      return {
        dataCores: typeof parsed.dataCores === "number" && Number.isFinite(parsed.dataCores) ? Math.max(0, Math.round(parsed.dataCores)) : base.dataCores,
        ranks: parsed.ranks && typeof parsed.ranks === "object" ? { ...parsed.ranks } : {},
        unlockedSkins: Array.isArray(parsed.unlockedSkins)
          ? Array.from(new Set(["skin_unit07_classic", ...parsed.unlockedSkins]))
          : base.unlockedSkins,
        equippedSkinId:
          typeof parsed.equippedSkinId === "string" && SKINS.some((s) => s.id === parsed.equippedSkinId)
            ? parsed.equippedSkinId
            : base.equippedSkinId,
      };
    } catch {
      return defaultState();
    }
  }

  private save(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors in sandboxed iframes
    }
  }

  public getDataCores(): number {
    return this.state.dataCores;
  }

  public addDataCores(amount: number): void {
    if (amount <= 0) return;
    this.state.dataCores += Math.round(amount);
    this.save();
  }

  public getRank(upgradeId: string): number {
    return this.state.ranks[upgradeId] ?? 0;
  }

  public getUpgradeCost(u: MetaUpgradeDef): number {
    const rank = this.getRank(u.id);
    return u.baseCoreCost + rank * u.costStep;
  }

  public buyUpgrade(upgradeId: string): boolean {
    const u = META_UPGRADES.find((m) => m.id === upgradeId);
    if (!u) return false;
    const rank = this.getRank(u.id);
    if (rank >= u.maxRank) return false;
    const cost = this.getUpgradeCost(u);
    if (this.state.dataCores < cost) return false;
    this.state.dataCores -= cost;
    this.state.ranks[u.id] = rank + 1;
    this.save();
    return true;
  }

  public isSkinUnlocked(skinId: string): boolean {
    const sk = SKINS.find((s) => s.id === skinId);
    if (!sk) return false;
    return sk.coreCost === 0 || this.state.unlockedSkins.includes(skinId);
  }

  public getEquippedSkin(): SkinDef {
    return SKINS.find((s) => s.id === this.state.equippedSkinId) ?? SKINS[0];
  }

  public unlockOrEquipSkin(skinId: string): { ok: boolean; newlyUnlocked: boolean } {
    const sk = SKINS.find((s) => s.id === skinId);
    if (!sk) return { ok: false, newlyUnlocked: false };

    let newlyUnlocked = false;
    if (!this.isSkinUnlocked(skinId)) {
      if (this.state.dataCores < sk.coreCost) {
        return { ok: false, newlyUnlocked: false };
      }
      this.state.dataCores -= sk.coreCost;
      this.state.unlockedSkins.push(skinId);
      newlyUnlocked = true;
    }

    this.state.equippedSkinId = skinId;
    this.save();
    return { ok: true, newlyUnlocked };
  }

  public getBonuses(): MetaBonuses {
    let bonusMaxHp = 0;
    let bonusDamagePct = 0;
    let dashCdRed = 0;
    let dashIframesBonus = 0;
    let bonusStartScrap = 0;
    let bonusScrapPct = 0;

    for (const u of META_UPGRADES) {
      const r = this.getRank(u.id);
      if (r <= 0) continue;
      bonusMaxHp += u.bonusMaxHp * r;
      bonusDamagePct += u.bonusDamagePct * r;
      dashCdRed += u.dashCdReductionPct * r;
      dashIframesBonus += u.dashIframesBonus * r;
      bonusStartScrap += u.bonusStartScrap * r;
      bonusScrapPct += u.bonusScrapPct * r;
    }

    return {
      bonusMaxHp,
      bonusDamageMult: 1 + bonusDamagePct,
      dashCdMult: Math.max(0.45, 1 - dashCdRed),
      dashIframesBonus,
      bonusStartScrap,
      scrapGainMult: 1 + bonusScrapPct,
    };
  }

  public snapshot() {
    return {
      dataCores: this.state.dataCores,
      ranks: { ...this.state.ranks },
      unlockedSkins: [...this.state.unlockedSkins],
      equippedSkinId: this.state.equippedSkinId,
    };
  }
}
