import type { RealtimeChannel, SupabaseClient } from "@supabase/supabase-js";
import type { CharacterCustomization, EmoteId } from "@/frontend/game/types";
import type { ZoneId } from "@/shared/types/game";

export interface RemotePresenceMeta {
  userId: string;
  name: string;
  jobTitle: string;
  customization: CharacterCustomization;
  x: number;
  z: number;
  rotY: number;
}

export interface RemoteMovePayload {
  userId: string;
  x: number;
  z: number;
  rotY: number;
  moving: boolean;
}

export interface RemoteChatPayload {
  id: string;
  userId: string;
  sender: string;
  text: string;
  channel: "zone" | "global";
  ts: number;
}

export interface RemoteEmotePayload {
  userId: string;
  emote: EmoteId;
}

export interface RealtimeCallbacks {
  onPresenceSync: (players: RemotePresenceMeta[]) => void;
  onRemoteMove: (payload: RemoteMovePayload) => void;
  onRemoteEmote: (payload: RemoteEmotePayload) => void;
  onRemoteChat: (payload: RemoteChatPayload) => void;
}

export class SupabaseRealtimeService {
  private zoneChannel: RealtimeChannel | null = null;
  private globalChannel: RealtimeChannel | null = null;
  private lastMoveSentAt = 0;

  constructor(
    private readonly client: SupabaseClient,
    private readonly localUserId: string,
    private readonly callbacks: RealtimeCallbacks,
  ) {}

  public async connectGlobal(): Promise<void> {
    if (this.globalChannel) return;
    this.globalChannel = this.client.channel("city:global", {
      config: { broadcast: { self: false } },
    });
    this.globalChannel
      .on("broadcast", { event: "chat" }, ({ payload }) => {
        this.callbacks.onRemoteChat(payload as RemoteChatPayload);
      })
      .subscribe();
  }

  public async joinZone(zoneId: ZoneId, meta: RemotePresenceMeta): Promise<void> {
    if (this.zoneChannel) {
      await this.client.removeChannel(this.zoneChannel);
      this.zoneChannel = null;
    }

    // Room-sharded channel (room-1 default, capped at 20 players)
    const channelName = `zone:${zoneId}:room-1`;
    const ch = this.client.channel(channelName, {
      config: {
        presence: { key: this.localUserId },
        broadcast: { self: false },
      },
    });

    ch.on("presence", { event: "sync" }, () => {
      const state = ch.presenceState<RemotePresenceMeta>();
      const players: RemotePresenceMeta[] = [];
      for (const [key, entries] of Object.entries(state)) {
        if (key === this.localUserId || entries.length === 0) continue;
        players.push(entries[0]);
      }
      this.callbacks.onPresenceSync(players);
    })
      .on("broadcast", { event: "move" }, ({ payload }) => {
        const p = payload as RemoteMovePayload;
        if (p.userId !== this.localUserId) this.callbacks.onRemoteMove(p);
      })
      .on("broadcast", { event: "emote" }, ({ payload }) => {
        const p = payload as RemoteEmotePayload;
        if (p.userId !== this.localUserId) this.callbacks.onRemoteEmote(p);
      })
      .on("broadcast", { event: "chat" }, ({ payload }) => {
        const p = payload as RemoteChatPayload;
        if (p.userId !== this.localUserId) this.callbacks.onRemoteChat(p);
      });

    ch.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await ch.track(meta);
      }
    });

    this.zoneChannel = ch;
  }

  public sendMove(x: number, z: number, rotY: number, moving: boolean): void {
    if (!this.zoneChannel) return;
    const now = performance.now();
    if (moving && now - this.lastMoveSentAt < 90) return;
    this.lastMoveSentAt = now;
    void this.zoneChannel.send({
      type: "broadcast",
      event: "move",
      payload: { userId: this.localUserId, x, z, rotY, moving } satisfies RemoteMovePayload,
    });
  }

  public sendEmote(emote: EmoteId): void {
    if (!this.zoneChannel) return;
    void this.zoneChannel.send({
      type: "broadcast",
      event: "emote",
      payload: { userId: this.localUserId, emote } satisfies RemoteEmotePayload,
    });
  }

  public sendChat(sender: string, text: string, channel: "zone" | "global"): void {
    const payload: RemoteChatPayload = {
      id: `${Date.now()}-${Math.random()}`,
      userId: this.localUserId,
      sender,
      text,
      channel,
      ts: Date.now(),
    };
    const target = channel === "global" ? this.globalChannel : this.zoneChannel;
    if (!target) return;
    void target.send({ type: "broadcast", event: "chat", payload });
  }

  public async updatePresence(meta: RemotePresenceMeta): Promise<void> {
    if (!this.zoneChannel) return;
    await this.zoneChannel.track(meta);
  }

  public async dispose(): Promise<void> {
    if (this.zoneChannel) {
      await this.client.removeChannel(this.zoneChannel);
      this.zoneChannel = null;
    }
    if (this.globalChannel) {
      await this.client.removeChannel(this.globalChannel);
      this.globalChannel = null;
    }
  }
}
