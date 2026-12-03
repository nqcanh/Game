import { describe, expect, it } from "vitest";
import { computeBatTu } from "@/backend/domain/bat-tu";
import { computeNumerology } from "@/backend/domain/numerology";
import { computeTuVi } from "@/backend/domain/tu-vi";
import { computeZodiacCompatibility } from "@/backend/domain/zodiac";

describe("than-so-hoc (numerology)", () => {
  it("tính số chủ đạo chuẩn và tất định (BR-01, BR-09)", () => {
    // 1990-05-15 -> 1+9+9+0 = 19->10->1; 0+5=5; 1+5=6 -> 1+5+6 = 12 -> 3
    const a = computeNumerology({ y: 1990, m: 5, d: 15, fullName: "Nguyễn Văn An" });
    const b = computeNumerology({ y: 1990, m: 5, d: 15, fullName: "Nguyễn Văn An" });
    expect(a).toEqual(b);
    expect(a.lifePath).toBe(3);
    expect(a.birthdayNumber).toBe(6);
    expect(a.attitudeNumber).toBe(2); // 5 + 15 -> 20 -> 2
  });

  it("giữ số bậc thầy 11, 22, 33", () => {
    // 1992-11-02 -> 1+9+9+2=21->3; 11; 2 -> 3+11+2=16->7, thử 2000-11-29 -> 2 + 11 + 11 = 24->6
    // 1984-11-09 -> 1+9+8+4=22 (master) + 11 (master) + 9 = 42 -> 6
    // 1983-05-03 -> 1+9+8+3=21->3 + 5 + 3 = 11 (master!)
    const r = computeNumerology({ y: 1983, m: 5, d: 3 });
    expect(r.lifePath).toBe(11);
  });
});

describe("bat-tu", () => {
  it("tính đủ 4 trụ và tổng ngũ hành bằng 8 khi biết giờ (BR-01, BR-03)", () => {
    const r = computeBatTu({ y: 1990, m: 5, d: 15, hour: 10 });
    expect(r.hourKnown).toBe(true);
    expect(r.pillars.year.canChi).toBeTruthy();
    expect(r.pillars.month.canChi).toBeTruthy();
    expect(r.pillars.day.canChi).toBeTruthy();
    expect(r.pillars.hour?.canChi).toBeTruthy();
    const totalElements = Object.values(r.elements).reduce((s, n) => s + n, 0);
    expect(totalElements).toBe(8);
  });

  it("khi không biết giờ sinh vẫn tính 3 trụ và đánh dấu hourKnown=false (BR-03)", () => {
    const r = computeBatTu({ y: 1990, m: 5, d: 15, hour: null });
    expect(r.hourKnown).toBe(false);
    expect(r.pillars.hour).toBeNull();
    const totalElements = Object.values(r.elements).reduce((s, n) => s + n, 0);
    expect(totalElements).toBe(6);
  });
});

describe("tu-vi", () => {
  it("luôn tạo đủ 12 cung từ Mệnh, có Nạp Âm, Âm Dương, Mệnh/Thân Chủ, Tứ Hóa, Tuần/Triệt (BR-05, US-06)", () => {
    const r = computeTuVi({
      name: "Minh",
      gender: "nam",
      y: 1995,
      m: 8,
      d: 20,
      hour: 8,
      topic: "tong-quan",
      targetYear: 2026,
    });
    expect(r.palaces).toHaveLength(12);
    expect(r.palaces.some((p) => p.name === "Mệnh")).toBe(true);
    expect(r.palaces.some((p) => p.name === "Thiên Di")).toBe(true);
    expect(r.cuc).toBeTruthy();
    expect(r.banMenh).toContain("Hỏa"); // 1995 Ất Hợi = Sơn Đầu Hỏa
    expect(r.menhChu).toBeTruthy();
    expect(r.thanChu).toBe("Thiên Cơ"); // Tuổi Hợi -> Thân Chủ Thiên Cơ
    expect(r.tuHoa).toHaveLength(4);
    expect(r.palaces.filter((p) => p.hasTuan)).toHaveLength(2);
    expect(r.palaces.filter((p) => p.hasTriet)).toHaveLength(2);
    expect(r.palaces.every((p) => typeof p.daiHanFrom === "number")).toBe(true);
    expect(r.currentDaiHanPalace).toBeTruthy();
  });

  it("bảng Ngũ Hành Cục chuẩn Tử Vi Đẩu Số Tân Biên: Can Giáp/Kỷ Mệnh tại Dần là Hỏa Lục Cục", () => {
    // 1984 (Giáp Tý): 1984-02-10 = 09/01/1984 âm (tháng 1, giờ Tý = 0) -> Mệnh tại Dần
    const r = computeTuVi({
      name: "Test",
      gender: "nam",
      y: 1984,
      m: 2,
      d: 10,
      hour: 0,
      topic: "tong-quan",
      targetYear: 2026,
    });
    expect(r.menhChi).toBe("Dần");
    expect(r.cuc).toBe("Hỏa Lục Cục");
    expect(r.amDuongLy).toBe("Âm Dương Thuận Lý"); // Giáp (Dương) + Dần (Dương)
    expect(r.daiHanDirection).toBe("Thuận"); // Dương Nam
  });

  it("không biết giờ sinh vẫn lập được 12 cung mặc định giờ Tý và ghi rõ hourKnown=false (BR-03)", () => {
    const r = computeTuVi({
      name: "Lan",
      gender: "nu",
      y: 1998,
      m: 3,
      d: 10,
      hour: null,
      topic: "tinh-duyen",
      targetYear: 2026,
    });
    expect(r.hourKnown).toBe(false);
    expect(r.palaces).toHaveLength(12);
  });
});

describe("zodiac compatibility (US-17)", () => {
  it("tính độ hợp giữa hai cung tất định (BR-09)", () => {
    const a = computeZodiacCompatibility("Bạch Dương", "Sư Tử");
    const b = computeZodiacCompatibility("Bạch Dương", "Sư Tử");
    expect(a).toEqual(b);
    expect(a.score).toBeGreaterThanOrEqual(50);
    expect(a.score).toBeLessThanOrEqual(99);
    expect(a.elementA).toBe("Hỏa");
    expect(a.elementB).toBe("Hỏa");
  });
});
