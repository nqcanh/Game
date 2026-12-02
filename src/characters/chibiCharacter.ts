import * as THREE from 'three';
import type { CircleObstacle, OutfitId } from '../utils/types';

export interface OutfitConfig {
  id: OutfitId;
  label: string;
  bodyColor: number;
  sashColor: number;
  bald: boolean;
}

export const OUTFITS: OutfitConfig[] = [
  { id: 'ao-dai-do', label: 'Áo dài đỏ', bodyColor: 0xc8372d, sashColor: 0xe8b04a, bald: false },
  { id: 'ao-vang-dau-troc', label: 'Áo vàng đầu trọc', bodyColor: 0xe8b04a, sashColor: 0xc8372d, bald: true },
  { id: 'ao-ba-ba-xanh', label: 'Áo bà ba xanh lục', bodyColor: 0x2e7d4f, sashColor: 0xe8b04a, bald: false },
  { id: 'ao-lam', label: 'Áo lam', bodyColor: 0x4a6b82, sashColor: 0xe8b04a, bald: false }
];

export class ChibiCharacter {
  public readonly group = new THREE.Group();
  private readonly rig = new THREE.Group();
  private readonly hairGroup = new THREE.Group();
  private bodyMesh!: THREE.Mesh;
  private sashMesh!: THREE.Mesh;
  private nameSprite: THREE.Sprite | null = null;
  private leftArm!: THREE.Mesh;
  private rightArm!: THREE.Mesh;
  private walkPhase = 0;

  private subtitle = 'Khách hành hương';

  constructor(initialName: string, initialOutfit: OutfitId, subtitle = 'Khách hành hương') {
    this.subtitle = subtitle;
    this.group.add(this.rig);
    this.buildGeometry();
    this.setOutfit(initialOutfit);
    this.setName(initialName);
  }

