export type ZodiacPeriod = "day" | "week" | "month";
export type ZodiacElement = "Hỏa" | "Đất" | "Khí" | "Nước";

export interface ZodiacInput {
  m: number;
  d: number;
  period: ZodiacPeriod;
}

export interface ZodiacResult {
  mode: "horoscope";
  sign: string;
  english: string;
  element: ZodiacElement;
  period: ZodiacPeriod;
  dateLabel: string;
}

export interface ZodiacCompatibilityResult {
  mode: "compatibility";
  signA: string;
  signB: string;
  elementA: ZodiacElement;
  elementB: ZodiacElement;
  score: number;
  harmony: string;
}

const STARTS: ReadonlyArray<readonly [number, number, string, string, ZodiacElement]> = [
  [1, 20, "Bảo Bình", "Aquarius", "Khí"],
  [2, 19, "Song Ngư", "Pisces", "Nước"],
  [3, 21, "Bạch Dương", "Aries", "Hỏa"],
  [4, 20, "Kim Ngưu", "Taurus", "Đất"],
  [5, 21, "Song Tử", "Gemini", "Khí"],
  [6, 21, "Cự Giải", "Cancer", "Nước"],
  [7, 23, "Sư Tử", "Leo", "Hỏa"],
  [8, 23, "Xử Nữ", "Virgo", "Đất"],
  [9, 23, "Thiên Bình", "Libra", "Khí"],
  [10, 23, "Bọ Cạp", "Scorpio", "Nước"],
  [11, 22, "Nhân Mã", "Sagittarius", "Hỏa"],
  [12, 22, "Ma Kết", "Capricorn", "Đất"],
];

export const ZODIAC_SIGNS = STARTS.map((s) => ({
  vi: s[2],
  en: s[3],
  element: s[4],
}));

export function zodiacSign(m: number, d: number): { vi: string; en: string; element: ZodiacElement } {
  let found: readonly [number, number, string, string, ZodiacElement] = [
    12,
    22,
    "Ma Kết",
    "Capricorn",
    "Đất",
  ];
  for (const s of STARTS) {
    if (m > s[0] || (m === s[0] && d >= s[1])) found = s;
  }
  return { vi: found[2], en: found[3], element: found[4] };
}

export function computeZodiac(input: ZodiacInput, now: Date = new Date()): ZodiacResult {
  const s = zodiacSign(input.m, input.d);
  return {
    mode: "horoscope",
    sign: s.vi,
    english: s.en,
    element: s.element,
    period: input.period,
    dateLabel: now.toLocaleDateString("vi-VN"),
  };
}

export function computeZodiacCompatibility(signA: string, signB: string): ZodiacCompatibilityResult {
  const infoA = ZODIAC_SIGNS.find((s) => s.vi === signA) ?? ZODIAC_SIGNS[0];
  const infoB = ZODIAC_SIGNS.find((s) => s.vi === signB) ?? ZODIAC_SIGNS[0];
  const eA = infoA.element;
  const eB = infoB.element;

  let base = 66;
  let harmony = "Bổ trợ lẫn nhau, cần lắng nghe thêm";
  if (eA === eB) {
    base = 88;
    harmony = "Đồng điệu tự nhiên về nhịp sống và cảm xúc";
  } else if (
    (eA === "Hỏa" && eB === "Khí") ||
    (eA === "Khí" && eB === "Hỏa") ||
    (eA === "Đất" && eB === "Nước") ||
    (eA === "Nước" && eB === "Đất")
  ) {
    base = 84;
    harmony = "Tương hỗ hài hòa, dễ truyền cảm hứng cho nhau";
  } else if (signA === signB) {
    base = 82;
  }

  const idxA = ZODIAC_SIGNS.findIndex((s) => s.vi === infoA.vi);
  const idxB = ZODIAC_SIGNS.findIndex((s) => s.vi === infoB.vi);
  const delta = Math.abs(idxA - idxB);
  const adjust = delta === 6 ? 5 : delta % 3 === 0 ? 4 : -2;
  const score = Math.max(50, Math.min(98, base + adjust));

  return {
    mode: "compatibility",
    signA: infoA.vi,
    signB: infoB.vi,
    elementA: eA,
    elementB: eB,
    score,
    harmony,
  };
}
