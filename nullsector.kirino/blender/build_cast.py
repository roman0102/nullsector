#!/usr/bin/env python3
"""
NULLSECTOR — Complete 3D Cast & Dungeon Props Procedural Blender Generator
Generates all 12 E06-registered .glb + .blend assets with:
  - 90s Japanese Cyberpunk OVA silhouettes
  - Articulated joint hierarchies & Empty sockets
  - Baked looping glTF animation clips (`idle`, `run`, `attack`)

Run:
  blender --background --python blender/build_cast.py
  blender --background --python blender/build_cast.py -- --only mesh_hero_rin
"""

from __future__ import annotations

import argparse
import math
import sys
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_DIR = SCRIPT_DIR.parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from kirino_rig_dsl import Rig  # noqa: E402


# ---------------------------------------------------------------------------
# Reusable humanoid animation helper (hips, chest, head, arms, thighs, shins)
# ---------------------------------------------------------------------------
def bake_humanoid_clips(
    rig: Rig,
    has_gun: bool = True,
    stride_deg: float = 28.0,
    bob_m: float = 0.035,
    lean_deg: float = 8.0,
) -> None:
    def idle_pose(t: float, rot, loc):
        s = math.sin(t * math.tau)
        loc("hips", (0.0, 0.0, s * 0.018))
        rot("chest", (s * 2.2, 0.0, s * 1.5))
        rot("head", (-s * 1.5, 0.0, -s * 2.0))
        rot("upperarm_R", (s * 3.0, 0.0, 0.0))
        rot("upperarm_L", (-s * 2.5, 0.0, 0.0))

    def run_pose(t: float, rot, loc):
        s = math.sin(t * math.tau)
        c = math.cos(t * math.tau)
        loc("hips", (0.0, 0.0, abs(s) * bob_m))
        rot("hips", (0.0, 0.0, s * 6.0))
        rot("chest", (-lean_deg, 0.0, -s * 9.0))
        rot("head", (lean_deg * 0.6, 0.0, s * 4.0))
        rot("thigh_L", (s * stride_deg, 0.0, 0.0))
        rot("shin_L", (-max(0.0, -c) * stride_deg * 1.25, 0.0, 0.0))
        rot("thigh_R", (-s * stride_deg, 0.0, 0.0))
        rot("shin_R", (-max(0.0, c) * stride_deg * 1.25, 0.0, 0.0))
        if has_gun:
            rot("upperarm_R", (-s * 7.0, 0.0, 0.0))
            rot("upperarm_L", (s * 8.0, 0.0, 0.0))
        else:
            rot("upperarm_L", (-s * stride_deg * 0.9, 0.0, 0.0))
            rot("upperarm_R", (s * stride_deg * 0.9, 0.0, 0.0))

    def attack_pose(t: float, rot, loc):
        # Sharp recoil / slash snap at t=0.25 then settle
        kick = math.sin(min(1.0, t * 2.5) * math.pi) if t < 0.4 else 0.0
        if has_gun:
            loc("hips", (0.0, kick * 0.04, -kick * 0.015))
            rot("chest", (kick * 9.0, 0.0, kick * 4.0))
            rot("upperarm_R", (kick * 14.0, 0.0, 0.0))
            rot("forearm_R", (kick * 10.0, 0.0, 0.0))
            rot("upperarm_L", (kick * 8.0, 0.0, 0.0))
        else:
            sweep = math.sin(t * math.tau)
            rot("chest", (-12.0 + sweep * 14.0, 0.0, sweep * 32.0))
            rot("upperarm_R", (55.0 + sweep * 45.0, 0.0, -18.0))
            rot("upperarm_L", (55.0 - sweep * 45.0, 0.0, 18.0))

    rig.add_clip("idle", 24, idle_pose)
    rig.add_clip("run", 16, run_pose)
    rig.add_clip("attack", 12, attack_pose)


# ---------------------------------------------------------------------------
# 1. Protagonist: Seinorin (Rin) — Custom Character Design from User Reference
#    Sculpted continuous silky silver-white bell bob w/ lavender ombre tip ring,
#    graceful Bezier-swept ahoge, hollow purple rectangular hairclip on left side,
#    flush violet anime eyes, black gothic-tech outfit w/ rounded white Peter Pan
#    collar, purple L2M pendant, white/purple striped cuffs, smooth flared skirt.
# ---------------------------------------------------------------------------
def _add_sculpted_bob_hair(pb, mat_white: str, mat_tip: str) -> None:
    """Build ONE seamless bell-shaped anime bob shell (no vertical panel seams!) with front face opening."""
    import bmesh
    from mathutils import Vector

    bm = pb.bm
    idx_w = pb._mat_index(mat_white)
    idx_t = pb._mat_index(mat_tip)

    # Profile rings from top crown (z=0.365) flaring gently out to fluffy chin tips (z=0.055)
    # (z, rx, ry, y_shift, front_open_deg, is_tip_band)
    # Angle theta=0 is -Y (front center), theta=pi is +Y (back center)
    rings_spec = [
        (0.358, 0.028, 0.028, 0.008, 0.0, False),
        (0.342, 0.115, 0.118, 0.010, 0.0, False),
        (0.305, 0.168, 0.170, 0.012, 0.0, False),
        (0.250, 0.192, 0.190, 0.014, 14.0, False),
        (0.190, 0.208, 0.198, 0.016, 44.0, False),
        (0.130, 0.228, 0.208, 0.018, 50.0, False),
        (0.088, 0.244, 0.218, 0.020, 52.0, True),   # lavender ombre transition
        (0.052, 0.258, 0.226, 0.022, 54.0, True),   # flared lavender bob tips!
    ]
    segs = 28
    outer_rings = []
    inner_rings = []

    for r_idx, (z, rx, ry, ysh, open_deg, _) in enumerate(rings_spec):
        o_ring = []
        i_ring = []
        for i in range(segs):
            # theta around full circle: 0 = front (-Y), pi = back (+Y)
            theta = (i / segs) * math.tau
            # Gentle anime hair-strand wave around lower hem
            wave = 1.0 + (0.045 * math.sin(theta * 7.0) if r_idx >= 5 else 0.0)
            # Push front-opening vertices up onto forehead bangs smoothly instead of cutting a jagged hole
            ang_from_front = abs(math.atan2(math.sin(theta), math.cos(theta)))
            open_rad = math.radians(open_deg)
            z_mod = z
            rad_mul = wave
            if open_rad > 0.0 and ang_from_front < open_rad:
                # Arch smoothly over face (leaving clean anime brow bangs!)
                t_arch = math.cos((ang_from_front / open_rad) * (math.pi * 0.5))
                z_mod = max(z, 0.215 + 0.032 * (1.0 - t_arch))
                rad_mul = 0.92
            x = math.sin(theta) * rx * rad_mul
            y = -math.cos(theta) * ry * rad_mul + ysh
            o_ring.append(bm.verts.new(Vector((x, y, z_mod))))
            # Slightly inset inner wall for bottom thickness
            ix = math.sin(theta) * rx * 0.80
            iy = -math.cos(theta) * ry * 0.80 + ysh
            i_ring.append(bm.verts.new(Vector((ix, iy, z_mod + 0.008))))
        outer_rings.append(o_ring)
        inner_rings.append(i_ring)

    # Cap top crown cleanly
    top_center = bm.verts.new(Vector((0.0, 0.008, 0.365)))
    for i in range(segs):
        j = (i + 1) % segs
        f = bm.faces.new((top_center, outer_rings[0][j], outer_rings[0][i]))
        f.material_index = idx_w
        f.smooth = True

    # Connect outer smooth bell hair surface — color lavender ONLY on true lower bob hem (z < 0.135), keeping forehead arch pure silver-white!
    for r in range(len(rings_spec) - 1):
        for i in range(segs):
            j = (i + 1) % segs
            verts_f = (outer_rings[r][i], outer_rings[r][j], outer_rings[r + 1][j], outer_rings[r + 1][i])
            avg_z = sum(v.co.z for v in verts_f) * 0.25
            f = bm.faces.new(verts_f)
            f.material_index = idx_t if avg_z < 0.128 else idx_w
            f.smooth = True

    # Close bottom hem & inner shadow shell (also height-colored so brow underside stays white)
    last_o = outer_rings[-1]
    last_i = inner_rings[-1]
    mid_i = inner_rings[4]
    for i in range(segs):
        j = (i + 1) % segs
        verts_h = (last_o[i], last_o[j], last_i[j], last_i[i])
        avg_z = sum(v.co.z for v in verts_h) * 0.25
        m_hem = idx_t if avg_z < 0.128 else idx_w
        f_hem = bm.faces.new(verts_h)
        f_hem.material_index = m_hem
        f_hem.smooth = True
        f_in = bm.faces.new((last_i[i], last_i[j], mid_i[j], mid_i[i]))
        f_in.material_index = m_hem
        f_in.smooth = True


def _add_curved_ahoge(pb, mat_white: str, mat_tip: str) -> None:
    """Build ONE silky Bezier-swept tapered ahoge curving gracefully right-to-left like Seinorin's avatar."""
    from mathutils import Vector

    bm = pb.bm
    idx_w = pb._mat_index(mat_white)
    idx_t = pb._mat_index(mat_tip)

    # Cubic Bezier control points (starts at crown center, arches up and sweeps left toward -X)
    p0 = Vector((0.005, 0.0, 0.00))
    p1 = Vector((0.025, 0.0, 0.13))
    p2 = Vector((-0.095, -0.01, 0.18))
    p3 = Vector((-0.185, -0.02, 0.075))

    steps = 12
    profile_segs = 8
    rings = []
    for k in range(steps + 1):
        t = k / steps
        u = 1.0 - t
        pos = (u ** 3) * p0 + 3 * (u ** 2) * t * p1 + 3 * u * (t ** 2) * p2 + (t ** 3) * p3
        tan = (
            3 * (u ** 2) * (p1 - p0)
            + 6 * u * t * (p2 - p1)
            + 3 * (t ** 2) * (p3 - p2)
        ).normalized()
        side = Vector((0.0, 1.0, 0.0))
        norm = tan.cross(side).normalized()
        # Broad ribbon-like anime strand tapering smoothly to a crisp point
        rx = max(0.002, 0.026 * (1.0 - t * 0.92))
        ry = max(0.002, 0.015 * (1.0 - t * 0.92))
        ring = []
        for s in range(profile_segs):
            a = (s / profile_segs) * math.tau
            v = pos + norm * (math.cos(a) * rx) + side * (math.sin(a) * ry)
            ring.append(bm.verts.new(v))
        rings.append(ring)

    for k in range(steps):
        m_idx = idx_t if k >= steps - 3 else idx_w
        for s in range(profile_segs):
            sn = (s + 1) % profile_segs
            f = bm.faces.new((rings[k][s], rings[k][sn], rings[k + 1][sn], rings[k + 1][s]))
            f.material_index = m_idx
            f.smooth = True
    tip_v = bm.verts.new(p3 + Vector((-0.012, 0.0, -0.012)))
    for s in range(profile_segs):
        sn = (s + 1) % profile_segs
        f = bm.faces.new((rings[-1][s], rings[-1][sn], tip_v))
        f.material_index = idx_t
        f.smooth = True


def _add_smooth_bang_strand(pb, p0, p1, p2, width: float, mat_key: str) -> None:
    """Add one smooth curved front anime bang lock hugging forehead."""
    from mathutils import Vector

    bm = pb.bm
    m_idx = pb._mat_index(mat_key)
    v0, v1, v2 = Vector(p0), Vector(p1), Vector(p2)
    steps = 6
    segs = 6
    rings = []
    for k in range(steps + 1):
        t = k / steps
        u = 1.0 - t
        pos = (u ** 2) * v0 + 2 * u * t * v1 + (t ** 2) * v2
        tan = (2 * u * (v1 - v0) + 2 * t * (v2 - v1)).normalized()
        side = Vector((1.0, 0.0, 0.0))
        norm = tan.cross(side).normalized()
        w = max(0.003, width * (1.0 - t * 0.85))
        th = max(0.002, width * 0.36 * (1.0 - t * 0.80))
        ring = []
        for s in range(segs):
            a = (s / segs) * math.tau
            ring.append(bm.verts.new(pos + side * (math.cos(a) * w) + norm * (math.sin(a) * th)))
        rings.append(ring)
    for k in range(steps):
        for s in range(segs):
            sn = (s + 1) % segs
            f = bm.faces.new((rings[k][s], rings[k][sn], rings[k + 1][sn], rings[k + 1][s]))
            f.material_index = m_idx
            f.smooth = True


