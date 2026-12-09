#!/usr/bin/env python3
"""
NULLSECTOR v0.6 — Studio Nendoroid 3D Texture Atlas Builder for Seinorin
Generates high-resolution 1024x1024 UV textures directly anchored to seinorin-avatar.png:
  - Face albedo (open + blink) for classic / valkyrie / phantom skins
  - Silky anime hair strand albedo (root->tip ombre + angel-ring sheen) for 3 skins
  - Matte velvet gothic dress & tights fabric textures for 3 skins
"""

from __future__ import annotations

import math
import os
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path("/home/antigravity/nullsector")
REF_AVATAR = ROOT / "nullsector.kirino/assets/refs/seinorin-avatar.png"
OUT_DIRS = [
    ROOT / "nullsector.kirino/art/textures/hero",
    ROOT / "web/public/assets/art/textures/hero",
]
ARTIFACT_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/74a86cbb-3ea6-43eb-8192-b2ed00728ba6"
)


def rgb_to_hsv_np(rgb: np.ndarray) -> np.ndarray:
    """rgb in [0,1], shape (..., 3) -> hsv in [0,1]."""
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
    m0 = i == 0
    m1 = i == 1
    m2 = i == 2
    m3 = i == 3
    m4 = i == 4
    m5 = i == 5
    out[m0] = np.stack([v[m0], t[m0], p[m0]], axis=-1)
    out[m1] = np.stack([q[m1], v[m1], p[m1]], axis=-1)
    out[m2] = np.stack([p[m2], v[m2], t[m2]], axis=-1)
    out[m3] = np.stack([p[m3], q[m3], v[m3]], axis=-1)
    out[m4] = np.stack([t[m4], p[m4], v[m4]], axis=-1)
    out[m5] = np.stack([v[m5], p[m5], q[m5]], axis=-1)
    return out


def make_soft_ellipse_mask(
    h: int, w: int, cx: float, cy: float, rx: float, ry: float, feather: float = 0.25
) -> np.ndarray:
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    d = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
    inner = max(0.01, 1.0 - feather)
    alpha = np.clip((1.0 - d) / max(1e-5, 1.0 - inner), 0.0, 1.0)
    # Smoothstep
    return alpha * alpha * (3.0 - 2.0 * alpha)


