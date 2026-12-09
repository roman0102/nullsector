#!/usr/bin/env python3
"""
NULLSECTOR v0.5 HD-2D Designer-Toy Sprite Pipeline
- Chroma-key green-screen matting with enclosed-hole cleanup + cinematic green despill
- Bottom-center baseline anchoring for zero-jitter 8-direction turnaround + run animation
- Packs Seinorin 5x2 (S, SE, E, NE, N x Idle/Run) sprite atlases + Valkyrie Frost & Phantom Zero skins
- Processes all 8 enemies + 3 bosses into crisp transparent RGBA sprites
- Emits visual QA contact sheet on dark cyber checkerboard for inspection
"""

from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ARTIFACT_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/74a86cbb-3ea6-43eb-8192-b2ed00728ba6"
)
KIRINO_SPRITES = Path("/home/antigravity/nullsector/nullsector.kirino/art/sprites")
WEB_SPRITES = Path("/home/antigravity/nullsector/web/public/assets/art/sprites")

HERO_FRAMES = {
    # (col, row): filename
    (0, 0): "seinorin_dir_s_1796794546337.jpg",
    (1, 0): "seinorin_dir_se_1796794571636.jpg",
    (2, 0): "seinorin_dir_e_1796794585845.jpg",
    (3, 0): "seinorin_dir_ne_1796794601834.jpg",
    (4, 0): "seinorin_dir_n_1796794618673.jpg",
    (0, 1): "seinorin_run_s_1796794887080.jpg",
    (1, 1): "seinorin_run_se_1796794851633.jpg",
    (2, 1): "seinorin_run_e_1796794673882.jpg",
    (3, 1): "seinorin_run_ne_1796794661760.jpg",
    (4, 1): "seinorin_run_n_1796794853429.jpg",
}

UNIT_SPRITES = [
    # (output_name, source_file, size, protect_olive)
    ("sprite_enemy_skitter", "enemy_skitter_toy_1796794845950.jpg", 512, False),
    ("sprite_enemy_kite", "enemy_kite_toy_1796794847179.jpg", 512, False),
    ("sprite_enemy_ram", "enemy_ram_toy_1796794854990.jpg", 512, False),
    ("sprite_enemy_warden", "enemy_warden_toy_1796794885250.jpg", 512, False),
    ("sprite_enemy_hollow_blade", "enemy_hollow_blade_toy_1796794887465.jpg", 512, False),
    ("sprite_enemy_ox_mech", "enemy_ox_mech_toy_1796794894819.jpg", 512, True),
    ("sprite_enemy_sniper", "enemy_sniper_toy_1796794907965.jpg", 512, False),
    ("sprite_enemy_pyro", "enemy_pyro_toy_1796794892845.jpg", 512, False),
    ("sprite_boss_kurogane", "boss_kurogane_toy_1796794655648.jpg", 768, False),
    ("sprite_boss_vermilion", "boss_vermilion_toy_1796794811128.jpg", 768, False),
    ("sprite_boss_matriarch", "boss_matriarch_toy_1796794658541.jpg", 768, False),
]