def build_hero_rin() -> Rig:
    R = Rig("mesh_hero_rin")
    # Exactly 6 clean semantic anime cel materials (<= E06 max_materials = 6)
    R.mat("outfit_black", "#201e29", metallic=0.04, roughness=0.88)
    R.mat("hair_white", "#efedf5", metallic=0.03, roughness=0.72)  # bob hair, ahoge, white collar & cuffs
    R.mat("lavender", "#b688f8", metallic=0.04, roughness=0.68)    # lavender hair tips
    R.mat("violet", "#7c3aed", metallic=0.10, roughness=0.35, emissive_hex="#8b5cf6", emissive_strength=1.15)  # hairclip, eyes, L2M pendant, cuff stripe, gun sight
    R.mat("skin", "#f5dad0", metallic=0.0, roughness=0.84)
    R.mat("gun", "#39424f", metallic=0.35, roughness=0.52)

    # Hips + Smooth 16-segment flared black pleated gothic-tech skirt
    hips = R.part("hips", (0.0, 0.0, 0.84))
    hips.cyl((0.0, 0.0, -0.10), 0.235, 0.135, 0.35, "outfit_black", segs=16, scale=(1.08, 0.92, 1.0))
    hips.cyl((0.0, 0.0, 0.065), 0.142, 0.142, 0.042, "gun", segs=14, scale=(1.06, 0.90, 1.0))  # waist belt
    hips.box((0.125, -0.02, -0.02), (0.055, 0.08, 0.10), "gun", bevel=0.008)  # side ammo pouch

    # Chest / Black buttoned blouse + crisp rounded white Peter Pan collar + purple L2M pendant
    chest = R.part("chest", (0.0, 0.0, 0.92), "hips")
    chest.cyl((0.0, 0.0, 0.17), 0.125, 0.150, 0.34, "outfit_black", segs=14, scale=(1.05, 0.80, 1.0))
    # Rounded white Peter Pan collar flaps
    chest.ell((-0.070, -0.042, 0.338), (0.092, 0.092, 0.026), "hair_white", segs=12, rings=6, rot_deg=(12.0, 12.0, -14.0))
    chest.ell((0.070, -0.042, 0.338), (0.092, 0.092, 0.026), "hair_white", segs=12, rings=6, rot_deg=(12.0, -12.0, 14.0))
    chest.cyl((0.0, 0.012, 0.342), 0.116, 0.106, 0.040, "hair_white", segs=14)
    # Signature purple L2M chest pendant + small dark blouse buttons
    chest.box((0.0, -0.112, 0.285), (0.072, 0.022, 0.042), "violet", bevel=0.004)
    chest.ell((0.0, -0.108, 0.215), (0.015, 0.010, 0.015), "gun", segs=8, rings=4)
    chest.ell((0.0, -0.104, 0.145), (0.015, 0.010, 0.015), "gun", segs=8, rings=4)
    # Compact tactical back pack
    chest.box((0.0, 0.118, 0.19), (0.16, 0.06, 0.18), "gun", bevel=0.012)
    chest.box((0.0, 0.152, 0.23), (0.06, 0.012, 0.022), "violet")

    # Head: Smooth anime face + flush violet eyes + continuous sculpted bell-bob hair!
    head = R.part("head", (0.0, -0.01, 1.29), "chest")
    head.cyl((0.0, 0.0, 0.025), 0.046, 0.042, 0.095, "skin", segs=10)
    head.ell((0.0, -0.008, 0.182), (0.146, 0.148, 0.142), "skin", segs=16, rings=10)
    # Flush luminous amethyst-violet anime eyes tucked cleanly into face contour
    for sx in (-0.056, 0.056):
        head.ell((sx, -0.140, 0.162), (0.030, 0.010, 0.032), "violet", segs=12, rings=6)
        head.box((sx, -0.144, 0.190), (0.058, 0.012, 0.012), "outfit_black", rot_deg=(0.0, 0.0, sx * -110.0))

    # Seamless bell-shaped silver-white bob with lavender ombre tip band!
    _add_sculpted_bob_hair(head, "hair_white", "lavender")
    # Soft curved sweeping bangs framing her forehead & cheeks
    _add_smooth_bang_strand(head, (0.0, -0.11, 0.305), (-0.01, -0.165, 0.235), (0.018, -0.158, 0.162), 0.048, "hair_white")
    _add_smooth_bang_strand(head, (-0.065, -0.105, 0.295), (-0.115, -0.152, 0.220), (-0.125, -0.132, 0.110), 0.040, "hair_white")
    _add_smooth_bang_strand(head, (0.065, -0.105, 0.295), (0.115, -0.152, 0.220), (0.125, -0.132, 0.110), 0.040, "hair_white")

    # Signature hollow purple rectangular hairclip sitting cleanly on her left hair slope (+X)
    clip_x, clip_y, clip_z = 0.152, -0.118, 0.258
    head.box((clip_x, clip_y, clip_z + 0.024), (0.050, 0.020, 0.015), "violet", rot_deg=(12.0, -24.0, 38.0))
    head.box((clip_x, clip_y, clip_z - 0.024), (0.050, 0.020, 0.015), "violet", rot_deg=(12.0, -24.0, 38.0))
    head.box((clip_x - 0.015, clip_y - 0.012, clip_z), (0.015, 0.020, 0.058), "violet", rot_deg=(12.0, -24.0, 38.0))
    head.box((clip_x + 0.015, clip_y + 0.012, clip_z), (0.015, 0.020, 0.058), "violet", rot_deg=(12.0, -24.0, 38.0))

    # Graceful curved Bezier ahoge (own animated sub-part for lively bounce!)
    ahoge = R.part("ahoge", (0.0, 0.0, 1.645), "head")
    _add_curved_ahoge(ahoge, "hair_white", "lavender")

    # Right Arm (puffed black shoulder sleeve -> white+violet cuff -> aiming tactical SMG along -Y)
    ua_r = R.part("upperarm_R", (0.162, 0.0, 1.21), "chest")
    ua_r.ell((0.015, 0.0, 0.0), (0.072, 0.070, 0.072), "outfit_black", segs=10, rings=6)
    ua_r.cyl((0.018, -0.068, -0.088), 0.046, 0.056, 0.23, "outfit_black", segs=10, rot_deg=(38.0, 0.0, 0.0))
    ua_r.ell((0.025, -0.135, -0.175), (0.046, 0.046, 0.046), "outfit_black", segs=8, rings=6)

    fa_r = R.part("forearm_R", (0.187, -0.135, 1.035), "upperarm_R")
    fa_r.cyl((0.0, -0.09, 0.0), 0.042, 0.048, 0.19, "outfit_black", segs=10, rot_deg=(88.0, 0.0, 0.0))
    fa_r.cyl((0.0, -0.175, 0.0), 0.048, 0.048, 0.052, "hair_white", segs=10, rot_deg=(88.0, 0.0, 0.0))
    fa_r.cyl((0.0, -0.178, 0.0), 0.051, 0.051, 0.016, "violet", segs=10, rot_deg=(88.0, 0.0, 0.0))
    fa_r.ell((0.0, -0.22, 0.0), (0.038, 0.042, 0.036), "skin", segs=8, rings=6)

    # Tactical SMG firmly gripped in right hand pointing -Y
    gun = R.part("gun", (0.187, -0.365, 1.045), "forearm_R")
    gun.box((0.0, -0.08, 0.03), (0.068, 0.36, 0.105), "gun", bevel=0.008)
    gun.box((0.0, 0.0, -0.035), (0.048, 0.072, 0.115), "outfit_black", rot_deg=(-12.0, 0.0, 0.0))
    gun.box((0.0, -0.14, -0.075), (0.042, 0.06, 0.135), "gun", rot_deg=(12.0, 0.0, 0.0))
    gun.cyl((0.0, -0.30, 0.04), 0.024, 0.024, 0.18, "gun", segs=8, rot_deg=(90.0, 0.0, 0.0))
    gun.box((0.0, -0.10, 0.095), (0.042, 0.11, 0.036), "violet")

    # Left Arm (puffed sleeve -> white+violet cuff -> supporting foregrip)
    ua_l = R.part("upperarm_L", (-0.162, 0.0, 1.21), "chest")
    ua_l.ell((-0.015, 0.0, 0.0), (0.072, 0.070, 0.072), "outfit_black", segs=10, rings=6)
    ua_l.cyl((0.040, -0.078, -0.088), 0.044, 0.054, 0.24, "outfit_black", segs=10, rot_deg=(42.0, 0.0, 24.0))
    ua_l.ell((0.085, -0.155, -0.175), (0.044, 0.044, 0.044), "outfit_black", segs=8, rings=6)

    fa_l = R.part("forearm_L", (-0.077, -0.155, 1.035), "upperarm_L")
    fa_l.cyl((0.125, -0.135, 0.0), 0.040, 0.046, 0.36, "outfit_black", segs=10, rot_deg=(88.0, 0.0, 44.0))
    fa_l.cyl((0.23, -0.24, 0.0), 0.046, 0.046, 0.048, "hair_white", segs=10, rot_deg=(88.0, 0.0, 44.0))
    fa_l.cyl((0.235, -0.245, 0.0), 0.049, 0.049, 0.015, "violet", segs=10, rot_deg=(88.0, 0.0, 44.0))
    fa_l.ell((0.265, -0.275, 0.0), (0.036, 0.040, 0.035), "skin", segs=8, rings=6)

    # Legs (smooth dark tights + tactical boots with subtle violet cuff band)
    for sd, s in (("L", -1.0), ("R", 1.0)):
        th = R.part(f"thigh_{sd}", (s * 0.088, 0.0, 0.76), "hips")
        th.cyl((0.0, 0.0, -0.17), 0.046, 0.056, 0.36, "outfit_black", segs=10)
        sh = R.part(f"shin_{sd}", (s * 0.088, 0.0, 0.40), f"thigh_{sd}")
        sh.cyl((0.0, 0.0, -0.15), 0.038, 0.045, 0.32, "outfit_black", segs=10)
        sh.cyl((0.0, 0.0, -0.24), 0.054, 0.056, 0.032, "violet", segs=10)
        sh.taper((0.0, -0.038, -0.34), (0.098, 0.205), (0.084, 0.125), 0.12, "gun", bevel=0.012)

    # Sockets
    R.socket("socket_muzzle", (0.187, -0.76, 1.08), "gun")
    R.socket("socket_chest", (0.0, -0.10, 1.12), "chest")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    # Custom humanoid clips with lively ahoge spring bounce!
    def idle_pose(t: float, rot, loc):
        s = math.sin(t * math.tau)
        loc("hips", (0.0, 0.0, s * 0.018))
        rot("chest", (s * 2.0, 0.0, s * 1.5))
        rot("head", (-s * 1.5, 0.0, -s * 2.0))
        rot("ahoge", (s * 6.0, s * 8.0, 0.0))
        rot("upperarm_R", (s * 3.0, 0.0, 0.0))
        rot("upperarm_L", (-s * 2.5, 0.0, 0.0))

    def run_pose(t: float, rot, loc):
        s = math.sin(t * math.tau)
        c = math.cos(t * math.tau)
        loc("hips", (0.0, 0.0, abs(s) * 0.042))
        rot("hips", (0.0, 0.0, s * 6.0))
        rot("chest", (-9.0, 0.0, -s * 9.0))
        rot("head", (5.0, 0.0, s * 4.0))
        rot("ahoge", (-14.0 + abs(s) * 16.0, s * 14.0, 0.0))
        rot("thigh_L", (s * 32.0, 0.0, 0.0))
        rot("shin_L", (-max(0.0, -c) * 38.0, 0.0, 0.0))
        rot("thigh_R", (-s * 32.0, 0.0, 0.0))
        rot("shin_R", (-max(0.0, c) * 38.0, 0.0, 0.0))
        rot("upperarm_R", (-s * 7.0, 0.0, 0.0))
        rot("upperarm_L", (s * 8.0, 0.0, 0.0))

    def attack_pose(t: float, rot, loc):
        kick = math.sin(min(1.0, t * 2.5) * math.pi) if t < 0.4 else 0.0
        loc("hips", (0.0, kick * 0.04, -kick * 0.015))
        rot("chest", (kick * 9.0, 0.0, kick * 4.0))
        rot("ahoge", (kick * 22.0, 0.0, 0.0))
        rot("upperarm_R", (kick * 14.0, 0.0, 0.0))
        rot("forearm_R", (kick * 10.0, 0.0, 0.0))
        rot("upperarm_L", (kick * 8.0, 0.0, 0.0))

    R.add_clip("idle", 24, idle_pose)
    R.add_clip("run", 16, run_pose)
    R.add_clip("attack", 12, attack_pose)
    return R


