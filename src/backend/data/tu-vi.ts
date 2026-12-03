// Dữ liệu chuẩn hóa theo "Tử Vi Đẩu Số Tân Biên" (Vân Đằng Thái Thứ Lang).

export type ElementFive = "Kim" | "Mộc" | "Thủy" | "Hỏa" | "Thổ";
export type StarBrightness = "M" | "V" | "Đ" | "B" | "H";

export const PALACE_NAMES = [
  "Mệnh",
  "Phụ Mẫu",
  "Phúc Đức",
  "Điền Trạch",
  "Quan Lộc",
  "Nô Bộc",
  "Thiên Di",
  "Tật Ách",
  "Tài Bạch",
  "Tử Tức",
  "Phu Thê",
  "Huynh Đệ",
] as const;

export const CUC_TABLE: ReadonlyArray<readonly number[]> = [
  [2, 6, 3, 5, 4, 6], // Giáp - Kỷ
  [6, 5, 4, 3, 2, 5], // Ất - Canh
  [5, 3, 2, 4, 6, 3], // Bính - Tân
  [3, 4, 6, 2, 5, 4], // Đinh - Nhâm
  [4, 2, 5, 6, 3, 2], // Mậu - Quý
];

export const CUC_INFO: Record<number, { name: string; element: ElementFive }> = {
  2: { name: "Thủy Nhị Cục", element: "Thủy" },
  3: { name: "Mộc Tam Cục", element: "Mộc" },
  4: { name: "Kim Tứ Cục", element: "Kim" },
  5: { name: "Thổ Ngũ Cục", element: "Thổ" },
  6: { name: "Hỏa Lục Cục", element: "Hỏa" },
};

export const NAP_AM_30: ReadonlyArray<readonly [string, ElementFive]> = [
  ["Hải Trung Kim", "Kim"],
  ["Lư Trung Hỏa", "Hỏa"],
  ["Đại Lâm Mộc", "Mộc"],
  ["Lộ Bàng Thổ", "Thổ"],
  ["Kiếm Phong Kim", "Kim"],
  ["Sơn Đầu Hỏa", "Hỏa"],
  ["Giản Hạ Thủy", "Thủy"],
  ["Thành Đầu Thổ", "Thổ"],
  ["Bạch Lạp Kim", "Kim"],
  ["Dương Liễu Mộc", "Mộc"],
  ["Tuyền Trung Thủy", "Thủy"],
  ["Ốc Thượng Thổ", "Thổ"],
  ["Tích Lịch Hỏa", "Hỏa"],
  ["Tùng Bách Mộc", "Mộc"],
  ["Trường Lưu Thủy", "Thủy"],
  ["Sa Trung Kim", "Kim"],
  ["Sơn Hạ Hỏa", "Hỏa"],
  ["Bình Địa Mộc", "Mộc"],
  ["Bích Thượng Thổ", "Thổ"],
  ["Kim Bạch Kim", "Kim"],
  ["Phúc Đăng Hỏa", "Hỏa"],
  ["Thiên Hà Thủy", "Thủy"],
  ["Đại Trạch Thổ", "Thổ"],
  ["Thoa Xuyến Kim", "Kim"],
  ["Tang Đố Mộc", "Mộc"],
  ["Đại Khê Thủy", "Thủy"],
  ["Sa Trung Thổ", "Thổ"],
  ["Thiên Thượng Hỏa", "Hỏa"],
  ["Thạch Lựu Mộc", "Mộc"],
  ["Đại Hải Thủy", "Thủy"],
];

export const MENH_CHU_BY_CHI = [
  "Tham Lang", // Tý
  "Cự Môn", // Sửu
  "Lộc Tồn", // Dần
  "Văn Khúc", // Mão
  "Liêm Trinh", // Thìn
  "Vũ Khúc", // Tỵ
  "Phá Quân", // Ngọ
  "Vũ Khúc", // Mùi
  "Liêm Trinh", // Thân
  "Văn Khúc", // Dậu
  "Lộc Tồn", // Tuất
  "Cự Môn", // Hợi
] as const;

export const THAN_CHU_BY_CHI = [
  "Linh Tinh", // Tý
  "Thiên Tướng", // Sửu
  "Thiên Lương", // Dần
  "Thiên Đồng", // Mão
  "Văn Xương", // Thìn
  "Thiên Cơ", // Tỵ
  "Hỏa Tinh", // Ngọ
  "Thiên Tướng", // Mùi
  "Thiên Lương", // Thân
  "Thiên Đồng", // Dậu
  "Văn Xương", // Tuất
  "Thiên Cơ", // Hợi
] as const;

