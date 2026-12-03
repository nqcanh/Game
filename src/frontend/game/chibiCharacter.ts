import * as THREE from "three";
import type { CharacterCustomization, CircleObstacle, OutfitId } from "./types";

export interface OutfitConfig {
  id: OutfitId;
  label: string;
  bodyColor: number;
  sashColor: number;
  bald: boolean;
}

export const OUTFITS: OutfitConfig[] = [
  { id: "ao-dai-do", label: "Áo dài đỏ", bodyColor: 0xc8372d, sashColor: 0xe8b04a, bald: false },
  { id: "ao-vang-dau-troc", label: "Áo vàng đầu trọc", bodyColor: 0xe8b04a, sashColor: 0xc8372d, bald: true },
  { id: "ao-ba-ba-xanh", label: "Áo bà ba xanh lục", bodyColor: 0x2e7d4f, sashColor: 0xe8b04a, bald: false },
  { id: "ao-lam", label: "Áo lam", bodyColor: 0x4a6b82, sashColor: 0xe8b04a, bald: false },
];

export const HAIR_STYLES = [
  { id: "bun", label: "Tóc búi cao" },
  { id: "bob", label: "Tóc ngắn" },
  { id: "long", label: "Tóc dài" },
  { id: "ponytail", label: "Đuôi ngựa" },
  { id: "bald", label: "Đầu trọc" },
];

export const HAIR_COLORS = [
  { label: "Đen tuyền", hex: 0x1a1418 },
  { label: "Nâu hạt dẻ", hex: 0x4b2e20 },
  { label: "Nâu sáng", hex: 0x7a4e32 },
  { label: "Xám khói", hex: 0x6c7078 },
  { label: "Bạch kim", hex: 0xe6dfd3 },
  { label: "Đỏ rượu", hex: 0x7d232b },
  { label: "Xanh than", hex: 0x22304a },
  { label: "Vàng mật", hex: 0xc9933b },
];

export const SHIRT_COLORS = [
  { label: "Đỏ gạch", hex: 0xc84536 },
  { label: "Vàng đồng", hex: 0xe0a43b },
  { label: "Xanh lục", hex: 0x2e7d4f },
  { label: "Áo lam", hex: 0x4a6b82 },
  { label: "Cam FPT", hex: 0xf37021 },
  { label: "Trắng kem", hex: 0xf3ead6 },
  { label: "Hồng phấn", hex: 0xd97384 },
  { label: "Tím sen", hex: 0x7b4c82 },
  { label: "Xanh ngọc", hex: 0x2f8f83 },
  { label: "Nâu đất", hex: 0x784930 },
];

export const PANTS_COLORS = [
  { label: "Trắng kem", hex: 0xf3ead6 },
  { label: "Đen than", hex: 0x242024 },
  { label: "Nâu trầm", hex: 0x4d3228 },
  { label: "Xanh lam", hex: 0x2b4560 },
  { label: "Vàng nhạt", hex: 0xe8c97a },
  { label: "Đỏ thẫm", hex: 0x8f241c },
  { label: "Xám sáng", hex: 0x9aa0a8 },
  { label: "Xanh rêu", hex: 0x3b593f },
];

export const ACCESSORY_OPTIONS = [
  { id: "beads-sash", label: "Chuỗi + Sash" },
  { id: "beads", label: "Chuỗi hạt cam" },
  { id: "sash", label: "Dây sash vàng" },
  { id: "non-la", label: "Nón lá" },
  { id: "khan-dong", label: "Khăn đóng" },
  { id: "khan-choang", label: "Khăn choàng" },
  { id: "ngoc-boi", label: "Ngọc bội" },
  { id: "none", label: "Không phụ kiện" },
];

export const SKIN_COLORS = [
  { label: "Sáng hồng", hex: 0xfbe0cc },
  { label: "Tự nhiên", hex: 0xf5cfb3 },
  { label: "Ấm áp", hex: 0xe6b894 },
  { label: "Nâu mật", hex: 0xcf976e },
  { label: "Bánh mật", hex: 0xb57c52 },
  { label: "Trắng sứ", hex: 0xffe8d9 },
  { label: "Vàng dịu", hex: 0xf0c99e },
  { label: "Ngăm khỏe", hex: 0x9c643f },
];

export interface OutfitPreset {
  id: string;
  label: string;
  config: Omit<CharacterCustomization, "name">;
}

