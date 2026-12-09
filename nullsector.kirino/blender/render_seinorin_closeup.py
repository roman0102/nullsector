#!/usr/bin/env python3
"""
Renders a 3-angle cel-shaded + ink-outlined close-up turnaround of Seinorin (`mesh_hero_rin.glb`):
  Left: Front-Right 3/4 | Center: Front-Left 3/4 (showing purple clip & L2M collar) | Right: 60° Top-Down Gameplay View
"""

from __future__ import annotations

import math
from pathlib import Path
import bpy
from mathutils import Vector

SCRIPT_DIR = Path(__file__).resolve().parent
PROJECT_DIR = SCRIPT_DIR.parent
MODELS_DIR = PROJECT_DIR / "models"
OUT_PNG = MODELS_DIR / "seinorin_3d_closeup.png"


def make_cycles_ink_material():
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
    em.inputs["Color"].default_value = (0.015, 0.015, 0.025, 1.0)
    em.inputs["Strength"].default_value = 1.0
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


def import_seinorin(x: float, yaw_deg: float, pitch_deg: float, ink_mat):
    glb = MODELS_DIR / "mesh_hero_rin.glb"
    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=str(glb))
    added = [o for o in bpy.context.scene.objects if o not in before]
    roots = [o for o in added if o.parent is None]
    holder = bpy.data.objects.new(f"slot_{x}", None)
    bpy.context.collection.objects.link(holder)
    holder.location = (x, 0.0, 0.0)
    holder.rotation_euler = (math.radians(pitch_deg), 0.0, math.radians(yaw_deg))
    for r in roots:
        r.parent = holder
    for o in added:
        if o.type == "MESH":
            for m in o.data.materials:
                if m and m.use_nodes and m != ink_mat:
                    bsdf = next((n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
                    if bsdf:
                        bsdf.inputs["Roughness"].default_value = 0.92
                        if "Specular IOR Level" in bsdf.inputs:
                            bsdf.inputs["Specular IOR Level"].default_value = 0.08
            o.data.materials.append(ink_mat)
            mod = o.modifiers.new("InkOutline", type="SOLIDIFY")
            mod.thickness = -0.014
            mod.offset = 1.0
            mod.use_flip_normals = True
            mod.material_offset = len(o.data.materials) - 1
            mod.use_rim = False


def main():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 16
    scene.cycles.use_denoising = False
    scene.cycles.max_bounces = 2
    scene.cycles.transparent_max_bounces = 4
    scene.render.resolution_x = 1440
    scene.render.resolution_y = 640
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "Standard"

    world = bpy.data.worlds.new("Studio")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.06, 0.082, 0.095, 1.0)
        bg.inputs["Strength"].default_value = 1.1

    bpy.ops.mesh.primitive_plane_add(size=30.0, location=(0.0, 0.0, 0.0))
    fl = bpy.context.active_object
    fl_mat = bpy.data.materials.new("Floor")
    fl_mat.use_nodes = True
    fl_mat.node_tree.nodes.get("Principled BSDF").inputs["Base Color"].default_value = (0.075, 0.10, 0.11, 1.0)
    fl.data.materials.append(fl_mat)

    ink_mat = make_cycles_ink_material()
    # 4 views: Front-Right 3/4 | Front Straight | Back 3/4 | Top-Down 55° In-Game Angle!
    import_seinorin(-2.1, yaw_deg=26.0, pitch_deg=0.0, ink_mat=ink_mat)
    import_seinorin(-0.7, yaw_deg=-18.0, pitch_deg=0.0, ink_mat=ink_mat)
    import_seinorin(0.7, yaw_deg=148.0, pitch_deg=0.0, ink_mat=ink_mat)
    import_seinorin(2.1, yaw_deg=22.0, pitch_deg=35.0, ink_mat=ink_mat)

    sun_data = bpy.data.lights.new("KeySun", type="SUN")
    sun_data.energy = 3.8
    sun_data.angle = math.radians(1.0)
    sun = bpy.data.objects.new("KeySun", sun_data)
    bpy.context.collection.objects.link(sun)
    sun.rotation_euler = (math.radians(46.0), math.radians(-12.0), math.radians(24.0))

    rim_data = bpy.data.lights.new("RimSun", type="SUN")
    rim_data.energy = 1.4
    rim_data.color = (0.72, 0.85, 1.0)
    rim = bpy.data.objects.new("RimSun", rim_data)
    bpy.context.collection.objects.link(rim)
    rim.rotation_euler = (math.radians(125.0), math.radians(15.0), math.radians(-30.0))

    cam_data = bpy.data.cameras.new("Cam")
    cam_data.type = "ORTHO"
    cam_data.ortho_scale = 5.4
    cam = bpy.data.objects.new("Cam", cam_data)
    bpy.context.collection.objects.link(cam)
    cam.location = (0.0, -7.5, 2.3)
    direction = Vector((0.0, 0.0, 0.92)) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    scene.render.filepath = str(OUT_PNG)
    bpy.ops.render.render(write_still=True)
    print(f"[preview] Saved Seinorin 3D close-up -> {OUT_PNG}")


if __name__ == "__main__":
    main()