def chroma_key_green(img: Image.Image, protect_olive: bool = False) -> Image.Image:
    """High-precision green screen keying + enclosed pure-green hole cleanup + edge despill."""
    arr = np.asarray(img.convert("RGBA"), dtype=np.float32).copy()
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    max_rb = np.maximum(r, b)
    greenness = g - max_rb  # Pure chroma green (#00FF00) has greenness ~255; olive armor has ~10-25.

    # 1) Identify definite chroma-green background pixels (including enclosed gaps between legs/arms/hair)
    # Tight threshold inside image so olive armor or cyan glows are NEVER touched.
    hard_bg = (greenness > 85.0) & (g > 155.0) & (max_rb < 165.0)

    # 2) Exterior flood-fill with slightly gentler threshold to catch compressed/shaded edge halo
    h, w = hard_bg.shape
    soft_cand = (greenness > 42.0) & (g > 110.0)
    visited = np.zeros((h, w), dtype=bool)
    q = deque()
    for x in range(w):
        for y in (0, h - 1):
            if soft_cand[y, x] and not visited[y, x]:
                visited[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if soft_cand[y, x] and not visited[y, x]:
                visited[y, x] = True
                q.append((y, x))
    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and soft_cand[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    bg_mask = visited | hard_bg

    # 3) Dilate bg_mask by 3 pixels to define the fringe/edge matting band
    def dilate_once(m: np.ndarray) -> np.ndarray:
        out = m.copy()
        out[1:, :] |= m[:-1, :]
        out[:-1, :] |= m[1:, :]
        out[:, 1:] |= m[:, :-1]
        out[:, :-1] |= m[:, 1:]
        return out

    fringe1 = dilate_once(bg_mask) & (~bg_mask)
    fringe2 = dilate_once(bg_mask | fringe1) & (~bg_mask)
    fringe3 = dilate_once(bg_mask | fringe2) & (~bg_mask)

    alpha = np.full((h, w), 255.0, dtype=np.float32)
    alpha[bg_mask] = 0.0

    # Smooth alpha ramp across 2-pixel fringe based on greenness
    f_alpha = np.clip(1.0 - (greenness - 18.0) / 56.0, 0.0, 1.0) * 255.0
    alpha[fringe2] = np.minimum(alpha[fringe2], np.where(greenness[fringe2] > 18.0, f_alpha[fringe2], 255.0))
    # Slight clean-up on 1px immediate border if still strongly green
    alpha[fringe1] = np.where(greenness[fringe1] > 42.0, 0.0, alpha[fringe1])

    # 4) Cinematic green despill (kills green rim reflection on white hair & dark boots!)
    # Apply strongly in 3px fringe, and subtly everywhere for non-olive characters
    despill_mask = fringe3 if protect_olive else (greenness > 12.0)
    avg_rb = 0.5 * (r + b)
    # For white hair or dark boots, clamp G down toward max(R,B) / avg(R,B)
    g_limit_fringe = np.maximum(avg_rb, max_rb * 0.94)
    g_limit_inner = max_rb + 6.0

    g_new = g.copy()
    if not protect_olive:
        g_new = np.where(despill_mask, np.minimum(g_new, g_limit_inner), g_new)
    g_new = np.where(fringe3, np.minimum(g_new, g_limit_fringe), g_new)

    # Also nudge slightly desaturated semi-transparent fringe pixels away from bright green
    arr[:, :, 1] = g_new
    arr[:, :, 3] = alpha

    # Zero RGB on fully transparent pixels to prevent mipmap/bilinear green bleeding in WebGL!
    trans = alpha <= 2.0
    arr[trans, 0] = 0.0
    arr[trans, 1] = 0.0
    arr[trans, 2] = 0.0
    arr[trans, 3] = 0.0

    # Premultiply-safe color bleed into 1px transparent border? Wait: better keep crisp color on alpha>0
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8), mode="RGBA")


def trim_and_anchor(rgba: Image.Image, target_size: int, fill_height_ratio: float = 0.88, bottom_pad_ratio: float = 0.03) -> Image.Image:
    """Tightly trims alpha bbox, scales consistently by height/width, and anchors bottom-center."""
    arr = np.asarray(rgba)
    ys, xs = np.where(arr[:, :, 3] > 24)
    if len(xs) == 0:
        return Image.new("RGBA", (target_size, target_size), (0, 0, 0, 0))
    x0, x1 = int(xs.min()), int(xs.max()) + 1
    y0, y1 = int(ys.min()), int(ys.max()) + 1
    cropped = rgba.crop((x0, y0, x1, y1))

    cw, ch = cropped.size
    max_h = int(target_size * fill_height_ratio)
    max_w = int(target_size * 0.92)
    scale = min(max_h / ch, max_w / cw)
    nw = max(1, int(round(cw * scale)))
    nh = max(1, int(round(ch * scale)))
    resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)

    canvas = Image.new("RGBA", (target_size, target_size), (0, 0, 0, 0))
    # Compute horizontal center of mass of the bottom 65% (body+feet) so gun muzzle doesn't skew centering
    r_arr = np.asarray(resized)
    body_slice = r_arr[int(nh * 0.35):, :, 3]
    by, bx = np.where(body_slice > 30)
    if len(bx) > 0:
        com_x = float(bx.mean())
    else:
        com_x = nw * 0.5
    ox = int(round(target_size * 0.5 - com_x))
    ox = max(2, min(target_size - nw - 2, ox))
    oy = target_size - nh - int(round(target_size * bottom_pad_ratio))
    canvas.alpha_composite(resized, (ox, oy))
    return canvas