export const OUTFIT_PRESETS: OutfitPreset[] = [
  {
    id: "ao-dai",
    label: "Áo dài",
    config: {
      hairStyle: "bun",
      hairColor: 0x1a1418,
      shirtColor: 0xc84536,
      pantsColor: 0xf3ead6,
      accessory: "khan-dong",
      skinColor: 0xf5cfb3,
    },
  },
  {
    id: "ao-trang",
    label: "Áo tràng",
    config: {
      hairStyle: "bald",
      hairColor: 0x1a1418,
      shirtColor: 0xe0a43b,
      pantsColor: 0x4d3228,
      accessory: "beads-sash",
      skinColor: 0xf5cfb3,
    },
  },
  {
    id: "ao-ba-ba",
    label: "Áo bà ba",
    config: {
      hairStyle: "ponytail",
      hairColor: 0x1a1418,
      shirtColor: 0x2e7d4f,
      pantsColor: 0x242024,
      accessory: "non-la",
      skinColor: 0xe6b894,
    },
  },
  {
    id: "do-di-le",
    label: "Đồ đi lễ",
    config: {
      hairStyle: "bob",
      hairColor: 0x4b2e20,
      shirtColor: 0x4a6b82,
      pantsColor: 0x242024,
      accessory: "beads",
      skinColor: 0xf5cfb3,
    },
  },
  {
    id: "thuong-ngay",
    label: "Đồ thường ngày",
    config: {
      hairStyle: "long",
      hairColor: 0x4b2e20,
      shirtColor: 0xf37021,
      pantsColor: 0x2b4560,
      accessory: "khan-choang",
      skinColor: 0xfbe0cc,
    },
  },
];

export const DEFAULT_CUSTOMIZATION: CharacterCustomization = {
  name: "Minh An",
  ...OUTFIT_PRESETS[0].config,
};

function outfitIdToCustomization(name: string, outfitId: OutfitId): CharacterCustomization {
  const found = OUTFITS.find((o) => o.id === outfitId) ?? OUTFITS[0];
  return {
    name,
    hairStyle: found.bald ? "bald" : "bun",
    hairColor: 0x1a1418,
    shirtColor: found.bodyColor,
    pantsColor: found.id === "ao-vang-dau-troc" ? 0x4d3228 : 0xf3ead6,
    accessory: found.id === "ao-vang-dau-troc" ? "beads-sash" : "sash",
    skinColor: 0xf5cfb3,
  };
}

export class ChibiCharacter {
  public readonly group = new THREE.Group();
  private readonly rig = new THREE.Group();
  private readonly hairGroup = new THREE.Group();
  private readonly accessoryGroup = new THREE.Group();

  private shirtMat!: THREE.MeshStandardMaterial;
  private pantsMat!: THREE.MeshStandardMaterial;
  private skinMat!: THREE.MeshStandardMaterial;
  private hairMat!: THREE.MeshStandardMaterial;

  private leftArm!: THREE.Mesh;
  private rightArm!: THREE.Mesh;
  private nameSprite: THREE.Sprite | null = null;
  private subtitle: string;
  private currentName: string;
  private currentMode: "full" | "short" | "hidden" = "full";
  private walkPhase = 0;

  constructor(config: CharacterCustomization, subtitle?: string);
  constructor(initialName: string, initialOutfit: OutfitId, subtitle?: string);
  constructor(
    configOrName: CharacterCustomization | string,
    outfitOrSubtitle?: OutfitId | string,
    maybeSubtitle?: string,
  ) {
    let initialConfig: CharacterCustomization;
    if (typeof configOrName === "string") {
      const outfit = (outfitOrSubtitle as OutfitId) ?? "ao-dai-do";
      initialConfig = outfitIdToCustomization(configOrName, outfit);
      this.subtitle = maybeSubtitle ?? "Khách hành hương";
    } else {
      initialConfig = configOrName;
      this.subtitle = (typeof outfitOrSubtitle === "string" ? outfitOrSubtitle : undefined) ?? "Khách hành hương";
    }

    this.currentName = initialConfig.name;
    this.group.add(this.rig);
    this.buildGeometry();
    this.applyCustomization(initialConfig);
  }

