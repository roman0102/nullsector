#!/usr/bin/env python3
"""
NULLSECTOR v0.6 (Pass 2 Studio Polish) — High-Craft Nendoroid 3D Protagonist Builder (Blender 4.0.2)
Sculpts, rigs, skins, animates, exports, and turnaround-renders Seinorin (星野凛)
faithfully matching nullsector.kirino/assets/refs/seinorin-avatar.png:
  - Authentic 2.2-head Good Smile Nendoroid proportions (bell-dome fluffy bob, plump
    chibi cheeks, large sparkling crystal-violet eyes, zero empty-chin gap)
  - 44+ sculpted volumetric overlapping Bezier hair ribbons with smooth bell-curve dome,
    zero temple gaps, soft flared lavender-violet tips, sweeping ahoge & chunky glossy
    purple cutout hairclip cleanly mounted on the hair surface
  - Gothic Lolita chibi dress (sculpted Peter Pan collar, silver V-chain + violet L2M
    pendant, puffy sleeves + striped cuffs, 14-pleat flared skirt + lace petticoat,
    adorable twin-loop back bow, sheer dark tights & glossy platform ankle boots)
  - 18-bone Armature with forward-aimed two-handed combat stance, smooth joint weights,
    Kirino Go E06 sockets (socket_muzzle, socket_chest, socket_vfx_feet) & NLA clips
"""

from __future__ import annotations

import math
import shutil
import sys
from pathlib import Path

import bmesh
import bpy
from mathutils import Euler, Vector

ROOT = Path("/home/antigravity/nullsector")
TEX_DIR = ROOT / "nullsector.kirino/art/textures/hero"
GLB_OUT_KIRINO = ROOT / "nullsector.kirino/models/mesh_hero_rin.glb"
BLEND_OUT = ROOT / "nullsector.kirino/models/src/mesh_hero_rin.blend"
GLB_OUT_WEB = ROOT / "web/public/assets/models/mesh_hero_rin.glb"
RENDER_DIR = Path(
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/74a86cbb-3ea6-43eb-8192-b2ed00728ba6/scratch/rin3d_views"
)

# ── Pass-2 Refined Nendoroid Proportions (slightly taller graceful legs + rounder bell dome!) ──
LEG_LIFT = 0.065  # Gives cleaner visibility of sheer-tights legs & violet boot straps below skirt!
HEAD_CENTER = Vector((0.0, -0.01, 1.245))
HEAD_RX = 0.378
HEAD_RY = 0.348
HEAD_RZ = 0.342  # Slightly more compact cute chibi oval (eliminates tall chin gap!)


def clear_scene() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)


def set_smooth(obj: bpy.types.Object) -> None:
    if obj.type != "MESH":
        return
    mesh = obj.data
    mesh.polygons.foreach_set("use_smooth", [True] * len(mesh.polygons))
    mesh.update()


def make_image_mat(
    name: str,
    img_path: Path,
    roughness: float = 0.65,
    metallic: float = 0.0,
    specular: float = 0.25,
) -> bpy.types.Material:
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = specular

    tex = nt.nodes.new("ShaderNodeTexImage")
    img = bpy.data.images.load(str(img_path), check_existing=True)
    img.pack()
    tex.image = img
    tex.extension = "EXTEND"

    nt.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


def make_solid_mat(
    name: str,
    rgba: tuple[float, float, float, float],
    roughness: float = 0.55,
    metallic: float = 0.0,
    specular: float = 0.35,
    coat: float = 0.0,
) -> bpy.types.Material:
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = rgba
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = specular
    if "Coat Weight" in bsdf.inputs and coat > 0:
        bsdf.inputs["Coat Weight"].default_value = coat
    return mat


def create_materials() -> dict[str, bpy.types.Material]:
    return {
        "face": make_image_mat("mat_face", TEX_DIR / "hero_rin_face_classic.png", roughness=0.74, specular=0.12),
        "skin": make_solid_mat("mat_skin", (0.985, 0.785, 0.715, 1.0), roughness=0.74, specular=0.14),
        "hair": make_image_mat("mat_hair", TEX_DIR / "hero_rin_hair_classic.png", roughness=0.44, specular=0.35),
        "clip": make_solid_mat("mat_clip", (0.36, 0.17, 0.96, 1.0), roughness=0.20, metallic=0.06, specular=0.68, coat=0.45),
        "dress": make_image_mat("mat_dress", TEX_DIR / "hero_rin_dress_classic.png", roughness=0.80, specular=0.18),
        "collar": make_solid_mat("mat_collar", (0.95, 0.94, 0.98, 1.0), roughness=0.60, specular=0.22),
        "tights": make_solid_mat("mat_tights", (0.14, 0.11, 0.17, 1.0), roughness=0.58, specular=0.26),
        "boots": make_solid_mat("mat_boots", (0.06, 0.05, 0.08, 1.0), roughness=0.22, metallic=0.12, specular=0.68, coat=0.55),
        "silver": make_solid_mat("mat_silver", (0.84, 0.87, 0.94, 1.0), roughness=0.18, metallic=0.88, specular=0.75),
    }


def add_mesh_object(name: str, bm: bmesh.types.BMesh, mat: bpy.types.Material) -> bpy.types.Object:
    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    set_smooth(obj)
    return obj


def ensure_uv_box(obj: bpy.types.Object) -> None:
    mesh = obj.data
    if not mesh.uv_layers:
        mesh.uv_layers.new(name="UVMap")
    uv_layer = mesh.uv_layers.active.data
    verts = mesh.vertices
    for poly in mesh.polygons:
        for li in poly.loop_indices:
            v = verts[mesh.loops[li].vertex_index].co
            uv_layer[li].uv = (0.5 + v.x * 0.8, 0.5 + v.z * 0.8)