# ---------------------------------------------------------------------------
# 2. Enemy: Warden Security Android (white ceramic + yellow pauldron + crimson visor)
# ---------------------------------------------------------------------------
def build_enemy_warden() -> Rig:
    R = Rig("mesh_enemy_warden")
    R.mat("ceramic", "#e6eaec", metallic=0.12, roughness=0.65)
    R.mat("undersuit", "#1b2028", metallic=0.1, roughness=0.85)
    R.mat("pauldron", "#eab308", metallic=0.18, roughness=0.55)
    R.mat("gun", "#333d47", metallic=0.45, roughness=0.5)
    R.mat("visor", "#ef4444", metallic=0.1, roughness=0.25, emissive_hex="#ef4444", emissive_strength=3.0)

    hips = R.part("hips", (0.0, 0.0, 0.94))
    hips.taper((0.0, 0.0, 0.0), (0.26, 0.18), (0.24, 0.17), 0.16, "undersuit", bevel=0.01)
    hips.box((0.0, -0.01, 0.01), (0.27, 0.20, 0.10), "ceramic", bevel=0.012)

    chest = R.part("chest", (0.0, 0.0, 1.02), "hips")
    chest.taper((0.0, 0.0, 0.20), (0.25, 0.18), (0.36, 0.21), 0.42, "ceramic", bevel=0.02)
    chest.box((0.0, -0.105, 0.24), (0.25, 0.055, 0.22), "ceramic", bevel=0.012)
    chest.box((0.0, -0.135, 0.29), (0.18, 0.018, 0.042), "pauldron")  # hazard yellow chest insignia
    chest.box((0.0, 0.115, 0.24), (0.22, 0.08, 0.28), "undersuit", bevel=0.01)
    chest.cyl((0.085, 0.135, 0.49), 0.012, 0.008, 0.34, "pauldron", segs=6)  # comms whip antenna
    chest.ell((0.085, 0.135, 0.66), (0.024, 0.024, 0.024), "visor", segs=8, rings=4)  # red beacon tip

    head = R.part("head", (0.0, 0.0, 1.46), "chest")
    head.cyl((0.0, 0.0, 0.02), 0.058, 0.055, 0.11, "undersuit", segs=8)
    head.ell((0.0, 0.0, 0.15), (0.118, 0.138, 0.138), "ceramic", segs=12, rings=8)
    head.box((0.0, -0.118, 0.155), (0.17, 0.048, 0.038), "visor", bevel=0.006)  # crimson slit visor
    head.box((0.0, 0.01, 0.275), (0.068, 0.18, 0.036), "pauldron", bevel=0.008)  # helmet crest stripe

    # Right Arm (snug hazard-yellow pauldron + connected elbow/wrist + pulse carbine)
    ua_r = R.part("upperarm_R", (0.21, 0.0, 1.36), "chest")
    ua_r.ell((0.0, 0.0, 0.0), (0.072, 0.072, 0.072), "undersuit", segs=10, rings=6)
    ua_r.taper((0.025, 0.0, 0.02), (0.15, 0.16), (0.12, 0.13), 0.15, "pauldron", bevel=0.015)
    ua_r.cyl((0.015, -0.075, -0.105), 0.050, 0.058, 0.26, "ceramic", segs=8, rot_deg=(36.0, 0.0, 0.0))
    ua_r.ell((0.025, -0.15, -0.20), (0.052, 0.052, 0.052), "undersuit", segs=8, rings=6)

    fa_r = R.part("forearm_R", (0.235, -0.15, 1.16), "upperarm_R")
    fa_r.cyl((0.0, -0.11, 0.0), 0.048, 0.054, 0.25, "ceramic", segs=8, rot_deg=(88.0, 0.0, 0.0))
    fa_r.box((0.0, -0.235, 0.0), (0.068, 0.078, 0.068), "undersuit", bevel=0.01)

    gun = R.part("gun", (0.235, -0.39, 1.17), "forearm_R")
    gun.box((0.0, -0.08, 0.03), (0.080, 0.44, 0.115), "gun", bevel=0.01)
    gun.box((0.0, 0.0, -0.035), (0.055, 0.08, 0.11), "undersuit", rot_deg=(-10.0, 0.0, 0.0))
    gun.box((0.0, -0.10, 0.09), (0.044, 0.25, 0.032), "ceramic", bevel=0.005)
    gun.box((0.0, -0.12, 0.115), (0.032, 0.075, 0.024), "visor")  # crimson holo-optic
    gun.cyl((0.0, -0.34, 0.03), 0.026, 0.026, 0.16, "gun", segs=8, rot_deg=(90.0, 0.0, 0.0))

    # Left Arm (connected shoulder -> elbow -> foregrip support)
    ua_l = R.part("upperarm_L", (-0.21, 0.0, 1.36), "chest")
    ua_l.ell((0.0, 0.0, 0.0), (0.076, 0.076, 0.076), "ceramic", segs=10, rings=6)
    ua_l.cyl((0.045, -0.085, -0.105), 0.050, 0.058, 0.27, "ceramic", segs=8, rot_deg=(42.0, 0.0, 22.0))
    ua_l.ell((0.095, -0.175, -0.20), (0.050, 0.050, 0.050), "undersuit", segs=8, rings=6)

    fa_l = R.part("forearm_L", (-0.115, -0.175, 1.16), "upperarm_L")
    fa_l.cyl((0.165, -0.155, 0.0), 0.045, 0.052, 0.44, "ceramic", segs=8, rot_deg=(88.0, 0.0, 44.0))
    fa_l.box((0.32, -0.30, 0.0), (0.065, 0.075, 0.065), "undersuit", bevel=0.01)

    for sd, s in (("L", -1.0), ("R", 1.0)):
        th = R.part(f"thigh_{sd}", (s * 0.105, 0.0, 0.87), "hips")
        th.ell((0.0, 0.0, 0.0), (0.068, 0.068, 0.068), "undersuit", segs=8, rings=6)
        th.taper((0.0, 0.0, -0.20), (0.105, 0.115), (0.13, 0.135), 0.42, "ceramic", bevel=0.012)
        sh = R.part(f"shin_{sd}", (s * 0.105, 0.0, 0.47), f"thigh_{sd}")
        sh.ell((0.0, -0.025, 0.0), (0.060, 0.060, 0.060), "undersuit", segs=8, rings=6)
        sh.taper((0.0, 0.0, -0.19), (0.095, 0.105), (0.11, 0.115), 0.39, "ceramic", bevel=0.012)
        sh.taper((0.0, -0.04, -0.41), (0.115, 0.23), (0.095, 0.135), 0.13, "undersuit", bevel=0.012)

    R.socket("socket_muzzle", (0.235, -0.82, 1.20), "gun")
    R.socket("socket_chest", (0.0, -0.10, 1.25), "chest")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    bake_humanoid_clips(R, has_gun=True, stride_deg=25.0, bob_m=0.03, lean_deg=6.0)
    return R


# ---------------------------------------------------------------------------
# 3. Enemy: Skitter 6-Legged Spider Drone
# ---------------------------------------------------------------------------
def build_enemy_skitter() -> Rig:
    R = Rig("mesh_enemy_skitter")
    R.mat("hull", "#4d5947", metallic=0.22, roughness=0.72)
    R.mat("frame", "#20252b", metallic=0.35, roughness=0.65)
    R.mat("accent", "#d97706", metallic=0.15, roughness=0.6)
    R.mat("eye", "#34d399", metallic=0.1, roughness=0.2, emissive_hex="#34d399", emissive_strength=3.0)

    body = R.part("body", (0.0, 0.0, 0.34))
    body.taper((0.0, 0.02, 0.04), (0.44, 0.56), (0.34, 0.42), 0.22, "hull", bevel=0.025)
    body.box((0.0, 0.10, 0.16), (0.26, 0.26, 0.08), "accent", bevel=0.015)
    body.box((0.0, -0.25, 0.02), (0.26, 0.10, 0.10), "frame", bevel=0.01)
    # Tri-optic sensor eye cluster
    for ox in (-0.075, 0.0, 0.075):
        body.ell((ox, -0.30, 0.02), (0.028, 0.025, 0.028), "eye", segs=8, rings=6)

    leg_defs = [
        ("leg_fl", (-0.21, -0.18, 0.32), -1, -28.0),
        ("leg_ml", (-0.23, 0.02, 0.32), -1, 0.0),
        ("leg_rl", (-0.21, 0.20, 0.32), -1, 28.0),
        ("leg_fr", (0.21, -0.18, 0.32), 1, 28.0),
        ("leg_mr", (0.23, 0.02, 0.32), 1, 0.0),
        ("leg_rr", (0.21, 0.20, 0.32), 1, -28.0),
    ]
    for lname, piv, side, yaw in leg_defs:
        leg = R.part(lname, piv, "body")
        leg.cyl((side * 0.14, 0.0, 0.06), 0.032, 0.038, 0.30, "frame", segs=6, rot_deg=(0.0, side * 66.0, yaw))
        leg.cyl((side * 0.31, 0.0, -0.12), 0.022, 0.032, 0.38, "hull", segs=6, rot_deg=(0.0, side * -18.0, yaw))

    R.socket("socket_muzzle", (0.0, -0.36, 0.34), "body")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    def idle_pose(t, rot, loc):
        s = math.sin(t * math.tau)
        loc("body", (0.0, 0.0, s * 0.025))
        for lname, _, side, _ in leg_defs:
            rot(lname, (0.0, side * s * 4.0, 0.0))

    def run_pose(t, rot, loc):
        s = math.sin(t * math.tau)
        loc("body", (0.0, 0.0, abs(s) * 0.04))
        for idx, (lname, _, side, _) in enumerate(leg_defs):
            phase = 1.0 if idx % 2 == 0 else -1.0
            rot(lname, (phase * s * 18.0, side * phase * s * 12.0, phase * s * 16.0))

    def attack_pose(t, rot, loc):
        p = math.sin(t * math.pi)
        loc("body", (0.0, -p * 0.18, p * 0.14))
        rot("body", (-p * 22.0, 0.0, 0.0))

    R.add_clip("idle", 20, idle_pose)
    R.add_clip("run", 12, run_pose)
    R.add_clip("attack", 12, attack_pose)
    return R


