import { describe, expect, it } from "vitest";
import { DECK, drawTarot } from "@/backend/domain/tarot";

describe("tarot", () => {
  it("bộ bài có 78 lá, không trùng tên", () => {
    expect(DECK).toHaveLength(78);
    expect(new Set(DECK.map((c) => c.name)).size).toBe(78);
  });

  it("trải 3 lá không lặp (BR-07)", () => {
    for (let i = 0; i < 200; i++) {
      const r = drawTarot("three");
      expect(r.cards).toHaveLength(3);
      expect(new Set(r.cards.map((c) => c.name)).size).toBe(3);
    }
  });

  it("mỗi lá có cờ xuôi/ngược (BR-06)", () => {
    const r = drawTarot("single");
    expect(r.cards).toHaveLength(1);
    expect(typeof r.cards[0].reversed).toBe("boolean");
  });

  it("hỗ trợ Celtic Cross 10 lá không trùng (US-13, BR-07)", () => {
    const r = drawTarot("celtic");
    expect(r.cards).toHaveLength(10);
    expect(new Set(r.cards.map((c) => c.name)).size).toBe(10);
  });
});
