/**
 * NULLSECTOR — Procedural 90s Anime Cel VFX Helpers
 *  - Cel-ink 6-point starburst muzzle flash billboard texture
 *  - THE MATRIARCH Phase-2 Twin Sweeping Plasma Lasers (telegraph + core + additive aura)
 *  - Champion Ram floor charge-lane hazard telegraph
 */

import * as THREE from "three";

let cachedMuzzleTex: THREE.CanvasTexture | null = null;

export function getMuzzleFlashTexture(): THREE.CanvasTexture {
  if (cachedMuzzleTex) return cachedMuzzleTex;
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const cx = size * 0.5;
  const cy = size * 0.5;

  // Soft outer glow
  const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, size * 0.46);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.35, "rgba(255,245,180,0.92)");
  grad.addColorStop(0.75, "rgba(255,190,60,0.38)");
  grad.addColorStop(1, "rgba(255,140,0,0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Sharp 90s anime 8-spike cel starburst with ink rim
  const spikes = 8;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? (i % 4 === 0 ? size * 0.47 : size * 0.35) : size * 0.13;
    const a = (i / (spikes * 2)) * Math.PI * 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = "#111318";
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  cachedMuzzleTex = tex;
  return tex;
}

export interface BossLaserBeamHandle {
  group: THREE.Group;
  coreMat: THREE.MeshBasicMaterial;
  auraMat: THREE.MeshBasicMaterial;
  setMode(mode: "off" | "telegraph" | "fire", pulse: number): void;
  setPose(origin: THREE.Vector3, angleRad: number, length: number): void;
  dispose(): void;
}

/** Creates a dual-layered glowing plasma beam extending along local +Z from origin. */
export function createBossLaserBeam(auraHex = 0xc084fc, telegraphHex = 0xf43f5e): BossLaserBeamHandle {
  const group = new THREE.Group();
  group.visible = false;

  // Cylinder rotated so length runs from z=0 to z=+1 (scaled by beam length along Z)
  const coreGeo = new THREE.CylinderGeometry(0.11, 0.11, 1.0, 10, 1, true);
  coreGeo.rotateX(Math.PI / 2);
  coreGeo.translate(0, 0, 0.5);

  const auraGeo = new THREE.CylinderGeometry(0.32, 0.32, 1.0, 12, 1, true);
  auraGeo.rotateX(Math.PI / 2);
  auraGeo.translate(0, 0, 0.5);

  const coreMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.96,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const auraMat = new THREE.MeshBasicMaterial({
    color: auraHex,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  const auraMesh = new THREE.Mesh(auraGeo, auraMat);
  group.add(auraMesh, coreMesh);

  return {
    group,
    coreMat,
    auraMat,
    setMode(mode, pulse) {
      if (mode === "off") {
        group.visible = false;
        return;
      }
      group.visible = true;
      if (mode === "telegraph") {
        // Thin pulsing crimson/cyan lock-on laser sightline
        coreMesh.scale.set(0.24, 0.24, 1);
        auraMesh.scale.set(0.30, 0.30, 1);
        coreMat.color.setHex(telegraphHex);
        coreMat.opacity = 0.5 + 0.45 * Math.abs(Math.sin(pulse * 18));
        auraMat.color.setHex(telegraphHex);
        auraMat.opacity = 0.22 + 0.22 * Math.abs(Math.sin(pulse * 18));
      } else {
        // Full-power Phase-2 sweeping plasma beam!
        const w = 1.0 + Math.sin(pulse * 34) * 0.18;
        coreMesh.scale.set(w, w, 1);
        auraMesh.scale.set(w * 1.18, w * 1.18, 1);
        coreMat.color.setHex(0xffffff);
        coreMat.opacity = 0.98;
        auraMat.color.setHex(auraHex);
        auraMat.opacity = 0.65;
      }
    },
    setPose(origin, angleRad, length) {
      group.position.copy(origin);
      group.rotation.set(0, angleRad, 0);
      group.scale.set(1, 1, Math.max(0.5, length));
    },
    dispose() {
      coreGeo.dispose();
      auraGeo.dispose();
      coreMat.dispose();
      auraMat.dispose();
    },
  };
}

/** Creates a glowing hazard charge-lane strip on the floor for Champion Ram's windup. */
export function createRamTelegraphStrip(): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(1.45, 11.5);
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, 0.08, 5.75);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.34,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.visible = false;
  return mesh;
}
