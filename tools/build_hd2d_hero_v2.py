#!/usr/bin/env python3
"""
NULLSECTOR v0.7 — 25-Frame Smooth HD-2D Hero Atlas Builder (5 Angles x [1 Idle + 4-Frame Run])
- Slices 5-angle idle strip & five 4-frame alternating run-cycle strips cleanly via column alpha projection
- Flood-fill chroma green removal + enclosed hole keying + cinematic green despill (0 green fringes!)
- PRO ANIMATION ANTI-JITTER ALIGNMENT: centers every frame by upper-head centroid X & locks foot baseline Y
  so Seinorin's head stays silky-steady while legs, arms, skirt & hair tips animate fluidly!
- Outputs 2560x2560 (5x5 grid) RGBA atlases for Classic, Valkyrie Frost & Phantom Zero skins
"""

from __future__ import annotations

from collections import deque
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path("/home/antigravity/nullsector")
ART_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/74a86cbb-3ea6-43eb-8192-b2ed00728ba6"
)
OUT_DIRS = [
    ROOT / "nullsector.kirino/art/sprites",
    ROOT / "web/public/assets/art/sprites",
]

SRC_IDLE = ART_DIR / "rin_v2_idle_5dir_1796803154386.jpg"
SRC_RUN = [
    ART_DIR / "rin_v2_run_s_1796803233293.jpg",
    ART_DIR / "rin_v2_run_se_1796803212332.jpg",
    ART_DIR / "rin_v2_run_e_1796803192793.jpg",
    ART_DIR / "rin_v2_run_ne_v2_1796803285347.jpg",
    ART_DIR / "rin_v2_run_n_1796803196609.jpg",
]

CELL = 512


def rgb_to_hsv_np(rgb: np.ndarray) -> np.ndarray:
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    maxc = np.maximum(np.maximum(r, g), b)
    minc = np.minimum(np.minimum(r, g), b)
    v = maxc
    deltac = maxc - minc
    s = np.where(maxc > 1e-6, deltac / np.maximum(maxc, 1e-6), 0.0)
    h = np.zeros_like(maxc)
    mask = deltac > 1e-6
    rc = np.where(mask, (maxc - r) / np.maximum(deltac, 1e-6), 0.0)
    gc = np.where(mask, (maxc - g) / np.maximum(deltac, 1e-6), 0.0)
    bc = np.where(mask, (maxc - b) / np.maximum(deltac, 1e-6), 0.0)
    h = np.where(mask & (r == maxc), bc - gc, h)
    h = np.where(mask & (g == maxc), 2.0 + rc - bc, h)
    h = np.where(mask & (b == maxc), 4.0 + gc - rc, h)
    h = (h / 6.0) % 1.0
    return np.stack([h, s, v], axis=-1)


def hsv_to_rgb_np(hsv: np.ndarray) -> np.ndarray:
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]
    i = np.floor(h * 6.0).astype(np.int32)
    f = (h * 6.0) - i
    p = v * (1.0 - s)
    q = v * (1.0 - s * f)
    t = v * (1.0 - s * (1.0 - f))
    i = i % 6
    out = np.zeros_like(hsv)
    for k, vals in [
        (0, (v, t, p)),
        (1, (q, v, p)),
        (2, (p, v, t)),
        (3, (p, q, v)),
        (4, (t, p, v)),
        (5, (v, p, q)),
    ]:
        m = i == k
        out[m] = np.stack([vals[0][m], vals[1][m], vals[2][m]], axis=-1)
    return out