# ---------------------------------------------------------------------------
# 4. Enemy: Kite Hovering Recon Orb
# ---------------------------------------------------------------------------
def build_enemy_kite() -> Rig:
    R = Rig("mesh_enemy_kite")
    R.mat("shell", "#d8ddd6", metallic=0.15, roughness=0.6)
    R.mat("core", "#232a32", metallic=0.4, roughness=0.55)
    R.mat("accent", "#f97316", metallic=0.15, roughness=0.55)
    R.mat("eye", "#38bdf8", metallic=0.1, roughness=0.2, emissive_hex="#38bdf8", emissive_strength=3.2)

    hull = R.part("hull", (0.0, 0.0, 1.15))
    hull.ell((0.0, 0.0, 0.0), (0.34, 0.34, 0.30), "shell", segs=14, rings=10)
    hull.cyl((0.0, 0.0, 0.0), 0.36, 0.36, 0.09, "core", segs=14)
    hull.ell((0.0, -0.30, 0.0), (0.14, 0.08, 0.14), "core", segs=12, rings=8)
    hull.ell((0.0, -0.35, 0.0), (0.095, 0.05, 0.095), "eye", segs=12, rings=8)  # glowing scanner lens
    hull.box((0.0, 0.0, 0.32), (0.10, 0.16, 0.09), "accent", bevel=0.012)  # dorsal crest
    # Twin under-slung emitter barrels
    for sx in (-0.14, 0.14):
        hull.cyl((sx, -0.18, -0.28), 0.032, 0.032, 0.28, "core", segs=8, rot_deg=(90.0, 0.0, 0.0))

    for sd, s in (("L", -1.0), ("R", 1.0)):
        wing = R.part(f"wing_{sd}", (s * 0.42, 0.04, 1.15), "hull")
        wing.box((s * 0.05, 0.0, 0.0), (0.16, 0.22, 0.07), "core", bevel=0.01)
        wing.cyl((s * 0.14, 0.04, 0.0), 0.12, 0.09, 0.22, "accent", segs=10, rot_deg=(20.0, 0.0, 0.0))
        wing.cyl((s * 0.14, 0.06, -0.11), 0.07, 0.05, 0.06, "eye", segs=10)

    R.socket("socket_muzzle", (0.0, -0.38, 0.87), "hull")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    def idle_pose(t, rot, loc):
        s = math.sin(t * math.tau)
        loc("hull", (0.0, 0.0, s * 0.09))
        rot("wing_L", (s * 8.0, 0.0, 0.0))
        rot("wing_R", (-s * 8.0, 0.0, 0.0))

    def run_pose(t, rot, loc):
        s = math.sin(t * math.tau)
        loc("hull", (0.0, 0.0, s * 0.07))
        rot("hull", (-18.0, s * 6.0, 0.0))
        rot("wing_L", (24.0, 0.0, 0.0))
        rot("wing_R", (24.0, 0.0, 0.0))

    def attack_pose(t, rot, loc):
        p = math.sin(t * math.pi)
        loc("hull", (0.0, p * 0.10, 0.0))
        rot("hull", (p * 14.0, 0.0, 0.0))
        rot("wing_L", (-p * 22.0, 0.0, -p * 18.0))
        rot("wing_R", (-p * 22.0, 0.0, p * 18.0))

    R.add_clip("idle", 24, idle_pose)
    R.add_clip("run", 16, run_pose)
    R.add_clip("attack", 12, attack_pose)
    return R


# ---------------------------------------------------------------------------
# 5. Enemy: OX-44 Industrial Loader Mech (heavy yellow exo-frame!)
# ---------------------------------------------------------------------------
def build_enemy_ox_mech() -> Rig:
    R = Rig("mesh_enemy_ox_mech")
    R.mat("yellow", "#e5a922", metallic=0.18, roughness=0.62)
    R.mat("dark", "#1e2329", metallic=0.35, roughness=0.65)
    R.mat("steel", "#64748b", metallic=0.55, roughness=0.45)
    R.mat("glow", "#fb923c", metallic=0.1, roughness=0.25, emissive_hex="#fb923c", emissive_strength=3.0)

    hips = R.part("hips", (0.0, 0.0, 1.02))
    hips.box((0.0, 0.0, 0.0), (0.64, 0.44, 0.24), "dark", bevel=0.025)
    hips.box((0.0, -0.22, 0.0), (0.34, 0.08, 0.18), "yellow", bevel=0.015)

    chest = R.part("chest", (0.0, 0.0, 1.18), "hips")
    chest.taper((0.0, 0.0, 0.38), (0.70, 0.56), (0.86, 0.64), 0.74, "yellow", bevel=0.035)
    # Recessed cockpit visor cage + glowing amber optic
    chest.box((0.0, -0.32, 0.46), (0.44, 0.09, 0.22), "dark", bevel=0.015)
    chest.box((0.0, -0.37, 0.46), (0.28, 0.04, 0.08), "glow")
    # Black hazard chevron bands
    for sx in (-0.28, 0.28):
        chest.box((sx, -0.31, 0.20), (0.14, 0.04, 0.18), "dark", rot_deg=(0.0, 18.0, 0.0))
    # Twin dorsal exhaust stacks with hot amber exhaust ports
    for sx in (-0.26, 0.26):
        chest.cyl((sx, 0.34, 0.68), 0.075, 0.085, 0.56, "steel", segs=10)
        chest.cyl((sx, 0.34, 0.98), 0.095, 0.095, 0.08, "dark", segs=10)
        chest.cyl((sx, 0.34, 1.03), 0.068, 0.068, 0.03, "glow", segs=8)
    # Industrial yellow overhead roll-cage arch framing the cockpit dome
    for sx in (-0.34, 0.34):
        chest.cyl((sx, -0.02, 0.90), 0.034, 0.034, 0.40, "yellow", segs=8)
    chest.box((0.0, -0.02, 1.09), (0.72, 0.075, 0.068), "yellow", bevel=0.01)
    chest.box((0.0, 0.14, 1.06), (0.64, 0.065, 0.055), "dark", bevel=0.008)
    # Dome hatch + pulsing hazard beacon
    chest.ell((0.0, 0.04, 0.78), (0.26, 0.26, 0.16), "yellow", segs=12, rings=8)

    head = R.part("head", (0.0, -0.10, 1.98), "chest")
    head.box((0.0, 0.0, 0.04), (0.18, 0.14, 0.10), "dark", bevel=0.01)
    head.cyl((0.0, 0.0, 0.13), 0.055, 0.048, 0.09, "glow", segs=10)

    # Right Arm: Heavy Rotary Autocannon
    ua_r = R.part("upperarm_R", (0.58, 0.0, 1.66), "chest")
    ua_r.box((0.06, 0.0, 0.06), (0.34, 0.38, 0.30), "yellow", bevel=0.025)
    ua_r.cyl((0.08, -0.05, -0.22), 0.11, 0.12, 0.34, "dark", segs=10)

    fa_r = R.part("forearm_R", (0.66, -0.10, 1.28), "upperarm_R")
    fa_r.box((0.0, -0.18, 0.0), (0.24, 0.42, 0.24), "yellow", bevel=0.02)
    for ox, oz in ((-0.055, 0.04), (0.055, 0.04), (0.0, -0.05)):
        fa_r.cyl((ox, -0.52, oz), 0.032, 0.032, 0.44, "steel", segs=8, rot_deg=(90.0, 0.0, 0.0))

    # Left Arm: Armored Hydraulic Clamp Claw
    ua_l = R.part("upperarm_L", (-0.58, 0.0, 1.66), "chest")
    ua_l.box((-0.06, 0.0, 0.06), (0.34, 0.38, 0.30), "yellow", bevel=0.025)
    ua_l.cyl((-0.08, -0.05, -0.22), 0.11, 0.12, 0.34, "dark", segs=10)

    fa_l = R.part("forearm_L", (-0.66, -0.10, 1.28), "upperarm_L")
    fa_l.box((0.0, -0.18, 0.0), (0.24, 0.38, 0.24), "yellow", bevel=0.02)
    fa_l.box((-0.08, -0.44, 0.0), (0.07, 0.24, 0.18), "steel", bevel=0.01)
    fa_l.box((0.08, -0.44, 0.0), (0.07, 0.24, 0.18), "steel", bevel=0.01)

    # Heavy Hydraulic Legs
    for sd, s in (("L", -1.0), ("R", 1.0)):
        th = R.part(f"thigh_{sd}", (s * 0.28, 0.0, 0.92), "hips")
        th.box((0.0, 0.0, -0.20), (0.26, 0.28, 0.42), "yellow", bevel=0.022)
        sh = R.part(f"shin_{sd}", (s * 0.28, 0.02, 0.50), f"thigh_{sd}")
        sh.box((0.0, -0.04, -0.18), (0.28, 0.32, 0.38), "dark", bevel=0.02)
        sh.taper((0.0, -0.06, -0.42), (0.34, 0.48), (0.28, 0.34), 0.16, "yellow", bevel=0.02)

    R.socket("socket_muzzle", (0.66, -0.84, 1.28), "forearm_R")
    R.socket("socket_chest", (0.0, -0.34, 1.62), "chest")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    bake_humanoid_clips(R, has_gun=True, stride_deg=20.0, bob_m=0.05, lean_deg=5.0)
    return R


# ---------------------------------------------------------------------------
# 6. Elite Enemy: Champion Ram (Armored Charger Crawler)
# ---------------------------------------------------------------------------
def build_enemy_ram() -> Rig:
    R = Rig("mesh_enemy_ram")
    R.mat("crimson", "#9e3b33", metallic=0.22, roughness=0.65)
    R.mat("steel", "#262c34", metallic=0.45, roughness=0.55)
    R.mat("ivory", "#d6d3c9", metallic=0.1, roughness=0.72)
    R.mat("glow", "#facc15", metallic=0.1, roughness=0.2, emissive_hex="#facc15", emissive_strength=3.4)

    chassis = R.part("chassis", (0.0, 0.0, 0.50))
    # Main armored sloped body
    chassis.taper((0.0, 0.06, 0.16), (1.16, 1.50), (0.92, 1.15), 0.64, "crimson", bevel=0.035)
    chassis.box((0.0, 0.12, 0.56), (0.72, 0.78, 0.22), "ivory", bevel=0.025)  # top turret hatch
    # Twin side armored treads
    for sx in (-0.64, 0.64):
        chassis.box((sx, 0.04, -0.18), (0.28, 1.56, 0.44), "steel", bevel=0.04)
        for ty in (-0.52, 0.0, 0.52):
            chassis.cyl((sx, ty, -0.22), 0.18, 0.18, 0.30, "steel", segs=10, rot_deg=(0.0, 90.0, 0.0))
    # Dorsal turbo vents
    for sx in (-0.28, 0.28):
        chassis.cyl((sx, 0.62, 0.52), 0.08, 0.10, 0.34, "steel", segs=8, rot_deg=(-28.0, 0.0, 0.0))

    # Front hydraulic ram plow
    plow = R.part("plow", (0.0, -0.78, 0.42), "chassis")
    plow.taper((0.0, -0.10, 0.0), (1.42, 0.26), (1.26, 0.16), 0.58, "steel", rot_deg=(12.0, 0.0, 0.0), bevel=0.025)
    plow.box((0.0, -0.22, 0.06), (1.06, 0.06, 0.12), "glow")  # glowing charge warning bar
    for sx in (-0.48, 0.48):
        plow.wedge((sx, -0.26, -0.08), (0.16, 0.22, 0.30), "ivory")  # ram tusks

    R.socket("socket_muzzle", (0.0, -1.08, 0.48), "plow")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    def idle_pose(t, rot, loc):
        s = math.sin(t * math.tau * 2.0)
        loc("chassis", (0.0, 0.0, s * 0.02))  # engine idle rumble

    def run_pose(t, rot, loc):
        s = math.sin(t * math.tau * 2.0)
        loc("chassis", (0.0, 0.0, abs(s) * 0.03))
        rot("chassis", (-4.0, s * 2.0, 0.0))

    def attack_pose(t, rot, loc):
        # Rev back then violently slam forward
        if t < 0.35:
            p = t / 0.35
            loc("chassis", (0.0, p * 0.18, 0.0))
            rot("chassis", (p * 10.0, 0.0, 0.0))
            loc("plow", (0.0, -p * 0.08, 0.0))
        else:
            p = math.sin(((t - 0.35) / 0.65) * math.pi)
            loc("chassis", (0.0, -p * 0.35, 0.0))
            rot("chassis", (-p * 8.0, 0.0, 0.0))
            loc("plow", (0.0, -p * 0.14, 0.0))

    R.add_clip("idle", 20, idle_pose)
    R.add_clip("run", 12, run_pose)
    R.add_clip("attack", 16, attack_pose)
    return R


