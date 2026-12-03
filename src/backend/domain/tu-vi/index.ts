import {
  CUC_INFO,
  CUC_TABLE,
  LOC_TON_BY_CAN,
  MENH_CHU_BY_CHI,
  NAP_AM_30,
  PALACE_NAMES,
  STAR_BRIGHTNESS,
  THAI_TUE_RING,
  THAN_CHU_BY_CHI,
  TRIET_BY_CAN_GROUP,
  TU_HOA_BY_CAN,
  type ElementFive,
  type StarBrightness,
} from "../../data/tu-vi";
import { CHI, hourToChiIndex, sexagenaryIndex, solarToLunar, yearCanChi } from "../calendar/lunar";

export type TuViGender = "nam" | "nu";
export type TuViTopic = "tong-quan" | "su-nghiep" | "tinh-duyen" | "tai-loc";

export interface TuViInput {
  name: string;
  gender: TuViGender;
  y: number;
  m: number;
  d: number;
  hour: number | null;
  topic: TuViTopic;
  targetYear?: number;
}

export interface TuViStar {
  name: string;
  brightness?: StarBrightness;
  hoa?: "Hóa Lộc" | "Hóa Quyền" | "Hóa Khoa" | "Hóa Kỵ";
}

export interface TuViPalace {
  chi: string;
  name: string;
  isMenh: boolean;
  isThan: boolean;
  isLuuNien: boolean;
  hasTuan: boolean;
  hasTriet: boolean;
  daiHanFrom: number;
  daiHanTo: number;
  mainStars: TuViStar[];
  minorStars: string[];
}

export interface TuViResult {
  name: string;
  gender: TuViGender;
  topic: TuViTopic;
  targetYear: number;
  ageInTargetYear: number;
  lunar: { day: number; month: number; year: number; leap: boolean; yearCanChi: string };
  hourChi: string | null;
  hourKnown: boolean;
  banMenh: string;
  banMenhElement: ElementFive;
  cuc: string;
  cucElement: ElementFive;
  menhCucRelation: string;
  amDuongLy: "Âm Dương Thuận Lý" | "Âm Dương Nghịch Lý";
  daiHanDirection: "Thuận" | "Nghịch";
  menhChu: string;
  thanChu: string;
  menhChi: string;
  thanChi: string;
  luuNienChi: string;
  currentDaiHanPalace: string;
  tuHoa: Array<{ hoa: string; star: string }>;
  palaces: TuViPalace[];
}

const TU_VI_OFFSETS: ReadonlyArray<readonly [number, string]> = [
  [0, "Tử Vi"],
  [11, "Thiên Cơ"],
  [9, "Thái Dương"],
  [8, "Vũ Khúc"],
  [7, "Thiên Đồng"],
  [4, "Liêm Trinh"],
];

const THIEN_PHU_OFFSETS: ReadonlyArray<readonly [number, string]> = [
  [0, "Thiên Phủ"],
  [1, "Thái Âm"],
  [2, "Tham Lang"],
  [3, "Cự Môn"],
  [4, "Thiên Tướng"],
  [5, "Thiên Lương"],
  [6, "Thất Sát"],
  [10, "Phá Quân"],
];

const GENERATES: Record<ElementFive, ElementFive> = {
  Kim: "Thủy",
  Thủy: "Mộc",
  Mộc: "Hỏa",
  Hỏa: "Thổ",
  Thổ: "Kim",
};

const OVERCOMES: Record<ElementFive, ElementFive> = {
  Kim: "Mộc",
  Mộc: "Thổ",
  Thổ: "Thủy",
  Thủy: "Hỏa",
  Hỏa: "Kim",
};

function describeMenhCucRelation(menh: ElementFive, cuc: ElementFive): string {
  if (menh === cuc) return "Mệnh Cục Tỷ Hòa";
  if (GENERATES[cuc] === menh) return "Cục Sinh Mệnh";
  if (GENERATES[menh] === cuc) return "Mệnh Sinh Cục";
  if (OVERCOMES[cuc] === menh) return "Cục Khắc Mệnh";
  return "Mệnh Khắc Cục";
}