  private buildGeometry(): void {
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xf7d3b5, roughness: 0.65 });
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xc8372d, roughness: 0.6 });
    const sashMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.4 });
    const beadMat = new THREE.MeshStandardMaterial({ color: 0xeb6b23, roughness: 0.45 });
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x1a1216, roughness: 0.7 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a0c09 });
    const blushMat = new THREE.MeshBasicMaterial({ color: 0xf28482 });

    // Bell-shaped body via LatheGeometry
    const points: THREE.Vector2[] = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(0.46, 0.02),
      new THREE.Vector2(0.42, 0.25),
      new THREE.Vector2(0.33, 0.58),
      new THREE.Vector2(0.24, 0.88),
      new THREE.Vector2(0.18, 0.96),
      new THREE.Vector2(0.01, 0.98)
    ];
    this.bodyMesh = new THREE.Mesh(new THREE.LatheGeometry(points, 20), bodyMat);
    this.bodyMesh.castShadow = true;
    this.rig.add(this.bodyMesh);

    // Diagonal yellow sash
    this.sashMesh = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.045, 8, 24), sashMat);
    this.sashMesh.position.set(0, 0.62, 0);
    this.sashMesh.rotation.set(0.35, 0, 0.68);
    this.rig.add(this.sashMesh);

    // Orange bead necklace around neck
    const beadCount = 12;
    for (let i = 0; i < beadCount; i++) {
      const a = (i / beadCount) * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), beadMat);
      bead.position.set(Math.cos(a) * 0.21, 0.96, Math.sin(a) * 0.21);
      this.rig.add(bead);
    }

    // Chibi stubby arms
    const armGeo = new THREE.CapsuleGeometry(0.08, 0.22, 6, 10);
    this.leftArm = new THREE.Mesh(armGeo, bodyMat);
    this.leftArm.position.set(-0.34, 0.72, 0);
    this.leftArm.rotation.z = 0.35;
    this.rig.add(this.leftArm);

    this.rightArm = new THREE.Mesh(armGeo, bodyMat);
    this.rightArm.position.set(0.34, 0.72, 0);
    this.rightArm.rotation.z = -0.35;
    this.rig.add(this.rightArm);

    // Big slightly flattened round Chibi head
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 20), skinMat);
    head.scale.set(1.05, 0.92, 0.96);
    head.position.set(0, 1.38, 0);
    head.castShadow = true;
    this.rig.add(head);

    // Small dot eyes
    [-0.14, 0.14].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), eyeMat);
      eye.position.set(ex, 1.38, 0.37);
      this.rig.add(eye);
    });

    // Rosy cheeks
    [-0.22, 0.22].forEach((cx) => {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), blushMat);
      cheek.scale.set(1.2, 0.7, 0.4);
      cheek.position.set(cx, 1.3, 0.34);
      this.rig.add(cheek);
    });

    // Black hair + top bun (can be hidden for bald outfit)
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.435, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58),
      hairMat
    );
    hairCap.scale.set(1.05, 0.92, 0.96);
    hairCap.position.set(0, 1.4, -0.02);
    this.hairGroup.add(hairCap);

    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), hairMat);
    bun.position.set(0, 1.84, -0.08);
    this.hairGroup.add(bun);

    this.rig.add(this.hairGroup);
  }

  public setOutfit(outfitId: OutfitId): void {
    const cfg = OUTFITS.find((o) => o.id === outfitId) ?? OUTFITS[0];
    (this.bodyMesh.material as THREE.MeshStandardMaterial).color.setHex(cfg.bodyColor);
    (this.leftArm.material as THREE.MeshStandardMaterial).color.setHex(cfg.bodyColor);
    (this.sashMesh.material as THREE.MeshStandardMaterial).color.setHex(cfg.sashColor);
    this.hairGroup.visible = !cfg.bald;
  }

  public setName(name: string): void {
    if (this.nameSprite) {
      this.group.remove(this.nameSprite);
      this.nameSprite.material.map?.dispose();
      this.nameSprite.material.dispose();
    }

    const cleanName = name.trim().slice(0, 16) || 'Hành hương';
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 156;
    const ctx = c.getContext('2d')!;

    ctx.fillStyle = 'rgba(26, 12, 9, 0.85)';
    ctx.strokeStyle = '#e8b04a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.roundRect(24, 14, 464, 128, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#f3ead6';
    ctx.font = 'bold 38px "Times New Roman", Times, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(cleanName, 256, 58, 420);

    ctx.fillStyle = '#e8b04a';
    ctx.font = '25px "Times New Roman", Times, serif';
    ctx.fillText(this.subtitle, 256, 108, 420);

    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    this.nameSprite = new THREE.Sprite(mat);
    this.nameSprite.scale.set(2.2, 0.68, 1);
    this.nameSprite.position.set(0, 2.38, 0);
    this.group.add(this.nameSprite);
  }

  public moveWithCollision(
    dx: number,
    dz: number,
    dt: number,
    obstacles: CircleObstacle[],
    bounds: { minX: number; maxX: number; minZ: number; maxZ: number },
    reducedMotion: boolean
  ): boolean {
    const len = Math.hypot(dx, dz);
    if (len < 0.05) {
      this.rig.position.y = THREE.MathUtils.lerp(this.rig.position.y, 0, 0.2);
      this.leftArm.rotation.x = 0;
      this.rightArm.rotation.x = 0;
      return false;
    }

    const nx = dx / Math.max(1, len);
    const nz = dz / Math.max(1, len);
    const speed = 4.2 * dt;
    const playerRadius = 0.5;

    const tryPos = (px: number, pz: number): boolean => {
      if (px < bounds.minX || px > bounds.maxX || pz < bounds.minZ || pz > bounds.maxZ) return false;
      for (const ob of obstacles) {
        if (Math.hypot(px - ob.x, pz - ob.z) < playerRadius + ob.radius) return false;
      }
      return true;
    };

    const nextX = this.group.position.x + nx * speed;
    if (tryPos(nextX, this.group.position.z)) {
      this.group.position.x = nextX;
    }
    const nextZ = this.group.position.z + nz * speed;
    if (tryPos(this.group.position.x, nextZ)) {
      this.group.position.z = nextZ;
    }

    // Smooth rotation toward movement direction
    const targetAngle = Math.atan2(nx, nz);
    let diff = targetAngle - this.rig.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.rig.rotation.y += diff * (reducedMotion ? 1 : Math.min(1, dt * 12));

    // Gentle chibi bounce while walking
    if (!reducedMotion) {
      this.walkPhase += dt * 11;
      this.rig.position.y = Math.abs(Math.sin(this.walkPhase)) * 0.09;
      this.leftArm.rotation.x = Math.sin(this.walkPhase) * 0.45;
      this.rightArm.rotation.x = -Math.sin(this.walkPhase) * 0.45;
    }
    return true;
  }

  public faceTowards(tx: number, tz: number): void {
    const dx = tx - this.group.position.x;
    const dz = tz - this.group.position.z;
    this.rig.rotation.y = Math.atan2(dx, dz);
  }
}
