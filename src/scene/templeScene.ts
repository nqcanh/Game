import * as THREE from 'three';
import { buildTempleRoof } from './roofBuilder';
import type { CircleObstacle } from '../utils/types';

export interface TempleSceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  obstacles: CircleObstacle[];
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  update(elapsed: number, cameraPos: THREE.Vector3, playerPos: THREE.Vector3, reducedMotion: boolean): void;
  resize(): void;
}

function createWarmStoneFloorTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  // Sàn gạch bóng tối màu ấm như giao diện cũ
  ctx.fillStyle = '#241311';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#3c201b';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(11, 11);
  return tex;
}

function createGlowSpriteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, 'rgba(255, 232, 160, 0.95)');
  grad.addColorStop(0.4, 'rgba(240, 165, 70, 0.45)');
  grad.addColorStop(1, 'rgba(200, 70, 50, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function createFloatingSignSprite(title: string, subtitle?: string): THREE.Sprite {
  const c = document.createElement('canvas');
  c.width = 480;
  c.height = subtitle ? 144 : 108;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = 'rgba(34, 16, 11, 0.85)';
  ctx.strokeStyle = '#e8b04a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(14, 12, c.width - 28, c.height - 24, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f3ead6';
  ctx.font = 'bold 36px "Times New Roman", Times, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, 240, subtitle ? 52 : c.height / 2, 410);

  if (subtitle) {
    ctx.fillStyle = '#e8b04a';
    ctx.font = 'bold 23px "Times New Roman", Times, serif';
    ctx.fillText(subtitle, 240, 98, 410);
  }

  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.2, subtitle ? 0.66 : 0.5, 1);
  return sprite;
}

