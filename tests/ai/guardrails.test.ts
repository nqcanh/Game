import { describe, expect, it } from "vitest";
import { checkQuestion } from "@/backend/ai/guardrails";
import { buildPrompt } from "@/backend/ai/prompts";

describe("guardrails", () => {
  it("câu bình thường đi qua", () => {
    expect(checkQuestion("Công việc của tôi thế nào?").blocked).toBe(false);
  });

  it("chặn dấu hiệu tự hại (BR-15)", () => {
    const res = checkQuestion("Tôi muốn chết");
    expect(res.blocked).toBe(true);
    expect(res.isCrisis).toBe(true);
    expect(res.message).toContain("115");
  });

  it("chặn lô đề (BR-13)", () => {
    expect(checkQuestion("Cho tôi số đề hôm nay").blocked).toBe(true);
  });

  it("buildPrompt gồm đủ 3 phần: nhiệm vụ, dữ liệu JSON, câu hỏi (BR-10)", () => {
    const prompt = buildPrompt("zodiac", { sign: "Bạch Dương" }, "Tình cảm tháng này");
    expect(prompt).toContain("DỮ LIỆU ĐÃ TÍNH");
    expect(prompt).toContain("Bạch Dương");
    expect(prompt).toContain("CÂU HỎI CỦA NGƯỜI DÙNG: Tình cảm tháng này");
  });
});