def create_lathe_mesh(
    name: str,
    profile_rz: list[tuple[float, float]],
    segments: int,
    mat: bpy.types.Material,
    center_xy: tuple[float, float] = (0.0, 0.0),
    scale_xy: tuple[float, float] = (1.0, 1.0),
    pleat_count: int = 0,
    pleat_amp_fn=None,
    cap_top: bool = True,
    cap_bottom: bool = True,
) -> bpy.types.Object:
    bm = bmesh.new()
    rings: list[list[bmesh.types.BMVert]] = []
    n_rings = len(profile_rz)
    for ri, (rad, z) in enumerate(profile_rz):
        t_v = ri / max(1, n_rings - 1)
        ring: list[bmesh.types.BMVert] = []
        for si in range(segments):
            ang = (si / segments) * math.tau
            r_mod = rad
            if pleat_count > 0 and pleat_amp_fn is not None:
                amp = pleat_amp_fn(t_v)
                w = math.sin(ang * pleat_count)
                w2 = math.cos(ang * pleat_count * 2) * 0.16
                r_mod = rad + amp * (w + w2)
            x = center_xy[0] + math.cos(ang) * r_mod * scale_xy[0]
            y = center_xy[1] + math.sin(ang) * r_mod * scale_xy[1]
            ring.append(bm.verts.new((x, y, z)))
        rings.append(ring)

    for ri in range(n_rings - 1):
        r0 = rings[ri]
        r1 = rings[ri + 1]
        for si in range(segments):
            sn = (si + 1) % segments
            bm.faces.new((r0[si], r0[sn], r1[sn], r1[si]))

    if cap_bottom and profile_rz[0][0] > 1e-4:
        c_bot = bm.verts.new((center_xy[0], center_xy[1], profile_rz[0][1]))
        r0 = rings[0]
        for si in range(segments):
            sn = (si + 1) % segments
            bm.faces.new((c_bot, r0[sn], r0[si]))

    if cap_top and profile_rz[-1][0] > 1e-4:
        c_top = bm.verts.new((center_xy[0], center_xy[1], profile_rz[-1][1]))
        rt = rings[-1]
        for si in range(segments):
            sn = (si + 1) % segments
            bm.faces.new((c_top, rt[si], rt[sn]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = add_mesh_object(name, bm, mat)

    mesh = obj.data
    uv_layer = mesh.uv_layers.new(name="UVMap").data
    z_min = min(z for _, z in profile_rz)
    z_max = max(z for _, z in profile_rz)
    z_span = max(1e-4, z_max - z_min)
    for poly in mesh.polygons:
        for li in poly.loop_indices:
            co = mesh.vertices[mesh.loops[li].vertex_index].co
            ang = math.atan2(co.y - center_xy[1], co.x - center_xy[0])
            u = (ang / math.tau) % 1.0
            v = (co.z - z_min) / z_span
            uv_layer[li].uv = (u, v)
    return obj


# ══════════════════════════════════════════════════════════════════════════════
# 1. SCULPTED ANIME CHIBI HEAD & EARS (Pass 2: Plump Chibi Oval + Larger Lush Eyes!)
# ══════════════════════════════════════════════════════════════════════════════
def build_head_and_ears(mats: dict[str, bpy.types.Material]) -> list[bpy.types.Object]:
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=44, v_segments=32, radius=1.0)

    for v in bm.verts:
        ux, uy, uz = v.co.x, v.co.y, v.co.z
        x = ux * HEAD_RX
        y = uy * HEAD_RY
        # Compact lower chin slightly for iconic Nendoroid plump baby-face silhouette!
        z_scale = HEAD_RZ * (0.91 if uz < 0 else 1.01)
        z = uz * z_scale

        if uz < 0.08:
            t_low = min(1.0, (0.08 - uz) / 1.08)
            cheek_bell = math.exp(-(((uz + 0.30) / 0.28) ** 2))
            side_bell = math.exp(-(((abs(ux) - 0.62) / 0.34) ** 2))
            front_bias = max(0.0, -uy)
            x *= 1.0 + 0.105 * cheek_bell * side_bell
            y -= 0.028 * cheek_bell * side_bell * front_bias

            chin_t = max(0.0, (-uz - 0.44) / 0.56)
            x *= 1.0 - 0.24 * (chin_t ** 1.6)
            if uy < 0.0:
                y *= 1.0 - 0.14 * (chin_t ** 1.5)
            else:
                y *= 1.0 - 0.18 * (t_low ** 1.4)

        # Smooth eye plane cushion so large anime eyes sit crisp & distortion-free
        if uy < -0.52 and -0.46 < uz < 0.32 and abs(ux) < 0.74:
            plane_blend = math.exp(-(((uz + 0.08) / 0.36) ** 2)) * math.exp(-((ux / 0.64) ** 2))
            y += 0.024 * plane_blend * (-uy - 0.52)

        # Delicate tiny chibi nose button
        if uy < -0.75:
            dn = math.sqrt((ux / 0.10) ** 2 + ((uz + 0.24) / 0.09) ** 2)
            if dn < 1.0:
                y -= 0.014 * ((1.0 - dn * dn) ** 2)

        v.co = HEAD_CENTER + Vector((x, y, z))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    head_obj = add_mesh_object("Hero_Head", bm, mats["face"])

    # Pass-2 Tighter Frontal UV Projection:
    # Eyes ~18% larger & placed snugly in the lush chibi lower-middle face (zero empty-chin gap!)
    mesh = head_obj.data
    uv_layer = mesh.uv_layers.new(name="UVMap").data
    verts = mesh.vertices
    for poly in mesh.polygons:
        pc = poly.center - HEAD_CENTER
        is_front = pc.y < 0.06
        for li in poly.loop_indices:
            p = verts[mesh.loops[li].vertex_index].co - HEAD_CENTER
            if is_front:
                u = 0.5 + (p.x / (HEAD_RX * 1.02)) * 0.365
                v_uv = 0.542 + (p.z / (HEAD_RZ * 0.96)) * 0.370
                uv_layer[li].uv = (max(0.03, min(0.97, u)), max(0.03, min(0.97, v_uv)))
            else:
                uv_layer[li].uv = (0.08, 0.90)

    objs = [head_obj]
    for side_name, sx in [("L", 1.0), ("R", -1.0)]:
        bm_e = bmesh.new()
        bmesh.ops.create_uvsphere(bm_e, u_segments=14, v_segments=10, radius=1.0)
        for v in bm_e.verts:
            ex = v.co.x * 0.048
            ey = v.co.y * 0.054
            ez = v.co.z * 0.078
            if v.co.y < -0.2 and abs(v.co.z) < 0.65:
                ey += 0.013 * (-v.co.y)
            v.co = Vector((ex, ey, ez))
        bmesh.ops.rotate(bm_e, verts=bm_e.verts, matrix=Euler((0.08, sx * -0.18, sx * -0.22)).to_matrix())
        bmesh.ops.translate(bm_e, verts=bm_e.verts, vec=HEAD_CENTER + Vector((sx * 0.362, 0.015, -0.055)))
        bmesh.ops.recalc_face_normals(bm_e, faces=bm_e.faces)
        ear_obj = add_mesh_object(f"Hero_Ear_{side_name}", bm_e, mats["skin"])
        ensure_uv_box(ear_obj)
        objs.append(ear_obj)

    return objs


# ══════════════════════════════════════════════════════════════════════════════
# 2. SCULPTED VOLUMETRIC BELL-DOME HAIR SYSTEM (ZERO SQUARE TOP, ZERO GAPS!)
# ══════════════════════════════════════════════════════════════════════════════
def make_hair_strand_mesh(
    name: str,
    points: list[tuple[Vector, float, float]],
    mat: bpy.types.Material,
    steps_per_seg: int = 4,
    profile_res: int = 8,
    v_start: float = 0.98,
    v_end: float = 0.02,
) -> bpy.types.Object:
    n_ctrl = len(points)
    samples: list[tuple[Vector, float, float, float]] = []

    def catmull(p0: Vector, p1: Vector, p2: Vector, p3: Vector, t: float) -> Vector:
        t2 = t * t
        t3 = t2 * t
        return 0.5 * (
            (2.0 * p1)
            + (-p0 + p2) * t
            + (2.0 * p0 - 5.0 * p1 + 4.0 * p2 - p3) * t2
            + (-p0 + 3.0 * p1 - 3.0 * p2 + p3) * t3
        )

    total_segs = n_ctrl - 1
    for i in range(total_segs):
        p0 = points[max(0, i - 1)][0]
        p1 = points[i][0]
        p2 = points[i + 1][0]
        p3 = points[min(n_ctrl - 1, i + 2)][0]
        w1, th1 = points[i][1], points[i][2]
        w2, th2 = points[i + 1][1], points[i + 1][2]
        sub = steps_per_seg if i < total_segs - 1 else steps_per_seg + 1
        for s in range(sub):
            t = s / float(steps_per_seg)
            pos = catmull(p0, p1, p2, p3, t)
            w = w1 * (1.0 - t) + w2 * t
            th = th1 * (1.0 - t) + th2 * t
            tg = (i + t) / float(total_segs)
            samples.append((pos, w, th, tg))

    bm = bmesh.new()
    rings: list[list[bmesh.types.BMVert]] = []
    prof_pts: list[tuple[float, float]] = []
    for k in range(profile_res):
        ang = (k / profile_res) * math.tau
        cu = math.cos(ang)
        sv = math.sin(ang)
        th_val = (sv ** 0.85) * 1.15 if sv >= 0 else sv * 0.42
        prof_pts.append((cu, th_val))

    for si, (pos, w, th, _tg) in enumerate(samples):
        if si == 0:
            tangent = (samples[1][0] - pos).normalized()
        elif si == len(samples) - 1:
            tangent = (pos - samples[si - 1][0]).normalized()
        else:
            tangent = (samples[si + 1][0] - samples[si - 1][0]).normalized()

        radial = pos - HEAD_CENTER
        if radial.length < 1e-4:
            radial = Vector((0.0, -1.0, 0.0))
        normal = radial - tangent * radial.dot(tangent)
        if normal.length < 1e-4:
            normal = Vector((0.0, -1.0, 0.0)).cross(tangent)
            if normal.length < 1e-4:
                normal = Vector((1.0, 0.0, 0.0))
        normal.normalize()
        binormal = tangent.cross(normal).normalized()

        ring: list[bmesh.types.BMVert] = []
        for cu, cv in prof_pts:
            ring.append(bm.verts.new(pos + binormal * (cu * w) + normal * (cv * th)))
        rings.append(ring)

    for ri in range(len(rings) - 1):
        r0 = rings[ri]
        r1 = rings[ri + 1]
        for k in range(profile_res):
            kn = (k + 1) % profile_res
            bm.faces.new((r0[k], r0[kn], r1[kn], r1[k]))

    tip_pos = samples[-1][0] + (samples[-1][0] - samples[-2][0]).normalized() * 0.018
    v_tip = bm.verts.new(tip_pos)
    rlast = rings[-1]
    for k in range(profile_res):
        kn = (k + 1) % profile_res
        bm.faces.new((rlast[k], rlast[kn], v_tip))

    v_root = bm.verts.new(samples[0][0])
    rfirst = rings[0]
    for k in range(profile_res):
        kn = (k + 1) % profile_res
        bm.faces.new((v_root, rfirst[kn], rfirst[k]))

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    obj = add_mesh_object(name, bm, mat)

    mesh = obj.data
    uv_layer = mesh.uv_layers.new(name="UVMap").data
    n_rings = len(rings)
    for poly in mesh.polygons:
        for li in poly.loop_indices:
            vi = mesh.loops[li].vertex_index
            if vi < n_rings * profile_res:
                ri = vi // profile_res
                ki = vi % profile_res
                tg = samples[ri][3]
                uv_layer[li].uv = (ki / float(profile_res), v_start * (1.0 - tg) + v_end * tg)
            elif vi == n_rings * profile_res:
                uv_layer[li].uv = (0.5, v_end)
            else:
                uv_layer[li].uv = (0.5, v_start)
    return obj


def build_hair_system(mats: dict[str, bpy.types.Material]) -> dict[str, list[bpy.types.Object]]:
    groups: dict[str, list[bpy.types.Object]] = {
        "head": [],
        "ahoge": [],
        "hair_l": [],
        "hair_r": [],
        "hair_back": [],
    }

    # 1) Smooth round inner scalp dome (blends seamlessly with the bell-shaped locks!)
    bm_cap = bmesh.new()
    bmesh.ops.create_uvsphere(bm_cap, u_segments=32, v_segments=22, radius=1.0)
    to_del = []
    for v in bm_cap.verts:
        ux, uy, uz = v.co.x, v.co.y, v.co.z
        if uy < -0.30 and uz < 0.30:
            to_del.append(v)
            continue
        if uz < -0.42 and uy < 0.25:
            to_del.append(v)
            continue
        # Smooth spherical crown (NO boxy corners!)
        bulge = 1.07 + 0.03 * max(0.0, uz)
        v.co = HEAD_CENTER + Vector((ux * HEAD_RX * bulge, uy * HEAD_RY * bulge, uz * HEAD_RZ * bulge + 0.02))
    bmesh.ops.delete(bm_cap, geom=to_del, context="VERTS")
    bmesh.ops.recalc_face_normals(bm_cap, faces=bm_cap.faces)
    cap_obj = add_mesh_object("Hero_Hair_Cap", bm_cap, mats["hair"])
    mesh = cap_obj.data
    uv_layer = mesh.uv_layers.new(name="UVMap").data
    for poly in mesh.polygons:
        for li in poly.loop_indices:
            p = mesh.vertices[mesh.loops[li].vertex_index].co - HEAD_CENTER
            u = (math.atan2(p.y, p.x) / math.tau) % 1.0
            v_uv = max(0.48, min(0.98, 0.74 + (p.z / HEAD_RZ) * 0.24))
            uv_layer[li].uv = (u, v_uv)
    groups["head"].append(cap_obj)

    crown = HEAD_CENTER + Vector((0.0, -0.01, HEAD_RZ * 1.08))

    # 2) Front Parted Bangs — gracefully curved bell-dome sweep framing the large sparkling eyes!
    bang_defs = [
        # Center signature bang sweeping gently toward viewer's right (+X) between eyes!
        (
            "Hero_Bang_Center",
            [
                (crown + Vector((-0.005, -0.02, 0.005)), 0.044, 0.028),
                (HEAD_CENTER + Vector((-0.020, -0.22, 0.305)), 0.088, 0.044),
                (HEAD_CENTER + Vector((-0.012, -0.355, 0.165)), 0.086, 0.040),
                (HEAD_CENTER + Vector((0.028, -0.372, 0.035)), 0.054, 0.026),
                (HEAD_CENTER + Vector((0.058, -0.356, -0.032)), 0.015, 0.010),
            ],
            0.97,
            0.38,
        ),
        # Center-left airy bang lock (hovers right above viewer-left eye brow without blocking iris!)
        (
            "Hero_Bang_CenterL",
            [
                (crown + Vector((-0.025, -0.02, 0.0)), 0.046, 0.028),
                (HEAD_CENTER + Vector((-0.095, -0.215, 0.295)), 0.078, 0.040),
                (HEAD_CENTER + Vector((-0.125, -0.345, 0.155)), 0.068, 0.032),
                (HEAD_CENTER + Vector((-0.105, -0.352, 0.058)), 0.024, 0.013),
            ],
            0.97,
            0.40,
        ),
        # Center-right airy bang lock
        (
            "Hero_Bang_CenterR",
            [
                (crown + Vector((0.028, -0.02, 0.0)), 0.046, 0.028),
                (HEAD_CENTER + Vector((0.098, -0.215, 0.295)), 0.080, 0.040),
                (HEAD_CENTER + Vector((0.130, -0.342, 0.155)), 0.068, 0.032),
                (HEAD_CENTER + Vector((0.115, -0.350, 0.060)), 0.024, 0.013),
            ],
            0.97,
            0.40,
        ),
        # Mid-brow framing arches (smoothly connect crown to temple locks — zero gaps!)
        (
            "Hero_Bang_ArchL",
            [
                (crown + Vector((-0.035, -0.02, -0.005)), 0.056, 0.032),
                (HEAD_CENTER + Vector((-0.165, -0.205, 0.285)), 0.092, 0.046),
                (HEAD_CENTER + Vector((-0.268, -0.275, 0.125)), 0.082, 0.040),
                (HEAD_CENTER + Vector((-0.305, -0.265, -0.04)), 0.048, 0.024),
                (HEAD_CENTER + Vector((-0.275, -0.260, -0.17)), 0.018, 0.011),
            ],
            0.97,
            0.22,
        ),
        (
            "Hero_Bang_ArchR",
            [
                (crown + Vector((0.035, -0.02, -0.005)), 0.056, 0.032),
                (HEAD_CENTER + Vector((0.165, -0.205, 0.285)), 0.094, 0.046),
                (HEAD_CENTER + Vector((0.270, -0.275, 0.125)), 0.084, 0.040),
                (HEAD_CENTER + Vector((0.305, -0.265, -0.04)), 0.048, 0.024),
                (HEAD_CENTER + Vector((0.275, -0.260, -0.17)), 0.018, 0.011),
            ],
            0.97,
            0.22,
        ),
        # Lush cheek-framing side locks tucking softly inward below cheeks (classic seinorin-avatar curl!)
        (
            "Hero_Bang_SideL",
            [
                (crown + Vector((-0.04, 0.0, -0.005)), 0.058, 0.034),
                (HEAD_CENTER + Vector((-0.215, -0.155, 0.275)), 0.105, 0.052),
                (HEAD_CENTER + Vector((-0.365, -0.175, 0.065)), 0.105, 0.050),
                (HEAD_CENTER + Vector((-0.380, -0.175, -0.145)), 0.085, 0.042),
                (HEAD_CENTER + Vector((-0.295, -0.225, -0.295)), 0.032, 0.018),
            ],
            0.97,
            0.08,
        ),
        (
            "Hero_Bang_SideR",
            [
                (crown + Vector((0.04, 0.0, -0.005)), 0.058, 0.034),
                (HEAD_CENTER + Vector((0.215, -0.155, 0.275)), 0.108, 0.052),
                (HEAD_CENTER + Vector((0.368, -0.175, 0.065)), 0.108, 0.050),
                (HEAD_CENTER + Vector((0.380, -0.175, -0.145)), 0.085, 0.042),
                (HEAD_CENTER + Vector((0.295, -0.225, -0.295)), 0.032, 0.018),
            ],
            0.97,
            0.08,
        ),
    ]
    for bname, pts, vs, ve in bang_defs:
        groups["head"].append(
            make_hair_strand_mesh(bname, pts, mats["hair"], steps_per_seg=4, profile_res=8, v_start=vs, v_end=ve)
        )

    # 3) Silky Bell-Dome Fluffy 360° Bob (26 outer + 12 inner overlapping strands!)
    #    Pass-2 Fix: TRUE rounded spherical dome at top (r_crown=0.09 -> r_upper=0.31 at z=+0.26 ->
    #    r_mid=0.43 at z=+0.05 -> r_low=0.465 at z=-0.16 -> soft flared lavender tips r_tip=0.515!)
    #    Extended forward to ±124° so temples are 100% lush & gap-free!
    n_outer = 26
    for i in range(n_outer):
        t = i / float(n_outer - 1)
        deg = -124.0 + t * 248.0
        rad = math.radians(deg)
        sx = math.sin(rad)
        sy = math.cos(rad)

        var = math.sin(i * 2.15) * 0.018
        flare = 0.065 + 0.018 * math.cos(i * 1.7)
        is_cheek = abs(deg) > 104.0

        # Smooth teardrop/bell dome radii (ZERO boxy flat-top corners!)
        r_top = 0.095
        r_dome = 0.285 + 0.015 * abs(sx)
        r_mid = 0.422 + 0.024 * abs(sx) + var * 0.3
        r_low = 0.468 + 0.028 * abs(sx) + var * 0.4
        r_tip = r_low + flare * (0.72 if is_cheek else 1.0)

        z_end = -0.325 + (0.035 if is_cheek else 0.0) + var
        tip_rad = rad + (-0.08 if deg > 104 else 0.08 if deg < -104 else 0.0)
        tx, ty = math.sin(tip_rad), math.cos(tip_rad)

        pts = [
            (HEAD_CENTER + Vector((sx * r_top, sy * r_top * 0.94, HEAD_RZ * 1.07)), 0.048, 0.028),
            (HEAD_CENTER + Vector((sx * r_dome, sy * r_dome * 0.94, 0.275)), 0.092, 0.046),
            (HEAD_CENTER + Vector((sx * r_mid, sy * r_mid * 0.95, 0.065)), 0.110, 0.054),
            (HEAD_CENTER + Vector((sx * r_low, sy * r_low * 0.95, -0.165 + var * 0.4)), 0.098, 0.046),
            (HEAD_CENTER + Vector((tx * r_tip, ty * r_tip * 0.96, z_end)), 0.032, 0.017),
        ]
        strand = make_hair_strand_mesh(
            f"Hero_Bob_Outer_{i:02d}",
            pts,
            mats["hair"],
            steps_per_seg=4,
            profile_res=8,
            v_start=0.97,
            v_end=0.02,
        )
        if deg > 38.0:
            groups["hair_l"].append(strand)
        elif deg < -38.0:
            groups["hair_r"].append(strand)
        else:
            groups["hair_back"].append(strand)

    # Inner under-bob cushion strands
    n_inner = 12
    for i in range(n_inner):
        t = i / float(n_inner - 1)
        deg = -108.0 + t * 216.0
        rad = math.radians(deg)
        sx, sy = math.sin(rad), math.cos(rad)
        pts = [
            (HEAD_CENTER + Vector((sx * 0.14, sy * 0.14, HEAD_RZ * 0.95)), 0.056, 0.032),
            (HEAD_CENTER + Vector((sx * 0.34, sy * 0.33, 0.16)), 0.105, 0.050),
            (HEAD_CENTER + Vector((sx * 0.39, sy * 0.37, -0.09)), 0.102, 0.048),
            (HEAD_CENTER + Vector((sx * 0.39, sy * 0.37, -0.30)), 0.046, 0.024),
        ]
        strand = make_hair_strand_mesh(
            f"Hero_Bob_Inner_{i:02d}",
            pts,
            mats["hair"],
            steps_per_seg=3,
            profile_res=6,
            v_start=0.92,
            v_end=0.08,
        )
        if deg > 38.0:
            groups["hair_l"].append(strand)
        elif deg < -38.0:
            groups["hair_r"].append(strand)
        else:
            groups["hair_back"].append(strand)

    # 4) Iconic Bold Sweeping Ahoge (graceful thick crescent curling up & toward viewer's left -X!)
    ahoge_pts = [
        (HEAD_CENTER + Vector((0.005, -0.015, HEAD_RZ * 1.02)), 0.032, 0.026),
        (HEAD_CENTER + Vector((0.015, -0.020, HEAD_RZ * 1.28)), 0.042, 0.030),
        (HEAD_CENTER + Vector((-0.055, -0.025, HEAD_RZ * 1.54)), 0.048, 0.030),
        (HEAD_CENTER + Vector((-0.195, -0.025, HEAD_RZ * 1.54)), 0.036, 0.022),
        (HEAD_CENTER + Vector((-0.315, -0.015, HEAD_RZ * 1.26)), 0.014, 0.009),
    ]
    groups["ahoge"].append(
        make_hair_strand_mesh(
            "Hero_Ahoge_Main", ahoge_pts, mats["hair"], steps_per_seg=5, profile_res=8, v_start=0.92, v_end=0.14
        )
    )

    # 5) Pass-2 Chunky Glossy Royal-Purple Cutout Hairclip — proudly mounted ON TOP of the right temple lock!
    bm_clip = bmesh.new()
    hw, hh, bar, depth = 0.060, 0.094, 0.022, 0.022
    parts = [
        (Vector((0, 0, hh - bar * 0.5)), Vector((hw * 2, depth, bar))),
        (Vector((0, 0, -(hh - bar * 0.5))), Vector((hw * 2, depth, bar))),
        (Vector((-(hw - bar * 0.5), 0, 0)), Vector((bar, depth, hh * 2))),
        (Vector(((hw - bar * 0.5), 0, 0)), Vector((bar, depth, hh * 2))),
    ]
    for pos, dim in parts:
        res = bmesh.ops.create_cube(bm_clip, size=1.0)
        bmesh.ops.scale(bm_clip, verts=res["verts"], vec=dim)
        bmesh.ops.translate(bm_clip, verts=res["verts"], vec=pos)
    bmesh.ops.bevel(
        bm_clip,
        geom=list(bm_clip.edges),
        offset=0.006,
        segments=2,
        affect="EDGES",
        clamp_overlap=True,
    )
    # Tangent flush onto the outer bell dome at viewer's right temple (+X, -Y, +Z)!
    rot_clip = Euler((0.28, -0.34, -0.74)).to_matrix()
    bmesh.ops.rotate(bm_clip, verts=bm_clip.verts, matrix=rot_clip)
    bmesh.ops.translate(bm_clip, verts=bm_clip.verts, vec=HEAD_CENTER + Vector((0.335, -0.245, 0.140)))
    bmesh.ops.recalc_face_normals(bm_clip, faces=bm_clip.faces)
    clip_obj = add_mesh_object("Hero_Hairclip", bm_clip, mats["clip"])
    ensure_uv_box(clip_obj)
    groups["head"].append(clip_obj)

    return groups


# ══════════════════════════════════════════════════════════════════════════════
# 3. GOTHIC LOLITA CHIBI DRESS, COLLAR, L2M PENDANT, BOW, ARMS, LEGS & BOOTS
# ══════════════════════════════════════════════════════════════════════════════
def build_body_and_outfit(mats: dict[str, bpy.types.Material]) -> dict[str, list[bpy.types.Object]]:
    L = LEG_LIFT
    parts: dict[str, list[bpy.types.Object]] = {
        "torso": [],
        "skirt": [],
        "arm_l": [],
        "arm_r": [],
        "leg_l": [],
        "leg_r": [],
        "boot_l": [],
        "boot_r": [],
    }

    # 1) Slender Neck
    neck_prof = [
        (0.070, 0.74 + L),
        (0.064, 0.80 + L),
        (0.066, 0.88 + L),
        (0.075, 0.94 + L),
    ]
    parts["torso"].append(create_lathe_mesh("Hero_Neck", neck_prof, 18, mats["skin"], scale_xy=(1.0, 0.94)))

    # 2) Gothic Dress Bodice
    bodice_prof = [
        (0.142, 0.54 + L),
        (0.138, 0.58 + L),
        (0.156, 0.64 + L),
        (0.172, 0.71 + L),
        (0.150, 0.76 + L),
        (0.095, 0.79 + L),
    ]
    parts["torso"].append(create_lathe_mesh("Hero_Bodice", bodice_prof, 24, mats["dress"], scale_xy=(1.08, 0.86)))

    # 3) Rounded White Peter Pan Collar (broader & crisper for 45° gameplay camera!)
    for side_name, sx in [("L", 1.0), ("R", -1.0)]:
        bm_c = bmesh.new()
        bmesh.ops.create_uvsphere(bm_c, u_segments=18, v_segments=12, radius=1.0)
        for v in bm_c.verts:
            x = v.co.x * 0.106
            y = v.co.y * 0.125
            z = v.co.z * 0.024
            drop = max(0.0, (x * sx + 0.03) * 0.25 + (-y) * 0.16)
            v.co = Vector((x, y, z - drop))
        bmesh.ops.rotate(bm_c, verts=bm_c.verts, matrix=Euler((0.18, sx * 0.22, sx * -0.24)).to_matrix())
        bmesh.ops.translate(bm_c, verts=bm_c.verts, vec=Vector((sx * 0.076, -0.056, 0.780 + L)))
        bmesh.ops.recalc_face_normals(bm_c, faces=bm_c.faces)
        col_obj = add_mesh_object(f"Hero_Collar_{side_name}", bm_c, mats["collar"])
        ensure_uv_box(col_obj)
        parts["torso"].append(col_obj)

    back_collar_prof = [(0.136, 0.755 + L), (0.150, 0.778 + L), (0.118, 0.798 + L)]
    parts["torso"].append(create_lathe_mesh("Hero_Collar_Ring", back_collar_prof, 20, mats["collar"], scale_xy=(1.08, 0.90)))

    # 4) Silver V-Chain & Glossy Violet L2M Pendant
    bm_ch = bmesh.new()
    for sx in (-1.0, 1.0):
        p_a = Vector((sx * 0.044, -0.138, 0.760 + L))
        p_b = Vector((0.0, -0.168, 0.704 + L))
        seg = p_b - p_a
        res = bmesh.ops.create_cone(bm_ch, cap_ends=True, cap_tris=False, segments=8, radius1=0.0045, radius2=0.0045, depth=seg.length)
        rot = Vector((0, 0, 1)).rotation_difference(seg.normalized()).to_matrix()
        bmesh.ops.rotate(bm_ch, verts=res["verts"], matrix=rot)
        bmesh.ops.translate(bm_ch, verts=res["verts"], vec=(p_a + p_b) * 0.5)
    bmesh.ops.recalc_face_normals(bm_ch, faces=bm_ch.faces)
    ch_obj = add_mesh_object("Hero_Necklace_Chain", bm_ch, mats["silver"])
    ensure_uv_box(ch_obj)
    parts["torso"].append(ch_obj)

    bm_p = bmesh.new()
    res = bmesh.ops.create_cube(bm_p, size=1.0)
    bmesh.ops.scale(bm_p, verts=res["verts"], vec=(0.064, 0.018, 0.042))
    bmesh.ops.bevel(bm_p, geom=list(bm_p.edges), offset=0.0055, segments=2, affect="EDGES", clamp_overlap=True)
    bmesh.ops.translate(bm_p, verts=bm_p.verts, vec=(0.0, -0.172, 0.692 + L))
    bmesh.ops.recalc_face_normals(bm_p, faces=bm_p.faces)
    p_obj = add_mesh_object("Hero_Pendant_L2M", bm_p, mats["clip"])
    ensure_uv_box(p_obj)
    parts["torso"].append(p_obj)

    for bi, bz in enumerate([0.635 + L, 0.585 + L]):
        bm_b = bmesh.new()
        bmesh.ops.create_uvsphere(bm_b, u_segments=10, v_segments=8, radius=0.012)
        bmesh.ops.scale(bm_b, verts=bm_b.verts, vec=(1.0, 0.55, 1.0))
        bmesh.ops.translate(bm_b, verts=bm_b.verts, vec=(0.0, -0.148 + bi * 0.012, bz))
        b_obj = add_mesh_object(f"Hero_Button_{bi}", bm_b, mats["boots"])
        ensure_uv_box(b_obj)
        parts["torso"].append(b_obj)

    # 5) Waist Ribbon Sash + Adorable Twin-Loop Gothic Back Bow
    sash_prof = [(0.148, 0.538 + L), (0.156, 0.558 + L), (0.148, 0.578 + L)]
    parts["torso"].append(create_lathe_mesh("Hero_Waist_Sash", sash_prof, 24, mats["clip"], scale_xy=(1.08, 0.90)))

    bm_bow = bmesh.new()
    res = bmesh.ops.create_uvsphere(bm_bow, u_segments=12, v_segments=8, radius=0.032)
    bmesh.ops.scale(bm_bow, verts=res["verts"], vec=(1.1, 0.75, 0.9))
    bmesh.ops.translate(bm_bow, verts=res["verts"], vec=(0.0, 0.148, 0.558 + L))
    for sx in (-1.0, 1.0):
        res_l = bmesh.ops.create_uvsphere(bm_bow, u_segments=14, v_segments=10, radius=1.0)
        bmesh.ops.scale(bm_bow, verts=res_l["verts"], vec=(0.074, 0.038, 0.046))
        bmesh.ops.rotate(bm_bow, verts=res_l["verts"], matrix=Euler((0.15, sx * -0.18, sx * -0.35)).to_matrix())
        bmesh.ops.translate(bm_bow, verts=res_l["verts"], vec=(sx * 0.078, 0.166, 0.566 + L))

        res_t = bmesh.ops.create_cube(bm_bow, size=1.0)
        bmesh.ops.scale(bm_bow, verts=res_t["verts"], vec=(0.036, 0.012, 0.13))
        tail_edges = list({e for v in res_t["verts"] for e in v.link_edges})
        bev = bmesh.ops.bevel(bm_bow, geom=tail_edges, offset=0.004, segments=1, affect="EDGES", clamp_overlap=True)
        bmesh.ops.rotate(bm_bow, verts=bev["verts"], matrix=Euler((-0.34, sx * 0.28, 0.0)).to_matrix())
        bmesh.ops.translate(bm_bow, verts=bev["verts"], vec=(sx * 0.045, 0.182, 0.488 + L))
    bmesh.ops.recalc_face_normals(bm_bow, faces=bm_bow.faces)
    bow_obj = add_mesh_object("Hero_Back_Bow", bm_bow, mats["clip"])
    ensure_uv_box(bow_obj)
    parts["torso"].append(bow_obj)

    # 6) 14-Pleat Flared A-Line Skirt + White Lace Petticoat
    skirt_prof = [
        (0.350, 0.255 + L),
        (0.316, 0.312 + L),
        (0.272, 0.378 + L),
        (0.226, 0.445 + L),
        (0.182, 0.505 + L),
        (0.146, 0.558 + L),
    ]
    skirt_obj = create_lathe_mesh(
        "Hero_Skirt",
        skirt_prof,
        segments=56,
        mat=mats["dress"],
        scale_xy=(1.04, 0.96),
        pleat_count=14,
        pleat_amp_fn=lambda tv: 0.022 * ((1.0 - tv) ** 1.15),
        cap_top=False,
        cap_bottom=False,
    )
    sol = skirt_obj.modifiers.new("Solidify", "SOLIDIFY")
    sol.thickness = 0.012
    sol.offset = -1.0
    bpy.context.view_layer.objects.active = skirt_obj
    bpy.ops.object.modifier_apply(modifier=sol.name)
    parts["skirt"].append(skirt_obj)

    petti_prof = [
        (0.318, 0.242 + L),
        (0.292, 0.276 + L),
        (0.252, 0.326 + L),
    ]
    parts["skirt"].append(
        create_lathe_mesh(
            "Hero_Petticoat",
            petti_prof,
            segments=42,
            mat=mats["collar"],
            scale_xy=(1.03, 0.95),
            pleat_count=21,
            pleat_amp_fn=lambda tv: 0.012 * (1.0 - tv * 0.6),
            cap_top=False,
            cap_bottom=False,
        )
    )

    # 7) Puffy Short Sleeves, White/Purple Cuffs, Slightly Longer Graceful Chibi Arms & Cute Hands!
    for side_name, sx in [("L", 1.0), ("R", -1.0)]:
        key = "arm_l" if sx > 0 else "arm_r"
        sh = Vector((sx * 0.188, 0.0, 0.715 + L))

        bm_sl = bmesh.new()
        bmesh.ops.create_uvsphere(bm_sl, u_segments=20, v_segments=14, radius=1.0)
        for v in bm_sl.verts:
            ang = math.atan2(v.co.y, v.co.x)
            gather = 1.0 + 0.045 * math.sin(ang * 8.0)
            v.co = Vector((v.co.x * 0.076 * gather, v.co.y * 0.076 * gather, v.co.z * 0.088))
        bmesh.ops.translate(bm_sl, verts=bm_sl.verts, vec=sh + Vector((sx * 0.024, 0.0, -0.020)))
        bmesh.ops.recalc_face_normals(bm_sl, faces=bm_sl.faces)
        sl_obj = add_mesh_object(f"Hero_Sleeve_{side_name}", bm_sl, mats["dress"])
        ensure_uv_box(sl_obj)
        parts[key].append(sl_obj)

        cuff_x = sh.x + sx * 0.036
        cuff_prof = [(0.056, sh.z - 0.118), (0.062, sh.z - 0.100), (0.058, sh.z - 0.082)]
        parts[key].append(create_lathe_mesh(f"Hero_CuffW_{side_name}", cuff_prof, 16, mats["collar"], center_xy=(cuff_x, 0.0)))
        stripe_prof = [(0.064, sh.z - 0.106), (0.065, sh.z - 0.097)]
        parts[key].append(create_lathe_mesh(f"Hero_CuffP_{side_name}", stripe_prof, 16, mats["clip"], center_xy=(cuff_x, 0.0)))

        # Slightly longer forearm (+0.045m) so two-handed weapon grip meets comfortably in front!
        arm_prof = [
            (0.034, sh.z - 0.345),  # wrist
            (0.039, sh.z - 0.275),  # mid forearm
            (0.044, sh.z - 0.200),  # elbow
            (0.047, sh.z - 0.115),  # under cuff
        ]
        parts[key].append(create_lathe_mesh(f"Hero_Arm_{side_name}", arm_prof, 14, mats["skin"], center_xy=(cuff_x, 0.0)))

        bm_h = bmesh.new()
        res_p = bmesh.ops.create_uvsphere(bm_h, u_segments=14, v_segments=10, radius=1.0)
        bmesh.ops.scale(bm_h, verts=res_p["verts"], vec=(0.040, 0.044, 0.050))
        res_th = bmesh.ops.create_uvsphere(bm_h, u_segments=10, v_segments=8, radius=1.0)
        bmesh.ops.scale(bm_h, verts=res_th["verts"], vec=(0.018, 0.022, 0.026))
        bmesh.ops.translate(bm_h, verts=res_th["verts"], vec=(-sx * 0.028, -0.022, 0.008))
        bmesh.ops.translate(bm_h, verts=bm_h.verts, vec=(cuff_x, 0.0, sh.z - 0.382))
        bmesh.ops.recalc_face_normals(bm_h, faces=bm_h.faces)
        h_obj = add_mesh_object(f"Hero_Hand_{side_name}", bm_h, mats["skin"])
        ensure_uv_box(h_obj)
        parts[key].append(h_obj)

    # 8) Graceful Chibi Legs (sheer dark tights) & Glossy Gothic Platform Boots!
    for side_name, sx in [("L", 1.0), ("R", -1.0)]:
        leg_key = "leg_l" if sx > 0 else "leg_r"
        boot_key = "boot_l" if sx > 0 else "boot_r"
        lx = sx * 0.100

        leg_prof = [
            (0.046, 0.145),        # ankle inside boot
            (0.055, 0.245),        # soft calf curve
            (0.052, 0.335),        # knee
            (0.068, 0.440),        # mid thigh
            (0.076, 0.485 + L),    # hip socket
        ]
        parts[leg_key].append(create_lathe_mesh(f"Hero_Leg_{side_name}", leg_prof, 16, mats["tights"], center_xy=(lx, 0.0)))

        boot_cuff_prof = [(0.058, 0.065), (0.060, 0.135), (0.065, 0.185), (0.056, 0.194)]
        parts[boot_key].append(create_lathe_mesh(f"Hero_BootCuff_{side_name}", boot_cuff_prof, 16, mats["boots"], center_xy=(lx, 0.005)))

        strap_prof = [(0.065, 0.152), (0.068, 0.165), (0.065, 0.174)]
        parts[boot_key].append(create_lathe_mesh(f"Hero_BootStrap_{side_name}", strap_prof, 16, mats["clip"], center_xy=(lx, 0.005)))

        bm_ft = bmesh.new()
        res_u = bmesh.ops.create_uvsphere(bm_ft, u_segments=16, v_segments=12, radius=1.0)
        for v in res_u["verts"]:
            fx = v.co.x * 0.066
            fy = v.co.y * 0.118 - 0.036
            fz = max(0.022, v.co.z * 0.058 + 0.064)
            v.co = Vector((lx + fx, fy, fz))
        res_s = bmesh.ops.create_uvsphere(bm_ft, u_segments=16, v_segments=8, radius=1.0)
        for v in res_s["verts"]:
            fx = v.co.x * 0.070
            fy = v.co.y * 0.122 - 0.036
            fz = max(0.0, min(0.030, v.co.z * 0.016 + 0.015))
            v.co = Vector((lx + fx, fy, fz))
        bmesh.ops.recalc_face_normals(bm_ft, faces=bm_ft.faces)
        ft_obj = add_mesh_object(f"Hero_BootFoot_{side_name}", bm_ft, mats["boots"])
        ensure_uv_box(ft_obj)
        parts[boot_key].append(ft_obj)

        bm_bk = bmesh.new()
        res_bk = bmesh.ops.create_cube(bm_bk, size=1.0)
        bmesh.ops.scale(bm_bk, verts=res_bk["verts"], vec=(0.012, 0.024, 0.022))
        bmesh.ops.translate(bm_bk, verts=res_bk["verts"], vec=(lx + sx * 0.065, -0.005, 0.163))
        bk_obj = add_mesh_object(f"Hero_BootBuckle_{side_name}", bm_bk, mats["silver"])
        ensure_uv_box(bk_obj)
        parts[boot_key].append(bk_obj)

    return parts


# ══════════════════════════════════════════════════════════════════════════════
# 4. 18-BONE ARMATURE (CORRECTED FORWARD ARM ROTATION!) + SOCKETS + NLA CLIPS
# ══════════════════════════════════════════════════════════════════════════════
def build_armature_and_skin(
    head_objs: list[bpy.types.Object],
    hair_groups: dict[str, list[bpy.types.Object]],
    body_parts: dict[str, list[bpy.types.Object]],
) -> bpy.types.Object:
    L = LEG_LIFT
    arm_data = bpy.data.armatures.new("Hero_Rin_Armature")
    arm_obj = bpy.data.objects.new("Hero_Rin_Armature", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="EDIT")
    eb = arm_data.edit_bones

    def add_bone(name: str, head: tuple[float, float, float], tail: tuple[float, float, float], parent_name: str | None = None):
        b = eb.new(name)
        b.head = Vector(head)
        b.tail = Vector(tail)
        b.use_connect = False
        if parent_name:
            b.parent = eb[parent_name]
        return b

    add_bone("root", (0, 0, 0.0), (0, 0, 0.15))
    add_bone("pelvis", (0, 0, 0.48 + L), (0, 0, 0.56 + L), "root")
    add_bone("spine", (0, 0, 0.56 + L), (0, 0, 0.80 + L), "pelvis")
    add_bone("head", (0, -0.01, 0.86 + L), (0, -0.01, 1.50 + L), "spine")
    add_bone("ahoge", (0, -0.02, 1.58), (-0.12, -0.02, 1.82), "head")
    add_bone("hair_l", (0.28, 0.04, 1.30), (0.38, 0.06, 0.92), "head")
    add_bone("hair_r", (-0.28, 0.04, 1.30), (-0.38, 0.06, 0.92), "head")
    add_bone("hair_back", (0.0, 0.24, 1.30), (0.0, 0.36, 0.90), "head")

    # Arms (shoulder -> elbow -> hand)
    add_bone("upper_arm_l", (0.224, 0.0, 0.715 + L), (0.224, 0.0, 0.515 + L), "spine")
    add_bone("forearm_l", (0.224, 0.0, 0.515 + L), (0.224, 0.0, 0.335 + L), "upper_arm_l")

    add_bone("upper_arm_r", (-0.224, 0.0, 0.715 + L), (-0.224, 0.0, 0.515 + L), "spine")
    add_bone("forearm_r", (-0.224, 0.0, 0.515 + L), (-0.224, 0.0, 0.335 + L), "upper_arm_r")

    # Legs (hip -> knee -> ankle)
    add_bone("thigh_l", (0.100, 0.0, 0.485 + L), (0.100, 0.0, 0.335), "pelvis")
    add_bone("shin_l", (0.100, 0.0, 0.335), (0.100, 0.0, 0.080), "thigh_l")

    add_bone("thigh_r", (-0.100, 0.0, 0.485 + L), (-0.100, 0.0, 0.335), "pelvis")
    add_bone("shin_r", (-0.100, 0.0, 0.335), (-0.100, 0.0, 0.080), "thigh_r")

    # Skirt flare bones
    add_bone("skirt_f", (0.0, -0.14, 0.54 + L), (0.0, -0.32, 0.26 + L), "pelvis")
    add_bone("skirt_b", (0.0, 0.14, 0.54 + L), (0.0, 0.32, 0.26 + L), "pelvis")

    bpy.ops.object.mode_set(mode="OBJECT")

    def bind_rigid(obj: bpy.types.Object, bone_name: str) -> None:
        obj.parent = arm_obj
        mod = obj.modifiers.new("Armature", "ARMATURE")
        mod.object = arm_obj
        vg = obj.vertex_groups.new(name=bone_name)
        vg.add(list(range(len(obj.data.vertices))), 1.0, "REPLACE")

    def bind_smooth_z(obj: bpy.types.Object, bone_low: str, bone_high: str, z_low: float, z_high: float) -> None:
        obj.parent = arm_obj
        mod = obj.modifiers.new("Armature", "ARMATURE")
        mod.object = arm_obj
        vg_l = obj.vertex_groups.new(name=bone_low)
        vg_h = obj.vertex_groups.new(name=bone_high)
        span = max(1e-4, z_high - z_low)
        for v in obj.data.vertices:
            t = max(0.0, min(1.0, (v.co.z - z_low) / span))
            w_h = t * t * (3.0 - 2.0 * t)
            w_l = 1.0 - w_h
            if w_h > 0.001:
                vg_h.add([v.index], w_h, "REPLACE")
            if w_l > 0.001:
                vg_l.add([v.index], w_l, "REPLACE")

    for o in head_objs:
        bind_rigid(o, "head")
    for o in hair_groups["head"]:
        bind_rigid(o, "head")
    for o in hair_groups["ahoge"]:
        bind_smooth_z(o, "head", "ahoge", 1.56, 1.66)
    for gname in ("hair_l", "hair_r", "hair_back"):
        for o in hair_groups[gname]:
            bind_smooth_z(o, gname, "head", 0.96, 1.38)

    for o in body_parts["torso"]:
        bind_rigid(o, "spine")

    for o in body_parts["skirt"]:
        o.parent = arm_obj
        mod = o.modifiers.new("Armature", "ARMATURE")
        mod.object = arm_obj
        vg_p = o.vertex_groups.new(name="pelvis")
        vg_f = o.vertex_groups.new(name="skirt_f")
        vg_b = o.vertex_groups.new(name="skirt_b")
        for v in o.data.vertices:
            t_hem = max(0.0, min(1.0, (0.54 + L - v.co.z) / 0.28))
            t_hem = t_hem * t_hem
            vg_p.add([v.index], 1.0 - t_hem * 0.85, "REPLACE")
            if t_hem > 0.01:
                front_ratio = max(0.0, min(1.0, 0.5 - v.co.y * 2.5))
                vg_f.add([v.index], t_hem * 0.85 * front_ratio, "REPLACE")
                vg_b.add([v.index], t_hem * 0.85 * (1.0 - front_ratio), "REPLACE")

    for o in body_parts["arm_l"]:
        bind_smooth_z(o, "forearm_l", "upper_arm_l", 0.47 + L, 0.56 + L)
    for o in body_parts["arm_r"]:
        bind_smooth_z(o, "forearm_r", "upper_arm_r", 0.47 + L, 0.56 + L)

    for o in body_parts["leg_l"]:
        bind_smooth_z(o, "shin_l", "thigh_l", 0.29, 0.38)
    for o in body_parts["leg_r"]:
        bind_smooth_z(o, "shin_r", "thigh_r", 0.29, 0.38)
    for o in body_parts["boot_l"]:
        bind_rigid(o, "shin_l")
    for o in body_parts["boot_r"]:
        bind_rigid(o, "shin_r")

    # Kirino Go E06 Required Sockets
    def add_socket(name: str, loc: tuple[float, float, float], bone_name: str | None = None):
        emp = bpy.data.objects.new(name, None)
        emp.empty_display_type = "PLAIN_AXES"
        emp.empty_display_size = 0.12
        bpy.context.collection.objects.link(emp)
        if bone_name:
            emp.parent = arm_obj
            emp.parent_type = "BONE"
            emp.parent_bone = bone_name
            emp.location = Vector(loc)
        else:
            emp.parent = arm_obj
            emp.location = Vector(loc)

    add_socket("socket_muzzle", (0.0, -0.35, 0.0), "forearm_r")
    add_socket("socket_chest", (0.0, 0.0, 0.72), None)
    add_socket("socket_vfx_feet", (0.0, 0.0, 0.02), None)

    # Bake 3 clean looping NLA Actions (note: on Z-down arm/leg bones, NEGATIVE local X swings FORWARD toward -Y!)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode="POSE")
    pb = arm_obj.pose.bones
    for b in pb:
        b.rotation_mode = "XYZ"

    def reset_pose():
        for b in pb:
            b.location = (0.0, 0.0, 0.0)
            b.rotation_euler = (0.0, 0.0, 0.0)

    def set_aim_arms(recoil: float = 0.0):
        # Negative X swings arm FORWARD (-Y); subtle inward Z brings both hands onto weapon in front of torso!
        pb["upper_arm_r"].rotation_euler = (-0.68 + recoil * 0.16, 0.0, 0.22)
        pb["forearm_r"].rotation_euler = (-0.72 - recoil * 0.12, 0.0, 0.26)
        pb["upper_arm_l"].rotation_euler = (-0.78 + recoil * 0.14, 0.0, -0.36)
        pb["forearm_l"].rotation_euler = (-0.62 - recoil * 0.10, 0.0, -0.44)

    def key_all(frame: int):
        for b in pb:
            b.keyframe_insert(data_path="location", frame=frame)
            b.keyframe_insert(data_path="rotation_euler", frame=frame)

    def push_action(name: str, frames_fn):
        act = bpy.data.actions.new(name=name)
        arm_obj.animation_data_create()
        arm_obj.animation_data.action = act
        reset_pose()
        frames_fn()
        track = arm_obj.animation_data.nla_tracks.new()
        track.name = name
        strip = track.strips.new(name, int(act.frame_range[0]), act)
        strip.action = act
        arm_obj.animation_data.action = None

    def anim_idle():
        for f, phase in [(1, 0.0), (13, math.pi), (25, math.tau)]:
            reset_pose()
            s = math.sin(phase)
            pb["pelvis"].location = (0, 0, s * 0.015)
            pb["spine"].rotation_euler = (0.02 + s * 0.02, 0, 0)
            pb["head"].rotation_euler = (-0.02 - s * 0.015, 0, 0.02 * math.cos(phase))
            pb["ahoge"].rotation_euler = (s * 0.08, 0, 0)
            set_aim_arms(0.0)
            key_all(f)

    def anim_run():
        for f, phase in [(1, 0.0), (7, math.pi * 0.5), (13, math.pi), (19, math.pi * 1.5), (25, math.tau)]:
            reset_pose()
            st = math.sin(phase)
            ct = math.cos(phase)
            pb["pelvis"].location = (0, 0, abs(st) * 0.055)
            pb["pelvis"].rotation_euler = (0.08, 0, st * 0.10)
            pb["spine"].rotation_euler = (0.05, 0, -st * 0.08)
            pb["head"].rotation_euler = (-0.08, 0, 0)
            pb["ahoge"].rotation_euler = (-0.12 - abs(st) * 0.16, 0, 0)
            pb["hair_back"].rotation_euler = (0.14 + abs(st) * 0.10, 0, 0)
            # Negative X swings thigh forward (-Y); positive X bends knee backward (+Y)!
            pb["thigh_l"].rotation_euler = (-st * 0.65, 0, 0)
            pb["shin_l"].rotation_euler = (max(0.0, ct) * 0.78, 0, 0)
            pb["thigh_r"].rotation_euler = (st * 0.65, 0, 0)
            pb["shin_r"].rotation_euler = (max(0.0, -ct) * 0.78, 0, 0)
            pb["skirt_f"].rotation_euler = (-abs(st) * 0.16, 0, 0)
            pb["skirt_b"].rotation_euler = (abs(st) * 0.18, 0, 0)
            set_aim_arms(0.0)
            key_all(f)

    def anim_attack():
        for f, k in [(1, 0.0), (4, 1.0), (10, 0.0)]:
            reset_pose()
            pb["spine"].rotation_euler = (-0.08 * k, 0, 0)
            set_aim_arms(k)
            key_all(f)

    push_action("idle", anim_idle)
    push_action("run", anim_run)
    push_action("attack", anim_attack)

    # Set clean forward combat-ready pose for static turnaround render!
    reset_pose()
    set_aim_arms(0.0)
    bpy.ops.object.mode_set(mode="OBJECT")
    return arm_obj


def merge_meshes_by_material(arm_obj: bpy.types.Object) -> None:
    """Reduce 84 separate skinned objects into ~9 clean material-grouped SkinnedMeshes for 60fps WebGL!"""
    by_mat: dict[str, list[bpy.types.Object]] = {}
    for o in list(bpy.data.objects):
        if o.type != "MESH" or o.name == "Hero_Head":
            continue
        mname = o.data.materials[0].name if o.data.materials else "default"
        by_mat.setdefault(mname, []).append(o)

    bpy.ops.object.select_all(action="DESELECT")
    for mname, objs in by_mat.items():
        if len(objs) <= 1:
            continue
        bpy.ops.object.select_all(action="DESELECT")
        for o in objs:
            o.select_set(True)
        bpy.context.view_layer.objects.active = objs[0]
        bpy.ops.object.join()
        objs[0].name = f"Hero_Mesh_{mname.replace('mat_', '')}"
    bpy.ops.object.select_all(action="DESELECT")


def export_assets(arm_obj: bpy.types.Object) -> None:
    merge_meshes_by_material(arm_obj)
    GLB_OUT_KIRINO.parent.mkdir(parents=True, exist_ok=True)
    BLEND_OUT.parent.mkdir(parents=True, exist_ok=True)
    GLB_OUT_WEB.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(BLEND_OUT))

    total_tris = 0
    mesh_count = 0
    for o in bpy.data.objects:
        if o.type == "MESH":
            mesh_count += 1
            o.data.calc_loop_triangles()
            total_tris += len(o.data.loop_triangles)
    print(f"[Seinorin 3D Pass-2] Meshes: {mesh_count}, Total triangles: {total_tris}, Materials: {len(bpy.data.materials)}")

    bpy.ops.export_scene.gltf(
        filepath=str(GLB_OUT_KIRINO),
        export_format="GLB",
        export_yup=True,
        export_texcoords=True,
        export_normals=True,
        export_materials="EXPORT",
        export_animations=True,
        export_nla_strips=True,
        export_skins=True,
        export_apply=False,
    )
    shutil.copy2(GLB_OUT_KIRINO, GLB_OUT_WEB)
    kb = GLB_OUT_KIRINO.stat().st_size / 1024.0
    print(f"[Seinorin 3D Pass-2] Exported GLB -> {GLB_OUT_KIRINO} ({kb:.1f} KB) & {GLB_OUT_WEB}")


