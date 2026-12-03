"use client";
import type { EmoteId, StationId } from "@/frontend/game/types";

export interface ZoneSummary {
  id: "heritage" | "subway" | "downtown";
  label: string;
}

const ZONE_LABELS: Record<ZoneSummary["id"], string> = {
  heritage: "🏮 Khu Di Sản",
  subway: "🚇 Ga Tàu Ngầm Ẩn",
  downtown: "🏙️ Phố Trung Tâm",
};

const EMOTE_BUTTONS: Array<{ id: EmoteId; label: string }> = [
  { id: "wave", label: "👋 Vẫy tay" },
  { id: "cheer", label: "🎉 Hoan hô" },
  { id: "sit", label: "🪑 Ngồi" },
  { id: "dance", label: "💃 Nhảy" },
];

interface PlayerHudProps {
  playerName: string;
  jobTitle: string;
  coins: number;
  zoneId: ZoneSummary["id"];
  onlineCount: number;
  isOfflineMode: boolean;
  busyAnim: boolean;
  nearbyLabel: string | null;
  nearbyStationId: StationId | null;
  stationPills: Array<{ id: StationId; label: string }>;
  overviewMode: boolean;
  historyCount: number;
  inventoryCount: number;
  onTeleportStation: (id: StationId) => void;
  onAdjustZoom: (delta: number) => void;
  onToggleOverview: () => void;
  onOpenSetup: () => void;
  onOpenHistory: () => void;
  onOpenMap: () => void;
  onOpenInventory: () => void;
  onTriggerEmote: (emote: EmoteId) => void;
}

export function PlayerHud({
  playerName,
  jobTitle,
  coins,
  zoneId,
  onlineCount,
  isOfflineMode,
  busyAnim,
  nearbyLabel,
  nearbyStationId,
  stationPills,
  overviewMode,
  historyCount,
  inventoryCount,
  onTeleportStation,
  onAdjustZoom,
  onToggleOverview,
  onOpenSetup,
  onOpenHistory,
  onOpenMap,
  onOpenInventory,
  onTriggerEmote,
}: PlayerHudProps) {
  return (
    <div className="hud-top">
      <div className="glass-panel hud-status" style={{ minWidth: 250 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <h2 style={{ margin: 0, fontSize: "1rem" }}>{ZONE_LABELS[zoneId]}</h2>
          <span
            style={{
              fontSize: "0.75rem",
              padding: "2px 8px",
              borderRadius: 999,
              background: isOfflineMode ? "rgba(255,255,255,0.12)" : "rgba(46, 160, 67, 0.25)",
              border: "1px solid rgba(255,255,255,0.18)",
            }}
          >
            {isOfflineMode ? "Offline" : `🟢 ${onlineCount} online`}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginTop: 6,
            fontSize: "0.82rem",
            color: "#f3ead6",
          }}
        >
          <span>👤 {playerName}</span>
          <span>•</span>
          <span>💼 {jobTitle}</span>
          <span>•</span>
          <span style={{ color: "#e8b04a", fontWeight: 700 }}>🪙 {coins} Xu</span>
        </div>

        <p style={{ marginTop: 6, marginBottom: 6 }}>
          {busyAnim
            ? "Đang thực hiện tương tác..."
            : nearbyLabel
              ? `Gần bạn: ${nearbyLabel}`
              : "WASD / Joystick để đi, kéo chuột để xoay camera 360°."}
        </p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {EMOTE_BUTTONS.map((em) => (
            <button
              key={em.id}
              type="button"
              className="mini-pill"
              onClick={() => onTriggerEmote(em.id)}
            >
              {em.label}
            </button>
          ))}
        </div>
      </div>

      <div className="hud-actions-group">
        {zoneId === "heritage" && (
          <div className="station-shortcuts" role="group" aria-label="Đi nhanh tới các gian">
            {stationPills.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`btn btn-secondary shortcut-btn ${nearbyStationId === p.id ? "active-pill" : ""}`}
                onClick={() => onTeleportStation(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        <div className="zoom-controls" role="group" aria-label="Thu nhỏ phóng to góc nhìn">
          <button
            type="button"
            className="btn btn-secondary zoom-btn"
            aria-label="Phóng to"
            onClick={() => onAdjustZoom(-1.0)}
          >
            +
          </button>
          <button
            type="button"
            className="btn btn-secondary zoom-btn"
            aria-label="Thu nhỏ"
            onClick={() => onAdjustZoom(1.0)}
          >
            −
          </button>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          aria-pressed={overviewMode}
          onClick={onToggleOverview}
        >
          {overviewMode ? "🚶 Theo nhân vật" : "🔭 Toàn cảnh"}
        </button>

        <button type="button" className="btn btn-secondary" onClick={onOpenMap}>
          🚇 Bản đồ
        </button>

        <button type="button" className="btn btn-secondary" onClick={onOpenInventory}>
          🎒 Túi ({inventoryCount})
        </button>

        <button type="button" className="btn btn-secondary" onClick={onOpenSetup}>
          👤 Tủ đồ
        </button>

        <button type="button" className="btn btn-secondary" onClick={onOpenHistory}>
          📜 Lịch sử ({historyCount})
        </button>
      </div>
    </div>
  );
}
