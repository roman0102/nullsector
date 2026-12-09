#!/usr/bin/env python3
"""
Kirino Go × Blender 4.x Procedural Hierarchical Rig DSL (Hollowcore-Style)
Builds articulated 90s-anime-silhouette 3D characters, mechs, drones, bosses, and props
purely from Python `bmesh` geometry with:
  - Semantic flat-tone cel material palettes (<= 6 materials/asset)
  - Hierarchical joint pivot nodes (hips -> chest -> head / arms -> gun, legs)
  - Guaranteed box-projected UVs (`TEXCOORD_0`) on every triangle
  - Empty glTF socket nodes (`socket_muzzle`, `socket_chest`, `socket_vfx_feet`, ...)
  - Multi-clip glTF animations (`idle`, `run`, `attack`) via synchronized NLA tracks
  - Facing `-Y` in Blender Z-up -> exports facing `+Z` in glTF/Three.js Y-up (`lookAt` ready!)
"""

from __future__ import annotations

import math
from pathlib import Path
from typing import Dict, List, Optional, Tuple

import bpy
import bmesh
from mathutils import Euler, Matrix, Vector


Vec3 = Tuple[float, float, float]


def clear_scene() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)


def hex_to_linear_rgba(hex_str: str) -> Tuple[float, float, float, float]:
    clean = (hex_str or "#cbd5e1").strip().lstrip("#")
    if len(clean) != 6:
        return (0.6, 0.6, 0.6, 1.0)
    vals = []
    for i in (0, 2, 4):
        c = int(clean[i : i + 2], 16) / 255.0
        vals.append(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4)
    return (vals[0], vals[1], vals[2], 1.0)


def _apply_box_uvs(bm: bmesh.types.BMesh, scale: float = 1.0) -> None:
    uv_layer = bm.loops.layers.uv.verify()
    bm.faces.ensure_lookup_table()
    for face in bm.faces:
        n = face.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for loop in face.loops:
            co = loop.vert.co
            if az >= ax and az >= ay:
                u, v = co.x * scale, co.y * scale
            elif ax >= ay and ax >= az:
                u, v = co.y * scale, co.z * scale
            else:
                u, v = co.x * scale, co.z * scale
            loop[uv_layer].uv = (u, v)


def _transform_verts(
    verts: List[bmesh.types.BMVert],
    pos: Vec3 = (0.0, 0.0, 0.0),
    rot_deg: Vec3 = (0.0, 0.0, 0.0),
) -> None:
    mat_rot = Euler(
        (math.radians(rot_deg[0]), math.radians(rot_deg[1]), math.radians(rot_deg[2])),
        "XYZ",
    ).to_matrix().to_4x4()
    mat_trans = Matrix.Translation(Vector(pos))
    xform = mat_trans @ mat_rot
    for v in verts:
        v.co = xform @ v.co