def rgb_to_hsv_np(rgb: np.ndarray):
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]
    maxc = np.maximum(np.maximum(r, g), b)
    minc = np.minimum(np.minimum(r, g), b)
    v = maxc
    deltac = maxc - minc
    s = np.where(maxc > 1e-5, deltac / np.maximum(maxc, 1e-5), 0.0)
    h = np.zeros_like(maxc)
    mask = deltac > 1e-5
    rm = mask & (maxc == r)
    gm = mask & (maxc == g)
    bm = mask & (maxc == b)
    h[rm] = ((g[rm] - b[rm]) / deltac[rm]) % 6.0
    h[gm] = ((b[gm] - r[gm]) / deltac[gm]) + 2.0
    h[bm] = ((r[bm] - g[bm]) / deltac[bm]) + 4.0
    h = (h / 6.0) % 1.0
    return h, s, v


def hsv_to_rgb_np(h: np.ndarray, s: np.ndarray, v: np.ndarray) -> np.ndarray:
    h6 = (h % 1.0) * 6.0
    i = np.floor(h6).astype(np.int32)
    f = h6 - i
    p = v * (1.0 - s)
    q = v * (1.0 - f * s)
    t = v * (1.0 - (1.0 - f) * s)
    r = np.choose(i % 6, [v, q, p, p, t, v])
    g = np.choose(i % 6, [t, v, v, q, p, p])
    b = np.choose(i % 6, [p, p, t, v, v, q])
    return np.stack([r, g, b], axis=-1)