# ---------------------------------------------------------------------------
# 7. Enemy: Hollow Doll (Pale Coat + Long Dark Hair + Twin Arm Blades)
# ---------------------------------------------------------------------------
def build_enemy_hollow_blade() -> Rig:
    R = Rig("mesh_enemy_hollow_blade")
    R.mat("coat", "#eceae2", metallic=0.02, roughness=0.88)
    R.mat("hair", "#181a20", metallic=0.05, roughness=0.8)
    R.mat("limb", "#2d343e", metallic=0.35, roughness=0.55)
    R.mat("blade", "#cbd5e1", metallic=0.75, roughness=0.25)
    R.mat("glow", "#f43f5e", metallic=0.1, roughness=0.2, emissive_hex="#f43f5e", emissive_strength=3.0)

    hips = R.part("hips", (0.0, 0.0, 0.88))
    # Flared eerie anime synthetic coat skirt
    hips.taper((0.0, 0.0, -0.18), (0.40, 0.32), (0.22, 0.18), 0.56, "coat", bevel=0.015)

    chest = R.part("chest", (0.0, 0.0, 1.00), "hips")
    chest.taper((0.0, 0.0, 0.20), (0.20, 0.15), (0.25, 0.16), 0.38, "coat", bevel=0.015)
    chest.box((0.0, 0.088, 0.22), (0.045, 0.022, 0.28), "glow")  # eerie crimson dorsal spine implant

    head = R.part("head", (0.0, -0.01, 1.44), "chest")
    head.ell((0.0, -0.01, 0.14), (0.10, 0.11, 0.12), "coat", segs=12, rings=8)
    head.box((0.0, -0.11, 0.14), (0.09, 0.02, 0.018), "glow")  # eerie eye slit
    # Long dark anime hair curtain + dramatic side twin-ribbons
    head.ell((0.0, 0.02, 0.17), (0.12, 0.125, 0.12), "hair", segs=12, rings=8)
    head.taper((0.0, 0.10, -0.14), (0.30, 0.12), (0.22, 0.09), 0.62, "hair", rot_deg=(12.0, 0.0, 0.0))
    for s in (-1.0, 1.0):
        head.wedge((s * 0.15, 0.07, -0.06), (0.08, 0.10, 0.42), "hair", rot_deg=(16.0, s * -16.0, 0.0))

    # Twin elongated crimson plasma-edged blade arms (super readable from 60° top-down!)
    for sd, s in (("L", -1.0), ("R", 1.0)):
        ua = R.part(f"upperarm_{sd}", (s * 0.145, 0.0, 1.33), "chest")
        ua.ell((0.0, 0.0, 0.0), (0.052, 0.052, 0.052), "coat", segs=8, rings=6)
        ua.cyl((s * 0.025, -0.045, -0.115), 0.036, 0.042, 0.27, "limb", segs=8, rot_deg=(22.0, 0.0, s * -8.0))
        ua.ell((s * 0.05, -0.09, -0.23), (0.042, 0.042, 0.042), "limb", segs=8, rings=6)
        fa = R.part(f"forearm_{sd}", (s * 0.195, -0.09, 1.10), f"upperarm_{sd}")
        fa.cyl((0.0, -0.115, -0.02), 0.034, 0.040, 0.26, "limb", segs=8, rot_deg=(82.0, 0.0, 0.0))
        fa.box((0.0, -0.23, -0.035), (0.068, 0.10, 0.085), "limb", bevel=0.01)  # blade mount cuff
        # Long razor silver arm blade + glowing crimson plasma cutting edge!
        fa.wedge((0.0, -0.60, -0.045), (0.038, 0.82, 0.105), "blade")
        fa.wedge((s * 0.020, -0.63, -0.045), (0.018, 0.78, 0.115), "glow")

    for sd, s in (("L", -1.0), ("R", 1.0)):
        th = R.part(f"thigh_{sd}", (s * 0.085, 0.0, 0.80), "hips")
        th.cyl((0.0, 0.0, -0.20), 0.048, 0.056, 0.42, "limb", segs=8)
        sh = R.part(f"shin_{sd}", (s * 0.085, 0.0, 0.42), f"thigh_{sd}")
        sh.cyl((0.0, 0.0, -0.21), 0.034, 0.046, 0.43, "limb", segs=8)

    R.socket("socket_muzzle", (0.0, -0.78, 1.06), "chest")
    R.socket("socket_chest", (0.0, -0.08, 1.20), "chest")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    bake_humanoid_clips(R, has_gun=False, stride_deg=26.0, bob_m=0.03, lean_deg=14.0)
    return R


# ---------------------------------------------------------------------------
# 8. Sector Boss: THE MATRIARCH (Towering 6-Armed Cybernetic Anime Seraph)
# ---------------------------------------------------------------------------
def build_boss_matriarch() -> Rig:
    R = Rig("mesh_boss_matriarch")
    R.mat("porcelain", "#e8e7e1", metallic=0.08, roughness=0.68)
    R.mat("obsidian", "#181a24", metallic=0.25, roughness=0.65)
    R.mat("crimson", "#b91c1c", metallic=0.2, roughness=0.5)
    R.mat("steel", "#64748b", metallic=0.5, roughness=0.45)
    R.mat("cyan_glow", "#38bdf8", metallic=0.1, roughness=0.2, emissive_hex="#38bdf8", emissive_strength=3.5)
    R.mat("violet_glow", "#c084fc", metallic=0.1, roughness=0.2, emissive_hex="#c084fc", emissive_strength=3.5)

    # Floating lower containment spire / skirt column (welded continuously up into waist)
    core = R.part("core", (0.0, 0.0, 1.45))
    core.cyl((0.0, 0.0, -0.58), 0.14, 0.56, 1.18, "obsidian", segs=12)
    core.cyl((0.0, 0.0, 0.04), 0.58, 0.52, 0.22, "crimson", segs=12)
    core.cyl((0.0, 0.0, 0.21), 0.50, 0.34, 0.24, "porcelain", segs=12)
    # Waist coupler column overlapping into torso
    core.cyl((0.0, 0.0, 0.36), 0.26, 0.24, 0.24, "obsidian", segs=10)
    for i in range(6):
        ang = math.radians(i * 60.0)
        core.box((math.cos(ang) * 0.54, math.sin(ang) * 0.54, 0.04), (0.14, 0.08, 0.12), "steel", rot_deg=(0.0, 0.0, i * 60.0))

    # Upper cybernetic torso (starts directly on top of waist coupler z=1.74 -> top z=2.50)
    torso = R.part("torso", (0.0, 0.0, 1.74), "core")
    torso.taper((0.0, 0.0, 0.38), (0.28, 0.22), (0.54, 0.32), 0.78, "porcelain", bevel=0.025)
    torso.ell((0.0, -0.17, 0.44), (0.13, 0.08, 0.17), "violet_glow", segs=10, rings=8)  # glowing chest core
    torso.box((0.0, 0.16, 0.44), (0.58, 0.22, 0.64), "obsidian", bevel=0.025)  # dorsal weapon spine
    # Cybernetic shoulder shrouds + twin Phase-2 sweeping laser cannon lenses!
    for s in (-1.0, 1.0):
        torso.ell((s * 0.30, 0.02, 0.66), (0.14, 0.14, 0.14), "porcelain", segs=10, rings=8)
        torso.cyl((s * 0.42, -0.14, 0.62), 0.085, 0.095, 0.32, "steel", segs=10, rot_deg=(90.0, 0.0, 0.0))
        torso.ell((s * 0.42, -0.30, 0.62), (0.072, 0.055, 0.072), "violet_glow", segs=10, rings=6)

    # Crowned Anime Head welded cleanly into torso collar (z=2.48)
    head = R.part("head", (0.0, -0.01, 2.48), "torso")
    head.cyl((0.0, 0.0, 0.04), 0.085, 0.072, 0.18, "porcelain", segs=10)
    head.ell((0.0, -0.01, 0.24), (0.165, 0.185, 0.205), "porcelain", segs=14, rings=10)
    head.box((0.0, -0.18, 0.24), (0.17, 0.035, 0.038), "cyan_glow")
    # Hair cap directly hugging skull + sweeping obsidian hair-crown wings
    head.ell((0.0, 0.03, 0.28), (0.19, 0.20, 0.20), "obsidian", segs=12, rings=8)
    for s in (-1.0, 1.0):
        head.wedge((s * 0.26, 0.06, 0.44), (0.24, 0.62, 0.18), "obsidian", rot_deg=(65.0, s * -30.0, s * 18.0))
        head.wedge((s * 0.40, 0.09, 0.26), (0.20, 0.56, 0.16), "obsidian", rot_deg=(48.0, s * -56.0, s * 26.0))
    head.wedge((0.0, 0.07, 0.54), (0.28, 0.58, 0.18), "obsidian", rot_deg=(82.0, 0.0, 0.0))
    # Floating Cyber-Seraph Halo Ring (12 glowing segments hovering behind crown!)
    for i in range(12):
        ang = (i / 12.0) * math.tau
        hx = math.cos(ang) * 0.68
        hz = 0.34 + math.sin(ang) * 0.68
        head.box(
            (hx, 0.26, hz),
            (0.18, 0.045, 0.055),
            "cyan_glow" if i % 2 == 0 else "violet_glow",
            rot_deg=(0.0, -math.degrees(ang) + 90.0, 0.0),
        )

    # 6 Symmetrical Articulated Radial Weapon Arms welded cleanly into dorsal weapon spine!
    # elev_deg: +32 (upper fan), 0 (mid fan), -28 (lower fan)
    arm_configs = [
        ("arm_L1", (-0.26, 0.16, 2.38), -1.0, 32.0),
        ("arm_L2", (-0.28, 0.16, 2.18), -1.0, 0.0),
        ("arm_L3", (-0.26, 0.16, 1.98), -1.0, -28.0),
        ("arm_R1", (0.26, 0.16, 2.38), 1.0, 32.0),
        ("arm_R2", (0.28, 0.16, 2.18), 1.0, 0.0),
        ("arm_R3", (0.26, 0.16, 1.98), 1.0, -28.0),
    ]
    arm_len = 1.02
    for aname, piv, s, elev_deg in arm_configs:
        arm = R.part(aname, piv, "torso")
        arm.ell((0.0, 0.0, 0.0), (0.095, 0.095, 0.095), "steel", segs=10, rings=6)  # dorsal joint socket
        rad = math.radians(elev_deg)
        dx = s * math.cos(rad) * arm_len
        dz = math.sin(rad) * arm_len
        # Cylinder local +Z axis rotated around Y by (s * (90 - elev_deg)) points exactly along (dx, 0, dz)!
        arm.cyl(
            (dx * 0.5, -0.04, dz * 0.5),
            0.044,
            0.050,
            arm_len,
            "porcelain",
            segs=8,
            rot_deg=(0.0, s * (90.0 - elev_deg), 0.0),
        )
        # Terminal emitter pod welded at arm tip
        arm.ell((dx, -0.08, dz), (0.14, 0.17, 0.14), "steel", segs=10, rings=8)
        arm.ell((dx, -0.22, dz), (0.095, 0.085, 0.095), "cyan_glow", segs=10, rings=6)

    R.socket("socket_muzzle", (0.0, -0.45, 2.18), "torso")
    R.socket("socket_core", (0.0, -0.22, 2.18), "torso")
    R.socket("socket_laser_L", (-0.42, -0.34, 2.36), "torso")
    R.socket("socket_laser_R", (0.42, -0.34, 2.36), "torso")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.05))

    def idle_pose(t, rot, loc):
        s = math.sin(t * math.tau)
        loc("core", (0.0, 0.0, s * 0.14))
        for idx, (aname, _, side, _) in enumerate(arm_configs):
            ph = math.sin(t * math.tau + idx * 0.9)
            rot(aname, (ph * 8.0, side * ph * 10.0, 0.0))

    def run_pose(t, rot, loc):
        s = math.sin(t * math.tau)
        loc("core", (0.0, 0.0, s * 0.12))
        rot("core", (-10.0, s * 5.0, 0.0))
        for idx, (aname, _, side, _) in enumerate(arm_configs):
            rot(aname, (0.0, side * s * 12.0, side * -14.0))

    def attack_pose(t, rot, loc):
        p = math.sin(t * math.pi)
        loc("core", (0.0, -p * 0.14, p * 0.18))
        for idx, (aname, _, side, _) in enumerate(arm_configs):
            rot(aname, (p * 16.0, 0.0, side * -p * 28.0))

    R.add_clip("idle", 28, idle_pose)
    R.add_clip("run", 20, run_pose)
    R.add_clip("attack", 16, attack_pose)
    return R


