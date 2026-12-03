export const ALL_FORTUNE_TYPES = [
  "can-xuong",
  "tarot",
  "zodiac",
  "tu-vi",
  "bat-tu",
  "than-so-hoc",
  "xin-que",
] as const;

export type FortuneType = (typeof ALL_FORTUNE_TYPES)[number];

/** BR-19: Bắt buộc hiển thị trên mọi trang kết quả. */
export const DISCLAIMER_TEXT =
  "Nội dung mang tính giải trí và tham khảo, không thay thế lời khuyên của chuyên gia về sức khỏe, tài chính hay pháp lý.";

export const ZODIAC_NAMES = [
  "Bạch Dương",
  "Kim Ngưu",
  "Song Tử",
  "Cự Giải",
  "Sư Tử",
  "Xử Nữ",
  "Thiên Bình",
  "Bọ Cạp",
  "Nhân Mã",
  "Ma Kết",
  "Bảo Bình",
  "Song Ngư",
] as const;