class PartBuilder:
    """One articulated rigid limb/body node with its own local pivot and geometry pieces."""

    def __init__(self, rig: "Rig", name: str, pivot_world: Vec3, parent: Optional[str]):
        self.rig = rig
        self.name = name
        self.pivot_world = Vector(pivot_world)
        self.parent = parent
        self.bm = bmesh.new()
        self.mat_slots: List[str] = []
        self.obj: Optional[bpy.types.Object] = None

    def _mat_index(self, mat_key: str) -> int:
        if mat_key not in self.rig.materials:
            raise KeyError(f"Material `{mat_key}` not registered on Rig `{self.rig.name}`")
        if mat_key not in self.mat_slots:
            self.mat_slots.append(mat_key)
        return self.mat_slots.index(mat_key)

    def _tag_new_faces(self, prev_faces: set, mat_key: str) -> None:
        idx = self._mat_index(mat_key)
        for f in self.bm.faces:
            if f not in prev_faces:
                f.material_index = idx
                f.smooth = False

    def box(
        self,
        pos: Vec3 = (0.0, 0.0, 0.0),
        size: Vec3 = (0.2, 0.2, 0.2),
        mat: str = "base",
        rot_deg: Vec3 = (0.0, 0.0, 0.0),
        bevel: float = 0.0,
    ) -> "PartBuilder":
        prev_verts = set(self.bm.verts)
        prev_faces = set(self.bm.faces)
        ret = bmesh.ops.create_cube(self.bm, size=1.0)
        new_verts = ret["verts"]
        for v in new_verts:
            v.co.x *= size[0]
            v.co.y *= size[1]
            v.co.z *= size[2]
        if bevel > 0.0:
            max_b = min(size[0], size[1], size[2]) * 0.35
            b_amt = min(bevel, max_b)
            new_edges = [e for e in self.bm.edges if e.verts[0] in new_verts and e.verts[1] in new_verts]
            bmesh.ops.bevel(
                self.bm,
                geom=new_edges,
                offset=b_amt,
                segments=1,
                profile=0.5,
                affect="EDGES",
                clamp_overlap=True,
            )
            new_verts = [v for v in self.bm.verts if v not in prev_verts]
        _transform_verts(new_verts, pos=pos, rot_deg=rot_deg)
        self._tag_new_faces(prev_faces, mat)
        return self

    def taper(
        self,
        pos: Vec3 = (0.0, 0.0, 0.0),
        bottom: Tuple[float, float] = (0.2, 0.2),
        top: Tuple[float, float] = (0.14, 0.14),
        height: float = 0.3,
        mat: str = "base",
        rot_deg: Vec3 = (0.0, 0.0, 0.0),
        bevel: float = 0.0,
    ) -> "PartBuilder":
        """Tapered frustum box — ideal for torsos, coats, armor plates, hair locks, and legs."""
        prev_verts = set(self.bm.verts)
        prev_faces = set(self.bm.faces)
        ret = bmesh.ops.create_cube(self.bm, size=1.0)
        new_verts = ret["verts"]
        for v in new_verts:
            if v.co.z < 0.0:
                v.co.x *= bottom[0]
                v.co.y *= bottom[1]
            else:
                v.co.x *= top[0]
                v.co.y *= top[1]
            v.co.z *= height
        if bevel > 0.0:
            min_dim = min(bottom[0], bottom[1], top[0], top[1], height)
            b_amt = min(bevel, max(0.002, min_dim * 0.25))
            new_edges = [e for e in self.bm.edges if e.verts[0] in new_verts and e.verts[1] in new_verts]
            bmesh.ops.bevel(
                self.bm,
                geom=new_edges,
                offset=b_amt,
                segments=1,
                profile=0.5,
                affect="EDGES",
                clamp_overlap=True,
            )
            new_verts = [v for v in self.bm.verts if v not in prev_verts]
        _transform_verts(new_verts, pos=pos, rot_deg=rot_deg)
        self._tag_new_faces(prev_faces, mat)
        return self

    def cyl(
        self,
        pos: Vec3 = (0.0, 0.0, 0.0),
        r_bot: float = 0.08,
        r_top: Optional[float] = None,
        depth: float = 0.25,
        mat: str = "base",
        segs: int = 10,
        rot_deg: Vec3 = (0.0, 0.0, 0.0),
        scale: Vec3 = (1.0, 1.0, 1.0),
    ) -> "PartBuilder":
        if r_top is None:
            r_top = r_bot
        prev_faces = set(self.bm.faces)
        ret = bmesh.ops.create_cone(
            self.bm,
            cap_ends=True,
            cap_tris=False,
            segments=max(3, segs),
            radius1=max(0.001, r_bot),
            radius2=max(0.001, r_top),
            depth=depth,
        )
        new_verts = ret["verts"]
        for v in new_verts:
            v.co.x *= scale[0]
            v.co.y *= scale[1]
            v.co.z *= scale[2]
        _transform_verts(new_verts, pos=pos, rot_deg=rot_deg)
        self._tag_new_faces(prev_faces, mat)
        return self

    def ell(
        self,
        pos: Vec3 = (0.0, 0.0, 0.0),
        radii: Vec3 = (0.12, 0.12, 0.12),
        mat: str = "base",
        segs: int = 12,
        rings: int = 8,
        rot_deg: Vec3 = (0.0, 0.0, 0.0),
    ) -> "PartBuilder":
        prev_faces = set(self.bm.faces)
        ret = bmesh.ops.create_uvsphere(
            self.bm,
            u_segments=max(6, segs),
            v_segments=max(4, rings),
            radius=1.0,
        )
        new_verts = ret["verts"]
        for v in new_verts:
            v.co.x *= radii[0]
            v.co.y *= radii[1]
            v.co.z *= radii[2]
        _transform_verts(new_verts, pos=pos, rot_deg=rot_deg)
        self._tag_new_faces(prev_faces, mat)
        return self

    def wedge(
        self,
        pos: Vec3 = (0.0, 0.0, 0.0),
        size: Vec3 = (0.12, 0.25, 0.12),
        mat: str = "base",
        rot_deg: Vec3 = (0.0, 0.0, 0.0),
    ) -> "PartBuilder":
        """Sharp triangular prism/blade/hair-spike shape."""
        prev_faces = set(self.bm.faces)
        hx, hy, hz = size[0] * 0.5, size[1] * 0.5, size[2] * 0.5
        v0 = self.bm.verts.new((-hx, hy, -hz))
        v1 = self.bm.verts.new((hx, hy, -hz))
        v2 = self.bm.verts.new((hx, hy, hz))
        v3 = self.bm.verts.new((-hx, hy, hz))
        v4 = self.bm.verts.new((0.0, -hy, 0.0))
        v5 = self.bm.verts.new((0.0, -hy, hz * 0.15))
        # Clean 5-vertex pyramid tip for crisp hair spikes & blades
        self.bm.verts.remove(v5)
        self.bm.faces.new((v0, v1, v2, v3))
        self.bm.faces.new((v0, v4, v1))
        self.bm.faces.new((v1, v4, v2))
        self.bm.faces.new((v2, v4, v3))
        self.bm.faces.new((v3, v4, v0))
        _transform_verts([v0, v1, v2, v3, v4], pos=pos, rot_deg=rot_deg)
        self._tag_new_faces(prev_faces, mat)
        return self

    def build_object(self) -> bpy.types.Object:
        bmesh.ops.recalc_face_normals(self.bm, faces=self.bm.faces)
        _apply_box_uvs(self.bm, scale=1.5)
        mesh = bpy.data.meshes.new(f"{self.rig.name}_{self.name}_mesh")
        self.bm.to_mesh(mesh)
        self.bm.free()
        for mat_key in self.mat_slots:
            mesh.materials.append(self.rig.materials[mat_key])
        obj = bpy.data.objects.new(self.name, mesh)
        bpy.context.collection.objects.link(obj)
        self.obj = obj
        return obj