function mod12(n: number): number {
  return ((n % 12) + 12) % 12;
}

function getTuViChiIndex(day: number, cuc: number): number {
  const remainder = day % cuc;
  if (remainder === 0) {
    return mod12(2 + day / cuc - 1);
  }
  const add = cuc - remainder;
  const quotient = (day + add) / cuc;
  const step = add % 2 === 1 ? quotient - add : quotient + add;
  return mod12(2 + step - 1);
}

export function computeTuVi(input: TuViInput): TuViResult {
  const lunar = solarToLunar(input.d, input.m, input.y);
  const yearSexIdx = sexagenaryIndex(lunar.year);
  const yearCanIdx = yearSexIdx % 10;
  const yearChiIdx = yearSexIdx % 12;

  const hourKnown = input.hour !== null;
  const hourIdx = input.hour === null ? 0 : hourToChiIndex(input.hour);

  // An Mệnh & Thân theo Tử Vi Đẩu Số Tân Biên
  const menhChiIdx = mod12(2 + (lunar.month - 1) - hourIdx);
  const thanChiIdx = mod12(2 + (lunar.month - 1) + hourIdx);

  // Ngũ Hành Cục theo bảng 5x6 chuẩn Thái Thứ Lang
  const cucVal = CUC_TABLE[yearCanIdx % 5][Math.floor(menhChiIdx / 2)];
  const cucInfo = CUC_INFO[cucVal] ?? CUC_INFO[2];

  // Bản Mệnh Nạp Âm 60 Hoa Giáp
  const [banMenh, banMenhElement] = NAP_AM_30[Math.floor(yearSexIdx / 2)];
  const menhCucRelation = describeMenhCucRelation(banMenhElement, cucInfo.element);

  // Âm Dương Thuận/Nghịch lý & chiều Đại Hạn
  const isYangYear = yearCanIdx % 2 === 0;
  const isYangMenh = menhChiIdx % 2 === 0;
  const amDuongLy = isYangYear === isYangMenh ? "Âm Dương Thuận Lý" : "Âm Dương Nghịch Lý";
  const isForwardDaiHan =
    (isYangYear && input.gender === "nam") || (!isYangYear && input.gender === "nu");
  const daiHanDirection = isForwardDaiHan ? "Thuận" : "Nghịch";

  // An Tử Vi & Thiên Phủ
  const tuViIdx = getTuViChiIndex(lunar.day, cucVal);
  const thienPhuIdx = mod12(4 - tuViIdx);

  // Tứ Hóa theo Can năm sinh
  const [locStar, quyenStar, khoaStar, kyStar] = TU_HOA_BY_CAN[yearCanIdx];
  const hoaByStar = new Map<string, "Hóa Lộc" | "Hóa Quyền" | "Hóa Khoa" | "Hóa Kỵ">([
    [locStar, "Hóa Lộc"],
    [quyenStar, "Hóa Quyền"],
    [khoaStar, "Hóa Khoa"],
    [kyStar, "Hóa Kỵ"],
  ]);

  const mainStarsByChi: TuViStar[][] = Array.from({ length: 12 }, () => []);
  for (const [offset, star] of TU_VI_OFFSETS) {
    const idx = mod12(tuViIdx + offset);
    mainStarsByChi[idx].push({
      name: star,
      brightness: STAR_BRIGHTNESS[star]?.[idx],
      hoa: hoaByStar.get(star),
    });
  }
  for (const [offset, star] of THIEN_PHU_OFFSETS) {
    const idx = mod12(thienPhuIdx + offset);
    mainStarsByChi[idx].push({
      name: star,
      brightness: STAR_BRIGHTNESS[star]?.[idx],
      hoa: hoaByStar.get(star),
    });
  }

  // An các phụ tinh cốt lõi theo Tân Biên
  const minorStarsByChi: string[][] = Array.from({ length: 12 }, () => []);
  const addMinor = (idx: number, star: string) => {
    const hoa = hoaByStar.get(star);
    minorStarsByChi[idx].push(hoa ? `${star} (${hoa})` : star);
  };

  addMinor(mod12(4 + (lunar.month - 1)), "Tả Phù");
  addMinor(mod12(10 - (lunar.month - 1)), "Hữu Bật");
  addMinor(mod12(10 - hourIdx), "Văn Xương");
  addMinor(mod12(4 + hourIdx), "Văn Khúc");

  const locTonIdx = LOC_TON_BY_CAN[yearCanIdx];
  addMinor(locTonIdx, "Lộc Tồn");
  addMinor(mod12(locTonIdx + 1), "Kình Dương");
  addMinor(mod12(locTonIdx - 1), "Đà La");

  // Vòng Thái Tuế (chỉ lấy các sao chính yếu để hiển thị gọn trên lá số)
  const importantThaiTueIdx = new Set([0, 2, 6, 8, 10]); // Thái Tuế, Tang Môn, Tuế Phá, Bạch Hổ, Điếu Khách
  for (let i = 0; i < 12; i++) {
    if (importantThaiTueIdx.has(i)) {
      addMinor(mod12(yearChiIdx + i), THAI_TUE_RING[i]);
    }
  }

  // Tuần & Triệt
  const tuanStart = mod12(yearChiIdx - yearCanIdx + 10);
  const tuanSet = new Set([tuanStart, mod12(tuanStart + 1)]);
  const [trietA, trietB] = TRIET_BY_CAN_GROUP[yearCanIdx % 5];
  const trietSet = new Set([trietA, trietB]);

  const targetYear = input.targetYear ?? new Date().getFullYear();
  const ageInTargetYear = Math.max(1, targetYear - lunar.year + 1);
  const luuNienChiIdx = sexagenaryIndex(targetYear) % 12;

  let currentDaiHanPalace = "Mệnh";

  const palaces: TuViPalace[] = Array.from({ length: 12 }, (_, chiIdx) => {
    const palaceOffset = mod12(chiIdx - menhChiIdx);
    const stepFromMenh = isForwardDaiHan ? palaceOffset : mod12(menhChiIdx - chiIdx);
    const daiHanFrom = cucVal + stepFromMenh * 10;
    const daiHanTo = daiHanFrom + 9;
    const palaceName = PALACE_NAMES[palaceOffset];

    if (ageInTargetYear >= daiHanFrom && ageInTargetYear <= daiHanTo) {
      currentDaiHanPalace = `${palaceName} (${CHI[chiIdx]}, ${daiHanFrom}–${daiHanTo} tuổi)`;
    }

    return {
      chi: CHI[chiIdx],
      name: palaceName,
      isMenh: chiIdx === menhChiIdx,
      isThan: chiIdx === thanChiIdx,
      isLuuNien: chiIdx === luuNienChiIdx,
      hasTuan: tuanSet.has(chiIdx),
      hasTriet: trietSet.has(chiIdx),
      daiHanFrom,
      daiHanTo,
      mainStars: mainStarsByChi[chiIdx],
      minorStars: minorStarsByChi[chiIdx],
    };
  });

  return {
    name: input.name.trim(),
    gender: input.gender,
    topic: input.topic,
    targetYear,
    ageInTargetYear,
    lunar: { ...lunar, yearCanChi: yearCanChi(lunar.year) },
    hourChi: hourKnown ? CHI[hourIdx] : null,
    hourKnown,
    banMenh,
    banMenhElement,
    cuc: cucInfo.name,
    cucElement: cucInfo.element,
    menhCucRelation,
    amDuongLy,
    daiHanDirection,
    menhChu: MENH_CHU_BY_CHI[menhChiIdx],
    thanChu: THAN_CHU_BY_CHI[yearChiIdx],
    menhChi: CHI[menhChiIdx],
    thanChi: CHI[thanChiIdx],
    luuNienChi: CHI[luuNienChiIdx],
    currentDaiHanPalace,
    tuHoa: [
      { hoa: "Hóa Lộc", star: locStar },
      { hoa: "Hóa Quyền", star: quyenStar },
      { hoa: "Hóa Khoa", star: khoaStar },
      { hoa: "Hóa Kỵ", star: kyStar },
    ],
    palaces,
  };
}
