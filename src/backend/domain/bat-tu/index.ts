import {
  CAN,
  CHI,
  dayCanChiIndices,
  hourToChiIndex,
  sexagenaryIndex,
  solarToLunar,
} from "../calendar/lunar";

export type ElementName = "Mộc" | "Hỏa" | "Thổ" | "Kim" | "Thủy";

export interface BatTuInput {
  y: number;
  m: number;
  d: number;
  hour: number | null;
}

export interface Pillar {
  can: string;
  chi: string;
  canChi: string;
  canElement: ElementName;
  chiElement: ElementName;
}

export interface BatTuResult {
  lunar: { day: number; month: number; year: number; leap: boolean };
  hourKnown: boolean;
  pillars: {
    year: Pillar;
    month: Pillar;
    day: Pillar;
    hour: Pillar | null;
  };
  dayMaster: { can: string; element: ElementName };
  elements: Record<ElementName, number>;
}

const CAN_ELEMENTS: readonly ElementName[] = [
  "Mộc", "Mộc", // Giáp, Ất
  "Hỏa", "Hỏa", // Bính, Đinh
  "Thổ", "Thổ", // Mậu, Kỷ
  "Kim", "Kim", // Canh, Tân
  "Thủy", "Thủy", // Nhâm, Quý
];

const CHI_ELEMENTS: readonly ElementName[] = [
  "Thủy", // Tý
  "Thổ",  // Sửu
  "Mộc",  // Dần
  "Mộc",  // Mão
  "Thổ",  // Thìn
  "Hỏa",  // Tỵ
  "Hỏa",  // Ngọ
  "Thổ",  // Mùi
  "Kim",  // Thân
  "Kim",  // Dậu
  "Thổ",  // Tuất
  "Thủy", // Hợi
];

function makePillar(canIdx: number, chiIdx: number): Pillar {
  const can = CAN[canIdx];
  const chi = CHI[chiIdx];
  return {
    can,
    chi,
    canChi: `${can} ${chi}`,
    canElement: CAN_ELEMENTS[canIdx],
    chiElement: CHI_ELEMENTS[chiIdx],
  };
}

export function computeBatTu(input: BatTuInput): BatTuResult {
  const lunar = solarToLunar(input.d, input.m, input.y);

  // Trụ Năm
  const yearSexIdx = sexagenaryIndex(lunar.year);
  const yearCanIdx = yearSexIdx % 10;
  const yearChiIdx = yearSexIdx % 12;
  const year = makePillar(yearCanIdx, yearChiIdx);

  // Trụ Tháng (Ngũ hổ độn theo Can năm: tháng Giêng khởi Dần = chiIdx 2)
  const monthStartCan = ((yearCanIdx % 5) * 2 + 2) % 10;
  const monthCanIdx = (monthStartCan + (lunar.month - 1)) % 10;
  const monthChiIdx = (2 + (lunar.month - 1)) % 12;
  const month = makePillar(monthCanIdx, monthChiIdx);

  // Trụ Ngày
  const { canIdx: dayCanIdx, chiIdx: dayChiIdx } = dayCanChiIndices(input.d, input.m, input.y);
  const day = makePillar(dayCanIdx, dayChiIdx);

  // Trụ Giờ (Ngũ thử độn theo Can ngày: giờ Tý = chiIdx 0)
  let hour: Pillar | null = null;
  if (input.hour !== null) {
    const hChiIdx = hourToChiIndex(input.hour);
    const hourStartCan = ((dayCanIdx % 5) * 2) % 10;
    const hCanIdx = (hourStartCan + hChiIdx) % 10;
    hour = makePillar(hCanIdx, hChiIdx);
  }

  const elements: Record<ElementName, number> = {
    Mộc: 0,
    Hỏa: 0,
    Thổ: 0,
    Kim: 0,
    Thủy: 0,
  };

  for (const p of [year, month, day, hour]) {
    if (!p) continue;
    elements[p.canElement]++;
    elements[p.chiElement]++;
  }

  return {
    lunar,
    hourKnown: hour !== null,
    pillars: { year, month, day, hour },
    dayMaster: { can: day.can, element: day.canElement },
    elements,
  };
}
