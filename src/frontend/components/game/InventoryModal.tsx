"use client";
import type { WearableId } from "@/frontend/game/types";

export interface InventoryItemView {
  id: string;
  name: string;
  kind: "wearable" | "collectible" | "consumable";
  quantity: number;
  wearableId?: WearableId;
}

interface InventoryModalProps {
  open: boolean;
  coins: number;
  items: InventoryItemView[];
  equippedWearables: WearableId[];
  onToggleWearable: (id: WearableId) => void;
  onClose: () => void;
}

export function InventoryModal({
  open,
  coins,
  items,
  equippedWearables,
  onToggleWearable,
  onClose,
}: InventoryModalProps) {
  if (!open) return null;

  return (
    <div className="modal-backdrop open" role="dialog" aria-modal="true" aria-label="Túi đồ nhân vật">
      <div className="glass-panel modal-shell" style={{ maxWidth: 500 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>🎒 Túi đồ & Phụ kiện (🪙 {coins} Xu)</h2>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Đóng
          </button>
        </div>

        {items.length === 0 ? (
          <p style={{ opacity: 0.82, fontSize: "0.9rem" }}>
            Túi đồ đang trống. Hãy đi tàu ngầm sang <strong>Phố Trung Tâm</strong> để làm việc kiếm Xu và mua sắm!
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {items.map((item) => {
              const isEquipped = item.wearableId ? equippedWearables.includes(item.wearableId) : false;
              return (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 12px",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <div>
                    <strong>{item.name}</strong>
                    <div style={{ fontSize: "0.78rem", opacity: 0.75 }}>
                      {item.kind === "wearable" ? "Phụ kiện 3D" : "Vật phẩm"} • SL: {item.quantity}
                    </div>
                  </div>
                  {item.wearableId && (
                    <button
                      type="button"
                      className={`btn ${isEquipped ? "btn-primary" : "btn-secondary"}`}
                      onClick={() => onToggleWearable(item.wearableId!)}
                    >
                      {isEquipped ? "Đang mặc" : "Đeo lên"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
