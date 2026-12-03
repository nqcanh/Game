import { describe, expect, it } from "vitest";
import { hourToChiIndex, solarToLunar, yearCanChi } from "@/backend/domain/calendar/lunar";

describe("solarToLunar", () => {
  it("01/01/2000 = 25/11/1999 âm", () => {
    expect(solarToLunar(1, 1, 2000)).toMatchObject({ day: 25, month: 11, year: 1999, leap: false });
  });

  it("10/02/2024 = mùng 1 Tết Giáp Thìn", () => {
    expect(solarToLunar(10, 2, 2024)).toMatchObject({ day: 1, month: 1, year: 2024 });
  });

  it("Can Chi năm", () => {
    expect(yearCanChi(1984)).toBe("Giáp Tý");
    expect(yearCanChi(2024)).toBe("Giáp Thìn");
  });

  it("canh giờ 12 con giáp (BR-03)", () => {
    expect(hourToChiIndex(23)).toBe(0);
    expect(hourToChiIndex(0)).toBe(0);
    expect(hourToChiIndex(1)).toBe(1);
    expect(hourToChiIndex(12)).toBe(6);
    expect(hourToChiIndex(22)).toBe(11);
  });
});
