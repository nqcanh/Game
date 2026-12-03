import { describe, expect, it } from "vitest";
import { drawXinQue } from "@/backend/domain/xin-que";

describe("xin-que", () => {
  it("rút ngẫu nhiên 1 quẻ hợp lệ theo chủ đề (BR-01, BR-06)", () => {
    const r = drawXinQue("su-nghiep");
    expect(r.topic).toBe("su-nghiep");
    expect(r.topicLabel).toBe("Sự nghiệp");
    expect(r.number).toBeGreaterThanOrEqual(1);
    expect(r.title).toBeTruthy();
    expect(r.meaning).toBeTruthy();
  });
});