def apply_hero_skin(sheet: Image.Image, skin: str) -> Image.Image:
    """
    Precision HSV region recoloring for Seinorin tactical skins:
    - Preserves warm peach skin tones & silver-white hair highlights untouched
    - Remaps violet-lavender accents (hair tips, eyes, hairclip, pendant, boot trim, gun stripe)
    - For Valkyrie Frost, transforms the dark velvet dress/boots into glacier-white/ice-blue couture!
    """
    arr = np.asarray(sheet, dtype=np.float32).copy()
    alpha = arr[:, :, 3]
    rgb = arr[:, :, :3] / 255.0
    h, s, v = rgb_to_hsv_np(rgb)

    # Violet/lavender/purple mask: hue in [0.66, 0.88] (~238°..317°), saturation > 0.14
    purple_w = np.clip((s - 0.12) / 0.16, 0.0, 1.0) * (
        np.clip((h - 0.64) / 0.05, 0.0, 1.0) * np.clip((0.90 - h) / 0.05, 0.0, 1.0)
    )

    # Warm skin protection mask (peach/pink cheeks & arms): hue near 0.94..1.0 or 0.0..0.11
    is_warm_hue = (h < 0.11) | (h > 0.92)
    skin_protect = np.where(is_warm_hue & (v > 0.42) & (s > 0.06), 1.0, 0.0)

    if skin == "valkyrie":
        # 1) Shift lavender/violet hair tips, clip, eyes, trim -> crisp glacier ice-cyan (hue ~0.545)
        h_new = h * (1.0 - purple_w) + (0.545 + (h - 0.76) * 0.25) * purple_w
        s_new = s * (1.0 - purple_w * 0.12) + np.minimum(0.95, s * 1.15) * (purple_w * 0.12)
        v_new = v * (1.0 - purple_w * 0.15) + np.minimum(1.0, v * 1.18) * (purple_w * 0.15)

        # 2) Shift dark velvet dress & boots into smooth arctic-glacier sapphire velvet (zero noise amplification!)
        yy = (np.arange(arr.shape[0]) % 512)[:, None]
        below_face = np.clip((yy - 242.0) / 22.0, 0.0, 1.0)
        # Protect warm skin & translucent stockings (skin_protect or warm/tan hue)
        is_skin_or_tights = ((h < 0.14) | (h > 0.89)) & (s > 0.05) & (v > 0.14)
        cloth_w = (
            below_face
            * np.clip((0.36 - v) / 0.14, 0.0, 1.0)
            * np.clip((0.35 - s) / 0.15, 0.0, 1.0)
            * np.where(is_skin_or_tights, 0.0, 1.0)
            * (1.0 - purple_w)
        )
        # Smoothly lift deep black into rich frost-azure velvet (keeps natural fabric smoothness 100% intact)
        v_glacier = np.clip(v * 1.45 + 0.16, 0.16, 0.68)
        s_glacier = 0.42 * (1.0 - np.clip(v * 1.5, 0.0, 0.55)) + 0.16
        h_glacier = 0.568

        h_final = h_new * (1.0 - cloth_w) + h_glacier * cloth_w
        s_final = s_new * (1.0 - cloth_w) + s_glacier * cloth_w
        v_final = v_new * (1.0 - cloth_w) + v_glacier * cloth_w

        rgb_out = hsv_to_rgb_np(h_final, np.clip(s_final, 0, 1), np.clip(v_final, 0, 1))

    elif skin == "phantom":
        # 1) Shift lavender/violet hair tips, hairclip, eyes, trim -> electric crimson-rose (hue ~0.975)
        h_new = h * (1.0 - purple_w) + ((0.975 + (h - 0.76) * 0.18) % 1.0) * purple_w
        s_new = np.clip(s * (1.0 + purple_w * 0.28), 0.0, 1.0)
        v_new = np.clip(v * (1.0 + purple_w * 0.06), 0.0, 1.0)

        # 2) Subtle cool obsidian contrast polish on outfit (keeps white collar crisp & hair silver-ash)
        yy = (np.arange(arr.shape[0]) % 512)[:, None]
        below_face = np.clip((yy - 230.0) / 28.0, 0.0, 1.0)
        dark_cloth = below_face * np.clip((0.28 - v) / 0.10, 0.0, 1.0) * (1.0 - skin_protect) * (1.0 - purple_w)
        v_new = v_new * (1.0 - dark_cloth * 0.18)

        rgb_out = hsv_to_rgb_np(h_new, s_new, v_new)
    else:
        rgb_out = rgb

    out = np.zeros_like(arr)
    out[:, :, :3] = np.clip(rgb_out * 255.0, 0, 255)
    out[:, :, 3] = alpha
    out[alpha <= 2.0, :3] = 0.0
    return Image.fromarray(out.astype(np.uint8), mode="RGBA")


