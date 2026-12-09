# Kirino Go — TypeScript / TapTap Maker / Crayon AI Web Export (`nullsector`)

- **Entities**: 43 | **Mechanics**: 5 | **Story Nodes**: 7 | **Elements**: 4

## Usage A — TypeScript (TapTap Maker / Cocos / Vite / Phaser)
```ts
import { getEntity, getElementMultiplier, KIRINO_ENTITY_IDS } from './kirino.db';

const unit = getEntity(KIRINO_ENTITY_IDS.OPERATOR);
const mult = getElementMultiplier('radiant', 'necrotic');
```

## Usage B — Zero-Build Browser (Crayon AI / Three.js / Plain HTML5)
No `npm install`, bundler, or TypeScript compiler needed — drop `kirino.db.js` next to `index.html`:
```html
<script type="module">
import { getEntity, getElementMultiplier, KIRINO_ENTITY_IDS } from './kirino/kirino.db.js';
const unit = getEntity(KIRINO_ENTITY_IDS.OPERATOR);
const mult = getElementMultiplier('radiant', 'necrotic');
</script>
```
(Also exposes frozen `globalThis.KIRINO_DB` and `globalThis.KirinoGo` for legacy inline scripts.)

Drop `KIRINO_TAPTAP_SKILL.md` into your TapTap 制造 Skills, Crayon AI workflow, or `.cursor/rules/` / `CLAUDE.md` so AI coding agents never hallucinate IDs or bypass E01–E05 verification.
