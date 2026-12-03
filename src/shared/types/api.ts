import type { FortuneType } from "../constants/fortune";

export interface ReadingRequestDto {
  type: FortuneType;
  input: Record<string, unknown>;
  question?: string;
  locale?: string;
  /** Dùng khi hỏi tiếp câu hỏi liên quan đến kết quả vừa xem (US-19). */
  followUpContext?: {
    previousExcerpt?: string;
    tarotCards?: Array<{ position: string; name: string; reversed: boolean }>;
  };
}

export interface TtsRequestDto {
  text: string;
  voice?: "male" | "female";
  locale?: string;
}

export interface HealthResponseDto {
  status: "ok";
  timestamp: string;
}