def make_checker_bg(w: int, h: int, tile: int = 24) -> Image.Image:
    y, x = np.indices((h, w))
    c = ((x // tile) + (y // tile)) % 2
    bg = np.zeros((h, w, 3), dtype=np.uint8)
    bg[c == 0] = (24, 30, 42)
    bg[c == 1] = (32, 40, 56)
    return Image.fromarray(bg, mode="RGB")


def main():
    KIRINO_SPRITES.mkdir(parents=True, exist_ok=True)
    WEB_SPRITES.mkdir(parents=True, exist_ok=True)

    # 1) Build Seinorin 5x2 HD-2D sprite sheet (2560 x 1024)
    cell = 512
    sheet = Image.new("RGBA", (cell * 5, cell * 2), (0, 0, 0, 0))
    for (col, row), fname in HERO_FRAMES.items():
        src_path = ARTIFACT_DIR / fname
        print(f"Keying hero ({col},{row}): {fname}")
        raw = Image.open(src_path)
        keyed = chroma_key_green(raw, protect_olive=False)
        anchored = trim_and_anchor(keyed, cell, fill_height_ratio=0.87, bottom_pad_ratio=0.03)
        sheet.alpha_composite(anchored, (col * cell, row * cell))

    # Save classic + Valkyrie + Phantom skin atlases
    for skin_name, out_fn in [
        ("classic", "sprite_hero_rin_classic.png"),
        ("valkyrie", "sprite_hero_rin_valkyrie.png"),
        ("phantom", "sprite_hero_rin_phantom.png"),
    ]:
        img_skin = sheet if skin_name == "classic" else apply_hero_skin(sheet, skin_name)
        img_skin.save(KIRINO_SPRITES / out_fn, optimize=True)
        img_skin.save(WEB_SPRITES / out_fn, optimize=True)
        print(f"Saved {out_fn}: {img_skin.size}")

    # 2) Build all 8 enemies + 3 bosses
    processed_units = []
    for out_name, fname, size, protect_olive in UNIT_SPRITES:
        src_path = ARTIFACT_DIR / fname
        print(f"Keying unit: {out_name} ({size}px, olive={protect_olive})")
        raw = Image.open(src_path)
        keyed = chroma_key_green(raw, protect_olive=protect_olive)
        anchored = trim_and_anchor(keyed, size, fill_height_ratio=0.88, bottom_pad_ratio=0.03)
        out_fn = f"{out_name}.png"
        anchored.save(KIRINO_SPRITES / out_fn, optimize=True)
        anchored.save(WEB_SPRITES / out_fn, optimize=True)
        processed_units.append((out_name, anchored))

    # 3) Build a crisp QA Contact Sheet on dark cyber checkerboard so we can visually inspect EVERY edge!
    # Top block: Classic (5x2 scaled to 200px) + Valkyrie row0 + Phantom row0
    # Bottom block: All 11 enemies & bosses
    cw, ch = 1500, 1280
    board = make_checker_bg(cw, ch, tile=20).convert("RGBA")
    draw = ImageDraw.Draw(board)

    # Row 0: Seinorin Classic Idle (5 dirs)
    # Row 1: Seinorin Classic Run (5 dirs)
    # Row 2: Valkyrie Frost (S, SE, E) + Phantom Zero (S, SE)
    classic_sheet = Image.open(KIRINO_SPRITES / "sprite_hero_rin_classic.png")
    valk_sheet = Image.open(KIRINO_SPRITES / "sprite_hero_rin_valkyrie.png")
    phan_sheet = Image.open(KIRINO_SPRITES / "sprite_hero_rin_phantom.png")

    thumb = 220
    labels = ["S (前)", "SE (斜前)", "E (正侧)", "NE (斜背)", "N (正背)"]
    for col in range(5):
        f_idle = classic_sheet.crop((col * 512, 0, (col + 1) * 512, 512)).resize((thumb, thumb), Image.Resampling.LANCZOS)
        f_run = classic_sheet.crop((col * 512, 512, (col + 1) * 512, 1024)).resize((thumb, thumb), Image.Resampling.LANCZOS)
        board.alpha_composite(f_idle, (40 + col * 280, 28))
        board.alpha_composite(f_run, (40 + col * 280, 265))
        draw.text((110 + col * 280, 8), labels[col], fill=(220, 235, 255, 255))

    # Row 2: Skin previews (Valkyrie x3 + Phantom x2)
    skin_samples = [
        (valk_sheet, 0, "VALKYRIE S"),
        (valk_sheet, 2, "VALKYRIE E"),
        (valk_sheet, 4, "VALKYRIE N"),
        (phan_sheet, 0, "PHANTOM S"),
        (phan_sheet, 2, "PHANTOM E"),
    ]
    for idx, (sh, col, lbl) in enumerate(skin_samples):
        f = sh.crop((col * 512, 0, (col + 1) * 512, 512)).resize((thumb, thumb), Image.Resampling.LANCZOS)
        board.alpha_composite(f, (40 + idx * 280, 515))
        draw.text((90 + idx * 280, 495), lbl, fill=(140, 235, 255, 255))

    # Rows 3 & 4: 8 Enemies + 3 Bosses (6 + 5)
    u_thumb = 215
    for idx, (uname, uimg) in enumerate(processed_units):
        r = idx // 6
        c = idx % 6
        u_res = uimg.resize((u_thumb, u_thumb), Image.Resampling.LANCZOS)
        x = 30 + c * 242
        y = 775 + r * 248
        board.alpha_composite(u_res, (x, y))
        draw.text((x + 12, y - 16), uname.replace("sprite_", ""), fill=(255, 220, 140, 255))

    qa_out = ARTIFACT_DIR / "hd2d_cast_qa_sheet.png"
    board.convert("RGB").save(qa_out, optimize=True)
    print(f"QA sheet written -> {qa_out}")


if __name__ == "__main__":
    main()
