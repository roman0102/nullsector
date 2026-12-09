#!/usr/bin/env python3
"""
Renders a fast, crisp 90s-Anime 2-Tone Cel + Inverted-Hull Ink Outline lineup preview
of all 12 NULLSECTOR GLB assets in headless Blender Cycles.
"""

from __future__ import annotations

import math
from pathlib import Path
import bpy
from mathutils import Vector

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_DIR = SCRIPT_DIR.parent
MODELS_DIR = PROJECT_DIR / "models"

ROW1 = [
    ("mesh_hero_rin", -5.2),
    ("mesh_enemy_warden", -3.4),
    ("mesh_enemy_skitter", -1.6),
    ("mesh_enemy_kite", 0.1),
    ("mesh_enemy_ox_mech", 2.1),
    ("mesh_enemy_ram", 4.5),
]
ROW2 = [
    ("mesh_enemy_hollow_blade", -4.4),
    ("mesh_boss_matriarch", -1.2),
    ("mesh_prop_crate", 2.0),
    ("mesh_prop_uplink", 3.6),
    ("mesh_prop_barrel", 5.0),
    ("mesh_prop_hydro_vat", 6.4),
]


def make_cycles_ink_material():
    """Cycles backface-only black ink hull (matches Three.js BackSide inverted hull 1:1, never blocks sun rays)."""
    mat = bpy.data.materials.new("mat_ink_outline")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    mix = nt.nodes.new("ShaderNodeMixShader")
    geom = nt.nodes.new("ShaderNodeNewGeometry")
    lp = nt.nodes.new("ShaderNodeLightPath")
    math_max = nt.nodes.new("ShaderNodeMath")
    math_max.operation = "MAXIMUM"
    trans = nt.nodes.new("ShaderNodeBsdfTransparent")
    em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (0.015, 0.018, 0.024, 1.0)
    em.inputs["Strength"].default_value = 1.0
    # Hide near shell (Backfacing=1) AND ignore ink hull for shadow/diffuse/glossy rays!
    math_cam = nt.nodes.new("ShaderNodeMath")
    math_cam.operation = "SUBTRACT"
    math_cam.inputs[0].default_value = 1.0
    nt.links.new(lp.outputs["Is Camera Ray"], math_cam.inputs[1])
    nt.links.new(geom.outputs["Backfacing"], math_max.inputs[0])
    nt.links.new(math_cam.outputs["Value"], math_max.inputs[1])
    nt.links.new(math_max.outputs["Value"], mix.inputs["Fac"])
    nt.links.new(em.outputs["Emission"], mix.inputs[1])
    nt.links.new(trans.outputs["BSDF"], mix.inputs[2])
    nt.links.new(mix.outputs["Shader"], out.inputs["Surface"])
    return mat