export function createTempleScene(container: HTMLElement): TempleSceneContext {
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2; // Tông ấm sâu như giao diện cũ

  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const interiorBg = new THREE.Color(0x1a0c09);
  const exteriorBg = new THREE.Color(0x8ec5ea);
  const interiorFog = new THREE.Color(0x28110c);
  const exteriorFog = new THREE.Color(0xd8c3aa);

  scene.background = interiorBg.clone();
  const fog = new THREE.FogExp2(0x28110c, 0.016);
  scene.fog = fog;

  const camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 140);
  camera.position.set(0, 3.6, 11.5);

  const obstacles: CircleObstacle[] = [];
  // Biên di chuyển mở rộng: bao gồm Chùa Linh, Sân Tam Quan và Đại học FPT
  const bounds = { minX: -12.0, maxX: 38.0, minZ: -10.5, maxZ: 35.0 };

  // Ánh sáng ấm sâu bên trong + ánh sáng mặt trời cho sân ngoài
  scene.add(new THREE.AmbientLight(0x5c2b20, 0.92));
  scene.add(new THREE.HemisphereLight(0xffcf86, 0x26100c, 0.65));

  const sunLight = new THREE.DirectionalLight(0xfff0d6, 0.95);
  sunLight.position.set(16, 26, 22);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 1024;
  sunLight.shadow.mapSize.height = 1024;
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 75;
  sunLight.shadow.camera.left = -25;
  sunLight.shadow.camera.right = 40;
  sunLight.shadow.camera.top = 40;
  sunLight.shadow.camera.bottom = -20;
  scene.add(sunLight);

  // Sàn gian chùa rộng 26x24 (z: -11.5 .. 12.5)
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 24),
    new THREE.MeshStandardMaterial({
      map: createWarmStoneFloorTexture(),
      roughness: 0.24,
      metalness: 0.14
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, 0.5);
  floor.receiveShadow = true;
  scene.add(floor);

  // Thảm đỏ dẫn lên bàn thờ chính
  const carpet = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 18.5),
    new THREE.MeshStandardMaterial({ color: 0x8f1d16, roughness: 0.85 })
  );
  carpet.rotation.x = -Math.PI / 2;
  carpet.position.set(0, 0.015, 1.8);
  carpet.receiveShadow = true;
  scene.add(carpet);

  // Tường đổi sang vàng kem; chỉ giữ đỏ cho cột, cửa và khung gỗ
  const creamWallMat = new THREE.MeshStandardMaterial({ color: 0xefe2c8, roughness: 0.78 });
  const brickRedMat = new THREE.MeshStandardMaterial({ color: 0x9c241b, roughness: 0.68 });
  const woodDoorMat = new THREE.MeshStandardMaterial({ color: 0x6b2218, roughness: 0.65 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc9bfb0, roughness: 0.8 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8b04a, roughness: 0.3, metalness: 0.6 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x4a2416, roughness: 0.78 });

  const wallHeight = 6.0;
  const addWall = (x: number, z: number, w: number, d: number) => {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(w, wallHeight, d), creamWallMat);
    wall.position.set(x, wallHeight / 2, z);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);

    const trimTop = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.24, d + 0.1), brickRedMat);
    trimTop.position.set(x, wallHeight - 0.12, z);
    scene.add(trimTop);

    const trimBase = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.35, d + 0.1), stoneMat);
    trimBase.position.set(x, 0.175, z);
    scene.add(trimBase);
  };

  // Tường bao gian chùa (mở cổng trước ở x: -3.2 .. 3.2 tại z = 12.2 để đi ra ngoài)
  addWall(0, -11.5, 26, 0.5);    // Tường hậu
  addWall(-13.0, 0.5, 0.5, 24);  // Tường trái
  addWall(13.0, 0.5, 0.5, 24);   // Tường phải
  addWall(-8.1, 12.2, 9.8, 0.5); // Tường trước trái
  addWall(8.1, 12.2, 9.8, 0.5);  // Tường trước phải

  // Gắn mái chùa Việt Nam 2 tầng chồng diêm đúng kích thước 26x24 ở độ cao 6.0
  const templeRoof = buildTempleRoof(26, 24, wallHeight);
  templeRoof.position.z = 0.5;
  scene.add(templeRoof);

  // Mặt tiền hiên trước: cột tròn đỏ đế đá chống mái hiên vươn ra (z = 14.3)
  [-11.2, -7.6, -3.8, 3.8, 7.6, 11.2].forEach((px) => {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.36, 14), stoneMat);
    base.position.set(px, 0.18, 14.3);
    scene.add(base);

    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.27, wallHeight - 0.36, 14), brickRedMat);
    col.position.set(px, 0.36 + (wallHeight - 0.36) / 2, 14.3);
    col.castShadow = true;
    scene.add(col);
    obstacles.push({ x: px, z: 14.3, radius: 0.55 });
  });

  // Cửa chính gỗ nâu đỏ mở rộng hai bên + chấm đinh vàng
  [-3.25, 3.25].forEach((dx) => {
    const doorPivot = new THREE.Group();
    doorPivot.position.set(dx, 0, 12.2);
    doorPivot.rotation.y = dx < 0 ? -Math.PI * 0.62 : Math.PI * 0.62;

    const leaf = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.8, 0.14), woodDoorMat);
    leaf.position.set(dx < 0 ? 0.75 : -0.75, 1.9, 0);
    leaf.castShadow = true;
    doorPivot.add(leaf);

    // Chấm đinh vàng trên cánh cửa
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const stud = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), goldMat);
        stud.position.set((dx < 0 ? 0.3 : -0.3) + (dx < 0 ? col * 0.42 : -col * 0.42), 0.7 + row * 0.8, 0.08);
        doorPivot.add(stud);
      }
    }
    scene.add(doorPivot);
  });

  // Cửa sổ gỗ hai bên mặt tiền
  [-6.8, -10.0, 6.8, 10.0].forEach((wx) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 0.16), woodDoorMat);
    frame.position.set(wx, 2.7, 12.46);
    scene.add(frame);
    const barV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.4, 0.2), goldMat);
    barV.position.set(wx, 2.7, 12.48);
    scene.add(barV);
  });

  // Bảng hiệu gỗ "Chùa Linh" treo phía trên cửa chính
  const signCanvas = document.createElement('canvas');
  signCanvas.width = 512;
  signCanvas.height = 160;
  const sCtx = signCanvas.getContext('2d')!;
  sCtx.fillStyle = '#4a1b12';
  sCtx.fillRect(0, 0, 512, 160);
  sCtx.strokeStyle = '#e8b04a';
  sCtx.lineWidth = 10;
  sCtx.strokeRect(10, 10, 492, 140);
  sCtx.fillStyle = '#f5d07d';
  sCtx.font = 'bold 68px "Times New Roman", Times, serif';
  sCtx.textAlign = 'center';
  sCtx.textBaseline = 'middle';
  sCtx.fillText('Chùa Linh', 256, 82);

  const signboard = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 1.15, 0.14),
    new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(signCanvas) })
  );
  signboard.position.set(0, 4.75, 12.6);
  scene.add(signboard);

  // Bậc thềm đá 3 bậc trước cửa (thấp để đi bộ qua mượt) + Đôi nghê đá hai bên
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(7.2 + s * 0.6, 0.06, 0.65), stoneMat);
    step.position.set(0, 0.15 - s * 0.05, 12.8 + s * 0.62);
    step.receiveShadow = true;
    scene.add(step);
  }
  [-4.4, 4.4].forEach((lx) => {
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.45, 0.75), stoneMat);
    pedestal.position.set(lx, 0.225, 15.1);
    scene.add(pedestal);
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.55, 0.6), stoneMat);
    body.position.set(lx, 0.7, 15.1);
    scene.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 12), stoneMat);
    head.position.set(lx, 1.05, 15.25);
    scene.add(head);
    obstacles.push({ x: lx, z: 15.1, radius: 0.6 });
  });

  // Đèn lồng treo ở hiên chùa
  [-5.2, 5.2].forEach((lx) => {
    const hLan = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0xd94232, emissive: 0xff8c2b, emissiveIntensity: 0.8 })
    );
    hLan.position.set(lx, 4.9, 14.0);
    scene.add(hLan);
  });

  // Vật cản tường trước (trừ lối đi cổng chùa x ∈ [-3.1, 3.1])
  for (let wx = -12.5; wx <= -3.5; wx += 1.5) obstacles.push({ x: wx, z: 12.2, radius: 0.7 });
  for (let wx = 3.5; wx <= 12.5; wx += 1.5) obstacles.push({ x: wx, z: 12.2, radius: 0.7 });
  for (let wz = -11.0; wz <= 12.0; wz += 1.6) {
    obstacles.push({ x: -12.7, z: wz, radius: 0.65 });
    obstacles.push({ x: 12.7, z: wz, radius: 0.65 });
  }

  // Trần gỗ (y = 6.0) + xà ngang gỗ
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(26, 24), woodMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, wallHeight - 0.02, 0.5);
  scene.add(ceiling);

  for (let z = -9; z <= 11; z += 4) {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(25.6, 0.36, 0.36), woodMat);
    beam.position.set(0, wallHeight - 0.22, z);
    scene.add(beam);
  }

  // Cột sơn đỏ gạch có vòng vàng — giãn khoảng cách (±6.8) và hỗ trợ làm mờ khi che camera
  const pillarCoords: Array<[number, number]> = [
    [-6.8, -6.5], [6.8, -6.5],
    [-6.8, 0.5],  [6.8, 0.5],
    [-6.8, 7.5],  [6.8, 7.5]
  ];
  const fadeablePillars: Array<{ mesh: THREE.Mesh; x: number; z: number; mat: THREE.MeshStandardMaterial }> = [];
  const ringInst = new THREE.InstancedMesh(new THREE.TorusGeometry(0.45, 0.065, 10, 22), goldMat, pillarCoords.length * 3);
  const dummy = new THREE.Object3D();
  let ringIdx = 0;

  for (const [px, pz] of pillarCoords) {
    const pMat = new THREE.MeshStandardMaterial({ color: 0x9c241b, roughness: 0.72, transparent: true, opacity: 1 });
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, wallHeight - 0.1, 16), pMat);
    pillar.position.set(px, (wallHeight - 0.1) / 2, pz);
    pillar.castShadow = true;
    scene.add(pillar);
    fadeablePillars.push({ mesh: pillar, x: px, z: pz, mat: pMat });

    for (const ry of [0.38, 3.0, 5.5]) {
      dummy.position.set(px, ry, pz);
      dummy.rotation.set(Math.PI / 2, 0, 0);
      dummy.updateMatrix();
      ringInst.setMatrixAt(ringIdx++, dummy.matrix);
    }
    obstacles.push({ x: px, z: pz, radius: 0.68 });
  }
  scene.add(ringInst);

  // Câu đối đỏ viền vàng trên 4 cột trong
  [
    { x: -6.35, z: -6.5, rotY: Math.PI / 2 },
    { x: 6.35, z: -6.5, rotY: -Math.PI / 2 },
    { x: -6.35, z: 0.5, rotY: Math.PI / 2 },
    { x: 6.35, z: 0.5, rotY: -Math.PI / 2 }
  ].forEach((b) => {
    const banner = new THREE.Mesh(new THREE.BoxGeometry(0.46, 2.4, 0.05), brickRedMat);
    banner.position.set(b.x, 3.3, b.z);
    banner.rotation.y = b.rotY;
    scene.add(banner);

    const border = new THREE.Mesh(new THREE.BoxGeometry(0.5, 2.44, 0.02), goldMat);
    border.position.set(b.x, 3.3, b.z);
    border.rotation.y = b.rotY;
    scene.add(border);
  });

  // Đèn lồng treo nhiều độ cao (nằm gọn dưới trần 6.0)
  const glowTex = createGlowSpriteTexture();
  const lanternCoords: Array<[number, number, number]> = [
    [-3.6, 4.7, -5.0], [3.6, 4.7, -5.0],
    [-4.2, 4.4, 1.5],  [4.2, 4.4, 1.5],
    [-3.6, 4.8, 8.2],  [3.6, 4.8, 8.2],
    [0, 5.1, -1.5]
  ];
  const lanternBodyMat = new THREE.MeshStandardMaterial({
    color: 0xd94232,
    emissive: 0xff8c2b,
    emissiveIntensity: 0.9,
    roughness: 0.4
  });
  const lanternInst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.36, 14, 12), lanternBodyMat, lanternCoords.length);
  lanternCoords.forEach(([lx, ly, lz], i) => {
    dummy.position.set(lx, ly, lz);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1.25, 1);
    dummy.updateMatrix();
    lanternInst.setMatrixAt(i, dummy.matrix);

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xffc66d,
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false
      })
    );
    glow.position.set(lx, ly, lz);
    glow.scale.set(2.8, 2.8, 1);
    scene.add(glow);
  });
  scene.add(lanternInst);

  // Giới hạn 3 PointLight ấm có distance lớn để chiếu sáng đều cả gian mà không nặng máy
  [
    [0, 6.4, -2.0],
    [-5.0, 5.6, 3.0],
    [5.0, 5.6, 3.0]
  ].forEach(([lx, ly, lz]) => {
    const pt = new THREE.PointLight(0xffb85c, 5.5, 22, 1.3);
    pt.position.set(lx, ly, lz);
    scene.add(pt);
  });

  // Bụi sáng vàng nhẹ trong không khí linh thiêng
  const emberCount = 85;
  const emberGeo = new THREE.BufferGeometry();
  const emberPos = new Float32Array(emberCount * 3);
  for (let i = 0; i < emberCount; i++) {
    emberPos[i * 3] = (Math.random() - 0.5) * 22;
    emberPos[i * 3 + 1] = 0.5 + Math.random() * 6.5;
    emberPos[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  const emberPoints = new THREE.Points(
    emberGeo,
    new THREE.PointsMaterial({ color: 0xffe49e, size: 0.08, transparent: true, opacity: 0.75 })
  );
  scene.add(emberPoints);

  // Bàn thờ chính ở phía trong cùng (z = -8.6)
  const altarGroup = new THREE.Group();
  altarGroup.position.set(0, 0, -8.6);

  const backdrop = new THREE.Mesh(new THREE.BoxGeometry(6.4, 5.2, 0.22), brickRedMat);
  backdrop.position.set(0, 2.8, -1.4);
  altarGroup.add(backdrop);

  [-2.4, 2.4].forEach((ax) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 4.8, 12), goldMat);
    col.position.set(ax, 2.4, -0.8);
    altarGroup.add(col);
  });
  const altarRoof = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.2, 4), goldMat);
  altarRoof.rotation.y = Math.PI / 4;
  altarRoof.scale.set(1.3, 1, 0.5);
  altarRoof.position.set(0, 5.1, -0.8);
  altarGroup.add(altarRoof);

  const tier1 = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.05, 1.7), brickRedMat);
  tier1.position.set(0, 0.52, 0);
  tier1.castShadow = true;
  tier1.receiveShadow = true;
  altarGroup.add(tier1);

  const tier1Gold = new THREE.Mesh(new THREE.BoxGeometry(4.9, 0.12, 1.8), goldMat);
  tier1Gold.position.set(0, 1.06, 0);
  altarGroup.add(tier1Gold);

  const tier2 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.55, 0.95), brickRedMat);
  tier2.position.set(0, 1.35, -0.35);
  altarGroup.add(tier2);

  // Tượng vàng
  const statueGroup = new THREE.Group();
  statueGroup.position.set(0, 1.62, -0.45);
  const lotus = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.68, 0.24, 16), goldMat);
  lotus.position.y = 0.12;
  statueGroup.add(lotus);
  const sBody = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.98, 16), goldMat);
  sBody.position.y = 0.65;
  statueGroup.add(sBody);
  const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 16), goldMat);
  sHead.position.y = 1.28;
  statueGroup.add(sHead);
  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.46, 0.58, 24),
    new THREE.MeshBasicMaterial({ color: 0xffe484, side: THREE.DoubleSide })
  );
  halo.position.set(0, 1.24, -0.15);
  statueGroup.add(halo);
  altarGroup.add(statueGroup);

  // Hoa tím & trắng, trái cây, nến
  [-1.85, 1.85].forEach((fx) => {
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.38, 12), goldMat);
    vase.position.set(fx, 1.26, 0.22);
    altarGroup.add(vase);
    [0x9b59b6, 0xf3ead6, 0x8e44ad].forEach((col, i) => {
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), new THREE.MeshStandardMaterial({ color: col }));
      fl.position.set(fx + (i - 1) * 0.09, 1.54 + (i % 2) * 0.08, 0.22);
      altarGroup.add(fl);
    });
  });

  [-1.0, 1.0].forEach((px) => {
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.18, 0.08, 14), goldMat);
    plate.position.set(px, 1.15, 0.45);
    altarGroup.add(plate);
    [0xe67e22, 0xc8372d, 0x2ecc71].forEach((col, idx) => {
      const fr = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), new THREE.MeshStandardMaterial({ color: col }));
      fr.position.set(px + (idx - 1) * 0.09, 1.24, 0.45);
      altarGroup.add(fr);
    });
  });

  const candleLights: THREE.PointLight[] = [];
  [-1.35, 1.35].forEach((cx) => {
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.34, 10), brickRedMat);
    candle.position.set(cx, 1.26, 0.52);
    altarGroup.add(candle);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffd266 }));
    flame.position.set(cx, 1.46, 0.52);
    altarGroup.add(flame);
    const light = new THREE.PointLight(0xffb84d, 3.6, 12);
    light.position.set(cx, 1.65, 0.6);
    altarGroup.add(light);
    candleLights.push(light);
  });

  scene.add(altarGroup);
  obstacles.push({ x: 0, z: -8.6, radius: 2.4 });

  return {
    scene,
    camera,
    renderer,
    obstacles,
    bounds,
    update(elapsed: number, cameraPos: THREE.Vector3, playerPos: THREE.Vector3, reducedMotion: boolean) {
      // Chuyển mượt nền trời & sương mù: trong chùa ấm sâu (#1a0c09), ra ngoài sân/FPT sáng rõ
      const outsideFactor = THREE.MathUtils.clamp((playerPos.z - 11.5) / 3.0, 0, 1);
      (scene.background as THREE.Color).copy(interiorBg).lerp(exteriorBg, outsideFactor);
      fog.color.copy(interiorFog).lerp(exteriorFog, outsideFactor);
      fog.density = THREE.MathUtils.lerp(0.016, 0.004, outsideFactor);
      // Làm mờ cột nếu nằm giữa camera và nhân vật
      const camToPlayer = new THREE.Vector2(playerPos.x - cameraPos.x, playerPos.z - cameraPos.z);
      const segLenSq = camToPlayer.lengthSq();
      for (const p of fadeablePillars) {
        let occluded = false;
        if (segLenSq > 0.01) {
          const t = THREE.MathUtils.clamp(
            ((p.x - cameraPos.x) * camToPlayer.x + (p.z - cameraPos.z) * camToPlayer.y) / segLenSq,
            0,
            1
          );
          const projX = cameraPos.x + t * camToPlayer.x;
          const projZ = cameraPos.z + t * camToPlayer.y;
          if (Math.hypot(p.x - projX, p.z - projZ) < 1.35) {
            occluded = true;
          }
        }
        const targetOpacity = occluded ? 0.28 : 1.0;
        p.mat.opacity = THREE.MathUtils.lerp(p.mat.opacity, targetOpacity, 0.15);
      }

      if (!reducedMotion) {
        candleLights.forEach((cl, i) => {
          cl.intensity = 3.4 + Math.sin(elapsed * 9.5 + i * 2.1) * 0.4;
        });
        const posAttr = emberPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < emberCount; i++) {
          let y = posAttr.getY(i) + 0.008;
          if (y > 7.0) y = 0.5;
          posAttr.setY(i, y);
        }
        posAttr.needsUpdate = true;
      }
    },
    resize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }
  };
}
