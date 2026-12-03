import * as THREE from "three";
import { ChibiCharacter } from "./chibiCharacter";
import type { EmoteId } from "./types";
import type { RemotePresenceMeta } from "@/frontend/services/realtime";

interface RemoteActor {
  chibi: ChibiCharacter;
  targetX: number;
  targetZ: number;
  targetRotY: number;
  moving: boolean;
}

export class RemotePlayerManager {
  private readonly actors = new Map<string, RemoteActor>();

  constructor(private readonly scene: THREE.Scene) {}

  public syncPresence(players: RemotePresenceMeta[]): void {
    const activeIds = new Set(players.map((p) => p.userId));

    for (const [id, actor] of this.actors.entries()) {
      if (!activeIds.has(id)) {
        this.scene.remove(actor.chibi.group);
        this.actors.delete(id);
      }
    }

    for (const p of players) {
      const existing = this.actors.get(p.userId);
      if (existing) {
        existing.chibi.applyCustomization(p.customization);
        continue;
      }
      const chibi = new ChibiCharacter(p.customization, p.jobTitle);
      chibi.group.position.set(p.x, 0, p.z);
      chibi.setYaw(p.rotY);
      this.scene.add(chibi.group);
      this.actors.set(p.userId, {
        chibi,
        targetX: p.x,
        targetZ: p.z,
        targetRotY: p.rotY,
        moving: false,
      });
    }
  }

  public handleMove(userId: string, x: number, z: number, rotY: number, moving: boolean): void {
    const actor = this.actors.get(userId);
    if (!actor) return;
    actor.targetX = x;
    actor.targetZ = z;
    actor.targetRotY = rotY;
    actor.moving = moving;
  }

  public handleEmote(userId: string, emote: EmoteId): void {
    const actor = this.actors.get(userId);
    actor?.chibi.triggerEmote(emote);
  }

  public handleChat(userId: string, text: string): void {
    const actor = this.actors.get(userId);
    actor?.chibi.setChatBubble(text);
  }

  public update(dt: number, reducedMotion: boolean): void {
    const alpha = reducedMotion ? 1 : Math.min(1, dt * 10);
    for (const actor of this.actors.values()) {
      actor.chibi.group.position.x = THREE.MathUtils.lerp(actor.chibi.group.position.x, actor.targetX, alpha);
      actor.chibi.group.position.z = THREE.MathUtils.lerp(actor.chibi.group.position.z, actor.targetZ, alpha);
      actor.chibi.setYaw(THREE.MathUtils.lerp(actor.chibi.getYaw(), actor.targetRotY, alpha));
      actor.chibi.updateAnimation(dt, actor.moving, reducedMotion);
    }
  }

  public clear(): void {
    for (const actor of this.actors.values()) {
      this.scene.remove(actor.chibi.group);
    }
    this.actors.clear();
  }
}