# ---------------------------------------------------------------------------
# 9–12. Combat Cover & Objective Props
# ---------------------------------------------------------------------------
def build_prop_crate() -> Rig:
    R = Rig("mesh_prop_crate")
    R.mat("olive", "#4b5a47", metallic=0.15, roughness=0.78)
    R.mat("steel", "#2a3136", metallic=0.45, roughness=0.58)
    R.mat("stencil", "#e8a328", metallic=0.05, roughness=0.7)

    base = R.part("crate", (0.0, 0.0, 0.50))
    base.box((0.0, 0.0, 0.0), (1.16, 1.16, 1.00), "olive", bevel=0.03)
    # Recessed structural ribs & corner brackets
    for sz in (-0.46, 0.46):
        base.box((0.0, 0.0, sz), (1.22, 1.22, 0.08), "steel", bevel=0.015)
    for sx in (-0.56, 0.56):
        for sy in (-0.56, 0.56):
            base.box((sx, sy, 0.0), (0.12, 0.12, 1.02), "steel", bevel=0.01)
    base.box((0.0, -0.59, 0.12), (0.58, 0.02, 0.14), "stencil")
    base.box((0.0, 0.0, 0.51), (0.52, 0.18, 0.02), "stencil")

    R.socket("socket_root", (0.0, 0.0, 0.0))
    return R


def build_prop_uplink() -> Rig:
    R = Rig("mesh_prop_uplink")
    R.mat("chassis", "#374147", metallic=0.35, roughness=0.6)
    R.mat("dark", "#181f24", metallic=0.25, roughness=0.75)
    R.mat("amber", "#f59e0b", metallic=0.2, roughness=0.55)
    R.mat("screen", "#34d399", metallic=0.05, roughness=0.2, emissive_hex="#34d399", emissive_strength=3.0)

    term = R.part("terminal", (0.0, 0.0, 0.0))
    term.box((0.0, 0.0, 0.06), (1.06, 0.84, 0.12), "dark", bevel=0.02)
    term.taper((0.0, 0.02, 0.56), (0.94, 0.72), (0.86, 0.60), 0.90, "chassis", bevel=0.025)
    # Angled CRT console top + glowing display
    term.box((0.0, -0.08, 1.12), (0.78, 0.50, 0.34), "dark", rot_deg=(24.0, 0.0, 0.0), bevel=0.02)
    term.box((0.0, -0.32, 1.14), (0.64, 0.04, 0.24), "screen", rot_deg=(24.0, 0.0, 0.0))
    # Antenna mast + beacon
    term.cyl((0.36, 0.22, 1.38), 0.03, 0.02, 0.76, "dark", segs=8)
    term.ell((0.36, 0.22, 1.78), (0.065, 0.065, 0.065), "amber", segs=10, rings=8)

    R.socket("socket_root", (0.0, 0.0, 0.0))
    R.socket("socket_beacon", (0.36, 0.22, 1.84), "terminal")
    return R


def build_prop_barrel() -> Rig:
    R = Rig("mesh_prop_barrel")
    R.mat("red", "#b91c1c", metallic=0.25, roughness=0.55)
    R.mat("steel", "#262d35", metallic=0.5, roughness=0.5)
    R.mat("hazard", "#facc15", metallic=0.1, roughness=0.55)

    b = R.part("barrel", (0.0, 0.0, 0.50))
    b.cyl((0.0, 0.0, 0.0), 0.32, 0.32, 1.00, "red", segs=14)
    for sz in (-0.44, -0.14, 0.14, 0.44):
        b.cyl((0.0, 0.0, sz), 0.345, 0.345, 0.045, "steel", segs=14)
    b.cyl((0.0, 0.0, 0.0), 0.33, 0.33, 0.18, "hazard", segs=14)
    b.cyl((0.12, -0.06, 0.54), 0.055, 0.055, 0.08, "steel", segs=8)

    R.socket("socket_root", (0.0, 0.0, 0.0))
    R.socket("socket_vfx_top", (0.0, 0.0, 1.04))
    return R


def build_prop_hydro_vat() -> Rig:
    R = Rig("mesh_prop_hydro_vat")
    R.mat("steel", "#33414a", metallic=0.45, roughness=0.5)
    R.mat("dark", "#1a2228", metallic=0.35, roughness=0.65)
    R.mat("bio", "#22c55e", metallic=0.05, roughness=0.18, emissive_hex="#22c55e", emissive_strength=2.6)
    R.mat("copper", "#9a5534", metallic=0.55, roughness=0.45)

    v = R.part("vat", (0.0, 0.0, 0.0))
    v.cyl((0.0, 0.0, 0.14), 0.60, 0.56, 0.28, "dark", segs=14)
    v.cyl((0.0, 0.0, 1.05), 0.46, 0.46, 1.56, "bio", segs=14)
    v.cyl((0.0, 0.0, 1.94), 0.56, 0.50, 0.26, "steel", segs=14)
    for i in range(4):
        ang = math.radians(i * 90.0 + 45.0)
        v.box((math.cos(ang) * 0.51, math.sin(ang) * 0.51, 1.05), (0.09, 0.09, 1.66), "steel", rot_deg=(0.0, 0.0, i * 90.0 + 45.0))
    v.cyl((0.46, 0.0, 1.45), 0.05, 0.05, 1.15, "copper", segs=8)

    R.socket("socket_root", (0.0, 0.0, 0.0))
    return R


# ---------------------------------------------------------------------------
# 13. Enemy: Specter Rail-Sniper (Stealth Cloak + Cyan Cyclops + Long Rail Rifle)
# ---------------------------------------------------------------------------
def build_enemy_sniper() -> Rig:
    R = Rig("mesh_enemy_sniper")
    R.mat("cloak", "#1f2438", metallic=0.06, roughness=0.86)
    R.mat("armor", "#374151", metallic=0.35, roughness=0.55)
    R.mat("slate", "#111622", metallic=0.25, roughness=0.72)
    R.mat("barrel", "#64748b", metallic=0.62, roughness=0.35)
    R.mat("cyan_glow", "#38bdf8", metallic=0.1, roughness=0.2, emissive_hex="#38bdf8", emissive_strength=3.6)

    hips = R.part("hips", (0.0, 0.0, 0.94))
    hips.taper((0.0, 0.0, -0.08), (0.28, 0.22), (0.22, 0.16), 0.34, "cloak", bevel=0.012)

    chest = R.part("chest", (0.0, 0.0, 1.04), "hips")
    chest.taper((0.0, 0.0, 0.20), (0.22, 0.16), (0.32, 0.20), 0.42, "armor", bevel=0.018)
    # Asymmetric tactical stealth poncho mantle draping over back & left shoulder
    chest.taper((0.0, 0.11, 0.04), (0.42, 0.14), (0.34, 0.10), 0.68, "cloak", rot_deg=(12.0, 0.0, 0.0), bevel=0.015)
    chest.box((0.0, -0.10, 0.28), (0.14, 0.03, 0.05), "cyan_glow")  # chest telemetry bar

    head = R.part("head", (0.0, -0.01, 1.48), "chest")
    head.cyl((0.0, 0.0, 0.02), 0.05, 0.046, 0.10, "slate", segs=8)
    # Angular cyber-hood + glowing cyan sniper rangefinder eye
    head.taper((0.0, 0.02, 0.16), (0.24, 0.26), (0.17, 0.21), 0.28, "cloak", bevel=0.018)
    head.ell((0.0, -0.08, 0.15), (0.095, 0.085, 0.105), "slate", segs=10, rings=6)
    head.cyl((0.04, -0.155, 0.16), 0.038, 0.038, 0.05, "cyan_glow", segs=10, rot_deg=(90.0, 0.0, 0.0))
    head.box((-0.04, -0.145, 0.16), (0.06, 0.02, 0.02), "cyan_glow")

    # Right Arm holding long twin-rail sniper rifle pointing -Y
    ua_r = R.part("upperarm_R", (0.19, 0.0, 1.38), "chest")
    ua_r.ell((0.0, 0.0, 0.0), (0.064, 0.064, 0.064), "cloak", segs=8, rings=6)
    ua_r.cyl((0.012, -0.075, -0.10), 0.042, 0.048, 0.25, "armor", segs=8, rot_deg=(36.0, 0.0, 0.0))
    ua_r.ell((0.02, -0.15, -0.19), (0.046, 0.046, 0.046), "slate", segs=8, rings=6)

    fa_r = R.part("forearm_R", (0.21, -0.15, 1.19), "upperarm_R")
    fa_r.cyl((0.0, -0.11, 0.0), 0.040, 0.046, 0.24, "armor", segs=8, rot_deg=(88.0, 0.0, 0.0))
    fa_r.box((0.0, -0.23, 0.0), (0.06, 0.07, 0.06), "slate", bevel=0.008)

    # Oversized unmistakable electromagnetic rail-sniper silhouette
    gun = R.part("gun", (0.21, -0.39, 1.20), "forearm_R")
    gun.box((0.0, -0.14, 0.03), (0.075, 0.62, 0.11), "slate", bevel=0.01)
    gun.box((0.0, -0.64, 0.055), (0.032, 0.72, 0.032), "barrel")  # upper rail
    gun.box((0.0, -0.64, 0.005), (0.032, 0.72, 0.032), "barrel")  # lower rail
    gun.box((0.0, -0.62, 0.030), (0.022, 0.64, 0.020), "cyan_glow")  # glowing plasma rail core!
    gun.cyl((0.0, -0.18, 0.125), 0.032, 0.032, 0.26, "armor", segs=8, rot_deg=(90.0, 0.0, 0.0))  # sniper scope
    gun.ell((0.0, -0.32, 0.125), (0.028, 0.016, 0.028), "cyan_glow", segs=8, rings=4)

    ua_l = R.part("upperarm_L", (-0.19, 0.0, 1.38), "chest")
    ua_l.ell((0.0, 0.0, 0.0), (0.068, 0.068, 0.068), "cloak", segs=8, rings=6)
    ua_l.cyl((0.045, -0.085, -0.10), 0.042, 0.048, 0.26, "armor", segs=8, rot_deg=(42.0, 0.0, 22.0))
    ua_l.ell((0.095, -0.17, -0.19), (0.044, 0.044, 0.044), "slate", segs=8, rings=6)

    fa_l = R.part("forearm_L", (-0.095, -0.17, 1.19), "upperarm_L")
    fa_l.cyl((0.15, -0.15, 0.0), 0.038, 0.044, 0.42, "armor", segs=8, rot_deg=(88.0, 0.0, 44.0))
    fa_l.box((0.29, -0.29, 0.0), (0.058, 0.068, 0.058), "slate", bevel=0.008)

    for sd, s in (("L", -1.0), ("R", 1.0)):
        th = R.part(f"thigh_{sd}", (s * 0.098, 0.0, 0.87), "hips")
        th.cyl((0.0, 0.0, -0.20), 0.046, 0.054, 0.42, "slate", segs=8)
        sh = R.part(f"shin_{sd}", (s * 0.098, 0.0, 0.46), f"thigh_{sd}")
        sh.cyl((0.0, 0.0, -0.19), 0.038, 0.048, 0.40, "armor", segs=8)
        sh.taper((0.0, -0.04, -0.40), (0.105, 0.22), (0.085, 0.13), 0.12, "slate", bevel=0.01)

    R.socket("socket_muzzle", (0.21, -1.38, 1.23), "gun")
    R.socket("socket_chest", (0.0, -0.10, 1.28), "chest")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    bake_humanoid_clips(R, has_gun=True, stride_deg=24.0, bob_m=0.025, lean_deg=5.0)
    return R


