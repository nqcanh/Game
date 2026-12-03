import type { FortuneType } from "@/shared/constants/fortune";

const TASK: Record<FortuneType, string> = {
  "can-xuong":
    "Luận giải cốt cách và vận số theo phương pháp Cân Xương Tính Số (Viên Thiên Cang) dựa trên tổng trọng lượng xương và lời đoán cổ điển trong dữ liệu. Giải nghĩa sáng rõ tiền vận, trung vận, hậu vận; tuyệt đối không tự bịa bài thơ ngoài dữ liệu.",
  zodiac:
    "Nếu mode là compatibility, hãy phân tích độ hợp giữa hai cung hoàng đạo theo nguyên tố (Lửa/Đất/Khí/Nước) và gợi ý cách dung hòa. Nếu là horoscope, hãy viết lời xem cung hoàng đạo cho khoảng thời gian trong dữ liệu gồm tình cảm, công việc và một lời khuyên nhỏ.",
  tarot:
    "Diễn giải từng lá bài theo vị trí trải bài và chiều xuôi/ngược, sau đó tổng hợp thành thông điệp gắn với câu hỏi của người dùng.",
  "tu-vi":
    "Luận giải theo đúng trình tự kinh điển của Tử Vi Đẩu Số Tân Biên (Vân Đằng Thái Thứ Lang) và Tử Vi Đẩu Số Toàn Thư: (1) Xét Bản Mệnh Nạp Âm, Ngũ Hành Cục, quan hệ Sinh/Khắc Mệnh-Cục và Âm Dương Thuận/Nghịch lý; (2) Xét cung Mệnh, cung Thân, Mệnh Chủ, Thân Chủ cùng chính tinh tọa thủ và độ sáng Miếu/Vượng/Đắc/Bình/Hãm (ký hiệu M/V/Đ/B/H), phụ tinh (Tả Phù, Hữu Bật, Xương Khúc, Lộc Tồn, Kình Đà), Tứ Hóa và Tuần/Triệt; (3) Phân tích sâu cung ứng với chủ đề đang xem (Quan Lộc cho sự nghiệp, Phu Thê cho tình duyên, Tài Bạch cho tài lộc) trong thế Tam phương Tứ chính; (4) Luận Đại hạn hiện tại và cung Lưu niên năm đang xem theo hướng gợi mở, tích cực.",
  "bat-tu":
    "Luận giải theo Tứ Trụ Bát Tự: phân tích Nhật chủ (Can ngày), tương quan vượng/suy với Ngũ hành trong 4 trụ Năm-Tháng-Ngày-Giờ và gợi ý hướng cân bằng hài hòa trong công việc, cuộc sống.",
  "than-so-hoc":
    "Luận giải theo Thần Số Học Pythagoras dựa trên Số chủ đạo, Số ngày sinh, Số thái độ, Năm cá nhân và Số định mệnh (nếu có), nêu rõ điểm mạnh cốt lõi và định hướng cho năm cá nhân.",
  "xin-que":
    "Luận giải lá xăm/quẻ vừa xin tại Chùa Linh dựa trên số quẻ, tên quẻ, mức độ (Thượng cát/Trung cát/Bình) và lời giải trong dữ liệu; kết nối nhẹ nhàng với chủ đề và câu hỏi của người dùng.",
};

export interface BuildPromptOptions {
  locale?: string;
  needsExpertDisclaimer?: boolean;
  previousExcerpt?: string;
}

export function buildPrompt(
  type: FortuneType,
  computed: unknown,
  question?: string,
  options: BuildPromptOptions | string = {},
): string {
  const opts: BuildPromptOptions =
    typeof options === "string" ? { locale: options } : options;

  const q = question?.trim()
    ? question.trim().slice(0, 300)
    : "(không có câu hỏi cụ thể, hãy xem tổng quan)";

  const notes: string[] = [];
  if (opts.locale && opts.locale !== "vi") {
    notes.push(`NGÔN NGỮ PHẢN HỒI: ${opts.locale}`);
  }
  if (opts.needsExpertDisclaimer) {
    notes.push(
      "LƯU Ý BẮT BUỘC (BR-14): Câu hỏi có liên quan sức khỏe/tài chính/pháp lý, hãy nhắc rõ người dùng tham khảo chuyên gia.",
    );
  }

  const parts = [
    `NHIỆM VỤ: ${TASK[type]}${notes.length ? `\n${notes.join("\n")}` : ""}`,
    `DỮ LIỆU ĐÃ TÍNH:\n${JSON.stringify(computed, null, 2)}`,
  ];

  if (opts.previousExcerpt?.trim()) {
    parts.push(`NGỮ CẢNH LẦN LUẬN GIẢI TRƯỚC:\n${opts.previousExcerpt.trim().slice(0, 600)}`);
  }

  parts.push(`CÂU HỎI CỦA NGƯỜI DÙNG: ${q}`);
  return parts.join("\n\n");
}