def build_face_textures(ref_rgba: np.ndarray) -> dict[str, Image.Image]:
    """
    Build 1024x1024 frontal-projection anime chibi face textures for all 3 skins
    (open + blink) faithfully sampling the exact crystal eyes, lashes, blush,
    tiny nose highlight and sweet smile from seinorin-avatar.png.

    UV mapping convention used on the Blender head mesh (front projection):
      u = 0.5 + (x / R_head) * 0.44   (so head x in [-R, +R] -> u in [0.06, 0.94])
      v_blender = 0.5 + (z_local / R_head) * 0.44
      -> In Pillow top-down image coords: y_img = (1.0 - v_blender) * 1024
         Face center (x=0, z_local=0) sits at pixel (512, 512).
    """
    S = 1024
    ref_img = Image.fromarray(ref_rgba)
    # Reference crop centered cleanly on the face:
    # In seinorin-avatar.png (1254x1254):
    #   Left eye center  ~ (480, 706)
    #   Right eye center ~ (798, 702)
    #   Midpoint x       ~ 639, eye y ~ 704, smile y ~ 825
    #   Distance between eye centers ~ 318 px
    # On our 1024x1024 head UV:
    #   Head spans u in [0.06..0.94] -> width ~ 900 px; face width between ears ~ 760 px
    #   Eyes sit slightly below vertical center (z_local ~ -0.06 * R -> y_img ~ 540)
    #   Eye center spacing ~ 320 px (left ~ 352, right ~ 672)
    # Crop a symmetric box around (639, 704) of size 760x760 and scale to 760px -> exact 1:1 crispness!
    cx_ref, cy_ref = 639, 695
    half = 380
    face_patch = ref_img.crop((cx_ref - half, cy_ref - half, cx_ref + half, cy_ref + half))
    # Resize to 820x820 and center onto 1024x1024 at y offset so eyes land at y=558, smile at y=690
    patch_sz = 820
    face_patch = face_patch.resize((patch_sz, patch_sz), Image.Resampling.LANCZOS)
    patch_arr = np.array(face_patch, dtype=np.float32) / 255.0

    # Sample reference cheek/nose porcelain skin base color (warm peach cream)
    # Normalize slight lighting gradient in patch so it blends invisibly into uniform base skin
    skin_base = np.array([0.992, 0.875, 0.835], dtype=np.float32)  # #fde0d5 warm Nendoroid porcelain

    canvas = np.zeros((S, S, 3), dtype=np.float32)
    canvas[:, :] = skin_base

    # Add subtle porcelain depth shading across the head UV (warm soft subsurface at ears/chin/forehead)
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    nx = (xx - S * 0.5) / (S * 0.45)
    ny = (yy - S * 0.5) / (S * 0.45)
    rad = np.sqrt(nx * nx + ny * ny)
    # Gentle warm blush tint around perimeter + soft cool-lavender forehead hairline shadow
    rim_warm = np.clip((rad - 0.58) / 0.55, 0.0, 1.0)
    canvas[..., 0] = np.clip(canvas[..., 0] - rim_warm * 0.025, 0, 1)
    canvas[..., 1] = np.clip(canvas[..., 1] - rim_warm * 0.055, 0, 1)
    canvas[..., 2] = np.clip(canvas[..., 2] - rim_warm * 0.055, 0, 1)

    # Soft subtle bang-cast ambient shadow across upper forehead (classic anime 3D trick!)
    forehead_band = np.clip((0.44 - (yy / S)) / 0.16, 0.0, 1.0)
    forehead_fade = np.clip(1.0 - np.abs(nx) * 0.85, 0.0, 1.0)
    fh_mask = forehead_band * forehead_fade * 0.11
    canvas = canvas * (1.0 - fh_mask[..., None]) + np.array([0.84, 0.77, 0.86], dtype=np.float32) * fh_mask[..., None]

    # Place patch coordinates onto 1024x1024 canvas
    ox = (S - patch_sz) // 2  # 102
    oy = 148  # so ref cy=695 -> patch y=410 -> canvas y=558

    # Construct surgical feathered masks inside patch_sz (820x820) for ONLY unobstructed facial features:
    # Ref coordinates -> patch coordinates: px = (rx - 259) * (820/760), py = (ry - 315) * (820/760)
    scale = patch_sz / (half * 2.0)

    def to_p(rx: float, ry: float) -> tuple[float, float]:
        return (rx - (cx_ref - half)) * scale, (ry - (cy_ref - half)) * scale

    # Left eye center ~(476, 704), rx~108, ry~80 (tight above upper lid so bangs at x=560 are excluded)
    le_x, le_y = to_p(476, 702)
    m_le = make_soft_ellipse_mask(patch_sz, patch_sz, le_x, le_y, 114 * scale, 82 * scale, feather=0.22)
    # Trim any tiny strand edge at top-left/top-right of left eye
    py_grid, px_grid = np.mgrid[0:patch_sz, 0:patch_sz].astype(np.float32)
    # Exclude center bang wedge (rx in [548..698], ry < 688)
    bx0, by0 = to_p(558, 682)
    bx1, by1 = to_p(702, 682)
    # Right eye center ~(800, 700), rx~112, ry~82
    re_x, re_y = to_p(798, 698)
    m_re = make_soft_ellipse_mask(patch_sz, patch_sz, re_x, re_y, 116 * scale, 84 * scale, feather=0.22)

    # Suppress any stray hair pixels (silvery-white/lavender high luminance & low red-blue warmness) outside the sclera
    pr, pg, pb = patch_arr[..., 0], patch_arr[..., 1], patch_arr[..., 2]
    # Note: white sclera is inside eye ellipse; we only exclude pixels above the upper lash line near inner brow!
    # Check exact top-center bang tip around (639, 660): safely excluded by keeping m_le & m_re tightly fitted!
    bang_cut_l = np.clip(((px_grid - to_p(572, 0)[0]) / (18 * scale)), 0.0, 1.0) * np.clip(
        ((to_p(0, 684)[1] - py_grid) / (20 * scale)), 0.0, 1.0
    )
    bang_cut_r = np.clip(((to_p(698, 0)[0] - px_grid) / (18 * scale)), 0.0, 1.0) * np.clip(
        ((to_p(0, 678)[1] - py_grid) / (20 * scale)), 0.0, 1.0
    )
    m_le = m_le * (1.0 - bang_cut_l)
    m_re = m_re * (1.0 - bang_cut_r)

    # Also exclude outer-side hair curling right next to outer lashes:
    # Left cheek hair is at rx < 368; right cheek hair is at rx > 908
    outer_l = np.clip((px_grid - to_p(372, 0)[0]) / (16 * scale), 0.0, 1.0)
    outer_r = np.clip((to_p(906, 0)[0] - px_grid) / (16 * scale), 0.0, 1.0)
    m_le = m_le * outer_l
    m_re = m_re * outer_r

    # Cheeks + nose + smile region (rx ~ 639, ry ~ 802, wide soft ellipse strictly below hair!)
    cm_x, cm_y = to_p(639, 800)
    m_mid = make_soft_ellipse_mask(patch_sz, patch_sz, cm_x, cm_y, 215 * scale, 70 * scale, feather=0.35)
    # Nose highlight bridge
    ns_x, ns_y = to_p(639, 768)
    m_nose = make_soft_ellipse_mask(patch_sz, patch_sz, ns_x, ns_y, 58 * scale, 40 * scale, feather=0.45)

    # Cheek blushes (left & right soft ovals under the eyes)
    bl_x, bl_y = to_p(485, 792)
    br_x, br_y = to_p(788, 790)
    m_bl = make_soft_ellipse_mask(patch_sz, patch_sz, bl_x, bl_y, 82 * scale, 40 * scale, feather=0.45)
    m_br = make_soft_ellipse_mask(patch_sz, patch_sz, br_x, br_y, 82 * scale, 40 * scale, feather=0.45)

    # Color-match the patch's skin perimeter to skin_base so the seam is 100% invisible!
    sample_x, sample_y = int(to_p(639, 775)[0]), int(to_p(639, 775)[1])
    patch_skin = patch_arr[sample_y - 12 : sample_y + 12, sample_x - 24 : sample_x + 24, :3].mean(axis=(0, 1))
    # Gentle additive offset only on skin-colored pixels, preserving pure black lashes and crystal eyes
    skin_delta = skin_base - patch_skin
    patch_matched = np.clip(patch_arr[..., :3] + skin_delta * 0.55, 0.0, 1.0)

    # Combined mask for open eyes
    m_open = np.clip(np.maximum.reduce([m_le, m_re, m_mid, m_nose, m_bl, m_br]), 0.0, 1.0)
    # Combined mask for blink base (strictly below the lower eye rim so zero iris sliver peeks out!)
    below_eyes = np.clip((py_grid - to_p(0, 766)[1]) / (18 * scale), 0.0, 1.0)
    m_blink_base = np.clip(np.maximum.reduce([m_mid, m_nose, m_bl, m_br]), 0.0, 1.0) * below_eyes

    def compose_skin(skin_key: str, hue_target: float | None, sat_boost: float = 1.0) -> tuple[Image.Image, Image.Image]:
        patch_rgb = patch_matched.copy()
        if hue_target is not None:
            # Shift ONLY the violet/purple crystal iris pixels inside eye masks!
            hsv = rgb_to_hsv_np(patch_rgb)
            eye_zone = np.maximum(m_le, m_re) > 0.15
            # Violet/purple iris hue in [0.64, 0.90] with saturation > 0.22
            is_iris = eye_zone & (hsv[..., 0] >= 0.62) & (hsv[..., 0] <= 0.92) & (hsv[..., 1] > 0.18)
            # Preserve internal hue richness (blue-violet -> magenta variation) around target hue
            base_center = 0.74
            new_h = (hue_target + (hsv[..., 0] - base_center) * 0.55) % 1.0
            hsv[..., 0] = np.where(is_iris, new_h, hsv[..., 0])
            hsv[..., 1] = np.where(is_iris, np.clip(hsv[..., 1] * sat_boost, 0.0, 1.0), hsv[..., 1])
            patch_rgb = hsv_to_rgb_np(hsv)

        # Open face
        out_open = canvas.copy()
        roi = out_open[oy : oy + patch_sz, ox : ox + patch_sz]
        out_open[oy : oy + patch_sz, ox : ox + patch_sz] = roi * (1.0 - m_open[..., None]) + patch_rgb * m_open[..., None]

        open_img = Image.fromarray((np.clip(out_open, 0, 1) * 255).astype(np.uint8), mode="RGB")
        # Draw delicate anime eyebrows cleanly on the forehead right above the eyes!
        brow_col = {
            "classic": (138, 118, 146),
            "valkyrie": (110, 134, 158),
            "phantom": (144, 108, 120),
        }[skin_key]
        d_open = ImageDraw.Draw(open_img, "RGBA")
        # Left & right gentle arched brows matching seinorin-avatar.png
        for side in (-1, 1):
            pts = []
            for t in np.linspace(0.0, 1.0, 20):
                bx = S * 0.5 + side * (86 + t * 145)
                by = 438 - math.sin(t * math.pi) * 18 + t * 8
                pts.append((bx, by))
            d_open.line(pts, fill=brow_col + (210,), width=9, joint="curve")

        # Blink face (adorable happy curved closed-eye arcs!)
        out_blink = canvas.copy()
        roi_b = out_blink[oy : oy + patch_sz, ox : ox + patch_sz]
        out_blink[oy : oy + patch_sz, ox : ox + patch_sz] = (
            roi_b * (1.0 - m_blink_base[..., None]) + patch_rgb * m_blink_base[..., None]
        )
        blink_img = Image.fromarray((np.clip(out_blink, 0, 1) * 255).astype(np.uint8), mode="RGB")
        d_blink = ImageDraw.Draw(blink_img, "RGBA")
        for side in (-1, 1):
            # Eyebrow
            bpts = []
            for t in np.linspace(0.0, 1.0, 20):
                bx = S * 0.5 + side * (86 + t * 145)
                by = 446 - math.sin(t * math.pi) * 16 + t * 8
                bpts.append((bx, by))
            d_blink.line(bpts, fill=brow_col + (210,), width=9, joint="curve")

            # Happy curved closed eyelash arc
            epts = []
            for t in np.linspace(0.0, 1.0, 28):
                ex = S * 0.5 + side * (78 + t * 172)
                ey = 582 - math.sin(t * math.pi) * 34
                epts.append((ex, ey))
            d_blink.line(epts, fill=(42, 24, 30, 255), width=18, joint="curve")
            # Cute outer flick lash
            fx = S * 0.5 + side * 248
            d_blink.line([(fx - side * 8, 578), (fx + side * 18, 566)], fill=(42, 24, 30, 255), width=11)
            # Soft eyelid shadow crease
            cpts = [(p[0], p[1] - 20) for p in epts[4:-4]]
            d_blink.line(cpts, fill=(208, 152, 142, 140), width=5, joint="curve")

        return open_img, blink_img

    results: dict[str, Image.Image] = {}
    configs = [
        ("classic", None, 1.0),
        ("valkyrie", 0.54, 1.05),   # Ice-sapphire cyan irises
        ("phantom", 0.96, 1.12),    # Crimson-rose irises
    ]
    for skin_key, h_target, s_boost in configs:
        op, bl = compose_skin(skin_key, h_target, s_boost)
        results[f"hero_rin_face_{skin_key}.png"] = op
        results[f"hero_rin_face_{skin_key}_blink.png"] = bl
    return results


