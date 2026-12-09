/**
 * NULLSECTOR v0.5 — Diorama Cyber Dungeon Generator
 * - Shadow-receiving PBR blended floors & walls (real PCFSoftShadowMap + dynamic point lights + FogExp2)
 * - Brushed-metal dark wall caps + glowing inner-rim neon trim strips (triggers soft UnrealBloom!)
 * - Glowing architectural corner pylons, floor holographic sector markings, and refined 3D cover props
 */

import * as THREE from "three";
import { applyWallCutawayShader, createLitBlendedPbrMaterial } from "../render/animeCelMaterials";
import type { GameAssetLibrary } from "../render/assetLoader";
import { PROPS, type PropDef, type ZoneDef } from "./data";

export type RoomJob = "start" | "combat" | "uplink" | "vault" | "boss" | "lift";

export interface RoomRect {
  id: number;
  x: number;
  z: number;
  w: number;
  d: number;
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
  liftBeam: THREE.Mesh;
  uplinkRing: THREE.Mesh;
  uplinkBeam: THREE.Mesh;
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

  // 1) Connected tactical room layout — strictly aligned to 2.0m architectural grid (even x/z, w/d multiples of 4)
  //    so walls, trims, doorways, and unified floor tiles meet flush with zero gaps or overhangs!
  const rooms: RoomRect[] = isFinalBossFloor
    ? [
        { id: 0, x: 0, z: 0, w: 12, d: 12, job: "start", discovered: true, cleared: true },
        { id: 1, x: 0, z: -18, w: 16, d: 16, job: "uplink", discovered: false, cleared: false },
        { id: 2, x: 0, z: -42, w: 24, d: 20, job: "boss", discovered: false, cleared: false },
        { id: 3, x: 0, z: -62, w: 12, d: 12, job: "lift", discovered: false, cleared: true },
      ]
    : hasMidBoss
      ? [
          { id: 0, x: 0, z: 0, w: 12, d: 12, job: "start", discovered: true, cleared: true },
          { id: 1, x: 0, z: -18, w: 16, d: 16, job: "combat", discovered: false, cleared: false },
          { id: 2, x: 20, z: -18, w: 16, d: 16, job: "uplink", discovered: false, cleared: false },
          { id: 3, x: -20, z: -18, w: 16, d: 12, job: "vault", discovered: false, cleared: false },
          { id: 4, x: 20, z: -40, w: 20, d: 20, job: "boss", discovered: false, cleared: false },
          { id: 5, x: 20, z: -60, w: 12, d: 12, job: "lift", discovered: false, cleared: true },
        ]
      : [
          { id: 0, x: 0, z: 0, w: 12, d: 12, job: "start", discovered: true, cleared: true },
          { id: 1, x: 0, z: -18, w: 16, d: 16, job: "combat", discovered: false, cleared: false },
          { id: 2, x: 20 + (rng() > 0.5 ? 2 : 0), z: -18, w: 16, d: 16, job: "uplink", discovered: false, cleared: false },
          { id: 3, x: -20, z: -18, w: 16, d: 12, job: "vault", discovered: false, cleared: false },
          { id: 4, x: 20, z: -38, w: 16, d: 16, job: "combat", discovered: false, cleared: false },
          { id: 5, x: 20, z: -56, w: 12, d: 12, job: "lift", discovered: false, cleared: true },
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

  const corridors: CorridorRect[] = [];
  const CORR_W = 4.0;
  for (const [ai, bi] of connections) {
    const a = rooms[ai];
    const b = rooms[bi];
    if (Math.abs(a.x - b.x) < 4.0) {
      const cx = Math.round(((a.x + b.x) * 0.5) / 2) * 2;
      const minZ = Math.min(a.z, b.z);
      const maxZ = Math.max(a.z, b.z);
      corridors.push({ x: cx, z: (minZ + maxZ) * 0.5, w: CORR_W, d: maxZ - minZ });
    } else {
      const minX = Math.min(a.x, b.x);
      const maxX = Math.max(a.x, b.x);
      corridors.push({ x: (minX + maxX) * 0.5, z: a.z, w: maxX - minX, d: CORR_W });
    }
  }

  // 2) Full-PBR lit, shadow-receiving seamless 2x2 super-tile textures
  const texBundle = assets.getZoneTextures(zone.id);
  const accentColor = new THREE.Color(zone.accentHex);

  const wallMat = createLitBlendedPbrMaterial(texBundle.wallA, texBundle.wallB, {
    repeatX: 0.5,
    repeatY: 0.55,
    roughness: 0.84,
    metalness: 0.22,
    brightnessLift: 1.24,
    tintHex: "#dde8f5",
    bumpScale: 0.025,
  });
  applyWallCutawayShader(wallMat);

  // Sleek dark brushed-metal wall top cap (also fades transparently when player is behind wall edge!)
  const wallCapMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(zone.fogHex).lerp(new THREE.Color("#1d2638"), 0.58),
    roughness: 0.42,
    metalness: 0.62,
  });
  applyWallCutawayShader(wallCapMat);

  // Translucent cyber-glass material for south foreground wall edges (never obscures character or bullets!)
  const southGlassMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(zone.ambientHex).lerp(accentColor, 0.32),
    emissive: accentColor,
    emissiveIntensity: 0.16,
    roughness: 0.18,
    metalness: 0.25,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });

  // Glowing neon accent trim along inner wall rims (feeds subtle UnrealBloom!)
  const neonTrimMat = new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.55,
    roughness: 0.22,
    metalness: 0.1,
  });

  const allWalkRects: { x: number; z: number; w: number; d: number }[] = [...rooms, ...corridors];
  const baseFloorMat = createLitBlendedPbrMaterial(texBundle.floorA, texBundle.floorB, {
    repeatX: 1,
    repeatY: 1,
    roughness: 0.88,
    metalness: 0.16,
    brightnessLift: 1.24,
    tintHex: "#e6eef8",
    bumpScale: 0.02,
  });

  // 3) Grid-based walkable mask -> ONE unified non-overlapping floor mesh with continuous world-space UVs!
  //    Eliminates 100% of room/corridor Z-fighting and UV seam artifacts in a single draw call!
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

  // Emit exactly ONE quad per unique walkable cell with strict continuous world-space UV (8.0m = 1 2x2 super-tile)
  const floorPositions: number[] = [];
  const floorNormals: number[] = [];
  const floorUvs: number[] = [];
  const floorIndices: number[] = [];
  const UV_WORLD_SPAN = 8.0;

  let quadIdx = 0;
  for (let gz = minGZ; gz <= maxGZ; gz++) {
    for (let gx = minGX; gx <= maxGX; gx++) {
      if (!isWalkableCell(gx, gz)) continue;
      const x0 = gx * CELL;
      const x1 = (gx + 1) * CELL;
      const z0 = gz * CELL;
      const z1 = (gz + 1) * CELL;

      // CCW winding facing +Y up
      floorPositions.push(
        x0, 0, z0,
        x0, 0, z1,
        x1, 0, z1,
        x1, 0, z0
      );
      floorNormals.push(
        0, 1, 0,
        0, 1, 0,
        0, 1, 0,
        0, 1, 0
      );
      floorUvs.push(
        x0 / UV_WORLD_SPAN, -z0 / UV_WORLD_SPAN,
        x0 / UV_WORLD_SPAN, -z1 / UV_WORLD_SPAN,
        x1 / UV_WORLD_SPAN, -z1 / UV_WORLD_SPAN,
        x1 / UV_WORLD_SPAN, -z0 / UV_WORLD_SPAN
      );
      const v0 = quadIdx * 4;
      floorIndices.push(v0, v0 + 1, v0 + 2, v0, v0 + 2, v0 + 3);
      quadIdx++;
    }
  }

  const unifiedFloorGeo = new THREE.BufferGeometry();
  unifiedFloorGeo.setAttribute("position", new THREE.Float32BufferAttribute(floorPositions, 3));
  unifiedFloorGeo.setAttribute("normal", new THREE.Float32BufferAttribute(floorNormals, 3));
  unifiedFloorGeo.setAttribute("uv", new THREE.Float32BufferAttribute(floorUvs, 2));
  unifiedFloorGeo.setIndex(floorIndices);
  const unifiedFloorMesh = new THREE.Mesh(unifiedFloorGeo, baseFloorMat);
  unifiedFloorMesh.receiveShadow = true;
  group.add(unifiedFloorMesh);

  // Subtle floor holographic guide frame lines in each room (strictly non-overlapping at y = 0.014)
  const guideLineMat = new THREE.MeshBasicMaterial({
    color: accentColor,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  for (const r of rooms) {
    const fw = r.w - 2.4;
    const fd = r.d - 2.4;
    const thickness = 0.075;
    const topBar = new THREE.Mesh(new THREE.PlaneGeometry(fw, thickness), guideLineMat);
    topBar.rotation.x = -Math.PI / 2;
    topBar.position.set(r.x, 0.014, r.z - fd * 0.5);
    group.add(topBar);
    const botBar = topBar.clone();
    botBar.position.set(r.x, 0.014, r.z + fd * 0.5);
    group.add(botBar);
    const leftBar = new THREE.Mesh(new THREE.PlaneGeometry(thickness, fd), guideLineMat);
    leftBar.rotation.x = -Math.PI / 2;
    leftBar.position.set(r.x - fw * 0.5, 0.014, r.z);
    group.add(leftBar);
    const rightBar = leftBar.clone();
    rightBar.position.set(r.x + fw * 0.5, 0.014, r.z);
    group.add(rightBar);
  }

  const WALL_H = 2.65;
  const SOUTH_WALL_H = 0.56; // Sleek low translucent cyber-glass curb on foreground south edges (never crosses waist!)
  const walls: WallBox[] = [];
  const wallGeo = new THREE.BoxGeometry(CELL, WALL_H, CELL);
  const capGeo = new THREE.BoxGeometry(CELL + 0.04, 0.14, CELL + 0.04);
  const southWallGeo = new THREE.BoxGeometry(CELL, SOUTH_WALL_H, CELL * 0.38);
  const trimXGeo = new THREE.BoxGeometry(CELL, 0.075, 0.075);
  const trimZGeo = new THREE.BoxGeometry(0.075, 0.075, CELL);

  const wallCoords: [number, number][] = [];
  const southWallCoords: [number, number][] = [];
  const trimXCoords: [number, number, number][] = []; // [x, y, z]
  const trimZCoords: [number, number, number][] = [];

  for (let gz = minGZ; gz <= maxGZ; gz++) {
    for (let gx = minGX; gx <= maxGX; gx++) {
      if (isWalkableCell(gx, gz)) continue;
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

      // Pure foreground south wall (walkable north, void south, not a side flank wall):
      // render as sleek low translucent cyber-glass curb so bottom wall edges NEVER block characters or bullets!
      const walkNorth = isWalkableCell(gx, gz - 1);
      const walkSouth = isWalkableCell(gx, gz + 1);
      const walkEast = isWalkableCell(gx + 1, gz);
      const walkWest = isWalkableCell(gx - 1, gz);
      const isPureSouthForeground = walkNorth && !walkSouth && !walkEast && !walkWest;

      if (isPureSouthForeground) {
        southWallCoords.push([wx, wz - CELL * 0.31]);
        trimXCoords.push([wx, SOUTH_WALL_H + 0.015, wz - CELL * 0.5 - 0.02]);
      } else {
        wallCoords.push([wx, wz]);
        if (walkSouth) trimXCoords.push([wx, WALL_H - 0.02, wz + CELL * 0.5 + 0.02]);
        if (walkNorth) trimXCoords.push([wx, WALL_H - 0.02, wz - CELL * 0.5 - 0.02]);
        if (walkEast) trimZCoords.push([wx + CELL * 0.5 + 0.02, WALL_H - 0.02, wz]);
        if (walkWest) trimZCoords.push([wx - CELL * 0.5 - 0.02, WALL_H - 0.02, wz]);
      }

      walls.push({
        minX: wx - CELL * 0.5,
        maxX: wx + CELL * 0.5,
        minZ: wz - CELL * 0.5,
        maxZ: wz + CELL * 0.5,
      });
    }
  }

  // Batch all tall walls, caps, translucent south glass walls & neon trims into InstancedMeshes!
  const dummy = new THREE.Object3D();
  if (wallCoords.length > 0) {
    const wallInst = new THREE.InstancedMesh(wallGeo, wallMat, wallCoords.length);
    wallInst.receiveShadow = true;
    const capInst = new THREE.InstancedMesh(capGeo, wallCapMat, wallCoords.length);
    for (let i = 0; i < wallCoords.length; i++) {
      const [wx, wz] = wallCoords[i];
      dummy.position.set(wx, WALL_H * 0.5, wz);
      dummy.updateMatrix();
      wallInst.setMatrixAt(i, dummy.matrix);
      dummy.position.set(wx, WALL_H + 0.06, wz);
      dummy.updateMatrix();
      capInst.setMatrixAt(i, dummy.matrix);
    }
    wallInst.instanceMatrix.needsUpdate = true;
    capInst.instanceMatrix.needsUpdate = true;
    group.add(wallInst, capInst);
  }
  if (southWallCoords.length > 0) {
    const southInst = new THREE.InstancedMesh(southWallGeo, southGlassMat, southWallCoords.length);
    southInst.renderOrder = 2;
    for (let i = 0; i < southWallCoords.length; i++) {
      const [wx, wz] = southWallCoords[i];
      dummy.position.set(wx, SOUTH_WALL_H * 0.5, wz);
      dummy.updateMatrix();
      southInst.setMatrixAt(i, dummy.matrix);
    }
    southInst.instanceMatrix.needsUpdate = true;
    group.add(southInst);
  }
  if (trimXCoords.length > 0) {
    const trimXInst = new THREE.InstancedMesh(trimXGeo, neonTrimMat, trimXCoords.length);
    for (let i = 0; i < trimXCoords.length; i++) {
      dummy.position.set(trimXCoords[i][0], trimXCoords[i][1], trimXCoords[i][2]);
      dummy.updateMatrix();
      trimXInst.setMatrixAt(i, dummy.matrix);
    }
    trimXInst.instanceMatrix.needsUpdate = true;
    group.add(trimXInst);
  }
  if (trimZCoords.length > 0) {
    const trimZInst = new THREE.InstancedMesh(trimZGeo, neonTrimMat, trimZCoords.length);
    for (let i = 0; i < trimZCoords.length; i++) {
      dummy.position.set(trimZCoords[i][0], trimZCoords[i][1], trimZCoords[i][2]);
      dummy.updateMatrix();
      trimZInst.setMatrixAt(i, dummy.matrix);
    }
    trimZInst.instanceMatrix.needsUpdate = true;
    group.add(trimZInst);
  }

  // 4) Architectural glowing neon corner light-pylons on NORTH corners only (keeps south foreground wide open!)
  const pylonBodyMat = new THREE.MeshStandardMaterial({
    color: "#1e293b",
    roughness: 0.35,
    metalness: 0.72,
  });
  applyWallCutawayShader(pylonBodyMat);
  const pylonGeo = new THREE.CylinderGeometry(0.18, 0.24, 2.5, 8);
  const pylonStripGeo = new THREE.CylinderGeometry(0.20, 0.20, 1.5, 8);
  const pylonCoords: [number, number][] = [];
  for (const r of rooms) {
    const cx = r.w * 0.5 - 0.65;
    const cz = r.d * 0.5 - 0.65;
    for (const sx of [-1, 1]) {
      pylonCoords.push([r.x + sx * cx, r.z - cz]);
    }
  }
  if (pylonCoords.length > 0) {
    const pBodyInst = new THREE.InstancedMesh(pylonGeo, pylonBodyMat, pylonCoords.length);
    const pStripInst = new THREE.InstancedMesh(pylonStripGeo, neonTrimMat, pylonCoords.length);
    for (let i = 0; i < pylonCoords.length; i++) {
      const [px, pz] = pylonCoords[i];
      dummy.position.set(px, 1.25, pz);
      dummy.updateMatrix();
      pBodyInst.setMatrixAt(i, dummy.matrix);
      dummy.position.set(px, 1.45, pz);
      dummy.updateMatrix();
      pStripInst.setMatrixAt(i, dummy.matrix);
    }
    pBodyInst.instanceMatrix.needsUpdate = true;
    pStripInst.instanceMatrix.needsUpdate = true;
    group.add(pBodyInst, pStripInst);
  }

  // 5) Mount painted transparent Zone Signs cleanly on solid north wall left of doorway
  if (texBundle.sign) {
    const signMat = new THREE.MeshBasicMaterial({
      map: texBundle.sign,
      transparent: true,
      alphaTest: 0.1,
      side: THREE.DoubleSide,
    });
    const signGeo = new THREE.PlaneGeometry(2.5, 1.25);
    for (const r of rooms) {
      if (r.job === "start" || r.job === "uplink" || r.job === "boss" || r.job === "lift") {
        const sMesh = new THREE.Mesh(signGeo, signMat);
        sMesh.position.set(r.x - r.w * 0.34, 1.45, r.z - r.d * 0.5 + 0.14);
        group.add(sMesh);
      }
    }
  }

  // 6) Populate refined 3D Combat Cover Props, Fuel Barrels, Uplink & Lift
  const props: PropInstance[] = [];
  const crateDef = PROPS.get("prop_crate_military")!;
  const uplinkDef = PROPS.get("prop_uplink_terminal")!;
  const barrelDef = PROPS.get("prop_hazard_barrel")!;
  const vatDef = PROPS.get("prop_hydro_vat")!;

  const spawnProp = (def: PropDef, x: number, z: number, yaw = 0) => {
    const meshRoot = assets.spawnPropModel(def.assetId, 1.0);
    meshRoot.position.set(x, 0, z);
    meshRoot.rotation.y = yaw;
    group.add(meshRoot);
    props.push({
      id: `${def.id}_${props.length}`,
      def,
      x,
      z,
      hp: def.hp,
      alive: true,
      mesh: meshRoot,
    });
  };

  let uplinkPos = new THREE.Vector3(0, 0, -18);
  let liftPos = new THREE.Vector3(0, 0, -55);

  for (const r of rooms) {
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

  // Holographic Uplink Capture Ring + Tall Vertical Sky-Blue Beacon Pillar
  const uplinkRadius = uplinkDef.uplinkRadiusM;
  const uplinkRingGeo = new THREE.RingGeometry(uplinkRadius - 0.16, uplinkRadius, 56);
  uplinkRingGeo.rotateX(-Math.PI / 2);
  const uplinkRingMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.85,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const uplinkRing = new THREE.Mesh(uplinkRingGeo, uplinkRingMat);
  uplinkRing.position.set(uplinkPos.x, 0.04, uplinkPos.z);
  group.add(uplinkRing);

  const uplinkBeamMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const uplinkBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(uplinkRadius * 0.24, uplinkRadius * 0.42, 4.4, 24, 1, true),
    uplinkBeamMat
  );
  uplinkBeam.position.set(uplinkPos.x, 2.2, uplinkPos.z);
  group.add(uplinkBeam);

  // Lift Extraction Pad Ring + Vertical Elevator Holographic Pillar + Floating Sign
  const liftRingGeo = new THREE.RingGeometry(1.72, 2.08, 40);
  liftRingGeo.rotateX(-Math.PI / 2);
  const liftRingMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const liftRing = new THREE.Mesh(liftRingGeo, liftRingMat);
  liftRing.position.set(liftPos.x, 0.05, liftPos.z);
  group.add(liftRing);

  const liftBeamMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.16,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const liftBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(1.65, 1.95, 4.6, 28, 1, true),
    liftBeamMat
  );
  liftBeam.position.set(liftPos.x, 2.3, liftPos.z);
  group.add(liftBeam);

  const makeFloatingLabel = (text: string, sub: string, accent: string, pos: THREE.Vector3) => {
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = 112;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "rgba(10, 16, 28, 0.78)";
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(8, 8, 368, 96, 18);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f8fafc";
    ctx.font = "bold 34px 'PingFang SC','Microsoft YaHei',sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(text, 192, 52);
    ctx.fillStyle = accent;
    ctx.font = "600 22px 'PingFang SC','Microsoft YaHei',sans-serif";
    ctx.fillText(sub, 192, 86);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
    );
    sp.scale.set(2.9, 0.85, 1);
    sp.position.set(pos.x, 2.9, pos.z);
    group.add(sp);
  };

  makeFloatingLabel("中继终端", "站入蓝圈同步至 100%", "#38bdf8", uplinkPos);
  makeFloatingLabel(
    zone.floorIndex < 4 ? `前往 B${zone.floorIndex + 1} 层电梯` : "最终撤离电梯",
    "同步完成后踏入绿圈",
    "#34d399",
    liftPos
  );

  const resolveCircle = (pos: THREE.Vector3, radius: number): boolean => {
    let hitWall = false;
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
    liftBeam,
    uplinkRing,
    uplinkBeam,
    group,
    resolveCircle,
    pointHitsWall,
  };
}