  private buildGeometry(): void {
    this.skinMat = new THREE.MeshStandardMaterial({ color: 0xf5cfb3, roughness: 0.65 });
    this.shirtMat = new THREE.MeshStandardMaterial({ color: 0xc84536, roughness: 0.6 });
    this.pantsMat = new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.68 });
    this.hairMat = new THREE.MeshStandardMaterial({ color: 0x1a1418, roughness: 0.72 });

    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1a0c09 });
    const blushMat = new THREE.MeshBasicMaterial({ color: 0xf28482 });

    const lowerPts: THREE.Vector2[] = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(0.45, 0.02),
      new THREE.Vector2(0.41, 0.25),
      new THREE.Vector2(0.35, 0.45),
      new THREE.Vector2(0.01, 0.46),
    ];
    const lowerMesh = new THREE.Mesh(new THREE.LatheGeometry(lowerPts, 20), this.pantsMat);
    lowerMesh.castShadow = true;
    this.rig.add(lowerMesh);

    const upperPts: THREE.Vector2[] = [
      new THREE.Vector2(0.01, 0.42),
      new THREE.Vector2(0.37, 0.43),
      new THREE.Vector2(0.31, 0.68),
      new THREE.Vector2(0.23, 0.9),
      new THREE.Vector2(0.18, 0.97),
      new THREE.Vector2(0.01, 0.99),
    ];
    const upperMesh = new THREE.Mesh(new THREE.LatheGeometry(upperPts, 20), this.shirtMat);
    upperMesh.castShadow = true;
    this.rig.add(upperMesh);

    const armGeo = new THREE.CapsuleGeometry(0.075, 0.22, 6, 10);
    this.leftArm = new THREE.Mesh(armGeo, this.shirtMat);
    this.leftArm.position.set(-0.34, 0.72, 0);
    this.leftArm.rotation.z = 0.35;
    this.rig.add(this.leftArm);

    this.rightArm = new THREE.Mesh(armGeo, this.shirtMat);
    this.rightArm.position.set(0.34, 0.72, 0);
    this.rightArm.rotation.z = -0.35;
    this.rig.add(this.rightArm);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 24, 20), this.skinMat);
    head.scale.set(1.05, 0.92, 0.96);
    head.position.set(0, 1.38, 0);
    head.castShadow = true;
    this.rig.add(head);

    [-0.14, 0.14].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), eyeMat);
      eye.position.set(ex, 1.38, 0.37);
      this.rig.add(eye);
    });
    [-0.22, 0.22].forEach((cx) => {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), blushMat);
      cheek.scale.set(1.2, 0.7, 0.4);
      cheek.position.set(cx, 1.3, 0.34);
      this.rig.add(cheek);
    });

    this.rig.add(this.hairGroup);
    this.rig.add(this.accessoryGroup);
  }

  private rebuildHair(style: string): void {
    this.hairGroup.clear();
    if (style === "bald") return;

    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.435, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.58),
      this.hairMat,
    );
    hairCap.scale.set(1.05, 0.92, 0.96);
    hairCap.position.set(0, 1.4, -0.02);
    this.hairGroup.add(hairCap);

    if (style === "bun") {
      const bun = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), this.hairMat);
      bun.position.set(0, 1.84, -0.08);
      this.hairGroup.add(bun);
    } else if (style === "bob") {
      const side = new THREE.Mesh(
        new THREE.CylinderGeometry(0.44, 0.46, 0.32, 18, 1, true, Math.PI * 0.25, Math.PI * 1.5),
        this.hairMat,
      );
      side.position.set(0, 1.28, -0.04);
      this.hairGroup.add(side);
    } else if (style === "long") {
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.72, 0.2), this.hairMat);
      back.position.set(0, 1.1, -0.32);
      this.hairGroup.add(back);
    } else if (style === "ponytail") {
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.48, 12), this.hairMat);
      tail.position.set(0, 1.32, -0.45);
      tail.rotation.x = 0.4;
      this.hairGroup.add(tail);
    }
  }

  private rebuildAccessory(accId: string): void {
    this.accessoryGroup.clear();
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.35, metalness: 0.4 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xeb6b23, roughness: 0.45 });

    if (accId === "beads" || accId === "beads-sash") {
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), orangeMat);
        bead.position.set(Math.cos(a) * 0.21, 0.96, Math.sin(a) * 0.21);
        this.accessoryGroup.add(bead);
      }
    }

    if (accId === "sash" || accId === "beads-sash") {
      const sash = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.042, 8, 24), goldMat);
      sash.position.set(0, 0.62, 0);
      sash.rotation.set(0.35, 0, 0.68);
      this.accessoryGroup.add(sash);
    }

    if (accId === "non-la") {
      const non = new THREE.Mesh(
        new THREE.ConeGeometry(0.62, 0.28, 20),
        new THREE.MeshStandardMaterial({ color: 0xe8d090, roughness: 0.7, side: THREE.DoubleSide }),
      );
      non.position.set(0, 1.85, 0);
      this.accessoryGroup.add(non);
    } else if (accId === "khan-dong") {
      const khan = new THREE.Mesh(
        new THREE.TorusGeometry(0.41, 0.065, 10, 24),
        new THREE.MeshStandardMaterial({ color: 0x9e241b, roughness: 0.5 }),
      );
      khan.rotation.x = Math.PI / 2 - 0.15;
      khan.position.set(0, 1.62, -0.02);
      this.accessoryGroup.add(khan);
    } else if (accId === "khan-choang") {
      const scarf = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.055, 8, 20),
        new THREE.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.65 }),
      );
      scarf.rotation.x = Math.PI / 2;
      scarf.position.set(0, 0.97, 0);
      this.accessoryGroup.add(scarf);
    } else if (accId === "ngoc-boi") {
      const jade = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.07, 0.03, 12),
        new THREE.MeshStandardMaterial({ color: 0x34b386, roughness: 0.3 }),
      );
      jade.rotation.x = Math.PI / 2;
      jade.position.set(0.12, 0.54, 0.33);
      this.accessoryGroup.add(jade);
    }
  }

  public applyCustomization(cfg: CharacterCustomization): void {
    this.skinMat.color.setHex(cfg.skinColor);
    this.shirtMat.color.setHex(cfg.shirtColor);
    this.pantsMat.color.setHex(cfg.pantsColor);
    this.hairMat.color.setHex(cfg.hairColor);
    this.rebuildHair(cfg.hairStyle);
    this.rebuildAccessory(cfg.accessory);
    this.setName(cfg.name);
  }

  public setOutfit(outfitId: OutfitId): void {
    this.applyCustomization(outfitIdToCustomization(this.currentName, outfitId));
  }

  public setName(name: string): void {
    this.currentName = name.trim().slice(0, 16) || "Hành hương";
    this.renderNameSprite();
  }

  public setLabelMode(mode: "full" | "short" | "hidden"): void {
    if (this.currentMode === mode) return;
    this.currentMode = mode;
    this.renderNameSprite();
  }

  private renderNameSprite(): void {
    if (this.nameSprite) {
      this.group.remove(this.nameSprite);
      this.nameSprite.material.map?.dispose();
      this.nameSprite.material.dispose();
      this.nameSprite = null;
    }
    if (this.currentMode === "hidden") return;

    const isShort = this.currentMode === "short";
    const c = document.createElement("canvas");
    c.width = 420;
    c.height = isShort ? 76 : 124;
    const ctx = c.getContext("2d")!;

    ctx.fillStyle = "rgba(26, 12, 9, 0.78)";
    ctx.strokeStyle = "#e8b04a";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(18, 10, c.width - 36, c.height - 20, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#f3ead6";
    ctx.font = 'bold 30px "Times New Roman", Times, serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(this.currentName, 210, isShort ? 38 : 44, 360);

    if (!isShort) {
      ctx.fillStyle = "#e8b04a";
      ctx.font = '21px "Times New Roman", Times, serif';
      ctx.fillText(this.subtitle, 210, 84, 360);
    }

    const tex = new THREE.CanvasTexture(c);
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    this.nameSprite = new THREE.Sprite(mat);
    this.nameSprite.scale.set(1.55, isShort ? 0.28 : 0.46, 1);
    this.nameSprite.position.set(0, 2.28, 0);
    this.group.add(this.nameSprite);
  }

  public moveWithCollision(
    dx: number,
    dz: number,
    dt: number,
    obstacles: CircleObstacle[],
    bounds: { minX: number; maxX: number; minZ: number; maxZ: number },
    reducedMotion: boolean,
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
    const speed = 4.6 * dt;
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

    const targetAngle = Math.atan2(nx, nz);
    let diff = targetAngle - this.rig.rotation.y;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    this.rig.rotation.y += diff * (reducedMotion ? 1 : Math.min(1, dt * 12));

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
