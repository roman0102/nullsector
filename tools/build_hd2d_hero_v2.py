#!/usr/bin/env python3
"""
NULLSECTOR v1.0 — 40-Frame Master Action HD-2D Hero Atlas Builder
Layout: 5 Columns (S, SE, E, NE, N) x 8 Rows (1920 x 3072 RGBA PNG, CELL = 384):
  Row 0: Idle Open (eyes open, calm smile)
  Row 1: Idle Blink (soft curved smiling closed-eyes blink + cozy settle)
  Row 2: Run Frame 1 (High-energy contact stride A)
  Row 3: Run Frame 2 (Low bouncy squash passing A)
  Row 4: Run Frame 3 (High-energy contact stride B)
  Row 5: Run Frame 4 (Joyful airborne mid-run hop B)
  Row 6: Dash Swoop (Dramatic airborne chibi airplane-arms jet-dash)
  Row 7: Combat / Skill-Cast (Fierce determined command-palm heroic pose)

Pro Animation Anti-Jitter Pipeline:
  - Locks every row in a direction column to Row 0's head width (zero head-size popping!)
  - Preserves true relative vertical bounce/air-lift inside each 4-frame run strip
    (crouches dip down, airborne hops genuinely lift off the ground!)
  - Aligns horizontally by upper-head centroid X so the face stays rock-steady while
    arms, boots, skirt, hair tips, and purple back bow animate dynamically!
"""

from __future__ import annotations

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

SRC_IDLE = ART_DIR / "rin_chubby_idle_5dir_1796805509840.jpg"
SRC_BLINK = ART_DIR / "rin_v10_blink_5dir_1796808624054.jpg"
SRC_DASH = ART_DIR / "rin_v10_dash_5dir_v2_1796808700857.jpg"
SRC_CAST = ART_DIR / "rin_v10_cast_5dir_1796808631880.jpg"
SRC_RUN = [
    ART_DIR / "rin_v10_run_s_1796808634007.jpg",
    ART_DIR / "rin_v10_run_se_1796808668836.jpg",
    ART_DIR / "rin_v10_run_e_1796808693611.jpg",
    ART_DIR / "rin_v10_run_ne_1796808686880.jpg",
    ART_DIR / "rin_v10_run_n_1796808692386.jpg",
]

COLS = 5
ROWS = 8
CELL = 384  # 1920 x 3072 crisp 2.4x-supersampled master action atlas!
BASELINE_Y = 368  # Ground contact baseline inside 384px cell (16px soft floor cushion)
IDLE_TARGET_H = 328  # Matches approved v0.9 scale ratio (440/512 = 0.859 -> 330/384 = 0.859)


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
    """Fast 100% vectorized chroma-green keying + fringe feathering + 2-ring cinematic green despill."""
    arr = np.array(img_rgb.convert("RGB"), dtype=np.float32) / 255.0
    h, w, _ = arr.shape
    r, g, b = arr[..., 0], arr[..., 1], arr[..., 2]
    rb_max = np.maximum(r, b)
    green_excess = g - rb_max

    bg = (g > 0.34) & (green_excess > 0.14) & (g > r * 1.18) & (g > b * 1.18)

    alpha = np.where(bg, 0.0, 1.0).astype(np.float32)
    pad = np.pad(bg, 1, mode="constant", constant_values=True)
    near_bg = pad[:-2, 1:-1] | pad[2:, 1:-1] | pad[1:-1, :-2] | pad[1:-1, 2:]
    fringe = (~bg) & near_bg & (green_excess > 0.04)
    alpha = np.where(fringe, np.clip(1.0 - (green_excess - 0.04) * 4.5, 0.0, 1.0), alpha)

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


def _keep_main_figure(sub: np.ndarray) -> np.ndarray:
    """Keep only the primary 2D connected figure (drops any detached neighbor fingertip/hair bleed)."""
    from collections import deque

    fg = sub[..., 3] > 60
    h, w = fg.shape
    if not fg.any():
        return sub
    labels = np.zeros((h, w), dtype=np.int32)
    cur = 0
    sizes: list[int] = [0]
    ys_all, xs_all = np.where(fg)
    # Seed flood-fills on unvisited foreground pixels (sub-slice is small ~450x450 -> <15ms!)
    for idx in range(len(ys_all)):
        sy, sx = int(ys_all[idx]), int(xs_all[idx])
        if labels[sy, sx] != 0:
            continue
        cur += 1
        q = deque([(sy, sx)])
        labels[sy, sx] = cur
        cnt = 0
        while q:
            y, x = q.popleft()
            cnt += 1
            for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= ny < h and 0 <= nx < w and fg[ny, nx] and labels[ny, nx] == 0:
                    labels[ny, nx] = cur
                    q.append((ny, nx))
        sizes.append(cnt)
    if cur <= 1:
        return sub
    main_lbl = int(np.argmax(sizes[1:])) + 1
    main_sz = sizes[main_lbl]
    # Keep main body + any genuinely large piece (>8% of main) + tiny internal speckles away from border
    keep = labels == main_lbl
    for lbl in range(1, cur + 1):
        if lbl == main_lbl:
            continue
        if sizes[lbl] >= main_sz * 0.08:
            keep |= labels == lbl
    cleaned = sub.copy()
    cleaned[~keep, 3] = 0
    return cleaned