# ---------------------------------------------------------------------------
# 14. Enemy: Cinder Flame-Trooper (Heavy Pyro Armor + Twin Fuel Tanks + Flamer)
# ---------------------------------------------------------------------------
def build_enemy_pyro() -> Rig:
    R = Rig("mesh_enemy_pyro")
    R.mat("crimson", "#991b1b", metallic=0.22, roughness=0.58)
    R.mat("charcoal", "#1f242c", metallic=0.35, roughness=0.62)
    R.mat("brass", "#b45309", metallic=0.58, roughness=0.42)
    R.mat("flame", "#fb923c", metallic=0.1, roughness=0.2, emissive_hex="#fb923c", emissive_strength=3.6)

    hips = R.part("hips", (0.0, 0.0, 0.92))
    hips.box((0.0, 0.0, 0.0), (0.36, 0.26, 0.18), "charcoal", bevel=0.018)
    hips.box((0.0, -0.12, 0.02), (0.24, 0.06, 0.14), "crimson", bevel=0.01)

    chest = R.part("chest", (0.0, 0.0, 1.02), "hips")
    chest.taper((0.0, 0.0, 0.22), (0.34, 0.26), (0.44, 0.30), 0.46, "crimson", bevel=0.025)
    chest.box((0.0, -0.15, 0.24), (0.28, 0.06, 0.24), "charcoal", bevel=0.014)
    chest.box((0.0, -0.185, 0.26), (0.16, 0.02, 0.05), "flame")
    # Twin glowing pressurized fuel canisters strapped on back (huge top-down readability!)
    for sx in (-0.14, 0.14):
        chest.cyl((sx, 0.24, 0.26), 0.105, 0.105, 0.48, "brass", segs=12)
        chest.cyl((sx, 0.24, 0.26), 0.112, 0.112, 0.14, "flame", segs=12)  # glowing molten gauge band
        chest.ell((sx, 0.24, 0.50), (0.102, 0.102, 0.07), "charcoal", segs=10, rings=6)

    head = R.part("head", (0.0, -0.02, 1.50), "chest")
    head.ell((0.0, 0.0, 0.14), (0.155, 0.165, 0.155), "crimson", segs=12, rings=8)
    head.box((0.0, -0.135, 0.145), (0.19, 0.055, 0.06), "flame", bevel=0.008)  # glowing gas-mask visor
    head.cyl((0.0, -0.15, 0.07), 0.055, 0.048, 0.08, "charcoal", segs=10, rot_deg=(90.0, 0.0, 0.0))  # respirator

    # Right Arm + Heavy Industrial Flamethrower Projector pointing -Y
    ua_r = R.part("upperarm_R", (0.26, 0.0, 1.38), "chest")
    ua_r.ell((0.02, 0.0, 0.02), (0.105, 0.105, 0.105), "crimson", segs=10, rings=6)
    ua_r.cyl((0.02, -0.08, -0.11), 0.062, 0.068, 0.26, "charcoal", segs=8, rot_deg=(36.0, 0.0, 0.0))
    ua_r.ell((0.03, -0.16, -0.21), (0.062, 0.062, 0.062), "charcoal", segs=8, rings=6)

    fa_r = R.part("forearm_R", (0.29, -0.16, 1.17), "upperarm_R")
    fa_r.cyl((0.0, -0.11, 0.0), 0.060, 0.066, 0.25, "crimson", segs=8, rot_deg=(88.0, 0.0, 0.0))

    gun = R.part("gun", (0.29, -0.40, 1.18), "forearm_R")
    gun.box((0.0, -0.10, 0.02), (0.13, 0.48, 0.16), "charcoal", bevel=0.015)
    gun.cyl((0.0, -0.12, -0.10), 0.065, 0.065, 0.30, "brass", segs=10, rot_deg=(90.0, 0.0, 0.0))  # under-tank
    gun.cyl((0.0, -0.42, 0.03), 0.052, 0.062, 0.28, "brass", segs=10, rot_deg=(90.0, 0.0, 0.0))  # wide nozzle
    gun.ell((0.0, -0.57, 0.03), (0.055, 0.045, 0.055), "flame", segs=8, rings=6)  # pilot ignition flame!

    ua_l = R.part("upperarm_L", (-0.26, 0.0, 1.38), "chest")
    ua_l.ell((-0.02, 0.0, 0.02), (0.105, 0.105, 0.105), "crimson", segs=10, rings=6)
    ua_l.cyl((0.055, -0.09, -0.11), 0.062, 0.068, 0.27, "charcoal", segs=8, rot_deg=(42.0, 0.0, 22.0))
    ua_l.ell((0.11, -0.18, -0.21), (0.062, 0.062, 0.062), "charcoal", segs=8, rings=6)

    fa_l = R.part("forearm_L", (-0.15, -0.18, 1.17), "upperarm_L")
    fa_l.cyl((0.18, -0.16, 0.0), 0.058, 0.064, 0.45, "crimson", segs=8, rot_deg=(88.0, 0.0, 44.0))

    for sd, s in (("L", -1.0), ("R", 1.0)):
        th = R.part(f"thigh_{sd}", (s * 0.125, 0.0, 0.85), "hips")
        th.box((0.0, 0.0, -0.19), (0.16, 0.18, 0.40), "crimson", bevel=0.015)
        sh = R.part(f"shin_{sd}", (s * 0.125, 0.0, 0.45), f"thigh_{sd}")
        sh.box((0.0, 0.0, -0.19), (0.17, 0.19, 0.39), "charcoal", bevel=0.015)
        sh.taper((0.0, -0.05, -0.41), (0.18, 0.28), (0.14, 0.18), 0.14, "crimson", bevel=0.015)

    R.socket("socket_muzzle", (0.29, -0.98, 1.21), "gun")
    R.socket("socket_chest", (0.0, -0.14, 1.26), "chest")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    bake_humanoid_clips(R, has_gun=True, stride_deg=20.0, bob_m=0.035, lean_deg=6.0)
    return R


# ---------------------------------------------------------------------------
# 15. B2 Sector Mid-Boss: KUROGANE · Market Shogun (Cyber-Samurai Twin Cryo-Katanas)
# ---------------------------------------------------------------------------
def build_boss_kurogane() -> Rig:
    R = Rig("mesh_boss_kurogane")
    R.mat("obsidian", "#171a24", metallic=0.28, roughness=0.52)
    R.mat("indigo", "#1e3a5f", metallic=0.22, roughness=0.58)
    R.mat("gold", "#d97706", metallic=0.68, roughness=0.32)
    R.mat("cryo_blade", "#38bdf8", metallic=0.12, roughness=0.18, emissive_hex="#67e8f9", emissive_strength=4.2)
    R.mat("crimson_visor", "#f43f5e", metallic=0.10, roughness=0.20, emissive_hex="#f43f5e", emissive_strength=3.8)
    R.mat("steel", "#475569", metallic=0.55, roughness=0.42)

    # Tall imposing ~2.45m Cyber-Shogun proportions
    hips = R.part("hips", (0.0, 0.0, 1.18))
    hips.box((0.0, 0.0, 0.0), (0.48, 0.34, 0.22), "obsidian", bevel=0.02)
    # Layered samurai kusazuri armored skirt plates (front/back/sides)
    hips.taper((0.0, -0.18, -0.22), (0.44, 0.08), (0.34, 0.06), 0.38, "indigo", bevel=0.012)
    hips.taper((0.0, 0.18, -0.22), (0.44, 0.08), (0.34, 0.06), 0.38, "indigo", bevel=0.012)
    for sx in (-1.0, 1.0):
        hips.taper((sx * 0.28, 0.0, -0.22), (0.10, 0.34), (0.08, 0.26), 0.40, "obsidian", bevel=0.012)
        hips.box((sx * 0.29, 0.0, -0.06), (0.05, 0.28, 0.045), "gold")

    chest = R.part("chest", (0.0, 0.0, 1.32), "hips")
    chest.taper((0.0, 0.0, 0.28), (0.46, 0.34), (0.62, 0.40), 0.58, "obsidian", bevel=0.025)
    chest.box((0.0, -0.20, 0.32), (0.38, 0.08, 0.32), "indigo", bevel=0.015)
    chest.box((0.0, -0.245, 0.36), (0.16, 0.03, 0.16), "gold", rot_deg=(0.0, 0.0, 45.0))
    chest.box((0.0, -0.255, 0.36), (0.08, 0.02, 0.08), "cryo_blade", rot_deg=(0.0, 0.0, 45.0))

    # Cyber-Raijin glowing back energy ring (8 segmented glowing cryo nodes!)
    for i in range(8):
        ang = (i / 8.0) * math.tau
        rx = math.sin(ang) * 0.62
        rz = 0.48 + math.cos(ang) * 0.62
        chest.box((rx, 0.28, rz), (0.11, 0.05, 0.22), "obsidian", rot_deg=(0.0, -math.degrees(ang), 0.0), bevel=0.01)
        chest.box((rx, 0.25, rz), (0.06, 0.04, 0.15), "cryo_blade", rot_deg=(0.0, -math.degrees(ang), 0.0))

    # Samurai Kabuto Helmet + Sweeping Golden Kuwagata Horns + Glowing Crimson Menpo Visor
    head = R.part("head", (0.0, -0.02, 1.94), "chest")
    head.ell((0.0, 0.0, 0.16), (0.18, 0.20, 0.17), "obsidian", segs=12, rings=8)
    head.taper((0.0, 0.06, 0.08), (0.44, 0.36), (0.30, 0.26), 0.20, "indigo", bevel=0.015)  # flared shikoro neck guard
    head.box((0.0, -0.175, 0.16), (0.24, 0.05, 0.065), "crimson_visor", bevel=0.008)
    head.box((0.0, -0.165, 0.08), (0.18, 0.07, 0.08), "steel", bevel=0.01)  # menpo mask
    # Iconic sweeping golden V-horns (kuwagata)
    for sx in (-1.0, 1.0):
        head.box((sx * 0.16, -0.16, 0.32), (0.055, 0.04, 0.30), "gold", rot_deg=(12.0, sx * -32.0, 0.0), bevel=0.006)
        head.box((sx * 0.28, -0.13, 0.45), (0.045, 0.035, 0.20), "gold", rot_deg=(10.0, sx * -14.0, 0.0), bevel=0.005)

    # Articulated Arms with Wide Sode Pauldrons + Twin 1.45m Glowing Cryo-Plasma Katanas!
    for sd, s in (("L", -1.0), ("R", 1.0)):
        ua = R.part(f"upperarm_{sd}", (s * 0.36, 0.0, 1.82), "chest")
        # Layered samurai sode shoulder plates
        ua.box((s * 0.10, 0.0, 0.04), (0.24, 0.34, 0.09), "indigo", rot_deg=(0.0, s * -16.0, 0.0), bevel=0.012)
        ua.box((s * 0.12, 0.0, -0.07), (0.22, 0.32, 0.08), "obsidian", rot_deg=(0.0, s * -18.0, 0.0), bevel=0.012)
        ua.box((s * 0.13, 0.0, -0.15), (0.20, 0.30, 0.04), "gold", rot_deg=(0.0, s * -18.0, 0.0))
        ua.cyl((s * 0.04, -0.08, -0.16), 0.068, 0.076, 0.34, "steel", segs=8, rot_deg=(30.0, 0.0, 0.0))

        fa = R.part(f"forearm_{sd}", (s * 0.40, -0.16, 1.54), f"upperarm_{sd}")
        fa.cyl((0.0, -0.15, -0.04), 0.062, 0.072, 0.34, "obsidian", segs=8, rot_deg=(78.0, 0.0, 0.0))
        fa.box((0.0, -0.32, -0.06), (0.09, 0.11, 0.09), "steel", bevel=0.01)
        # Katana hilt + golden tsuba guard + glowing cryo-plasma blade extending forward -Y!
        fa.cyl((0.0, -0.32, -0.06), 0.028, 0.028, 0.28, "steel", segs=8, rot_deg=(90.0, 0.0, 0.0))
        fa.box((0.0, -0.44, -0.06), (0.11, 0.025, 0.11), "gold", bevel=0.005)
        fa.box((0.0, -0.98, -0.05), (0.024, 1.06, 0.065), "cryo_blade", bevel=0.004)
        fa.box((0.0, -0.96, -0.02), (0.032, 0.98, 0.024), "obsidian")  # dark katana spine

    # Armored Shogun Legs
    for sd, s in (("L", -1.0), ("R", 1.0)):
        th = R.part(f"thigh_{sd}", (s * 0.165, 0.0, 1.12), "hips")
        th.box((0.0, 0.0, -0.25), (0.18, 0.20, 0.52), "obsidian", bevel=0.015)
        sh = R.part(f"shin_{sd}", (s * 0.165, 0.0, 0.58), f"thigh_{sd}")
        sh.box((0.0, 0.0, -0.24), (0.19, 0.21, 0.50), "indigo", bevel=0.015)
        sh.box((0.0, -0.11, -0.12), (0.12, 0.04, 0.22), "gold", bevel=0.008)  # knee guard
        sh.taper((0.0, -0.06, -0.52), (0.21, 0.34), (0.16, 0.22), 0.16, "obsidian", bevel=0.015)

    R.socket("socket_muzzle", (0.0, -1.20, 1.48), "chest")
    R.socket("socket_core", (0.0, -0.24, 1.66), "chest")
    R.socket("socket_laser_L", (-0.42, -1.10, 1.48), "forearm_L")
    R.socket("socket_laser_R", (0.42, -1.10, 1.48), "forearm_R")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    bake_humanoid_clips(R, has_gun=False, stride_deg=24.0, bob_m=0.04, lean_deg=10.0)
    return R


