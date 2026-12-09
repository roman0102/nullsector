/**
 * Hollowcore-Style Seeded Procedural Dungeon Floor Generator
 * 1) Packs connected combat rooms + wide corridors
 * 2) Assigns room jobs: START, COMBAT/LOCKDOWN, UPLINK (hold ring), VAULT/BOSS, LIFT
 * 3) Builds 3D geometry with Dual-Texture Noise-Blended Floors & Walls + Zone Sign Decals + 3D Cover Props
 */

import * as THREE from "three";
import { createNoiseBlendedSurfaceMaterial } from "../render/animeCelMaterials";
import type { GameAssetLibrary } from "../render/assetLoader";
import { PROPS, type PropDef, type ZoneDef } from "./data";

export type RoomJob = "start" | "combat" | "uplink" | "vault" | "boss" | "lift";

export interface RoomRect {
  id: number;
  x: number; // world X center
  z: number; // world Z center
  w: number; // width along X
  d: number; // depth along Z
  job: RoomJob;
  discovered: boolean;
  cleared: boolean;
}

export interface CorridorRect {
  x: number;
  z: number;
  w: number;
  d: number;
}

export interface WallBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface PropInstance {
  id: string;
  def: PropDef;
  x: number;
  z: number;
  hp: number;
  alive: boolean;
  mesh: THREE.Object3D;
}