class Rig:
    """Declarative hierarchical character/prop builder exporting clean GLB + .blend."""

    def __init__(self, name: str):
        clear_scene()
        self.name = name
        self.root = bpy.data.objects.new(name, None)
        self.root.empty_display_type = "PLAIN_AXES"
        bpy.context.collection.objects.link(self.root)
        self.materials: Dict[str, bpy.types.Material] = {}
        self.parts: Dict[str, PartBuilder] = {}
        self.sockets: List[Tuple[str, Vec3, Optional[str]]] = []
        self._built = False

    def mat(
        self,
        key: str,
        color_hex: str,
        metallic: float = 0.08,
        roughness: float = 0.82,
        emissive_hex: Optional[str] = None,
        emissive_strength: float = 2.0,
    ) -> bpy.types.Material:
        m = bpy.data.materials.new(name=f"mat_{key}")
        m.use_nodes = True
        bsdf = m.node_tree.nodes.get("Principled BSDF")
        if bsdf:
            bsdf.inputs["Base Color"].default_value = hex_to_linear_rgba(color_hex)
            bsdf.inputs["Metallic"].default_value = max(0.0, min(1.0, metallic))
            bsdf.inputs["Roughness"].default_value = max(0.08, min(1.0, roughness))
            if emissive_hex:
                rgba = hex_to_linear_rgba(emissive_hex)
                if "Emission Color" in bsdf.inputs:
                    bsdf.inputs["Emission Color"].default_value = rgba
                    bsdf.inputs["Emission Strength"].default_value = emissive_strength
                elif "Emission" in bsdf.inputs:
                    bsdf.inputs["Emission"].default_value = rgba
        self.materials[key] = m
        return m

    def part(self, name: str, pivot: Vec3, parent: Optional[str] = None) -> PartBuilder:
        pb = PartBuilder(self, name, pivot, parent)
        self.parts[name] = pb
        return pb

    def socket(self, name: str, pos_world: Vec3, parent: Optional[str] = None) -> None:
        self.sockets.append((name, pos_world, parent))

    def finalize(self) -> None:
        if self._built:
            return
        # 1) Create all Blender mesh objects
        for pb in self.parts.values():
            pb.build_object()

        # 2) Attach hierarchy with exact local offsets relative to parent world pivot
        for pb in self.parts.values():
            assert pb.obj is not None
            if pb.parent and pb.parent in self.parts:
                parent_pb = self.parts[pb.parent]
                assert parent_pb.obj is not None
                pb.obj.parent = parent_pb.obj
                local_pos = pb.pivot_world - parent_pb.pivot_world
            else:
                pb.obj.parent = self.root
                local_pos = pb.pivot_world
            pb.obj.location = local_pos
            pb.obj.rotation_mode = "XYZ"

        # 3) Create Empty sockets (no mesh -> passes Kirino E06 required_sockets!)
        for s_name, s_world, s_parent in self.sockets:
            emp = bpy.data.objects.new(s_name, None)
            emp.empty_display_type = "PLAIN_AXES"
            emp.empty_display_size = 0.08
            bpy.context.collection.objects.link(emp)
            if s_parent and s_parent in self.parts:
                parent_pb = self.parts[s_parent]
                assert parent_pb.obj is not None
                emp.parent = parent_pb.obj
                emp.location = Vector(s_world) - parent_pb.pivot_world
            else:
                emp.parent = self.root
                emp.location = Vector(s_world)

        self._built = True

    def add_clip(
        self,
        clip_name: str,
        frame_count: int,
        pose_fn,
    ) -> None:
        """
        Bake a looping glTF animation clip onto joint PartNodes via synchronized NLA tracks.
        `pose_fn(t_norm, set_rot, set_loc)` where `t_norm` is in [0, 1].
        """
        self.finalize()
        bpy.context.scene.render.fps = 24

        # Track which objects get animated in this clip
        part_actions: Dict[str, bpy.types.Action] = {}

        def ensure_action(part_name: str) -> Optional[Tuple[bpy.types.Object, bpy.types.Action]]:
            pb = self.parts.get(part_name)
            if pb is None or pb.obj is None:
                return None
            obj = pb.obj
            if part_name not in part_actions:
                act = bpy.data.actions.new(name=f"{clip_name}__{part_name}")
                part_actions[part_name] = act
                if obj.animation_data is None:
                    obj.animation_data_create()
                obj.animation_data.action = act
            return obj, part_actions[part_name]

        # Remember rest poses so clips don't bleed into each other
        rest_locs = {k: pb.obj.location.copy() for k, pb in self.parts.items() if pb.obj is not None}
        rest_rots = {k: pb.obj.rotation_euler.copy() for k, pb in self.parts.items() if pb.obj is not None}

        sample_frames = list(range(1, frame_count + 1, 2))
        if sample_frames[-1] != frame_count:
            sample_frames.append(frame_count)

        for frame in sample_frames:
            t_norm = (frame - 1) / max(1, frame_count - 1)

            def set_rot(part_name: str, deg_xyz: Vec3) -> None:
                res = ensure_action(part_name)
                if not res:
                    return
                obj, _ = res
                base = rest_rots[part_name]
                obj.rotation_euler = Euler(
                    (
                        base.x + math.radians(deg_xyz[0]),
                        base.y + math.radians(deg_xyz[1]),
                        base.z + math.radians(deg_xyz[2]),
                    ),
                    "XYZ",
                )
                obj.keyframe_insert(data_path="rotation_euler", frame=frame)

            def set_loc(part_name: str, delta_xyz: Vec3) -> None:
                res = ensure_action(part_name)
                if not res:
                    return
                obj, _ = res
                base = rest_locs[part_name]
                obj.location = base + Vector(delta_xyz)
                obj.keyframe_insert(data_path="location", frame=frame)

            pose_fn(t_norm, set_rot, set_loc)

        # Push each part's action into an NLA track named EXACTLY `clip_name`
        # so Blender's glTF exporter merges all parts under one animation clip named `clip_name`.
        for part_name, act in part_actions.items():
            obj = self.parts[part_name].obj
            assert obj is not None and obj.animation_data is not None
            track = obj.animation_data.nla_tracks.new()
            track.name = clip_name
            strip = track.strips.new(name=clip_name, start=1, action=act)
            strip.action_frame_start = 1
            strip.action_frame_end = frame_count
            obj.animation_data.action = None
            obj.location = rest_locs[part_name]
            obj.rotation_euler = rest_rots[part_name]

    def triangle_count(self) -> int:
        self.finalize()
        total = 0
        for obj in bpy.context.scene.objects:
            if obj.type == "MESH":
                obj.data.calc_loop_triangles()
                total += len(obj.data.loop_triangles)
        return total

    def export(self, glb_path: Path, blend_path: Optional[Path] = None) -> int:
        self.finalize()
        if blend_path:
            blend_path.parent.mkdir(parents=True, exist_ok=True)
            bpy.ops.wm.save_as_mainfile(filepath=str(blend_path))

        glb_path.parent.mkdir(parents=True, exist_ok=True)
        bpy.ops.export_scene.gltf(
            filepath=str(glb_path),
            export_format="GLB",
            export_yup=True,
            export_texcoords=True,
            export_normals=True,
            export_materials="EXPORT",
            export_animations=True,
            export_nla_strips=True,
            export_nla_strips_merged_animation_name="merged",
            export_animation_mode="NLA_TRACKS",
            export_def_bones=False,
            export_optimize_animation_size=True,
        )
        tris = self.triangle_count()
        size_kb = glb_path.stat().st_size / 1024.0
        print(f"[kirino-rig] {self.name}: {tris} tris, {len(self.materials)} mats, {size_kb:.1f} KB -> {glb_path.name}")
        return tris
