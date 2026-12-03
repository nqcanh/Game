import * as THREE from "three";
import { clampOrbitPitch } from "./movement";

export class OrbitCameraController {
  public yaw = 0;
  public pitch = 0.38;
  public distance = 4.8;

  private readonly raycaster = new THREE.Raycaster();
  private readonly fadedMaterials = new Map<THREE.Material, { opacity: number; transparent: boolean }>();

  public handleDrag(deltaX: number, deltaY: number): void {
    this.yaw -= deltaX * 0.0075;
    this.pitch = clampOrbitPitch(this.pitch + deltaY * 0.0055);
  }

  public handleZoom(delta: number): void {
    this.distance = THREE.MathUtils.clamp(this.distance + delta, 2.2, 11.0);
  }

  public resetOccludables(): void {
    for (const [mat, orig] of this.fadedMaterials.entries()) {
      if ("opacity" in mat) {
        (mat as THREE.MeshStandardMaterial).opacity = orig.opacity;
        mat.transparent = orig.transparent;
        mat.needsUpdate = true;
      }
    }
    this.fadedMaterials.clear();
  }

  public update(
    camera: THREE.PerspectiveCamera,
    playerPos: THREE.Vector3,
    occludables: THREE.Object3D[],
    colliders: THREE.Object3D[],
    dt: number,
    reducedMotion: boolean,
  ): void {
    const focus = new THREE.Vector3(playerPos.x, playerPos.y + 1.35, playerPos.z);
    const horizDist = Math.cos(this.pitch) * this.distance;
    const vertDist = Math.sin(this.pitch) * this.distance;

    const desired = new THREE.Vector3(
      focus.x + Math.sin(this.yaw) * horizDist,
      Math.max(0.55, focus.y + vertDist),
      focus.z + Math.cos(this.yaw) * horizDist,
    );

    const dir = new THREE.Vector3().subVectors(desired, focus);
    const maxDist = dir.length();
    if (maxDist > 0.01) {
      dir.normalize();
      if (colliders.length > 0) {
        this.raycaster.set(focus, dir);
        this.raycaster.far = maxDist;
        const hits = this.raycaster.intersectObjects(colliders, true);
        if (hits.length > 0 && hits[0].distance < maxDist) {
          const pullDist = Math.max(1.3, hits[0].distance - 0.35);
          desired.copy(focus).addScaledVector(dir, pullDist);
          desired.y = Math.max(0.55, desired.y);
        }
      }

      // Fade any occludable pillars/roofs between camera and player
      const currentlyBlocking = new Set<THREE.Material>();
      if (occludables.length > 0) {
        const camToFocus = new THREE.Vector3().subVectors(focus, desired);
        const camDist = camToFocus.length();
        if (camDist > 0.1) {
          this.raycaster.set(desired, camToFocus.normalize());
          this.raycaster.far = camDist - 0.25;
          const occHits = this.raycaster.intersectObjects(occludables, true);
          for (const hit of occHits) {
            const mesh = hit.object as THREE.Mesh;
            const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            for (const m of mats) {
              if (!m || !("opacity" in m)) continue;
              currentlyBlocking.add(m);
              if (!this.fadedMaterials.has(m)) {
                this.fadedMaterials.set(m, {
                  opacity: (m as THREE.MeshStandardMaterial).opacity ?? 1,
                  transparent: m.transparent,
                });
              }
              m.transparent = true;
              (m as THREE.MeshStandardMaterial).opacity = 0.25;
              m.needsUpdate = true;
            }
          }
        }
      }

      for (const [mat, orig] of this.fadedMaterials.entries()) {
        if (!currentlyBlocking.has(mat)) {
          (mat as THREE.MeshStandardMaterial).opacity = orig.opacity;
          mat.transparent = orig.transparent;
          mat.needsUpdate = true;
          this.fadedMaterials.delete(mat);
        }
      }
    }

    const alpha = reducedMotion ? 1 : Math.min(1, dt * 12);
    camera.position.lerp(desired, alpha);
    camera.lookAt(focus);
  }
}