def convert_to_cel_material(mat: bpy.types.Material):
    if not mat.use_nodes:
        return
    nt = mat.node_tree
    bsdf = next((n for n in nt.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if not bsdf:
        return
    em_col = bsdf.inputs.get("Emission Color")
    em_str = bsdf.inputs.get("Emission Strength")
    is_emissive = bool(em_col and em_str and em_str.default_value > 0.5 and sum(em_col.default_value[:3]) > 0.05)
    if is_emissive:
        return
    bsdf.inputs["Metallic"].default_value = 0.04
    bsdf.inputs["Roughness"].default_value = 0.94
    if "Specular IOR Level" in bsdf.inputs:
        bsdf.inputs["Specular IOR Level"].default_value = 0.08


def add_inverted_hull_outline(obj: bpy.types.Object, ink_mat: bpy.types.Material, thickness: float = 0.020):
    if obj.type != "MESH" or not obj.data.polygons:
        return
    obj.data.materials.append(ink_mat)
    ink_slot_idx = len(obj.data.materials) - 1
    mod = obj.modifiers.new(name="InkOutline", type="SOLIDIFY")
    mod.thickness = -thickness
    mod.offset = 1.0
    mod.use_flip_normals = True
    mod.material_offset = ink_slot_idx
    mod.use_rim = False


def import_at(asset_id: str, x: float, y: float, yaw_deg: float, ink_mat):
    glb = MODELS_DIR / f"{asset_id}.glb"
    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(glb))
    added = [o for o in bpy.context.scene.objects if o not in before]
    roots = [o for o in added if o.parent is None]
    holder = bpy.data.objects.new(f"slot_{asset_id}", None)
    bpy.context.collection.objects.link(holder)
    holder.location = (x, y, 0.0)
    holder.rotation_euler = (0.0, 0.0, math.radians(yaw_deg))
    for r in roots:
        r.parent = holder
    thick = 0.026 if "boss" in asset_id or "mech" in asset_id or "ram" in asset_id else 0.017
    for o in added:
        if o.type == "MESH":
            for m in o.data.materials:
                if m and m != ink_mat:
                    convert_to_cel_material(m)
            add_inverted_hull_outline(o, ink_mat, thickness=thick)


def render_grid(row_items, out_path: Path, cam_dist: float, cam_z: float, look_z: float, ortho_scale: float):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 16
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 2
    scene.cycles.transparent_max_bounces = 4
    scene.render.resolution_x = 1600
    scene.render.resolution_y = 600
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "Standard"

    world = bpy.data.worlds.new("Studio")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.055, 0.082, 0.090, 1.0)
        bg.inputs["Strength"].default_value = 0.95

    bpy.ops.mesh.primitive_plane_add(size=40.0, location=(0.0, 0.0, 0.0))
    fl = bpy.context.active_object
    fl_mat = bpy.data.materials.new("Floor")
    fl_mat.use_nodes = True
    fl_bsdf = fl_mat.node_tree.nodes.get("Principled BSDF")
    fl_bsdf.inputs["Base Color"].default_value = (0.075, 0.105, 0.112, 1.0)
    fl_bsdf.inputs["Roughness"].default_value = 0.95
    fl.data.materials.append(fl_mat)

    ink_mat = make_cycles_ink_material()
    for asset_id, x in row_items:
        import_at(asset_id, x, 0.0, yaw_deg=26.0, ink_mat=ink_mat)

    sun_data = bpy.data.lights.new("KeySun", type="SUN")
    sun_data.energy = 3.6
    sun_data.angle = math.radians(1.0)
    sun = bpy.data.objects.new("KeySun", sun_data)
    bpy.context.collection.objects.link(sun)
    sun.rotation_euler = (math.radians(48.0), math.radians(-16.0), math.radians(30.0))

    rim_data = bpy.data.lights.new("RimSun", type="SUN")
    rim_data.energy = 1.3
    rim_data.color = (0.55, 0.95, 0.88)
    rim = bpy.data.objects.new("RimSun", rim_data)
    bpy.context.collection.objects.link(rim)
    rim.rotation_euler = (math.radians(128.0), math.radians(14.0), math.radians(-28.0))

    cam_data = bpy.data.cameras.new("Cam")
    cam_data.type = "ORTHO"
    cam_data.ortho_scale = ortho_scale
    cam = bpy.data.objects.new("Cam", cam_data)
    bpy.context.collection.objects.link(cam)
    center_x = sum(x for _, x in row_items) / len(row_items)
    cam.location = (center_x, -cam_dist, cam_z)
    direction = Vector((center_x, 0.0, look_z)) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    scene.render.filepath = str(out_path)
    bpy.ops.render.render(write_still=True)


def main():
    render_grid(ROW1, MODELS_DIR / "_preview_row1.png", cam_dist=11.0, cam_z=4.6, look_z=1.05, ortho_scale=12.6)
    render_grid(ROW2, MODELS_DIR / "_preview_row2.png", cam_dist=12.0, cam_z=5.6, look_z=1.45, ortho_scale=14.4)
    print("[preview] Rendered both rows cleanly.")


if __name__ == "__main__":
    main()
