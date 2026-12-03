export type ZoneId = "heritage" | "subway" | "downtown";

export type CityJobId = "delivery" | "barista";

export interface EconomyCatalogEntry {
  id: string;
  name: string;
  price: number;
  kind: "wearable" | "collectible";
  wearableId?: "subway-cap" | "backpack" | "barista-apron";
}

export interface CityJobEntry {
  id: CityJobId;
  title: string;
  roleTitle: string;
  reward: number;
  cooldownMs: number;
}

export const ECONOMY_ITEMS: EconomyCatalogEntry[] = [
  { id: "item-subway-cap", name: "Mũ Tàu Ngầm", price: 60, kind: "wearable", wearableId: "subway-cap" },
  { id: "item-backpack", name: "Ba lô Du hành", price: 90, kind: "wearable", wearableId: "backpack" },
  { id: "item-barista-apron", name: "Tạp dề Barista", price: 75, kind: "wearable", wearableId: "barista-apron" },
  { id: "item-metro-pass", name: "Thẻ Tàu Ngầm Kỷ Niệm", price: 40, kind: "collectible" },
  { id: "item-hot-matcha", name: "Matcha Nóng Downtown", price: 25, kind: "collectible" },
];

export const ECONOMY_JOBS: CityJobEntry[] = [
  { id: "delivery", title: "📦 Giao bưu phẩm Ga Ngầm", roleTitle: "Nhân viên Giao hàng", reward: 35, cooldownMs: 15_000 },
  { id: "barista", title: "☕ Pha chế Barista", roleTitle: "Barista Downtown", reward: 30, cooldownMs: 15_000 },
];