def build_hair_textures() -> dict[str, Image.Image]:
    """
    Build 1024x1024 silky anime hair-strand textures where UV v=0 is root (top)
    and v=1 is tip (bottom, Pillow y=1023 -> wait: Blender UV v=0 is BOTTOM of image,
    v=1 is TOP of image!).
    So on our Blender curves:
      v = 1.0 -> hair ROOT (top of image, y = 0)
      v = 0.0 -> hair TIP  (bottom of image, y = 1023)
    """
    S = 1024
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    t = yy / float(S - 1)  # 0 at root (top), 1 at tip (bottom)
    u = xx / float(S - 1)

    # Multi-frequency fine longitudinal silk strand striations
    rng = np.random.default_rng(42)
    strand_1d = np.zeros(S, dtype=np.float32)
    for freq, amp in [(18, 0.35), (42, 0.28), (96, 0.22), (180, 0.15)]:
        phase = rng.uniform(0, 2 * math.pi)
        strand_1d += np.sin(2 * math.pi * freq * np.linspace(0, 1, S, dtype=np.float32) + phase) * amp
    strand_1d = (strand_1d - strand_1d.mean()) / (strand_1d.std() + 1e-5)
    strand_2d = np.broadcast_to(strand_1d[None, :], (S, S))

    # Subtle curved anime angel-ring specular halo band around t = 0.24..0.38
    halo_center = 0.28 + 0.03 * np.sin(u * math.pi * 6.0)
    halo = np.exp(-((t - halo_center) / 0.065) ** 2) * (0.65 + 0.35 * np.clip(strand_2d * 0.4 + 0.5, 0, 1))

    # Gentle root occlusion + midtone warmth + vibrant pastel tip ombre!
    root_ao = np.exp(-((t / 0.12) ** 2)) * 0.16
    tip_blend = np.clip((t - 0.62) / 0.34, 0.0, 1.0)
    tip_blend = tip_blend * tip_blend * (3.0 - 2.0 * tip_blend)
    deep_tip = np.clip((t - 0.82) / 0.18, 0.0, 1.0)

    palettes = {
        "classic": {
            "root": np.array([0.84, 0.78, 0.90], dtype=np.float32),   # Soft cool lavender root shadow
            "mid": np.array([0.93, 0.91, 0.96], dtype=np.float32),    # Pearlescent silver-cream (never blows out!)
            "tip": np.array([0.68, 0.45, 0.96], dtype=np.float32),    # Vibrant pastel violet-lavender
            "deep": np.array([0.52, 0.28, 0.88], dtype=np.float32),   # Rich violet tip edge
            "halo": np.array([0.99, 0.98, 1.00], dtype=np.float32),
        },
        "valkyrie": {
            "root": np.array([0.78, 0.86, 0.94], dtype=np.float32),
            "mid": np.array([0.92, 0.95, 0.98], dtype=np.float32),
            "tip": np.array([0.28, 0.78, 0.96], dtype=np.float32),    # Icy arctic cyan tips
            "deep": np.array([0.14, 0.58, 0.88], dtype=np.float32),
            "halo": np.array([0.98, 1.00, 1.00], dtype=np.float32),
        },
        "phantom": {
            "root": np.array([0.88, 0.78, 0.82], dtype=np.float32),
            "mid": np.array([0.95, 0.91, 0.93], dtype=np.float32),
            "tip": np.array([0.96, 0.36, 0.56], dtype=np.float32),    # Rose-crimson tips
            "deep": np.array([0.82, 0.18, 0.38], dtype=np.float32),
            "halo": np.array([1.00, 0.97, 0.98], dtype=np.float32),
        },
    }

    out: dict[str, Image.Image] = {}
    for name, pal in palettes.items():
        col = np.broadcast_to(pal["mid"][None, None, :], (S, S, 3)).copy()
        # Blend root AO
        col = col * (1.0 - root_ao[..., None]) + pal["root"][None, None, :] * root_ao[..., None]
        # Blend tip ombre
        col = col * (1.0 - tip_blend[..., None]) + pal["tip"][None, None, :] * tip_blend[..., None]
        col = col * (1.0 - deep_tip[..., None] * 0.55) + pal["deep"][None, None, :] * (deep_tip[..., None] * 0.55)
        # Subtle longitudinal silky strand contrast
        col = np.clip(col + strand_2d[..., None] * 0.026, 0.0, 1.0)
        # Soft angel-ring sheen
        col = np.clip(col * (1.0 - halo[..., None] * 0.22) + pal["halo"][None, None, :] * (halo[..., None] * 0.28), 0.0, 0.98)
        out[f"hero_rin_hair_{name}.png"] = Image.fromarray((col * 255).astype(np.uint8), mode="RGB")
    return out