export interface DungeonFloor {
  seed: number;
  zone: ZoneDef;
  rooms: RoomRect[];
  corridors: CorridorRect[];
  walls: WallBox[];
  props: PropInstance[];
  uplinkPos: THREE.Vector3;
  uplinkRadius: number;
  liftPos: THREE.Vector3;
  liftRing: THREE.Mesh;
  uplinkRing: THREE.Mesh;
  group: THREE.Group;
  resolveCircle(pos: THREE.Vector3, radius: number): boolean;
  pointHitsWall(x: number, z: number, radius?: number): boolean;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildDungeonFloor(
  zone: ZoneDef,
  seed: number,
  assets: GameAssetLibrary
): DungeonFloor {
  const rng = mulberry32(seed + zone.floorIndex * 7919);
  const group = new THREE.Group();
  const isFinalBossFloor = zone.floorIndex === 4;
  const hasMidBoss = zone.floorIndex === 2 || zone.floorIndex === 3;

  // 1) Room layout (clean connected graph with distinct jobs, guaranteed walkable & uncluttered)
  const rooms: RoomRect[] = isFinalBossFloor
    ? [
        { id: 0, x: 0, z: 0, w: 12, d: 11, job: "start", discovered: true, cleared: true },
        { id: 1, x: 0, z: -18, w: 16, d: 14, job: "uplink", discovered: false, cleared: false },
        { id: 2, x: 0, z: -41, w: 24, d: 22, job: "boss", discovered: false, cleared: false },
        { id: 3, x: 0, z: -61, w: 10, d: 10, job: "lift", discovered: false, cleared: true },
      ]
    : hasMidBoss
      ? [
          { id: 0, x: 0, z: 0, w: 12, d: 11, job: "start", discovered: true, cleared: true },
          { id: 1, x: 0, z: -18, w: 17, d: 15, job: "combat", discovered: false, cleared: false },
          { id: 2, x: 20, z: -18, w: 16, d: 15, job: "uplink", discovered: false, cleared: false },
          { id: 3, x: -20, z: -18, w: 14, d: 14, job: "vault", discovered: false, cleared: false },
          { id: 4, x: 20, z: -40, w: 22, d: 20, job: "boss", discovered: false, cleared: false },
          { id: 5, x: 20, z: -60, w: 11, d: 10, job: "lift", discovered: false, cleared: true },
        ]
      : [
          { id: 0, x: 0, z: 0, w: 12, d: 11, job: "start", discovered: true, cleared: true },
          { id: 1, x: 0, z: -18, w: 17, d: 15, job: "combat", discovered: false, cleared: false },
          { id: 2, x: 20 + (rng() > 0.5 ? 2 : -1), z: -18, w: 17, d: 15, job: "uplink", discovered: false, cleared: false },
          { id: 3, x: -20, z: -18, w: 14, d: 14, job: "vault", discovered: false, cleared: false },
          { id: 4, x: 20, z: -38, w: 16, d: 14, job: "combat", discovered: false, cleared: false },
          { id: 5, x: 20, z: -55, w: 11, d: 10, job: "lift", discovered: false, cleared: true },
        ];

  const connections: [number, number][] = isFinalBossFloor
    ? [
        [0, 1],
        [1, 2],
        [2, 3],
      ]
    : [
        [0, 1],
        [1, 2],
        [1, 3],
        [2, 4],
        [4, 5],
      ];

  // Build wide tactical corridors (4.6m wide) connecting room centers cleanly
  const corridors: CorridorRect[] = [];
  const CORR_W = 4.6;
  for (const [ai, bi] of connections) {
    const a = rooms[ai];
    const b = rooms[bi];
    if (Math.abs(a.x - b.x) < 0.5) {
      const minZ = Math.min(a.z, b.z);
      const maxZ = Math.max(a.z, b.z);
      corridors.push({
        x: a.x,
        z: (minZ + maxZ) * 0.5,
        w: CORR_W,
        d: maxZ - minZ,
      });
    } else {
      const minX = Math.min(a.x, b.x);
      const maxX = Math.max(a.x, b.x);
      corridors.push({
        x: (minX + maxX) * 0.5,
        z: a.z,
        w: maxX - minX,
        d: CORR_W,
      });
    }
  }

  // 2) Dual-texture noise-blended surfaces (Hollowcore Step 5!)
  const texBundle = assets.getZoneTextures(zone.id);
  const floorMat = createNoiseBlendedSurfaceMaterial(texBundle.floorA, texBundle.floorB, 0.24, 0.16);
  const wallMat = createNoiseBlendedSurfaceMaterial(texBundle.wallA, texBundle.wallB, 0.28, 0.18);
  const wallCapMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(zone.fogHex).lerp(new THREE.Color("#2a3538"), 0.55) });

  // Build walkable floor slabs for every room & corridor
  const allWalkRects: { x: number; z: number; w: number; d: number }[] = [...rooms, ...corridors];
  for (const r of allWalkRects) {
    const geo = new THREE.PlaneGeometry(r.w, r.d);
    geo.rotateX(-Math.PI / 2);
    const mesh = new THREE.Mesh(geo, floorMat);
    mesh.position.set(r.x, 0, r.z);
    mesh.receiveShadow = true;
    group.add(mesh);
  }

  // 3) Grid-based perimeter wall extrusion (guarantees ZERO gaps, exact corridor doorways, exact collision AABBs!)
  const CELL = 2.0;
  let minGX = Infinity;
  let maxGX = -Infinity;
  let minGZ = Infinity;
  let maxGZ = -Infinity;
  for (const r of allWalkRects) {
    minGX = Math.min(minGX, Math.floor((r.x - r.w * 0.5) / CELL) - 1);
    maxGX = Math.max(maxGX, Math.ceil((r.x + r.w * 0.5) / CELL) + 1);
    minGZ = Math.min(minGZ, Math.floor((r.z - r.d * 0.5) / CELL) - 1);
    maxGZ = Math.max(maxGZ, Math.ceil((r.z + r.d * 0.5) / CELL) + 1);
  }

  const isWalkableCell = (gx: number, gz: number): boolean => {
    const wx = (gx + 0.5) * CELL;
    const wz = (gz + 0.5) * CELL;
    for (const r of allWalkRects) {
      if (
        wx >= r.x - r.w * 0.5 &&
        wx <= r.x + r.w * 0.5 &&
        wz >= r.z - r.d * 0.5 &&
        wz <= r.z + r.d * 0.5
      ) {
        return true;
      }
    }
    return false;
  };

  const WALL_H = 3.2;
  const walls: WallBox[] = [];
  const wallGeo = new THREE.BoxGeometry(CELL, WALL_H, CELL);
  const capGeo = new THREE.PlaneGeometry(CELL + 0.02, CELL + 0.02);
  capGeo.rotateX(-Math.PI / 2);

  for (let gz = minGZ; gz <= maxGZ; gz++) {
    for (let gx = minGX; gx <= maxGX; gx++) {
      if (isWalkableCell(gx, gz)) continue;
      // Place wall only if adjacent (8-neighbor) to a walkable tile
      let touchesWalkable = false;
      for (let dz = -1; dz <= 1 && !touchesWalkable; dz++) {
        for (let dx = -1; dx <= 1 && !touchesWalkable; dx++) {
          if (dx === 0 && dz === 0) continue;
          if (isWalkableCell(gx + dx, gz + dz)) touchesWalkable = true;
        }
      }
      if (!touchesWalkable) continue;
      const wx = (gx + 0.5) * CELL;
      const wz = (gz + 0.5) * CELL;
      const wMesh = new THREE.Mesh(wallGeo, wallMat);
      wMesh.position.set(wx, WALL_H * 0.5, wz);
      group.add(wMesh);

      const cap = new THREE.Mesh(capGeo, wallCapMat);
      cap.position.set(wx, WALL_H + 0.01, wz);
      group.add(cap);

      walls.push({
        minX: wx - CELL * 0.5,
        maxX: wx + CELL * 0.5,
        minZ: wz - CELL * 0.5,
        maxZ: wz + CELL * 0.5,
      });
    }
  }

  // 4) Mount weathered OpenAI transparent Zone Signs on north walls of key rooms
  if (texBundle.sign) {
    const signMat = new THREE.MeshBasicMaterial({
      map: texBundle.sign,
      transparent: true,
      alphaTest: 0.1,
      side: THREE.DoubleSide,
    });
    const signGeo = new THREE.PlaneGeometry(3.2, 1.6);
    for (const r of rooms) {
      if (r.job === "start" || r.job === "uplink" || r.job === "boss" || r.job === "lift") {
        const sMesh = new THREE.Mesh(signGeo, signMat);
        sMesh.position.set(r.x - r.w * 0.25, 1.9, r.z - r.d * 0.5 + 0.12);
        group.add(sMesh);
      }
    }
  }

  // 5) Populate 3D Combat Cover Props, Explosive Barrels, Uplink Terminal, and Lift Beacon
  const props: PropInstance[] = [];
  const crateDef = PROPS.get("prop_crate_military")!;
  const uplinkDef = PROPS.get("prop_uplink_terminal")!;
  const barrelDef = PROPS.get("prop_hazard_barrel")!;
  const vatDef = PROPS.get("prop_hydro_vat")!;

  const spawnProp = (def: PropDef, x: number, z: number, yaw = 0) => {
    const rig = assets.spawnModel(def.assetId, 1.0, 1.035);
    rig.root.position.set(x, 0, z);
    rig.root.rotation.y = yaw;
    group.add(rig.root);
    props.push({
      id: `${def.id}_${props.length}`,
      def,
      x,
      z,
      hp: def.hp,
      alive: true,
      mesh: rig.root,
    });
  };

  let uplinkPos = new THREE.Vector3(0, 0, -18);
  let liftPos = new THREE.Vector3(0, 0, -55);
  const accentColor = new THREE.Color(zone.accentHex);

  for (const r of rooms) {
    // Subtle overhead atmospheric pool light per room
    const pt = new THREE.PointLight(accentColor, r.job === "boss" ? 32 : 18, 22, 1.4);
    pt.position.set(r.x, 4.4, r.z);
    group.add(pt);

    if (r.job === "uplink") {
      uplinkPos = new THREE.Vector3(r.x, 0, r.z);
      spawnProp(uplinkDef, r.x, r.z, 0);
      spawnProp(crateDef, r.x - 4.2, r.z - 3.2, 0.2);
      spawnProp(crateDef, r.x + 4.2, r.z + 3.2, -0.15);
      spawnProp(barrelDef, r.x - 4.4, r.z + 2.8);
      spawnProp(barrelDef, r.x + 4.4, r.z - 2.8);
    } else if (r.job === "combat" || r.job === "vault") {
      const coverDef = zone.floorIndex === 3 ? vatDef : crateDef;
      const ox = r.w * 0.24;
      const oz = r.d * 0.22;
      spawnProp(coverDef, r.x - ox, r.z - oz, 0.1);
      spawnProp(coverDef, r.x + ox, r.z + oz, -0.2);
      spawnProp(crateDef, r.x + ox, r.z - oz, 0.35);
      spawnProp(barrelDef, r.x - ox + 1.5, r.z + oz - 0.8);
      spawnProp(barrelDef, r.x, r.z + 0.5);
    } else if (r.job === "boss") {
      // 4 symmetrical arena cover pillars + 4 explosive fuel barrels around boss arena
      const pillarDef = zone.floorIndex === 3 ? vatDef : crateDef;
      for (const sx of [-6.5, 6.5]) {
        for (const sz of [-5.2, 5.2]) {
          spawnProp(pillarDef, r.x + sx, r.z + sz);
        }
      }
      spawnProp(barrelDef, r.x - 4.5, r.z);
      spawnProp(barrelDef, r.x + 4.5, r.z);
    } else if (r.job === "lift") {
      liftPos = new THREE.Vector3(r.x, 0, r.z);
    }
  }

  // Holographic Uplink Capture Ring ("HOLD THE UPLINK — STAY IN THE RING")
  const uplinkRadius = uplinkDef.uplinkRadiusM;
  const uplinkRingGeo = new THREE.RingGeometry(uplinkRadius - 0.14, uplinkRadius, 48);
  uplinkRingGeo.rotateX(-Math.PI / 2);
  const uplinkRingMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.72,
    side: THREE.DoubleSide,
  });
  const uplinkRing = new THREE.Mesh(uplinkRingGeo, uplinkRingMat);
  uplinkRing.position.set(uplinkPos.x, 0.04, uplinkPos.z);
  group.add(uplinkRing);

  // Lift Extraction Pad Ring
  const liftRingGeo = new THREE.RingGeometry(1.75, 2.05, 36);
  liftRingGeo.rotateX(-Math.PI / 2);
  const liftRingMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide,
  });
  const liftRing = new THREE.Mesh(liftRingGeo, liftRingMat);
  liftRing.position.set(liftPos.x, 0.05, liftPos.z);
  group.add(liftRing);

  const resolveCircle = (pos: THREE.Vector3, radius: number): boolean => {
    let hitWall = false;
    // Wall AABB push-out
    for (const w of walls) {
      const cx = Math.max(w.minX, Math.min(pos.x, w.maxX));
      const cz = Math.max(w.minZ, Math.min(pos.z, w.maxZ));
      const dx = pos.x - cx;
      const dz = pos.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        hitWall = true;
        const dist = Math.sqrt(d2);
        if (dist > 1e-4) {
          const push = radius - dist;
          pos.x += (dx / dist) * push;
          pos.z += (dz / dist) * push;
        } else {
          pos.z += radius;
        }
      }
    }
    // Solid 3D prop circle push-out
    for (const p of props) {
      if (!p.alive) continue;
      const minD = radius + p.def.collisionRadius;
      const dx = pos.x - p.x;
      const dz = pos.z - p.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < minD * minD) {
        const dist = Math.sqrt(d2) || 0.001;
        const push = minD - dist;
        pos.x += (dx / dist) * push;
        pos.z += (dz / dist) * push;
      }
    }
    return hitWall;
  };

  const pointHitsWall = (x: number, z: number, radius = 0.14): boolean => {
    for (const w of walls) {
      const cx = Math.max(w.minX, Math.min(x, w.maxX));
      const cz = Math.max(w.minZ, Math.min(z, w.maxZ));
      const dx = x - cx;
      const dz = z - cz;
      if (dx * dx + dz * dz < radius * radius) return true;
    }
    return false;
  };

  return {
    seed,
    zone,
    rooms,
    corridors,
    walls,
    props,
    uplinkPos,
    uplinkRadius,
    liftPos,
    liftRing,
    uplinkRing,
    group,
    resolveCircle,
    pointHitsWall,
  };
}