export const LOC_TON_BY_CAN = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0] as const;

export const TRIET_BY_CAN_GROUP: ReadonlyArray<readonly [number, number]> = [
  [8, 9], // Giáp - Kỷ: Thân - Dậu
  [6, 7], // Ất - Canh: Ngọ - Mùi
  [4, 5], // Bính - Tân: Thìn - Tỵ
  [2, 3], // Đinh - Nhâm: Dần - Mão
  [0, 1], // Mậu - Quý: Tý - Sửu
];

export const THAI_TUE_RING = [
  "Thái Tuế",
  "Thiếu Dương",
  "Tang Môn",
  "Thiếu Âm",
  "Quan Phù",
  "Tử Phù",
  "Tuế Phá",
  "Long Đức",
  "Bạch Hổ",
  "Phúc Đức",
  "Điếu Khách",
  "Trực Phù",
] as const;

export const TU_HOA_BY_CAN: ReadonlyArray<readonly [string, string, string, string]> = [
  ["Liêm Trinh", "Phá Quân", "Vũ Khúc", "Thái Dương"], // Giáp
  ["Thiên Cơ", "Thiên Lương", "Tử Vi", "Thái Âm"], // Ất
  ["Thiên Đồng", "Thiên Cơ", "Văn Xương", "Liêm Trinh"], // Bính
  ["Thái Âm", "Thiên Đồng", "Thiên Cơ", "Cự Môn"], // Đinh
  ["Tham Lang", "Thái Âm", "Hữu Bật", "Thiên Cơ"], // Mậu
  ["Vũ Khúc", "Tham Lang", "Thiên Lương", "Văn Khúc"], // Kỷ
  ["Thái Dương", "Vũ Khúc", "Thiên Đồng", "Thái Âm"], // Canh
  ["Cự Môn", "Thái Dương", "Văn Khúc", "Văn Xương"], // Tân
  ["Thiên Lương", "Tử Vi", "Vũ Khúc", "Phá Quân"], // Nhâm
  ["Phá Quân", "Cự Môn", "Thái Âm", "Tham Lang"], // Quý
];

// Độ sáng 14 chính tinh theo 12 Địa Chi (index 0=Tý .. 11=Hợi)
export const STAR_BRIGHTNESS: Record<string, readonly StarBrightness[]> = {
  "Tử Vi": ["M", "Đ", "V", "B", "V", "B", "M", "Đ", "V", "B", "V", "B"],
  "Thiên Cơ": ["V", "Đ", "V", "M", "M", "H", "V", "Đ", "V", "M", "M", "H"],
  "Thái Dương": ["H", "H", "V", "V", "V", "M", "M", "Đ", "B", "B", "H", "H"],
  "Vũ Khúc": ["V", "M", "V", "H", "M", "Đ", "V", "M", "V", "H", "M", "Đ"],
  "Thiên Đồng": ["M", "Đ", "M", "V", "V", "B", "B", "Đ", "M", "H", "H", "V"],
  "Liêm Trinh": ["M", "Đ", "M", "H", "V", "V", "M", "Đ", "M", "H", "V", "V"],
  "Thiên Phủ": ["M", "V", "M", "Đ", "M", "V", "M", "V", "M", "Đ", "M", "V"],
  "Thái Âm": ["V", "Đ", "B", "B", "H", "H", "H", "Đ", "V", "M", "M", "M"],
  "Tham Lang": ["Đ", "M", "V", "H", "V", "H", "Đ", "M", "V", "H", "V", "H"],
  "Cự Môn": ["M", "Đ", "V", "M", "Đ", "H", "M", "Đ", "V", "M", "H", "V"],
  "Thiên Tướng": ["M", "V", "M", "Đ", "M", "V", "M", "V", "M", "Đ", "M", "V"],
  "Thiên Lương": ["V", "Đ", "M", "M", "V", "H", "M", "Đ", "M", "H", "V", "H"],
  "Thất Sát": ["M", "V", "M", "H", "Đ", "V", "M", "V", "M", "H", "Đ", "Đ"],
  "Phá Quân": ["M", "M", "V", "H", "V", "Đ", "M", "M", "V", "H", "V", "Đ"],
};
