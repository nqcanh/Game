import type { FortuneType } from "@/shared/constants/fortune";
import { computeBatTu, type BatTuInput } from "./bat-tu";
import { computeCanXuong, type CanXuongInput } from "./can-xuong";
import { computeNumerology, type NumerologyInput } from "./numerology";
import { drawTarot, type Spread } from "./tarot";
import { computeTuVi, type TuViGender, type TuViInput, type TuViTopic } from "./tu-vi";
import { drawXinQue } from "./xin-que";
import type { XinQueTopicId } from "../data/xin-que";
import { computeZodiac, computeZodiacCompatibility, type ZodiacInput } from "./zodiac";

export class InputError extends Error {}

const isInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v);

function assertRealDate(y: number, m: number, d: number) {
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (y < 1900 || y > 2100 || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    throw new InputError("Ngày sinh không hợp lệ.");
  }
}

function validateHour(hour: unknown): number | null {
  if (hour === null || hour === undefined) return null;
  if (!(isInt(hour) && hour >= 0 && hour <= 23)) {
    throw new InputError("Giờ sinh không hợp lệ.");
  }
  return hour;
}

export function compute(type: FortuneType, input: Record<string, unknown>): unknown {
  switch (type) {
    case "can-xuong": {
      const { y, m, d, hour } = input;
      if (!isInt(y) || !isInt(m) || !isInt(d)) throw new InputError("Thiếu ngày sinh.");
      assertRealDate(y, m, d);
      return computeCanXuong({ y, m, d, hour: validateHour(hour) } satisfies CanXuongInput);
    }
    case "zodiac": {
      if (input.mode === "compatibility") {
        const { signA, signB } = input;
        if (typeof signA !== "string" || typeof signB !== "string") {
          throw new InputError("Thiếu tên hai cung hoàng đạo.");
        }
        return computeZodiacCompatibility(signA, signB);
      }
      const { m, d, period } = input;
      if (!isInt(m) || !isInt(d)) throw new InputError("Thiếu ngày sinh.");
      if (period !== "day" && period !== "week" && period !== "month") {
        throw new InputError("Khoảng thời gian không hợp lệ.");
      }
      assertRealDate(2000, m, d);
      return computeZodiac({ m, d, period } satisfies ZodiacInput);
    }
    case "tarot": {
      const spread = input.spread;
      if (spread !== "single" && spread !== "three" && spread !== "celtic") {
        throw new InputError("Kiểu trải bài không hợp lệ.");
      }
      const selectedIndices = Array.isArray(input.selectedIndices)
        ? (input.selectedIndices.filter((n) => typeof n === "number") as number[])
        : undefined;
      return drawTarot(spread as Spread, selectedIndices);
    }
    case "tu-vi": {
      const { name, gender, y, m, d, hour, topic, targetYear } = input;
      if (typeof name !== "string" || !name.trim()) throw new InputError("Vui lòng nhập họ tên.");
      if (gender !== "nam" && gender !== "nu") throw new InputError("Giới tính không hợp lệ.");
      if (!isInt(y) || !isInt(m) || !isInt(d)) throw new InputError("Thiếu ngày sinh.");
      assertRealDate(y, m, d);
      const validTopic: TuViTopic =
        topic === "su-nghiep" || topic === "tinh-duyen" || topic === "tai-loc"
          ? topic
          : "tong-quan";
      return computeTuVi({
        name,
        gender: gender as TuViGender,
        y,
        m,
        d,
        hour: validateHour(hour),
        topic: validTopic,
        targetYear: isInt(targetYear) ? targetYear : undefined,
      } satisfies TuViInput);
    }
    case "bat-tu": {
      const { y, m, d, hour } = input;
      if (!isInt(y) || !isInt(m) || !isInt(d)) throw new InputError("Thiếu ngày sinh.");
      assertRealDate(y, m, d);
      return computeBatTu({ y, m, d, hour: validateHour(hour) } satisfies BatTuInput);
    }
    case "than-so-hoc": {
      const { y, m, d, fullName, targetYear } = input;
      if (!isInt(y) || !isInt(m) || !isInt(d)) throw new InputError("Thiếu ngày sinh.");
      assertRealDate(y, m, d);
      return computeNumerology({
        y,
        m,
        d,
        fullName: typeof fullName === "string" ? fullName : undefined,
        targetYear: isInt(targetYear) ? targetYear : undefined,
      } satisfies NumerologyInput);
    }
    case "xin-que": {
      const topic = input.topic;
      const validTopic: XinQueTopicId =
        topic === "su-nghiep" || topic === "tai-loc" || topic === "suc-khoe"
          ? topic
          : "tinh-duyen";
      return drawXinQue(validTopic);
    }
    default:
      throw new InputError("Loại bói không hợp lệ.");
  }
}
