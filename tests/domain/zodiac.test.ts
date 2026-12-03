import { describe, expect, it } from "vitest";
import { zodiacSign } from "@/backend/domain/zodiac";

describe("zodiacSign (BR-08)", () => {
  it.each([
    [1, 1, "Ma Kết"],
    [1, 19, "Ma Kết"],
    [1, 20, "Bảo Bình"],
    [2, 18, "Bảo Bình"],
    [2, 19, "Song Ngư"],
    [3, 20, "Song Ngư"],
    [3, 21, "Bạch Dương"],
    [4, 19, "Bạch Dương"],
    [4, 20, "Kim Ngưu"],
    [7, 22, "Cự Giải"],
    [7, 23, "Sư Tử"],
    [12, 21, "Nhân Mã"],
    [12, 22, "Ma Kết"],
    [12, 31, "Ma Kết"],
  ])("%i/%i -> %s", (m, d, expected) => {
    expect(zodiacSign(m, d).vi).toBe(expected);
  });
});
