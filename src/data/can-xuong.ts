/**
 * Bảng trọng lượng Cân xương (tính bằng đơn vị nguyên "chỉ", 1 lượng = 10 chỉ)
 * để tránh sai số dấu phẩy động.
 *
 * LƯU Ý DỊ BẢN: Trong dân gian có nhiều dị bản bảng Cân xương (Bát Tự / Viên Thiên Cang).
 * Dữ liệu được tách riêng tại file này để bạn có thể dễ dàng thay đổi hoặc đối chiếu theo dị bản mong muốn.
 */

export interface WeightEntry {
  label: string;
  chi: number; // 1 lượng = 10 chỉ
}

export const YEAR_CAN_CHI_WEIGHTS: WeightEntry[] = [
  { label: 'Giáp Tý', chi: 12 }, { label: 'Ất Sửu', chi: 9 },  { label: 'Bính Dần', chi: 6 },  { label: 'Đinh Mão', chi: 7 },  { label: 'Mậu Thìn', chi: 12 },
  { label: 'Kỷ Tỵ', chi: 5 },   { label: 'Canh Ngọ', chi: 9 }, { label: 'Tân Mùi', chi: 8 },  { label: 'Nhâm Thân', chi: 7 }, { label: 'Quý Dậu', chi: 8 },
  { label: 'Giáp Tuất', chi: 15 },{ label: 'Ất Hợi', chi: 9 }, { label: 'Bính Tý', chi: 16 }, { label: 'Đinh Sửu', chi: 8 },  { label: 'Mậu Dần', chi: 8 },
  { label: 'Kỷ Mão', chi: 19 }, { label: 'Canh Thìn', chi: 12 },{ label: 'Tân Tỵ', chi: 6 },  { label: 'Nhâm Ngọ', chi: 8 },  { label: 'Quý Mùi', chi: 7 },
  { label: 'Giáp Thân', chi: 5 }, { label: 'Ất Dậu', chi: 15 },{ label: 'Bính Tuất', chi: 6 }, { label: 'Đinh Hợi', chi: 16 }, { label: 'Mậu Tý', chi: 15 },
  { label: 'Kỷ Sửu', chi: 7 },  { label: 'Canh Dần', chi: 9 }, { label: 'Tân Mão', chi: 12 }, { label: 'Nhâm Thìn', chi: 10 },{ label: 'Quý Tỵ', chi: 7 },
  { label: 'Giáp Ngọ', chi: 15 },{ label: 'Ất Mùi', chi: 6 },  { label: 'Bính Thân', chi: 5 }, { label: 'Đinh Dậu', chi: 14 }, { label: 'Mậu Tuất', chi: 14 },
  { label: 'Kỷ Hợi', chi: 9 },  { label: 'Canh Tý', chi: 7 },  { label: 'Tân Sửu', chi: 7 },  { label: 'Nhâm Dần', chi: 9 },  { label: 'Quý Mão', chi: 12 },
  { label: 'Giáp Thìn', chi: 8 },{ label: 'Ất Tỵ', chi: 7 },  { label: 'Bính Ngọ', chi: 13 }, { label: 'Đinh Mùi', chi: 5 },  { label: 'Mậu Thân', chi: 14 },
  { label: 'Kỷ Dậu', chi: 5 },  { label: 'Canh Tuất', chi: 9 },{ label: 'Tân Hợi', chi: 17 }, { label: 'Nhâm Tý', chi: 5 },   { label: 'Quý Sửu', chi: 7 },
  { label: 'Giáp Dần', chi: 12 },{ label: 'Ất Mão', chi: 8 },  { label: 'Bính Thìn', chi: 8 }, { label: 'Đinh Tỵ', chi: 6 },   { label: 'Mậu Ngọ', chi: 19 },
  { label: 'Kỷ Mùi', chi: 6 },  { label: 'Canh Thân', chi: 8 },{ label: 'Tân Dậu', chi: 16 }, { label: 'Nhâm Tuất', chi: 10 },{ label: 'Quý Hợi', chi: 7 }
];

