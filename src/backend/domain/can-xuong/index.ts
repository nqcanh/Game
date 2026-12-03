import { DAY_WEIGHT, HOUR_WEIGHT, MONTH_WEIGHT, POEMS, YEAR_WEIGHT } from "../../data/can-xuong";
import { CHI, hourToChiIndex, sexagenaryIndex, solarToLunar, yearCanChi } from "../calendar/lunar";

export interface CanXuongInput {
  y: number;
  m: number;
  d: number;
  /** 0–23, null nếu không biết giờ sinh (BR-03). */
  hour: number | null;
}

export interface CanXuongResult {
  lunar: { day: number; month: number; year: number; leap: boolean; yearCanChi: string };
  hourChi: string | null;
  hourKnown: boolean;
  parts: { year: number; month: number; day: number; hour: number | null };
  totalTien: number;
  label: string;
  poem: string | null;
}

export function formatWeight(tien: number): string {
  const luong = Math.floor(tien / 10);
  const chi = tien % 10;
  return chi === 0 ? `${luong} lượng` : `${luong} lượng ${chi} chỉ`;
}

export function computeCanXuong(input: CanXuongInput): CanXuongResult {
  const lunar = solarToLunar(input.d, input.m, input.y);
  const year = YEAR_WEIGHT[sexagenaryIndex(lunar.year)];
  const month = MONTH_WEIGHT[lunar.month - 1];
  const day = DAY_WEIGHT[lunar.day - 1];
  const hourIdx = input.hour === null ? null : hourToChiIndex(input.hour);
  const hour = hourIdx === null ? null : HOUR_WEIGHT[hourIdx];
  const totalTien = year + month + day + (hour ?? 0);
  return {
    lunar: { ...lunar, yearCanChi: yearCanChi(lunar.year) },
    hourChi: hourIdx === null ? null : CHI[hourIdx],
    hourKnown: hourIdx !== null,
    parts: { year, month, day, hour },
    totalTien,
    label: formatWeight(totalTien),
    poem: POEMS[totalTien] ?? null,
  };
}