def build_dress_textures() -> dict[str, Image.Image]:
    """
    Build 512x512 fine matte velvet fabric textures with delicate pleat & hem trim detail
    (UV v=1 top bodice -> v=0 bottom skirt hem).
    """
    S = 512
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    t = yy / float(S - 1)  # 0 top, 1 bottom hem
    u = xx / float(S - 1)

    # Fine micro-velvet weave + soft vertical pleat ambient shading
    rng = np.random.default_rng(77)
    weave = rng.normal(0.0, 0.012, size=(S, S)).astype(np.float32)
    pleat_ao = np.sin(u * math.pi * 24.0) * 0.045 * np.clip((t - 0.35) / 0.25, 0.0, 1.0)

    # Subtle bottom skirt accent trim line right near the hem (t ~ 0.90..0.94)
    hem_trim = np.exp(-(((t - 0.91) / 0.016) ** 2))
    # Subtle waist ribbon shade (t ~ 0.38..0.44)
    waist_band = np.exp(-(((t - 0.41) / 0.035) ** 2))

    palettes = {
        "classic": {
            "base": np.array([0.13, 0.12, 0.17], dtype=np.float32),   # Rich gothic charcoal-violet velvet (not flat black!)
            "trim": np.array([0.52, 0.35, 0.88], dtype=np.float32),   # Soft violet hem stitch
            "waist": np.array([0.08, 0.07, 0.12], dtype=np.float32),
        },
        "valkyrie": {
            "base": np.array([0.16, 0.26, 0.42], dtype=np.float32),   # Arctic sapphire velvet
            "trim": np.array([0.48, 0.86, 0.98], dtype=np.float32),   # Ice-cyan trim
            "waist": np.array([0.10, 0.17, 0.30], dtype=np.float32),
        },
        "phantom": {
            "base": np.array([0.18, 0.09, 0.14], dtype=np.float32),   # Deep wine-obsidian velvet
            "trim": np.array([0.92, 0.28, 0.46], dtype=np.float32),   # Crimson rose trim
            "waist": np.array([0.11, 0.05, 0.08], dtype=np.float32),
        },
    }

    out: dict[str, Image.Image] = {}
    for name, pal in palettes.items():
        col = np.broadcast_to(pal["base"][None, None, :], (S, S, 3)).copy()
        col = col + pleat_ao[..., None] + weave[..., None]
        col = col * (1.0 - waist_band[..., None] * 0.55) + pal["waist"][None, None, :] * (waist_band[..., None] * 0.55)
        col = col * (1.0 - hem_trim[..., None] * 0.78) + pal["trim"][None, None, :] * (hem_trim[..., None] * 0.78)
        col = np.clip(col, 0.0, 1.0)
        out[f"hero_rin_dress_{name}.png"] = Image.fromarray((col * 255).astype(np.uint8), mode="RGB")
    return out


