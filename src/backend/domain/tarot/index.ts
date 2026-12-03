export type Spread = "single" | "three" | "celtic";

export interface TarotCard {
  name: string;
  arcana: "major" | "minor";
}

export interface DrawnCard {
  position: string;
  name: string;
  arcana: "major" | "minor";
  reversed: boolean;
}

export interface TarotResult {
  spread: Spread;
  cards: DrawnCard[];
}

const MAJOR = [
  "Chàng Khờ (The Fool)",
  "Pháp Sư (The Magician)",
  "Nữ Tư Tế (The High Priestess)",
  "Hoàng Hậu (The Empress)",
  "Hoàng Đế (The Emperor)",
  "Giáo Hoàng (The Hierophant)",
  "Tình Nhân (The Lovers)",
  "Cỗ Xe (The Chariot)",
  "Sức Mạnh (Strength)",
  "Ẩn Sĩ (The Hermit)",
  "Bánh Xe Số Phận (Wheel of Fortune)",
  "Công Lý (Justice)",
  "Người Treo Ngược (The Hanged Man)",
  "Thần Chết (Death)",
  "Tiết Chế (Temperance)",
  "Ác Quỷ (The Devil)",
  "Tòa Tháp (The Tower)",
  "Ngôi Sao (The Star)",
  "Mặt Trăng (The Moon)",
  "Mặt Trời (The Sun)",
  "Phán Xét (Judgement)",
  "Thế Giới (The World)",
];
const SUITS = ["Gậy (Wands)", "Cốc (Cups)", "Kiếm (Swords)", "Xu (Pentacles)"];
const RANKS = ["Ace", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Page", "Knight", "Queen", "King"];

export const DECK: readonly TarotCard[] = [
  ...MAJOR.map((name) => ({ name, arcana: "major" as const })),
  ...SUITS.flatMap((suit) => RANKS.map((r) => ({ name: `${r} of ${suit}`, arcana: "minor" as const }))),
];

/** Số nguyên ngẫu nhiên [0, max) bằng crypto, không thiên lệch (BR-06). */
function secureInt(max: number): number {
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  do {
    globalThis.crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % max;
}

export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = secureInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const POSITIONS: Record<Spread, string[]> = {
  single: ["Thông điệp"],
  three: ["Quá khứ", "Hiện tại", "Tương lai"],
  celtic: [
    "1. Hiện tại",
    "2. Thử thách",
    "3. Nền tảng",
    "4. Quá khứ gần",
    "5. Mục tiêu",
    "6. Tương lai gần",
    "7. Bản thân",
    "8. Môi trường",
    "9. Hy vọng / Lo âu",
    "10. Kết quả",
  ],
};

export function drawTarot(spread: Spread, selectedIndices?: number[]): TarotResult {
  const positions = POSITIONS[spread];
  const shuffled = shuffle(DECK);

  const uniqueIndices = Array.isArray(selectedIndices)
    ? Array.from(new Set(selectedIndices.filter((n) => Number.isInteger(n) && n >= 0 && n < shuffled.length)))
    : [];

  const chosen: TarotCard[] = [];
  const used = new Set<number>();

  for (const idx of uniqueIndices) {
    if (chosen.length >= positions.length) break;
    used.add(idx);
    chosen.push(shuffled[idx]);
  }

  for (let i = 0; i < shuffled.length && chosen.length < positions.length; i++) {
    if (used.has(i)) continue;
    chosen.push(shuffled[i]);
  }

  return {
    spread,
    cards: chosen.map((c, i) => ({
      position: positions[i],
      name: c.name,
      arcana: c.arcana,
      reversed: secureInt(2) === 1,
    })),
  };
}