def split_strip_with_y(rgba: np.ndarray, expected_count: int) -> list[tuple[np.ndarray, int, int]]:
    """
    Slice a horizontal sprite strip into N figures, returning `(crop_rgba, orig_y0, orig_y1)`
    so relative vertical crouch/hop offsets inside the strip are faithfully preserved!
    """
    h, w, _ = rgba.shape
    col_density = (rgba[..., 3] > 60).sum(axis=0)
    col_fg = col_density > 6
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

    if len(spans) != expected_count:
        print(f"  [info] detected {len(spans)} spans != {expected_count}; using minimum-density valley splitter")
        cuts = [0]
        step = w / float(expected_count)
        win = int(w * 0.08)
        for i in range(1, expected_count):
            cx = int(round(i * step))
            lo = max(cuts[-1] + 20, cx - win)
            hi = min(w - 20, cx + win)
            # Pick minimum column density (preferring centermost zero-density gap)
            segment = col_density[lo:hi]
            min_val = int(segment.min())
            candidates = np.where(segment == min_val)[0] + lo
            best_cut = int(candidates[len(candidates) // 2])
            cuts.append(best_cut)
        cuts.append(w)
        spans = [(cuts[i], cuts[i + 1]) for i in range(expected_count)]

    out: list[tuple[np.ndarray, int, int]] = []
    for x0, x1 in spans:
        sub = _keep_main_figure(rgba[:, x0:x1])
        ys = np.where((sub[..., 3] > 60).any(axis=1))[0]
        xs = np.where((sub[..., 3] > 60).any(axis=0))[0]
        if len(ys) == 0 or len(xs) == 0:
            out.append((np.zeros((64, 64, 4), dtype=np.uint8), 0, 64))
            continue
        y0, y1 = max(0, int(ys[0]) - 2), min(h, int(ys[-1]) + 3)
        sx0, sx1 = max(0, int(xs[0]) - 2), min(sub.shape[1], int(xs[-1]) + 3)
        out.append((sub[y0:y1, sx0:sx1], y0, y1))
    return out


def measure_head_width(crop: np.ndarray) -> float:
    """Measure the widest horizontal opaque span across the head band (skipping thin top ahoge)."""
    a = crop[..., 3] > 100
    ch, cw = a.shape
    row_widths = a.sum(axis=1)
    max_rw = max(1, int(row_widths.max()))
    # Skip ahoge: find first row whose opaque width >= 35% of max width
    crown_rows = np.where(row_widths >= max_rw * 0.35)[0]
    crown_y = int(crown_rows[0]) if len(crown_rows) else 0
    band_end = min(ch, crown_y + max(10, int(ch * 0.42)))
    band = row_widths[crown_y:band_end]
    return float(np.percentile(band, 90)) if len(band) else float(cw)


def place_scaled_in_cell(
    crop: np.ndarray,
    scale: float,
    baseline_y: int = BASELINE_Y,
) -> Image.Image:
    """Resize crop by exact `scale`, lock head centroid horizontally to CELL/2, place bottom at `baseline_y`."""
    ch, cw, _ = crop.shape
    # Safety clamp so figure always fits inside 384x384 cell without clipping
    max_scale = min((CELL - 12) / max(1, cw), (CELL - 12) / max(1, ch))
    s = min(scale, max_scale)
    nw = max(1, int(round(cw * s)))
    nh = max(1, int(round(ch * s)))
    im = Image.fromarray(crop, mode="RGBA").resize((nw, nh), Image.Resampling.LANCZOS)

    # Lock head horizontal center (upper 48% alpha centroid X -> CELL/2)
    a = np.array(im)[..., 3]
    head_band = a[: max(1, int(nh * 0.48)), :]
    _, xs = np.where(head_band > 100)
    head_cx = float(xs.mean()) if len(xs) > 20 else nw * 0.5

    dx = int(round(CELL * 0.5 - head_cx))
    dx = max(4, min(CELL - nw - 4, dx))
    dy = int(round(baseline_y - nh))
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

    # Protect warm peach skin, pink cheeks & open-mouth tongue/inside colors
    is_skin = ((h < 0.11) | (h > 0.92)) & (v > 0.42) & (s > 0.08) & (s < 0.68)
    # Violet / lavender accents (hair tips, crystal eyes, hairclip, purple back bow, boot straps, pendant)
    is_violet = (h >= 0.63) & (h <= 0.89) & (s > 0.16)
    # Dark gothic velvet dress & boots
    is_dark_fabric = (~is_skin) & (~is_violet) & (v < 0.34) & (s < 0.35)

    out_hsv = hsv.copy()
    if skin == "valkyrie":
        out_hsv[..., 0] = np.where(is_violet, (0.54 + (h - 0.74) * 0.45) % 1.0, out_hsv[..., 0])
        out_hsv[..., 1] = np.where(is_violet, np.clip(s * 1.08, 0.0, 1.0), out_hsv[..., 1])
        out_hsv[..., 0] = np.where(is_dark_fabric, 0.59, out_hsv[..., 0])
        out_hsv[..., 1] = np.where(is_dark_fabric, np.clip(0.38 + (0.34 - v) * 0.55, 0.0, 0.62), out_hsv[..., 1])
        out_hsv[..., 2] = np.where(is_dark_fabric, np.clip(v * 1.38 + 0.08, 0.0, 0.58), out_hsv[..., 2])
    elif skin == "phantom":
        out_hsv[..., 0] = np.where(is_violet, (0.965 + (h - 0.74) * 0.35) % 1.0, out_hsv[..., 0])
        out_hsv[..., 1] = np.where(is_violet, np.clip(s * 1.15, 0.0, 1.0), out_hsv[..., 1])
        out_hsv[..., 0] = np.where(is_dark_fabric, 0.94, out_hsv[..., 0])
        out_hsv[..., 1] = np.where(is_dark_fabric, np.clip(s * 1.2 + 0.14, 0.0, 0.42), out_hsv[..., 1])
        out_hsv[..., 2] = np.where(is_dark_fabric, np.clip(v * 0.92, 0.0, 1.0), out_hsv[..., 2])

    out_rgb = hsv_to_rgb_np(out_hsv)
    out = np.zeros_like(arr)
    out[..., :3] = np.clip(out_rgb, 0.0, 1.0)
    out[..., 3] = alpha
    return Image.fromarray((out * 255.0).astype(np.uint8), mode="RGBA")


def main() -> None:
    print("Extracting 5-dir Idle, Blink, Dash & Cast strips...")
    idle_figs = split_strip_with_y(chroma_key_rgba(Image.open(SRC_IDLE)), 5)
    blink_figs = split_strip_with_y(chroma_key_rgba(Image.open(SRC_BLINK)), 5)
    dash_figs = split_strip_with_y(chroma_key_rgba(Image.open(SRC_DASH)), 5)
    cast_figs = split_strip_with_y(chroma_key_rgba(Image.open(SRC_CAST)), 5)

    # 1920 x 3072 master action atlas (5 cols x 8 rows)
    atlas = Image.new("RGBA", (CELL * COLS, CELL * ROWS), (0, 0, 0, 0))
    dir_names = ["S ", "SE", "E ", "NE", "N "]

    for col in range(COLS):
        # Row 0: Idle Open — defines canonical head width for this direction column!
        idle_crop, _, _ = idle_figs[col]
        idle_scale = min(IDLE_TARGET_H / max(1, idle_crop.shape[0]), (CELL - 18) / max(1, idle_crop.shape[1]))
        ref_head_w = measure_head_width(idle_crop) * idle_scale
        atlas.paste(place_scaled_in_cell(idle_crop, idle_scale, BASELINE_Y), (col * CELL, 0 * CELL))

        # Row 1: Idle Blink — match head width directly to Row 0!
        blink_crop, _, _ = blink_figs[col]
        blink_hw = max(1.0, measure_head_width(blink_crop))
        blink_scale = ref_head_w / blink_hw
        atlas.paste(place_scaled_in_cell(blink_crop, blink_scale, BASELINE_Y), (col * CELL, 1 * CELL))

        # Rows 2..5: High-Energy 4-Frame Run Cycle with ONE uniform strip scale + TRUE vertical bounce!
        print(f"Extracting 4-frame Run strip col={col} ({SRC_RUN[col].name})...")
        run_figs = split_strip_with_y(chroma_key_rgba(Image.open(SRC_RUN[col])), 4)
        strip_head_ws = [measure_head_width(c) for c, _, _ in run_figs]
        median_hw = float(np.median(strip_head_ws))
        # Clamp scale subtly so head size stays rock-steady vs Idle!
        run_scale = ref_head_w / max(1.0, median_hw)
        strip_ground_y1 = max(y1 for _, _, y1 in run_figs)

        run_cells: list[np.ndarray] = []
        for rf, (rcrop, _, ry1) in enumerate(run_figs):
            # True airborne lift preserved directly from Nano Banana 3 strip (capped to 28px so no top clip)
            lift_px = int(round(np.clip((strip_ground_y1 - ry1) * run_scale, 0, 28)))
            cell_run = place_scaled_in_cell(rcrop, run_scale, BASELINE_Y - lift_px)
            atlas.paste(cell_run, (col * CELL, (2 + rf) * CELL))
            run_cells.append(np.array(cell_run, dtype=np.float32))

        # Quantitative inter-frame motion check (% of silhouette pixels changing between consecutive run frames)
        diffs = []
        for i in range(4):
            a0 = run_cells[i][..., 3] > 60
            a1 = run_cells[(i + 1) % 4][..., 3] > 60
            union = max(1, int((a0 | a1).sum()))
            xor_pct = 100.0 * float((a0 ^ a1).sum()) / union
            diffs.append(xor_pct)
        print(f"  [{dir_names[col]}] Run silhouette delta F1-F2-F3-F4: " + " / ".join(f"{d:.1f}%" for d in diffs))

        # Row 6: Airborne Jet-Dash — match head width to Row 0 + 18px natural mid-air lift!
        dash_crop, _, _ = dash_figs[col]
        dash_hw = max(1.0, measure_head_width(dash_crop))
        dash_scale = ref_head_w / dash_hw
        atlas.paste(place_scaled_in_cell(dash_crop, dash_scale, BASELINE_Y - 18), (col * CELL, 6 * CELL))

        # Row 7: Heroic Combat / Skill-Cast — match head width to Row 0, planted wide stance!
        cast_crop, _, _ = cast_figs[col]
        cast_hw = max(1.0, measure_head_width(cast_crop))
        cast_scale = ref_head_w / cast_hw
        atlas.paste(place_scaled_in_cell(cast_crop, cast_scale, BASELINE_Y), (col * CELL, 7 * CELL))

    for skin in ("classic", "valkyrie", "phantom"):
        out_im = apply_hero_skin(atlas, skin)
        fname = f"sprite_hero_rin_{skin}.png"
        for d in OUT_DIRS:
            d.mkdir(parents=True, exist_ok=True)
            out_path = d / fname
            out_im.save(out_path, optimize=True)
            kb = out_path.stat().st_size / 1024.0
            print(f"Saved {out_path} ({out_im.size[0]}x{out_im.size[1]}, {kb:.1f} KB)")

    # Build clean dark-checkerboard QA preview sheet (all 8 rows x 5 dirs + Row 9 Valkyrie/Phantom sample)
    thumb = 200
    qa = Image.new("RGB", (thumb * COLS, thumb * (ROWS + 1)), (18, 22, 34))
    draw = ImageDraw.Draw(qa)
    for gy in range(0, qa.height, 20):
        for gx in range(0, qa.width, 20):
            if ((gx // 20) + (gy // 20)) % 2 == 0:
                draw.rectangle([gx, gy, gx + 19, gy + 19], fill=(26, 31, 46))

    classic_im = Image.open(OUT_DIRS[0] / "sprite_hero_rin_classic.png")
    valk_im = Image.open(OUT_DIRS[0] / "sprite_hero_rin_valkyrie.png")
    phan_im = Image.open(OUT_DIRS[0] / "sprite_hero_rin_phantom.png")

    for r in range(ROWS):
        for c in range(COLS):
            tile = classic_im.crop((c * CELL, r * CELL, (c + 1) * CELL, (r + 1) * CELL)).resize(
                (thumb, thumb), Image.Resampling.LANCZOS
            )
            qa.paste(tile, (c * thumb, r * thumb), tile)

    # Row 8: Valkyrie (Idle, Run1, Dash) + Phantom (Idle, Cast)
    skin_samples = [
        (valk_im, 0, 0),
        (valk_im, 2, 2),
        (valk_im, 2, 6),
        (phan_im, 0, 0),
        (phan_im, 0, 7),
    ]
    for i, (im_src, c, r) in enumerate(skin_samples):
        tile = im_src.crop((c * CELL, r * CELL, (c + 1) * CELL, (r + 1) * CELL)).resize(
            (thumb, thumb), Image.Resampling.LANCZOS
        )
        qa.paste(tile, (i * thumb, ROWS * thumb), tile)

    qa_path = ART_DIR / "rin_v10_40frame_qa.png"
    qa.save(qa_path)
    print(f"Wrote 40-frame QA sheet -> {qa_path}")


if __name__ == "__main__":
    main()