def main() -> None:
    ref_rgba = np.array(Image.open(REF_AVATAR).convert("RGBA"))
    textures: dict[str, Image.Image] = {}
    textures.update(build_face_textures(ref_rgba))
    textures.update(build_hair_textures())
    textures.update(build_dress_textures())

    for d in OUT_DIRS:
        d.mkdir(parents=True, exist_ok=True)
        for fname, img in textures.items():
            img.save(d / fname, optimize=True)

    # Compose a QA contact sheet in scratch to inspect face/blink/hair/dress textures immediately!
    sheet = Image.new("RGB", (1536, 1024), (24, 26, 36))
    slots = [
        ("hero_rin_face_classic.png", (0, 0)),
        ("hero_rin_face_classic_blink.png", (512, 0)),
        ("hero_rin_face_valkyrie.png", (1024, 0)),
        ("hero_rin_face_phantom.png", (0, 512)),
        ("hero_rin_hair_classic.png", (512, 512)),
        ("hero_rin_dress_classic.png", (1024, 512)),
    ]
    for fname, pos in slots:
        im = textures[fname].resize((512, 512), Image.Resampling.LANCZOS)
        sheet.paste(im, pos)
    qa_path = ARTIFACT_DIR / "scratch" / "seinorin_3d_textures_qa.png"
    qa_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(qa_path)
    print(f"Generated {len(textures)} textures -> {OUT_DIRS[0]} & {OUT_DIRS[1]}")
    print(f"QA sheet -> {qa_path}")


if __name__ == "__main__":
    main()
