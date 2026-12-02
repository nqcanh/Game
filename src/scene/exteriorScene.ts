import * as THREE from 'three';
import { createFloatingSignSprite } from './templeScene';
import type { CircleObstacle } from '../utils/types';

function createFptSignTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 192;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, 768, 192);

  // 3 dải màu cam - xanh - xanh lá đặc trưng
  ctx.fillStyle = '#f37021';
  ctx.fillRect(0, 0, 256, 22);
  ctx.fillStyle = '#005aab';
  ctx.fillRect(256, 0, 256, 22);
  ctx.fillStyle = '#0db14b';
  ctx.fillRect(512, 0, 256, 22);

  ctx.fillStyle = '#f37021';
  ctx.font = 'bold 68px "Times New Roman", Times, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('FPT University', 384, 108);

  return new THREE.CanvasTexture(c);
}

export function createExteriorScene(scene: THREE.Scene, obstacles: CircleObstacle[]): void {
  // Mặt đất sân ngoài & khuôn viên rộng (z: 12.2 .. 36, x: -14 .. 38)
  const grassGround = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 30),
    new THREE.MeshStandardMaterial({ color: 0x628b48, roughness: 0.9 })
  );
  grassGround.rotation.x = -Math.PI / 2;
  grassGround.position.set(12, -0.02, 26);
  grassGround.receiveShadow = true;
  scene.add(grassGround);

  // Sân gạch trước Cổng Tam Quan (x: -9..9, z: 12.2..21)
  const brickPlaza = new THREE.Mesh(
    new THREE.PlaneGeometry(18, 9.5),
    new THREE.MeshStandardMaterial({ color: 0xc27c5c, roughness: 0.8 })
  );
  brickPlaza.rotation.x = -Math.PI / 2;
  brickPlaza.position.set(0, 0.0, 17.0);
  brickPlaza.receiveShadow = true;
  scene.add(brickPlaza);

  // Bậc thềm nối từ gian chùa ra sân
  const stepMat = new THREE.MeshStandardMaterial({ color: 0xd4c6b0, roughness: 0.7 });
  const step = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.14, 1.2), stepMat);
  step.position.set(0, 0.04, 12.7);
  scene.add(step);

  // Cổng Tam Quan & Mái ngói cong Chùa Linh (z = 13.6)
  const redMat = new THREE.MeshStandardMaterial({ color: 0xb94735, roughness: 0.62 });
  const tileMat = new THREE.MeshStandardMaterial({ color: 0x8f2e22, roughness: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6ac45, roughness: 0.35, metalness: 0.5 });

  [-3.2, 3.2].forEach((gx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 5.2, 14), redMat);
    col.position.set(gx, 2.6, 13.5);
    col.castShadow = true;
    scene.add(col);
    obstacles.push({ x: gx, z: 13.5, radius: 0.6 });
  });

  const gateBeam = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.55, 0.8), redMat);
  gateBeam.position.set(0, 4.9, 13.5);
  scene.add(gateBeam);

  // Mái ngói cong 2 tầng
  const roof1 = new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.4, 4), tileMat);
  roof1.rotation.y = Math.PI / 4;
  roof1.scale.set(1.3, 1, 0.52);
  roof1.position.set(0, 5.8, 13.5);
  scene.add(roof1);

  const roof2 = new THREE.Mesh(new THREE.ConeGeometry(3.8, 1.1, 4), tileMat);
  roof2.rotation.y = Math.PI / 4;
  roof2.scale.set(1.2, 1, 0.5);
  roof2.position.set(0, 6.7, 13.5);
  scene.add(roof2);

  // Đường phố nối Cổng chùa sang Trường Đại học FPT
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 4.8),
    new THREE.MeshStandardMaterial({ color: 0x7a7d85, roughness: 0.85 })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.set(11, 0.01, 22.8);
  road.receiveShadow = true;
  scene.add(road);

  // =========================================================================
  // TRƯỜNG ĐẠI HỌC FPT (bên phải sân ngoài: x = 14..34, z = 14..33)
  // =========================================================================
  const fptPlaza = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 14),
    new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: 0.72 })
  );
  fptPlaza.rotation.x = -Math.PI / 2;
  fptPlaza.position.set(22, 0.015, 22.5);
  fptPlaza.receiveShadow = true;
  scene.add(fptPlaza);

  const fptGroup = new THREE.Group();
  fptGroup.position.set(25, 0, 29.5);

  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.55 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x3b82b6, roughness: 0.18, metalness: 0.45 });
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xf37021, roughness: 0.4 });

  // Khối tòa nhà hiện đại nhiều tầng
  const mainBuilding = new THREE.Mesh(new THREE.BoxGeometry(15, 10.5, 6.5), concreteMat);
  mainBuilding.position.y = 5.25;
  mainBuilding.castShadow = true;
  mainBuilding.receiveShadow = true;
  fptGroup.add(mainBuilding);

  // Các tầng kính xanh & dải cam FPT
  for (let floorY = 2.0; floorY <= 8.5; floorY += 2.6) {
    const glassBand = new THREE.Mesh(new THREE.BoxGeometry(14.2, 1.5, 6.65), glassMat);
    glassBand.position.y = floorY;
    fptGroup.add(glassBand);

    const orangeStripe = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.28, 6.75), orangeMat);
    orangeStripe.position.y = floorY + 0.95;
    fptGroup.add(orangeStripe);
  }

  // Biển hiệu "FPT University" nổi bật trên mặt tiền tòa nhà
  const fptSign = new THREE.Mesh(
    new THREE.PlaneGeometry(8.2, 2.0),
    new THREE.MeshBasicMaterial({ map: createFptSignTexture() })
  );
  fptSign.position.set(0, 8.6, -3.38);
  fptSign.rotation.y = Math.PI;
  fptGroup.add(fptSign);

  scene.add(fptGroup);
  // Va chạm tòa nhà Đại học FPT
  for (let bx = 18.5; bx <= 31.5; bx += 2.5) {
    obstacles.push({ x: bx, z: 27.2, radius: 1.6 });
  }

  // Ghế đá sân trường FPT
  const benchMat = new THREE.MeshStandardMaterial({ color: 0xc8ccd1, roughness: 0.7 });
  [
    [15.5, 18.5],
    [22.5, 18.5],
    [28.5, 18.5]
  ].forEach(([bx, bz]) => {
    const bench = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.55, 0.65), benchMat);
    bench.position.set(bx, 0.28, bz);
    bench.castShadow = true;
    scene.add(bench);
    obstacles.push({ x: bx, z: bz, radius: 0.85 });
  });

  // Cây xanh ngoài sân chùa và sân trường FPT (dùng InstancedMesh để tối ưu hiệu năng)
  const treeCoords: Array<[number, number]> = [
    [-8.5, 15.0], [-8.5, 20.5],
    [6.5, 15.0],  [10.5, 16.5],
    [14.0, 29.0], [33.5, 20.0],
    [33.5, 28.0], [18.0, 15.0]
  ];
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6e472b, roughness: 0.85 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x3b8c47, roughness: 0.75 });
  const trunkInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.22, 0.3, 2.2, 8), trunkMat, treeCoords.length);
  const leafInst = new THREE.InstancedMesh(new THREE.ConeGeometry(1.35, 3.0, 10), leafMat, treeCoords.length);
  const dummy = new THREE.Object3D();

  treeCoords.forEach(([tx, tz], i) => {
    dummy.position.set(tx, 1.1, tz);
    dummy.updateMatrix();
    trunkInst.setMatrixAt(i, dummy.matrix);

    dummy.position.set(tx, 3.2, tz);
    dummy.updateMatrix();
    leafInst.setMatrixAt(i, dummy.matrix);

    obstacles.push({ x: tx, z: tz, radius: 0.7 });
  });
  scene.add(trunkInst);
  scene.add(leafInst);

  // Đèn lồng ngoài Cổng Tam Quan
  [-2.6, 2.6].forEach((lx) => {
    const lan = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0xd94232, emissive: 0xff8c2b, emissiveIntensity: 0.7 })
    );
    lan.position.set(lx, 4.3, 13.8);
    scene.add(lan);
  });

  // Biển địa điểm nổi (Chùa Linh, Cổng chùa, Đại học FPT)
  const chuaSign = createFloatingSignSprite('Chùa Linh', 'Không gian tâm linh');
  chuaSign.position.set(0, 7.6, -5.5);
  scene.add(chuaSign);

  const gateSign = createFloatingSignSprite('Cổng Tam Quan', 'Lối ra sân & phố');
  gateSign.position.set(0, 7.8, 13.5);
  scene.add(gateSign);

  const fptWorldSign = createFloatingSignSprite('Đại học FPT', 'FPT University');
  fptWorldSign.position.set(23.5, 11.8, 25.0);
  scene.add(fptWorldSign);

  // Vòng vàng trang trí nhỏ ở cổng
  const gateMedal = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.06, 10, 20), goldMat);
  gateMedal.position.set(0, 4.9, 13.95);
  scene.add(gateMedal);
}
