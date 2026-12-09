# NULLSECTOR v0.4 — Sovereign Expansion

**Play Live in Browser (GitHub Pages):** https://roman0102.github.io/nullsector/

1990s Japanese cyberpunk anime OVA top-down bullet-hell roguelite starring **Seinorin (Unit-07)**, built with a zero-hallucination **Kirino Go v0.6.0 × Blender 4.0 × OpenAI / Google Nano Banana 3 × Three.js + TypeScript** production pipeline.

---

## Controls

| Key / Input | Action |
|---|---|
| `W A S D` | Move Seinorin (8-way smooth locomotion) |
| `Mouse Move` | Aim cursor |
| `Left Click` (hold) | Fire active weapon |
| `1` – `6` | Switch weapon (`Pulse`, `Rail`, `Scatter`, `Arc`, `VPR-7 Frostbite`, `NVA-04 Hellion`) |
| `Shift` | **Phase Dodge Dash** (`0.22s` burst + i-frames + afterimage trail) |
| `Q` / `E` / `Space` | Active skills (`Arc Slash`, `EMP Pulse`, `OVERDRIVE` time-slow) |
| `TAB` | Open **Implant Terminal** (6 stackable roguelite cyber-mods) |
| `L` | Open **Core Lab** (persistent Meta Upgrades + switchable Seinorin 3D Tactical Skins) |

---

## Highlights (v0.4 Sovereign Expansion)

- **4 Procedural Cyberpunk Sectors (`B1 -> B4`)**:
  - **B1** Metro Transit Slums → **B2** Neon Black Market (**Mid-Boss: KUROGANE · Market Shogun**) → **B3** Bio-Vat Hydroponics (**Mid-Boss: VERMILION · Bio-Hydra Mech**) → **B4** Sovereign Data Core (**Final Boss: MATRIARCH · Sovereign AI**).
- **6 Firearms & 6 Stackable Implants**:
  - Including `VPR-7 Frostbite` (Cryo SMG, `-42%` chill slow) and `NVA-04 Hellion` (Plasma Mortar splash + burn DoT), plus `Cryo Stabilizer` & `Nano-Leech Matrix`.
- **Persistent Core Lab & Live 3D Skins (`localStorage`)**:
  - Spend earned **DATA CORES** on permanent upgrades (`Aegis Hull`, `Ballistic Overclock`, `Phase Thruster`, `Salvage Magnet`) and swap Seinorin's 3D armor + HUD portrait between **Unit-07 Classic**, **Valkyrie Frost**, and **Phantom Zero**.
- **65 / 65 Kirino Go E01–E06 Verified Assets**:
  - **16 rigged Blender 4.0 GLBs** (`idle`/`run`/`attack` glTF clips, cel shading + inverted-hull ink outlines).
  - **49 2D assets** (32 OpenAI style-locked textures/concepts/icons + 17 Google Nano Banana 3 transparent RGBA HUD portraits, boss emblems & UI icons).
- **100% Procedural Web Audio**:
  - Zero-dependency 90s cyberpunk synth SFX, 4-zone adaptive BGM, and Overdrive audio ducking.

---

## Architecture

- [`nullsector.kirino/`](nullsector.kirino/) — **Kirino Go v0.6.0 Single Source of Truth (`E01`–`E06`)**:
  - `constitution.toml` — Element matrix (`kinetic`/`arc`/`blaze`/`cryo`), DPS/HP curves & `egglog` infinite resource loop proof.
  - `entities/` — 43 typed entities across `weapons.toml`, `skills.toml`, `units.toml`, `zones.toml`, `props.toml`, `implants.toml`, `meta_upgrades.toml`, and `skins.toml`.
  - `mechanics/combat_economy.toml` & `story/sector_flow.toml` — Verified acyclic economy & `B1 -> B4` FSM progression.
  - `assets/assets_3d.toml` & `assets/assets_2d.toml` — `65 / 65 [PASS]` E06 asset registry.
  - `blender/kirino_rig_dsl.py` + `blender/build_cast.py` — Parametric Blender 4.x rig & glTF animation compiler.
- [`web/`](web/) — **Three.js + TypeScript + Vite** playable runtime (`npm install && npm run dev`).
- [`tools/`](tools/) — Dual-engine 2D asset CLI (`gen_art.py` / `gen_openai_art.py` supporting `--provider auto | nano-banana-3 | openai`) & contact sheet generators.

---

## Local Development

```bash
# Run playable Three.js game locally
cd web
npm install
npm run dev

# Build production static bundle (web/dist/)
npm run build
```

### Rebuilding Assets & Running Kirino Go Compiler Gates

```bash
# Rebuild all 16 rigged 3D GLBs (.glb + .blend) via headless Blender 4.x
blender --background --python nullsector.kirino/blender/build_cast.py

# Verify E01–E06 rules, FSM & 65 assets (<10 ms)
kirino verify nullsector.kirino
kirino asset list nullsector.kirino

# Sync TypeScript DB & run 3-phase E05 delivery audit
kirino export --target typescript nullsector.kirino
kirino audit-engine nullsector.kirino --ts web --build-dir web/dist
```
