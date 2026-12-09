# Kirino Go → TypeScript / TapTap 制造 / Web (ESM + Maker MCP) 定制开发施工指令（自动生成 · 零幻觉）

## 一、项目权威事实（已通过 Kirino Go E01–E04 数学校验 · 0 报错）
- 项目名称：`nullsector`（实体：43 条 [character, implant, meta_upgrade, prop, skill, skin, unit, weapon, zone]｜战斗机制：5 条｜剧情节点：7 个｜已穷举状态：16）
- 初始数值 / 好感度：`无`
- 绑定引擎工程：`/home/antigravity/nullsector/web`
- TypeScript / Web 数据层：已自动同步 `kirino.db.ts`、零构建浏览器 ESM `kirino.db.js`、`kirino.types.ts`、`kirino.data.json` 与 `KIRINO_TAPTAP_SKILL.md`（检测框架：`Three.js (TypeScript)`）
- 数据同步目录：已由 Kirino Go 一键同步就绪（TS/TapTap/Web 位于 `src/kirino/`（或 `kirino/`），TS 直接 `import { KIRINO_DB, getEntity, getElementMultiplier } from './kirino/kirino.db'`，纯浏览器/Crayon AI 直接导入 `./kirino/kirino.db.js`）。

## 二、创作者立项访谈定稿（Grill-Me Blueprint）
- **游戏类型**：`action_roguelike`
- **标杆参考游戏**：`Hollowcore / Ghost in the Shell (1995 OVA) / Akira / Enter the Gungeon`
- **镜头与视角**：`isometric_tactics` → 推荐参数：焦距 `65mm`、俯角 `-42°`、光圈 `F3.2`
- **角色呈现与美术路线**：`stylized_3d_model` → 贴图滤波：`Trilinear (smooth PBR / Cel-shaded)`｜Mipmaps：`开启`｜材质方案：`Stylized3DCelMaterial (SkeletalMesh + WeaponSocket)`
- **战斗 / 核心循环**：`realtime_action`
- **地图与关卡规模**：`connected_zones`
- **推荐 GameMode 骨架**：`AKirinoActionGameMode (Real-Time Top-Down + Relic Mechanics + Wave Spawner)`
- 创作者补充说明：1990s Japanese cyberpunk anime OVA aesthetic: 2-tone flat cel-shaded 3D Blender characters with crisp black ink outlines layered over atmospheric hand-painted industrial concrete, oxidized copper pipes, fluorescent hydroponic bays, and dual-texture noise-blended floors. Dark teal shadows (#121d20), dirty concrete (#3b4544), rusted copper (#7a4229), hazard amber (#e8a328), acid magenta (#d946ef), and crisp CRT emerald (#34d399).

## 三、开发与质量硬红线（严禁草率）
1. **严禁硬编码任何剧情台词、好感度、装备/Boss 数值**：必须直接读取 Kirino Go 同步好的数据表（TS/JS `KIRINO_DB` / `getEntity(KIRINO_ENTITY_IDS.*)`（严禁跳过 `KIRINO_TAPTAP_SKILL.md` 硬编码）），保证后续在 Kirino Go 修改后可一键热更。
2. **后台严密、前台克制（去数据地狱）**：数值结算 100% 严格按 Kirino 数据执行，前端 UI 默认保持干净直觉，硬核公式按需展开。
3. **严禁用纯色方块/白模充当正式场景**：按 `connected_zones` 规模先规划清晰的玩家动线、视线引导和地标，使用统一风格的资产与光影。
4. **交付前强制通过 Kirino Go E05 质检门禁**：
   - 写完代码、同步数据、或打包独立发行版后，必须执行以下命令（或调用 MCP `kirino_audit_engine`），确保全部检查项 **PASS（0 FAIL）** 才可交付：
   ```bash
   kirino audit-engine "/home/antigravity/nullsector/nullsector.kirino" --ts "/home/antigravity/nullsector/web"
   ```
