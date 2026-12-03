import type * as THREE from "three";
import type { CircleObstacle } from "../types";

export type ZoneId = "heritage" | "subway" | "downtown";

export type InteractableKind =
  | "subway-portal"
  | "subway-train"
  | "job-kiosk"
  | "city-shop"
  | "lore-npc";

export interface ZoneInteractable {
  id: string;
  label: string;
  kind: InteractableKind;
  x: number;
  z: number;
  radius: number;
  targetZone?: ZoneId;
}

export interface ZoneBuildResult {
  id: ZoneId;
  group: THREE.Group;
  obstacles: CircleObstacle[];
  occludables: THREE.Object3D[];
  colliders: THREE.Object3D[];
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  spawnPoint: { x: number; z: number };
  interactables: ZoneInteractable[];
  update: (elapsed: number, dt: number, reducedMotion: boolean) => void;
  dispose: () => void;
}