def render_turnaround_sheet() -> None:
    RENDER_DIR.mkdir(parents=True, exist_ok=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 4
    scene.render.resolution_x = 420
    scene.render.resolution_y = 520
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "Standard"
    scene.view_settings.exposure = 0.08

    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    bg.inputs["Color"].default_value = (0.14, 0.16, 0.24, 1.0)
    bg.inputs["Strength"].default_value = 0.85

    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=0.68, depth=0.05, location=(0, 0, -0.025))
    ped = bpy.context.active_object
    ped.data.materials.append(make_solid_mat("mat_pedestal", (0.18, 0.20, 0.28, 1.0), roughness=0.45))

    def add_area_light(name: str, loc: tuple[float, float, float], energy: float, size: float, col: tuple[float, float, float]):
        ld = bpy.data.lights.new(name, type="AREA")
        ld.energy = energy
        ld.size = size
        ld.color = col
        lo = bpy.data.objects.new(name, ld)
        bpy.context.collection.objects.link(lo)
        lo.location = Vector(loc)
        lo.rotation_euler = (Vector((0, 0, 0.98)) - lo.location).to_track_quat("-Z", "Y").to_euler()

    add_area_light("KeyLight", (2.4, -3.2, 3.0), 185.0, 2.2, (1.0, 0.97, 0.94))
    add_area_light("FillLight", (-2.6, -2.2, 1.8), 95.0, 2.6, (0.86, 0.92, 1.0))
    add_area_light("RimLight", (0.4, 3.2, 2.6), 145.0, 1.8, (0.78, 0.66, 1.0))

    cam_data = bpy.data.cameras.new("StudioCam")
    cam_data.lens = 58
    cam_obj = bpy.data.objects.new("StudioCam", cam_data)
    bpy.context.collection.objects.link(cam_obj)
    scene.camera = cam_obj

    views = [
        ("01_front", Vector((0.0, -3.75, 1.12)), Vector((0.0, 0.0, 0.94))),
        ("02_three_quarter", Vector((2.30, -2.90, 1.24)), Vector((0.0, 0.0, 0.94))),
        ("03_side", Vector((3.75, 0.0, 1.12)), Vector((0.0, 0.0, 0.94))),
        ("04_back", Vector((0.0, 3.75, 1.12)), Vector((0.0, 0.0, 0.94))),
        ("05_game45", Vector((1.25, -2.90, 2.95)), Vector((0.0, 0.0, 0.82))),
    ]

    for label, cam_pos, target in views:
        cam_obj.location = cam_pos
        cam_obj.rotation_euler = (target - cam_pos).to_track_quat("-Z", "Y").to_euler()
        scene.render.filepath = str(RENDER_DIR / f"{label}.png")
        bpy.ops.render.render(write_still=True)


def main() -> None:
    clear_scene()
    mats = create_materials()
    head_objs = build_head_and_ears(mats)
    hair_groups = build_hair_system(mats)
    body_parts = build_body_and_outfit(mats)
    arm_obj = build_armature_and_skin(head_objs, hair_groups, body_parts)
    export_assets(arm_obj)
    if "--render" in sys.argv:
        render_turnaround_sheet()


if __name__ == "__main__":
    main()