def chroma_key_rgba(img_rgb: Image.Image) -> np.ndarray:
    """Clean flood-fill + enclosed chroma-green removal + edge despill -> RGBA uint8."""
    arr = np.array(img_rgb.convert("RGB"), dtype=np.float32) / 255.0
    h, w, _ = arr.shape
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    rb_max = np.maximum(r, b)
    green_excess = g - rb_max

    # Strong chroma-key mask (captures pure #00FF00 plus JPEG anti-aliased bright green edges)
    is_green = (g > 0.34) & (green_excess > 0.14) & (g > r * 1.18) & (g > b * 1.18)

    # Flood-fill from image border for guaranteed background removal
    bg = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        if is_green[0, x]:
            bg[0, x] = True
            q.append((0, x))
        if is_green[h - 1, x]:
            bg[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(h):
        if is_green[y, 0] and not bg[y, 0]:
            bg[y, 0] = True
            q.append((y, 0))
        if is_green[y, w - 1] and not bg[y, w - 1]:
            bg[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not bg[ny, nx] and is_green[ny, nx]:
                bg[ny, nx] = True
                q.append((ny, nx))

    # Also remove enclosed bright chroma holes (between arm & skirt, between legs, inside hairclip!)
    enclosed_green = (g > 0.50) & (green_excess > 0.28) & (r < 0.45) & (b < 0.45)
    bg |= enclosed_green

    # Soft edge alpha ramp along border fringe
    alpha = np.where(bg, 0.0, 1.0).astype(np.float32)
    # Soften fringe pixels adjacent to bg that carry green spill
    pad = np.pad(bg, 1, mode="constant", constant_values=True)
    near_bg = pad[:-2, 1:-1] | pad[2:, 1:-1] | pad[1:-1, :-2] | pad[1:-1, 2:]
    fringe = (~bg) & near_bg & (green_excess > 0.04)
    alpha = np.where(fringe, np.clip(1.0 - (green_excess - 0.04) * 4.5, 0.0, 1.0), alpha)

    # Second 2px ring despill (suppresses ALL green bounce along silver hair & black dress silhouette!)
    pad2 = np.pad(bg | fringe, 1, mode="constant", constant_values=True)
    near2 = pad2[:-2, 1:-1] | pad2[2:, 1:-1] | pad2[1:-1, :-2] | pad2[1:-1, 2:]
    despill_mask = (~bg) & (near_bg | near2 | (green_excess > 0.02))
    g_clean = np.where(despill_mask, np.minimum(g, rb_max + 0.015), g)

    rgba = np.zeros((h, w, 4), dtype=np.uint8)
    rgba[..., 0] = np.clip(r * 255.0, 0, 255).astype(np.uint8)
    rgba[..., 1] = np.clip(g_clean * 255.0, 0, 255).astype(np.uint8)
    rgba[..., 2] = np.clip(b * 255.0, 0, 255).astype(np.uint8)
    rgba[..., 3] = np.clip(alpha * 255.0, 0, 255).astype(np.uint8)
    return rgba


def split_strip_figures(rgba: np.ndarray, expected_count: int) -> list[np.ndarray]:
    """Slice a horizontal sprite strip cleanly into N individual figure crops using column alpha density."""
    h, w, _ = rgba.shape
    col_fg = (rgba[..., 3] > 60).sum(axis=0) > 6
    spans: list[tuple[int, int]] = []
    in_span = False
    start = 0
    for x in range(w):
        if col_fg[x] and not in_span:
            in_span = True
            start = x
        elif not col_fg[x] and in_span:
            in_span = False
            if x - start > 30:
                spans.append((start, x))
    if in_span and w - start > 30:
        spans.append((start, w))

    # Fallback: if two figures somehow touched, split evenly by expected_count
    if len(spans) != expected_count:
        print(f"  [warn] detected {len(spans)} spans != expected {expected_count}; using equal-width slice fallback")
        step = w / float(expected_count)
        spans = [(int(i * step), int((i + 1) * step)) for i in range(expected_count)]

    crops: list[np.ndarray] = []
    for x0, x1 in spans:
        sub = rgba[:, x0:x1]
        ys = np.where((sub[..., 3] > 60).any(axis=1))[0]
        xs = np.where((sub[..., 3] > 60).any(axis=0))[0]
        if len(ys) == 0 or len(xs) == 0:
            crops.append(np.zeros((64, 64, 4), dtype=np.uint8))
            continue
        y0, y1 = max(0, int(ys[0]) - 2), min(h, int(ys[-1]) + 3)
        sx0, sx1 = max(0, int(xs[0]) - 2), min(sub.shape[1], int(xs[-1]) + 3)
        crops.append(sub[y0:y1, sx0:sx1])
    return crops


def place_in_cell(crop: np.ndarray, target_h: int = 442, baseline_y: int = 492) -> Image.Image:
    """
    Place cropped figure into 512x512 cell with:
      - Exact consistent figurine height (`target_h`)
      - Head-centroid horizontal lock (upper 45% alpha center X -> cell center 256!)
        so her head stays rock-steady while legs & arms swing smoothly!
      - Locked bottom boot baseline (`baseline_y`)
    """
    ch, cw, _ = crop.shape
    scale = min(target_h / max(1, ch), (CELL - 24) / max(1, cw))
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    im = Image.fromarray(crop, mode="RGBA").resize((nw, nh), Image.Resampling.LANCZOS)

    # Measure head horizontal centroid from upper 46% of resized alpha!
    a = np.array(im)[..., 3]
    head_band = a[: max(1, int(nh * 0.46)), :]
    ys, xs = np.where(head_band > 100)
    if len(xs) > 20:
        head_cx = float(xs.mean())
    else:
        head_cx = nw * 0.5

    dx = int(round(CELL * 0.5 - head_cx))
    dx = max(4, min(CELL - nw - 4, dx))
    dy = baseline_y - nh
    dy = max(4, min(CELL - nh - 2, dy))

    cell = Image.new("RGBA", (CELL, CELL), (0, 0, 0, 0))
    cell.alpha_composite(im, (dx, dy))
    return cell


def apply_hero_skin(classic_atlas: Image.Image, skin: str) -> Image.Image:
    """Apply smooth studio palette transform for Valkyrie Frost (arctic sapphire + cyan) & Phantom Zero (obsidian + crimson)."""
    if skin == "classic":
        return classic_atlas.copy()

    arr = np.array(classic_atlas, dtype=np.float32) / 255.0
    rgb = arr[..., :3]
    alpha = arr[..., 3]
    hsv = rgb_to_hsv_np(rgb)
    h, s, v = hsv[..., 0], hsv[..., 1], hsv[..., 2]

    # Protect warm skin & blush hues (orange/peach/pink h in [0.92..1.0] or [0.0..0.11] with moderate-high brightness)
    is_skin = ((h < 0.11) | (h > 0.93)) & (v > 0.48) & (s > 0.08) & (s < 0.62)
    # Violet / lavender accents (hair tips, crystal eyes, hairclip, purple back bow, boot straps, L2M pendant)
    is_violet = (h >= 0.63) & (h <= 0.89) & (s > 0.16)
    # Dark gothic velvet dress & tights (low value, not skin)
    is_dark_fabric = (~is_skin) & (~is_violet) & (v < 0.34) & (s < 0.35)

    out_hsv = hsv.copy()
    if skin == "valkyrie":
        # Smooth arctic-cyan hair tips/eyes/bow/clip
        out_hsv[..., 0] = np.where(is_violet, (0.54 + (h - 0.74) * 0.45) % 1.0, out_hsv[..., 0])
        out_hsv[..., 1] = np.where(is_violet, np.clip(s * 1.08, 0.0, 1.0), out_hsv[..., 1])
        # Smooth sapphire-navy velvet dress (clean continuous lift — zero speckling!)
        out_hsv[..., 0] = np.where(is_dark_fabric, 0.59, out_hsv[..., 0])
        out_hsv[..., 1] = np.where(is_dark_fabric, np.clip(0.38 + (0.34 - v) * 0.55, 0.0, 0.62), out_hsv[..., 1])
        out_hsv[..., 2] = np.where(is_dark_fabric, np.clip(v * 1.38 + 0.08, 0.0, 0.58), out_hsv[..., 2])
    elif skin == "phantom":
        # Crimson-rose eyes, hair tips, clip & back bow
        out_hsv[..., 0] = np.where(is_violet, (0.965 + (h - 0.74) * 0.35) % 1.0, out_hsv[..., 0])
        out_hsv[..., 1] = np.where(is_violet, np.clip(s * 1.15, 0.0, 1.0), out_hsv[..., 1])
        # Deep midnight obsidian-wine dress
        out_hsv[..., 0] = np.where(is_dark_fabric, 0.94, out_hsv[..., 0])
        out_hsv[..., 1] = np.where(is_dark_fabric, np.clip(s * 1.2 + 0.14, 0.0, 0.42), out_hsv[..., 1])
        out_hsv[..., 2] = np.where(is_dark_fabric, np.clip(v * 0.92, 0.0, 1.0), out_hsv[..., 2])

    out_rgb = hsv_to_rgb_np(out_hsv)
    out = np.zeros_like(arr)
    out[..., :3] = np.clip(out_rgb, 0.0, 1.0)
    out[..., 3] = alpha
    return Image.fromarray((out * 255.0).astype(np.uint8), mode="RGBA")


def main() -> None:
    print("Extracting 5-angle Idle sheet...")
    idle_rgba = chroma_key_rgba(Image.open(SRC_IDLE))
    idle_figs = split_strip_figures(idle_rgba, 5)

    # 2560 x 2560 atlas: 5 cols (S, SE, E, NE, N) x 5 rows (Row 0 = Idle, Rows 1..4 = 4-Frame Run)
    atlas = Image.new("RGBA", (CELL * 5, CELL * 5), (0, 0, 0, 0))

    for col in range(5):
        cell_idle = place_in_cell(idle_figs[col], target_h=440, baseline_y=492)
        atlas.paste(cell_idle, (col * CELL, 0))

        print(f"Extracting 4-frame Run strip col={col} ({SRC_RUN[col].name})...")
        run_rgba = chroma_key_rgba(Image.open(SRC_RUN[col]))
        run_figs = split_strip_figures(run_rgba, 4)
        for rf in range(4):
            # Subtle 5px natural bounce lift on passing frames (rf=1,3) while keeping stride crisp!
            base_y = 486 if (rf % 2 == 1) else 492
            cell_run = place_in_cell(run_figs[rf], target_h=442, baseline_y=base_y)
            atlas.paste(cell_run, (col * CELL, (rf + 1) * CELL))

    for skin in ("classic", "valkyrie", "phantom"):
        out_im = apply_hero_skin(atlas, skin)
        fname = f"sprite_hero_rin_{skin}.png"
        for d in OUT_DIRS:
            d.mkdir(parents=True, exist_ok=True)
            out_im.save(d / fname, optimize=True)
        kb = (OUT_DIRS[0] / fname).stat().st_size / 1024.0
        print(f"  Saved {fname} ({out_im.size[0]}x{out_im.size[1]}, {kb:.1f} KB)")

    # Build a dark-checkerboard QA preview sheet showing all 25 frames + Valkyrie/Phantom comparison!
    qa_w, qa_h = 1280, 1536
    qa = Image.new("RGBA", (qa_w, qa_h), (20, 24, 34, 255))
    # Subtle checkerboard background so alpha cleanliness is immediately visible
    chk = ImageDraw.Draw(qa)
    for y in range(0, qa_h, 24):
        for x in range(0, qa_w, 24):
            if ((x // 24) + (y // 24)) % 2 == 0:
                chk.rectangle([x, y, x + 23, y + 23], fill=(28, 34, 48, 255))
    qa.alpha_composite(atlas.resize((1280, 1280), Image.Resampling.LANCZOS), (0, 0))

    valk = apply_hero_skin(atlas, "valkyrie")
    phan = apply_hero_skin(atlas, "phantom")
    # Bottom comparison strip: Valkyrie S/E/N + Phantom S/E
    preview_slots = [
        (valk, 0, 0),
        (valk, 2, 1),
        (valk, 4, 0),
        (phan, 0, 0),
        (phan, 2, 1),
    ]
    for i, (src_a, c, r) in enumerate(preview_slots):
        tile = src_a.crop((c * CELL, r * CELL, (c + 1) * CELL, (r + 1) * CELL)).resize((256, 256), Image.Resampling.LANCZOS)
        qa.alpha_composite(tile, (i * 256, 1280))

    qa_path = ART_DIR / "rin_v07_25frame_qa.png"
    qa.convert("RGB").save(qa_path)
    print("Saved 25-frame QA sheet ->", qa_path)


if __name__ == "__main__":
    main()