// 12 tháng âm lịch (tháng 1 -> 12)
export const MONTH_WEIGHTS_CHI: number[] = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5];

// 30 ngày âm lịch (ngày 1 -> 30)
export const DAY_WEIGHTS_CHI: number[] = [
  5, 10, 8, 15, 16, 15, 8, 16, 8, 16,
  9, 17, 8, 17, 10, 8, 9, 18, 5, 15,
  10, 9, 8, 9, 15, 18, 7, 8, 16, 6
];

// 12 giờ âm lịch (Tý -> Hợi)
export const HOUR_WEIGHTS: WeightEntry[] = [
  { label: 'Giờ Tý (23h–01h)', chi: 16 },
  { label: 'Giờ Sửu (01h–03h)', chi: 6 },
  { label: 'Giờ Dần (03h–05h)', chi: 7 },
  { label: 'Giờ Mão (05h–07h)', chi: 10 },
  { label: 'Giờ Thìn (07h–09h)', chi: 9 },
  { label: 'Giờ Tỵ (09h–11h)', chi: 16 },
  { label: 'Giờ Ngọ (11h–13h)', chi: 10 },
  { label: 'Giờ Mùi (13h–15h)', chi: 8 },
  { label: 'Giờ Thân (15h–17h)', chi: 8 },
  { label: 'Giờ Dậu (17h–19h)', chi: 9 },
  { label: 'Giờ Tuất (19h–21h)', chi: 6 },
  { label: 'Giờ Hợi (21h–23h)', chi: 6 }
];

export interface CanXuongTier {
  title: string;
  meaning: string;
  stamp: string;
}

export function formatChiToLuong(totalChi: number): string {
  const luong = Math.floor(totalChi / 10);
  const chi = totalChi % 10;
  return `${luong} lượng ${chi} chỉ`;
}

export function getCanXuongInterpretation(totalChi: number): CanXuongTier {
  if (totalChi < 30) {
    return {
      title: 'Cân lượng nhẹ nhàng — Tự lập vươn xa',
      stamp: 'Bình',
      meaning: 'Người có tính cách độc lập, ưa tự mình trải nghiệm và học hỏi từ cuộc sống. Khi giữ tâm bình thản và kiên trì từng bước, vận trình càng về sau càng thêm ấm êm, vững chãi.'
    };
  }
  if (totalChi < 40) {
    return {
      title: 'Cân lượng thanh nhã — Cần mẫn sinh phúc',
      stamp: 'Trung cát',
      meaning: 'Bạn là người chân thành, biết tích lũy kinh nghiệm và trân trọng gia đình. Nhờ sự khéo léo trong giao tiếp và tinh thần cầu tiến, cuộc sống dần mở ra nhiều cơ hội tốt lành.'
    };
  }
  if (totalChi < 50) {
    return {
      title: 'Cân lượng hài hòa — Vững vàng hậu vận',
      stamp: 'Trung cát',
      meaning: 'Bản mệnh cân bằng, dễ gặp được bạn hiền và người đồng hành đáng tin cậy. Càng giữ được sự điềm tĩnh và lòng nhân hậu, công việc và đời sống tinh thần càng thêm sung túc.'
    };
  }
  if (totalChi < 60) {
    return {
      title: 'Cân lượng rạng rỡ — Phúc lộc song toàn',
      stamp: 'Thượng cát',
      meaning: 'Tư chất sáng suốt, có duyên với việc xây dựng tập thể và giúp đỡ mọi người. Đường đời có nhiều thuận lợi, gia đạo an vui và nhận được sự quý mến từ xung quanh.'
    };
  }
  return {
    title: 'Cân lượng viên mãn — Đại cát an khang',
    stamp: 'Thượng cát',
    meaning: 'Khí chất đĩnh đạc, tầm nhìn rộng mở và giàu lòng bao dung. Khi tiếp tục gieo nhân lành và sống điều độ, bạn dễ gặt hái nhiều niềm vui lớn cùng sự bình an bền lâu.'
  };
}