# ---------------------------------------------------------------------------
# 16. B3 Sector Mid-Boss: VERMILION · Bio-Hydra Mech (Quadruped Siege Walker)
# ---------------------------------------------------------------------------
def build_boss_vermilion() -> Rig:
    R = Rig("mesh_boss_vermilion")
    R.mat("vermilion", "#b91c1c", metallic=0.25, roughness=0.52)
    R.mat("slate", "#1f262e", metallic=0.45, roughness=0.58)
    R.mat("hazard_amber", "#f59e0b", metallic=0.28, roughness=0.46)
    R.mat("bio_core", "#10b981", metallic=0.08, roughness=0.16, emissive_hex="#34d399", emissive_strength=3.6)
    R.mat("plasma_hot", "#fb923c", metallic=0.12, roughness=0.18, emissive_hex="#fb923c", emissive_strength=4.0)
    R.mat("brass", "#92400e", metallic=0.55, roughness=0.40)

    # Massive Quadruped Armored Hull + Glowing Emerald Hydroponic Bio-Reactor Dome
    chassis = R.part("chassis", (0.0, 0.0, 1.24))
    chassis.cyl((0.0, 0.0, 0.0), 0.86, 0.78, 0.56, "vermilion", segs=8)
    chassis.cyl((0.0, 0.0, -0.28), 0.64, 0.78, 0.24, "slate", segs=8)
    # Armored front brow + menacing amber siege optics
    chassis.box((0.0, -0.78, 0.05), (0.68, 0.26, 0.34), "slate", bevel=0.02)
    chassis.box((0.0, -0.92, 0.10), (0.48, 0.05, 0.11), "hazard_amber", bevel=0.008)
    for sx in (-0.16, 0.0, 0.16):
        chassis.ell((sx, -0.95, 0.10), (0.05, 0.03, 0.05), "plasma_hot", segs=8, rings=4)

    # Towering Glowing Emerald Bio-Reactor Core Dome + Armored Roll-Cage Ribs!
    chassis.cyl((0.0, 0.05, 0.56), 0.52, 0.44, 0.62, "bio_core", segs=14)
    chassis.ell((0.0, 0.05, 0.86), (0.45, 0.45, 0.32), "bio_core", segs=14, rings=8)
    chassis.cyl((0.0, 0.05, 0.30), 0.58, 0.58, 0.10, "slate", segs=12)
    chassis.cyl((0.0, 0.05, 0.86), 0.48, 0.48, 0.08, "hazard_amber", segs=12)
    for ang_deg in (0.0, 90.0, 180.0, 270.0):
        a = math.radians(ang_deg)
        chassis.box(
            (math.sin(a) * 0.52, 0.05 + math.cos(a) * 0.52, 0.60),
            (0.09, 0.09, 0.68),
            "vermilion",
            bevel=0.01,
        )
    # Twin rear brass exhaust stacks
    for sx in (-0.42, 0.42):
        chassis.cyl((sx, 0.72, 0.48), 0.12, 0.14, 0.68, "brass", segs=10)
        chassis.ell((sx, 0.72, 0.84), (0.11, 0.11, 0.06), "plasma_hot", segs=8, rings=4)

    # Twin Oversized Shoulder-Mounted Thermal Rotary Cannons pointing -Y!
    for sd, s in (("L", -1.0), ("R", 1.0)):
        cn = R.part(f"cannon_{sd}", (s * 0.98, -0.12, 1.38), "chassis")
        cn.box((0.0, 0.0, 0.0), (0.36, 0.74, 0.36), "vermilion", bevel=0.025)
        cn.box((s * 0.18, 0.0, 0.0), (0.06, 0.52, 0.12), "hazard_amber", bevel=0.008)
        cn.cyl((0.0, -0.58, 0.0), 0.13, 0.15, 0.66, "slate", segs=10, rot_deg=(90.0, 0.0, 0.0))
        cn.cyl((0.0, -0.82, 0.0), 0.16, 0.16, 0.18, "brass", segs=10, rot_deg=(90.0, 0.0, 0.0))
        cn.ell((0.0, -0.94, 0.0), (0.12, 0.08, 0.12), "plasma_hot", segs=10, rings=6)  # molten barrel tip!

    # 4 Articulated Quadruped Siege-Walker Mechanical Legs (FL, FR, BL, BR)
    leg_specs = [
        ("FL", -1.0, -1.0, -42.0),
        ("FR", 1.0, -1.0, 42.0),
        ("BL", -1.0, 1.0, -138.0),
        ("BR", 1.0, 1.0, 138.0),
    ]
    for lname, sx, sy, yaw_deg in leg_specs:
        leg = R.part(f"leg_{lname}", (sx * 0.64, sy * 0.60, 1.06), "chassis")
        # Upper angled hydraulic femur extending outward
        leg.box((sx * 0.24, sy * 0.22, -0.06), (0.24, 0.56, 0.22), "vermilion", rot_deg=(0.0, 0.0, yaw_deg), bevel=0.015)
        leg.ell((sx * 0.48, sy * 0.44, -0.10), (0.16, 0.16, 0.16), "hazard_amber", segs=10, rings=6)  # knee joint
        # Vertical armored hydraulic shin stamping down to floor (z=0)
        leg.taper((sx * 0.54, sy * 0.50, -0.54), (0.22, 0.22), (0.28, 0.28), 0.86, "slate", bevel=0.015)
        leg.taper((sx * 0.54, sy * 0.50, -0.96), (0.42, 0.42), (0.26, 0.26), 0.20, "vermilion", bevel=0.015)

    R.socket("socket_muzzle", (0.0, -1.02, 1.34), "chassis")
    R.socket("socket_core", (0.0, 0.05, 1.86), "chassis")
    R.socket("socket_laser_L", (-0.98, -1.08, 1.38), "cannon_L")
    R.socket("socket_laser_R", (0.98, -1.08, 1.38), "cannon_R")
    R.socket("socket_vfx_feet", (0.0, 0.0, 0.02))

    # Quadruped Siege Walker animations
    def idle_pose(t: float, rot, loc):
        s = math.sin(t * math.tau)
        loc("chassis", (0.0, 0.0, s * 0.045))
        rot("cannon_L", (s * 3.0, 0.0, 0.0))
        rot("cannon_R", (-s * 3.0, 0.0, 0.0))

    def run_pose(t: float, rot, loc):
        s = math.sin(t * math.tau)
        loc("chassis", (0.0, 0.0, abs(s) * 0.07))
        rot("chassis", (0.0, s * 3.5, 0.0))
        rot("leg_FL", (s * 14.0, 0.0, 0.0))
        rot("leg_BR", (s * 14.0, 0.0, 0.0))
        rot("leg_FR", (-s * 14.0, 0.0, 0.0))
        rot("leg_BL", (-s * 14.0, 0.0, 0.0))

    def attack_pose(t: float, rot, loc):
        kick = math.sin(min(1.0, t * 2.2) * math.pi)
        loc("chassis", (0.0, kick * 0.08, -kick * 0.06))
        loc("cannon_L", (0.0, kick * 0.14, 0.0))
        loc("cannon_R", (0.0, kick * 0.14, 0.0))

    R.add_clip("idle", 24, idle_pose)
    R.add_clip("run", 16, run_pose)
    R.add_clip("attack", 14, attack_pose)
    return R


BUILDERS = {
    "mesh_hero_rin": build_hero_rin,
    "mesh_enemy_warden": build_enemy_warden,
    "mesh_enemy_skitter": build_enemy_skitter,
    "mesh_enemy_kite": build_enemy_kite,
    "mesh_enemy_ox_mech": build_enemy_ox_mech,
    "mesh_enemy_ram": build_enemy_ram,
    "mesh_enemy_hollow_blade": build_enemy_hollow_blade,
    "mesh_enemy_sniper": build_enemy_sniper,
    "mesh_enemy_pyro": build_enemy_pyro,
    "mesh_boss_kurogane": build_boss_kurogane,
    "mesh_boss_vermilion": build_boss_vermilion,
    "mesh_boss_matriarch": build_boss_matriarch,
    "mesh_prop_crate": build_prop_crate,
    "mesh_prop_uplink": build_prop_uplink,
    "mesh_prop_barrel": build_prop_barrel,
    "mesh_prop_hydro_vat": build_prop_hydro_vat,
}


def main() -> None:
    argv = sys.argv[sys.argv.index("--") + 1 :] if "--" in sys.argv else []
    parser = argparse.ArgumentParser(description="Build NULLSECTOR 3D Cast & Props in Blender")
    parser.add_argument("--only", default="", help="Build only one asset ID")
    args = parser.parse_args(argv)

    targets = [args.only] if args.only else list(BUILDERS.keys())
    models_dir = PROJECT_DIR / "models"
    blend_dir = models_dir / "src"

    total_tris = 0
    for asset_id in targets:
        if asset_id not in BUILDERS:
            raise SystemExit(f"Unknown asset_id: {asset_id}")
        rig = BUILDERS[asset_id]()
        total_tris += rig.export(
            glb_path=models_dir / f"{asset_id}.glb",
            blend_path=blend_dir / f"{asset_id}.blend",
        )
    print(f"[kirino-rig] Built {len(targets)} assets cleanly (total {total_tris} triangles).")


if __name__ == "__main__":
    main()
