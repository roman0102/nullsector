#!/usr/bin/env python3
"""
Builds visual QA contact sheets for NULLSECTOR's generated OpenAI 2D assets:
  1) `art/preview_concepts.png` — 2x2 grid of the 4 90s-OVA zone concept paintings
  2) `art/preview_starter_pack.png` — B1 Transit textures (with live 2-texture noise blend preview!),
     transparent B1 sign, and transparent HUD skill + weapon icons over a dark checkerboard.
"""

from __future__ import annotations

import math
from pathlib import Path
from PIL import Image, ImageDraw

TOOLS_DIR = Path(__file__).resolve().parent
PROJECT_DIR = TOOLS_DIR.parent / "nullsector.kirino"
ART_DIR = PROJECT_DIR / "art"


def _checker_bg(w: int, h: int, cell: int = 16) -> Image.Image:
    im = Image.new("RGB", (w, h), (22, 29, 34))
    px = im.load()
    for y in range(h):
        for x in range(w):
            if ((x // cell) + (y // cell)) % 2 == 0:
                px[x, y] = (30, 40, 46)
    return im


def _paste_rgba(dst: Image.Image, src_path: Path, box_xy, box_wh) -> None:
    if not src_path.is_file():
        return
    im = Image.open(src_path).convert("RGBA")
    im = im.resize(box_wh, Image.Resampling.LANCZOS)
    bg = _checker_bg(box_wh[0], box_wh[1], cell=12).convert("RGBA")
    comp = Image.alpha_composite(bg, im).convert("RGB")
    dst.paste(comp, box_xy)


def _noise_blend_preview(path_a: Path, path_b: Path, out_w: int, out_h: int) -> Image.Image:
    """Preview how B1 floor_a + floor_b look tiled 2x2 with smooth value-noise blending."""
    a = Image.open(path_a).convert("RGB").resize((out_w // 2, out_h // 2), Image.Resampling.LANCZOS)
    b = Image.open(path_b).convert("RGB").resize((out_w // 2, out_h // 2), Image.Resampling.LANCZOS)
    tile_a = Image.new("RGB", (out_w, out_h))
    tile_b = Image.new("RGB", (out_w, out_h))
    for ty in range(2):
        for tx in range(2):
            tile_a.paste(a, (tx * (out_w // 2), ty * (out_h // 2)))
            tile_b.paste(b, (tx * (out_w // 2), ty * (out_h // 2)))

    mask = Image.new("L", (out_w, out_h), 0)
    px = mask.load()
    for y in range(out_h):
        for x in range(out_w):
            u = x / out_w * 4.2
            v = y / out_h * 4.2
            val = (
                0.5
                + 0.28 * math.sin(u * 1.7 + math.cos(v * 1.4))
                + 0.22 * math.cos(v * 2.1 - math.sin(u * 1.9))
            )
            m = max(0.0, min(1.0, (val - 0.35) / 0.32))
            px[x, y] = int(m * m * (3 - 2 * m) * 255)
    return Image.composite(tile_b, tile_a, mask)


def build_concepts_sheet(out_path: Path) -> bool:
    items = [
        ("B1 · Rivergate Transit", ART_DIR / "concepts/01_zone_transit.png"),
        ("B2 · Drowned Market", ART_DIR / "concepts/02_zone_market.png"),
        ("B3 · Hydroponic Vault", ART_DIR / "concepts/03_zone_hydroponics.png"),
        ("B4 · The Hollow Core", ART_DIR / "concepts/04_zone_core.png"),
    ]
    existing = [(lbl, p) for lbl, p in items if p.is_file()]
    if not existing:
        return False
    cw, ch = 768, 512
    pad = 24
    header = 34
    canvas = Image.new("RGB", (cw * 2 + pad * 3, (ch + header) * 2 + pad * 3), (12, 18, 22))
    draw = ImageDraw.Draw(canvas)
    for idx, (lbl, p) in enumerate(items):
        col = idx % 2
        row = idx // 2
        x = pad + col * (cw + pad)
        y = pad + row * (ch + header + pad)
        draw.text((x + 4, y + 6), lbl, fill=(180, 240, 220))
        if p.is_file():
            im = Image.open(p).convert("RGB").resize((cw, ch), Image.Resampling.LANCZOS)
            canvas.paste(im, (x, y + header))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, optimize=True)
    print(f"[sheet] Saved {out_path}")
    return True


def build_starter_sheet(out_path: Path) -> bool:
    W, H = 1520, 960
    canvas = Image.new("RGB", (W, H), (12, 18, 22))
    draw = ImageDraw.Draw(canvas)

    draw.text((24, 14), "B1 RIVERGATE TRANSIT — Style-Locked Seamless Textures (512x512) + Live Noise-Blended 2x2 Floor Preview", fill=(180, 240, 220))
    tex_items = [
        ("floor_a", ART_DIR / "tex/transit/floor_a.png"),
        ("floor_b", ART_DIR / "tex/transit/floor_b.png"),
        ("wall_a", ART_DIR / "tex/transit/wall_a.png"),
        ("wall_b", ART_DIR / "tex/transit/wall_b.png"),
    ]
    sz = 240
    for i, (lbl, p) in enumerate(tex_items):
        x = 24 + i * (sz + 18)
        y = 44
        if p.is_file():
            im = Image.open(p).convert("RGB").resize((sz, sz), Image.Resampling.LANCZOS)
            canvas.paste(im, (x, y))
        draw.text((x + 4, y + sz + 6), lbl, fill=(210, 225, 220))

    # Noise-blended 2x2 floor simulation on the right!
    fa, fb = ART_DIR / "tex/transit/floor_a.png", ART_DIR / "tex/transit/floor_b.png"
    if fa.is_file() and fb.is_file():
        blend = _noise_blend_preview(fa, fb, 440, 240)
        canvas.paste(blend, (1056, 44))
        draw.text((1060, 44 + 240 + 6), "LIVE NOISE BLEND (floor_a + floor_b, 2x2 tile)", fill=(130, 245, 200))

    # Row 2: B1 Sign + Skill Icons
    draw.text((24, 336), "B1 SIGN DECAL (512x256 RGBA) & ACTIVE SKILL ICONS (256x256 RGBA)", fill=(180, 240, 220))
    _paste_rgba(canvas, ART_DIR / "signs/sign_transit.png", (24, 368), (480, 240))
    draw.text((28, 614), "decal_sign_transit (512x256 RGBA)", fill=(210, 225, 220))

    skills = [
        ("ARC CHAIN", ART_DIR / "ui/icon_skill_arc.png"),
        ("FLARE BURST", ART_DIR / "ui/icon_skill_flare.png"),
        ("OVERDRIVE", ART_DIR / "ui/icon_skill_overdrive.png"),
    ]
    for i, (lbl, p) in enumerate(skills):
        x = 548 + i * 260
        _paste_rgba(canvas, p, (x, 368), (240, 240))
        draw.text((x + 4, 614), lbl, fill=(210, 225, 220))

    # Row 3: 4 Weapon Icons
    draw.text((24, 658), "WEAPON HUD ICONS (256x256 RGBA)", fill=(180, 240, 220))
    weapons = [
        ("1 · HORNET SMG", ART_DIR / "ui/icon_weapon_hornet.png"),
        ("2 · KESTREL RIFLE", ART_DIR / "ui/icon_weapon_kestrel.png"),
        ("3 · BREAKER SHOTGUN", ART_DIR / "ui/icon_weapon_breaker.png"),
        ("4 · LANCE RAILGUN", ART_DIR / "ui/icon_weapon_lance.png"),
    ]
    for i, (lbl, p) in enumerate(weapons):
        x = 24 + i * 260
        _paste_rgba(canvas, p, (x, 688), (220, 220))
        draw.text((x + 4, 914), lbl, fill=(210, 225, 220))

    out_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(out_path, optimize=True)
    print(f"[sheet] Saved {out_path}")
    return True


if __name__ == "__main__":
    build_concepts_sheet(ART_DIR / "preview_concepts.png")
    build_starter_sheet(ART_DIR / "preview_starter_pack.png")
