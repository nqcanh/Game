import { describe, expect, it } from "vitest";
import { DAY_WEIGHT, HOUR_WEIGHT, MONTH_WEIGHT, YEAR_WEIGHT } from "@/backend/data/can-xuong";
import { computeCanXuong, formatWeight } from "@/backend/domain/can-xuong";

describe("can-xuong (chuẩn Viên Thiên Cang)", () => {
  it("bảng có đủ số phần tử (BR-04)", () => {
    expect(YEAR_WEIGHT).toHaveLength(60);
    expect(MONTH_WEIGHT).toHaveLength(12);
    expect(DAY_WEIGHT).toHaveLength(30);
    expect(HOUR_WEIGHT).toHaveLength(12);
  });

  it("định dạng lượng/chỉ", () => {
    expect(formatWeight(32)).toBe("3 lượng 2 chỉ");
    expect(formatWeight(30)).toBe("3 lượng");
  });

  it("đối chiếu case chuẩn Viên Thiên Cang: Giáp Tý 1984, tháng 9 âm, ngày 26 âm, giờ Tý = 6 lượng 4 chỉ", () => {
    // 20/10/1984 dương = 26/09/1984 âm (Giáp Tý)
    const r = computeCanXuong({ y: 1984, m: 10, d: 20, hour: 0 });
    expect(r.lunar).toMatchObject({ day: 26, month: 9, year: 1984, yearCanChi: "Giáp Tý" });
    expect(r.parts).toEqual({ year: 12, month: 18, day: 18, hour: 16 });
    expect(r.totalTien).toBe(64);
    expect(r.label).toBe("6 lượng 4 chỉ");
    expect(r.poem).toBeTruthy();
  });

  it("trọng số ngày 5, ngày 21, giờ Mùi, giờ Thân khớp bảng Viên Thiên Cang", () => {
    expect(DAY_WEIGHT[4]).toBe(15); // ngày 5 = 1 lượng 5 chỉ
    expect(DAY_WEIGHT[20]).toBe(10); // ngày 21 = 1 lượng 0 chỉ
    expect(HOUR_WEIGHT[7]).toBe(6); // giờ Mùi = 6 chỉ
    expect(HOUR_WEIGHT[8]).toBe(14); // giờ Thân = 1 lượng 4 chỉ
  });

  it("không biết giờ sinh vẫn tính được (BR-03)", () => {
    const r = computeCanXuong({ y: 1990, m: 5, d: 15, hour: null });
    expect(r.hourKnown).toBe(false);
    expect(r.parts.hour).toBeNull();
    expect(r.totalTien).toBe(r.parts.year + r.parts.month + r.parts.day);
  });

  it("cùng đầu vào cho cùng kết quả (BR-09)", () => {
    const a = computeCanXuong({ y: 1990, m: 5, d: 15, hour: 10 });
    const b = computeCanXuong({ y: 1990, m: 5, d: 15, hour: 10 });
    expect(a).toEqual(b);
  });
});
