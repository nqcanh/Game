export type ZodiacElement = 'Lửa' | 'Đất' | 'Khí' | 'Nước';

export interface ZodiacSign {
  id: string;
  name: string;
  symbol: string; // Kèm \uFE0E để tránh chuyển thành emoji
  element: ZodiacElement;
  dateRange: string;
  overview: string;
  message: string;
}

export const ZODIAC_SIGNS: ZodiacSign[] = [
  {
    id: 'aries',
    name: 'Bạch Dương',
    symbol: '♈\uFE0E',
    element: 'Lửa',
    dateRange: '21/03 – 19/04',
    overview: 'Nhiệt huyết, thẳng thắn và luôn sẵn sàng tiên phong trong những trải nghiệm mới mẻ.',
    message: 'Giữ ngọn lửa nhiệt tình nhưng thêm một nhịp lắng nghe sẽ giúp bạn đi xa hơn.'
  },
  {
    id: 'taurus',
    name: 'Kim Ngưu',
    symbol: '♉\uFE0E',
    element: 'Đất',
    dateRange: '20/04 – 20/05',
    overview: 'Điềm đạm, đáng tin cậy và biết tận hưởng những giá trị bền vững, giản dị.',
    message: 'Sự kiên trì từng ngày của bạn đang âm thầm vun đắp nên thành quả vững vàng.'
  },
  {
    id: 'gemini',
    name: 'Song Tử',
    symbol: '♊\uFE0E',
    element: 'Khí',
    dateRange: '21/05 – 20/06',
    overview: 'Hoạt bát, ham học hỏi và dễ kết nối mọi người bằng những câu chuyện thú vị.',
    message: 'Hãy chọn một điều bạn yêu thích nhất lúc này để tập trung và tỏa sáng.'
  },
  {
    id: 'cancer',
    name: 'Cự Giải',
    symbol: '♋\uFE0E',
    element: 'Nước',
    dateRange: '21/06 – 22/07',
    overview: 'Giàu tình cảm, tinh tế và luôn dành sự quan tâm ấm áp cho gia đình, bạn bè.',
    message: 'Đừng quên dành cho chính mình những phút giây nghỉ ngơi thật dịu dàng nhé.'
  },
  {
    id: 'leo',
    name: 'Sư Tử',
    symbol: '♌\uFE0E',
    element: 'Lửa',
    dateRange: '23/07 – 22/08',
    overview: 'Rộng lượng, tự tin và có khả năng truyền cảm hứng tích cực cho tập thể.',
    message: 'Sự ấm áp và chân thành của bạn luôn là điểm tựa vui vẻ cho người bên cạnh.'
  },
  {
    id: 'virgo',
    name: 'Xử Nữ',
    symbol: '♍\uFE0E',
    element: 'Đất',
    dateRange: '23/08 – 22/09',
    overview: 'Chu đáo, tỉ mỉ và luôn hướng tới sự hoàn thiện nhẹ nhàng trong từng việc nhỏ.',
    message: 'Hãy mỉm cười với những gì đã làm tốt hôm nay thay vì tự khắt khe quá mức.'
  },
  {
    id: 'libra',
    name: 'Thiên Bình',
    symbol: '♎\uFE0E',
    element: 'Khí',
    dateRange: '23/09 – 22/10',
    overview: 'Hài hòa, yêu cái đẹp và luôn khéo léo giữ sự công bằng trong các mối quan hệ.',
    message: 'Tin vào sự lựa chọn mang lại cảm giác bình yên cho lòng mình nhất.'
  },
  {
    id: 'scorpio',
    name: 'Bọ Cạp',
    symbol: '♏\uFE0E',
    element: 'Nước',
    dateRange: '23/10 – 21/11',
    overview: 'Sâu sắc, bản lĩnh và có khả năng tập trung cao độ vào mục tiêu đã chọn.',
    message: 'Sự tin tưởng và sẻ chia nhẹ nhàng sẽ mở ra những kết nối thật đáng quý.'
  },
  {
    id: 'sagittarius',
    name: 'Nhân Mã',
    symbol: '♐\uFE0E',
    element: 'Lửa',
    dateRange: '22/11 – 21/12',
    overview: 'Lạc quan, yêu tự do và luôn khao khát khám phá chân trời tri thức mới.',
    message: 'Mỗi bước đi với tâm thế vui vẻ đều mang lại cho bạn bài học tuyệt vời.'
  },
  {
    id: 'capricorn',
    name: 'Ma Kết',
    symbol: '♑\uFE0E',
    element: 'Đất',
    dateRange: '22/12 – 19/01',
    overview: 'Chín chắn, có trách nhiệm và kiên định trên hành trình xây dựng tương lai.',
    message: 'Cho phép bản thân thư giãn đôi chút sẽ giúp bạn nạp lại nguồn năng lượng bền bỉ.'
  },
  {
    id: 'aquarius',
    name: 'Bảo Bình',
    symbol: '♒\uFE0E',
    element: 'Khí',
    dateRange: '20/01 – 18/02',
    overview: 'Độc đáo, giàu ý tưởng nhân văn và luôn trân trọng tình bạn chân thành.',
    message: 'Sự sáng tạo của bạn sẽ lan tỏa mạnh mẽ khi được chia sẻ cùng những người đồng điệu.'
  },
  {
    id: 'pisces',
    name: 'Song Ngư',
    symbol: '♓\uFE0E',
    element: 'Nước',
    dateRange: '19/02 – 20/03',
    overview: 'Mơ mộng, giàu lòng trắc ẩn và có tâm hồn nghệ sĩ tinh tế.',
    message: 'Giữ đôi chân chạm đất nhẹ nhàng sẽ giúp những ước mơ đẹp của bạn thành hình.'
  }
];

export function getZodiacByDate(day: number, month: number): ZodiacSign {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return ZODIAC_SIGNS[0];
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return ZODIAC_SIGNS[1];
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return ZODIAC_SIGNS[2];
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return ZODIAC_SIGNS[3];
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return ZODIAC_SIGNS[4];
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return ZODIAC_SIGNS[5];
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return ZODIAC_SIGNS[6];
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return ZODIAC_SIGNS[7];
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return ZODIAC_SIGNS[8];
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return ZODIAC_SIGNS[9];
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return ZODIAC_SIGNS[10];
  return ZODIAC_SIGNS[11];
}
