"use client";
import { WEARABLE_OPTIONS } from "@/frontend/game/chibiCharacter";
import type { WearableId } from "@/frontend/game/types";

export interface ShopCatalogItem {
  id: string;
  name: string;
  price: number;
  kind: "wearable" | "collectible";
  wearableId?: WearableId;
  desc: string;
}

export const CITY_SHOP_CATALOG: ShopCatalogItem[] = [
  ...WEARABLE_OPTIONS.map((w) => ({
    id: `item-${w.id}`,
    name: w.label,
    price: w.price,
    kind: "wearable" as const,
    wearableId: w.id,
    desc: "Phụ kiện 3D đeo trực tiếp lên nhân vật Chibi.",
  })),
  {
    id: "item-metro-pass",
    name: "Thẻ Tàu Ngầm Kỷ Niệm",
    price: 40,
    kind: "collectible",
    desc: "Vật phẩm sưu tầm của cư dân The Hidden Subway.",
  },
  {
    id: "item-hot-matcha",
    name: "Matcha Nóng Downtown",
    price: 25,
    kind: "collectible",
    desc: "Đồ uống đặc trưng tại quán cà phê Phố Trung Tâm.",
  },
];

export interface CityJobOption {
  id: "delivery" | "barista";
  title: string;
  reward: number;
  desc: string;
}

export const CITY_JOBS: CityJobOption[] = [
  {
    id: "delivery",
    title: "📦 Giao bưu phẩm Ga Ngầm",
    reward: 35,
    desc: "Chuyển phát nhanh bưu kiện từ Phố Trung Tâm về ga tàu.",
  },
  {
    id: "barista",
    title: "☕ Pha chế Barista",
    reward: 30,
    desc: "Phục vụ đồ uống cho khách dạo phố Downtown.",
  },
];

interface ShopJobModalProps {
  mode: "shop" | "job" | null;
  coins: number;
  ownedItemIds: string[];
  busy: boolean;
  onBuyItem: (item: ShopCatalogItem) => void;
  onCompleteJob: (job: CityJobOption) => void;
  onClose: () => void;
}

export function ShopJobModal({
  mode,
  coins,
  ownedItemIds,
  busy,
  onBuyItem,
  onCompleteJob,
  onClose,
}: ShopJobModalProps) {
  if (!mode) return null;

  return (
    <div className="modal-backdrop open" role="dialog" aria-modal="true" aria-label={mode === "shop" ? "Cửa Hàng Thành Phố" : "Trạm Việc Làm"}>
      <div className="glass-panel modal-shell" style={{ maxWidth: 520 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>
            {mode === "shop" ? `🛍️ Cửa Hàng Thành Phố (🪙 ${coins} Xu)` : `💼 Trạm Việc Làm (🪙 ${coins} Xu)`}
          </h2>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Đóng
          </button>
        </div>

        {mode === "shop" ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {CITY_SHOP_CATALOG.map((item) => {
              const ownedWearable = item.kind === "wearable" && ownedItemIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <div>
                    <strong>{item.name}</strong>
                    <div style={{ fontSize: "0.78rem", opacity: 0.78 }}>{item.desc}</div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={busy || ownedWearable || coins < item.price}
                    onClick={() => onBuyItem(item)}
                  >
                    {ownedWearable ? "Đã sở hữu" : `Mua (${item.price} Xu)`}
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {CITY_JOBS.map((job) => (
              <div
                key={job.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 14px",
                  borderRadius: 10,
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <div>
                  <strong>{job.title}</strong>
                  <div style={{ fontSize: "0.78rem", opacity: 0.78 }}>{job.desc}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={busy}
                  onClick={() => onCompleteJob(job)}
                >
                  Làm ngay (+{job.reward} Xu)
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
