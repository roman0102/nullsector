#!/usr/bin/env python3
"""Composes side-by-side QA showcase: Original Seinorin Ref | 90s OVA HUD Portrait (RGBA) | 4-Angle Blender 3D Model."""

from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path("/home/antigravity/nullsector/nullsector.kirino")
ART = Path("/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/74a86cbb-3ea6-43eb-8192-b2ed00728ba6")


def checker(w: int, h: int, cell: int = 14) -> Image.Image:
    im = Image.new("RGB", (w, h), (20, 27, 32))
    px = im.load()
    for y in range(h):
        for x in range(w):
            if ((x // cell) + (y // cell)) % 2 == 0:
                px[x, y] = (28, 37, 44)
    return im


def main():
    ref = Image.open(ROOT / "assets/refs/seinorin-avatar.png").convert("RGBA")
    hud = Image.open(ROOT / "art/ui/portrait_hero_rin.png").convert("RGBA")
    m3d = Image.open(ROOT / "models/seinorin_3d_closeup.png").convert("RGB")

    # Top row: Reference (520x520) + 90s OVA Portrait (416x520) side by side, centered over 1440px width
    W = 1440
    top_h = 560
    bot_h = 640
    canvas = Image.new("RGB", (W, top_h + bot_h + 70), (12, 18, 22))
    draw = ImageDraw.Draw(canvas)

    draw.text((28, 10), "SEINORIN — CUSTOM PROTAGONIST PIPELINE (Reference -> 90s OVA 2D HUD Portrait -> Blender 4.0 3D Rigged GLB)", fill=(180, 240, 220))

    # Left card: Original reference
    ref_resized = ref.resize((480, 480), Image.Resampling.LANCZOS)
    ref_bg = Image.alpha_composite(checker(480, 480).convert("RGBA"), ref_resized).convert("RGB")
    canvas.paste(ref_bg, (160, 48))
    draw.text((164, 536), "1. Original Reference (seinorin-avatar.png)", fill=(200, 215, 225))

    # Right card: 90s OVA HUD Portrait
    hud_resized = hud.resize((384, 480), Image.Resampling.LANCZOS)
    hud_bg = Image.alpha_composite(checker(384, 480).convert("RGBA"), hud_resized).convert("RGB")
    canvas.paste(hud_bg, (780, 48))
    draw.text((784, 536), "2. 90s OVA HUD Portrait (512x640 RGBA, E06 PASS)", fill=(130, 245, 200))

    # Bottom row: 4-angle Blender 3D close-up
    draw.text((28, top_h + 12), "3. Blender 4.0 3D Cel-Outlined Rig (mesh_hero_rin.glb — Front 3/4 | Front | Back | 60° Top-Down Gameplay Angle, E06 PASS)", fill=(180, 240, 220))
    canvas.paste(m3d.resize((1440, 640), Image.Resampling.LANCZOS), (0, top_h + 42))

    out_art = ART / "seinorin_character_showcase.png"
    out_proj = ROOT / "models/seinorin_character_showcase.png"
    canvas.save(out_art, optimize=True)
    canvas.save(out_proj, optimize=True)
    print(f"Saved {out_art}")


if __name__ == "__main__":
    main()
