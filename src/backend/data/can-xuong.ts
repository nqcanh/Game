// Bảng Cân Xương Tính Số (Xưng Cốt Toán Mệnh - Viên Thiên Cang).
// Đơn vị: tiền (1 lượng = 10 tiền).

/** 60 năm theo vòng Giáp Tý → Quý Hợi. */
export const YEAR_WEIGHT: readonly number[] = [
  12, 9, 6, 7, 12, 5, 9, 8, 7, 8, // Giáp Tý … Quý Dậu
  15, 9, 16, 8, 8, 19, 12, 6, 8, 7, // Giáp Tuất … Quý Mùi
  5, 15, 6, 16, 15, 7, 9, 12, 10, 7, // Giáp Thân … Quý Tỵ
  15, 6, 5, 14, 14, 9, 7, 7, 9, 12, // Giáp Ngọ … Quý Mão
  8, 7, 13, 5, 14, 5, 9, 17, 5, 7, // Giáp Thìn … Quý Sửu
  12, 8, 8, 6, 19, 6, 8, 16, 10, 7, // Giáp Dần … Quý Hợi
];

/** Tháng âm 1–12 (Viên Thiên Cang). */
export const MONTH_WEIGHT: readonly number[] = [6, 7, 18, 9, 5, 16, 9, 15, 18, 8, 9, 5];

/** Ngày âm 1–30 (đối chiếu chuẩn Viên Thiên Cang). */
export const DAY_WEIGHT: readonly number[] = [
  5, 10, 8, 15, 15, 15, 8, 16, 8, 16,
  9, 17, 8, 17, 10, 8, 9, 18, 5, 15,
  10, 9, 8, 9, 15, 18, 7, 8, 16, 6,
];

/** 12 canh giờ: Tý … Hợi (đối chiếu chuẩn Viên Thiên Cang). */
export const HOUR_WEIGHT: readonly number[] = [16, 6, 7, 10, 9, 16, 10, 6, 14, 9, 6, 6];

/**
 * Lời đoán cổ điển theo tổng lượng chỉ (Viên Thiên Cang).
 * Trình bày theo ngôn ngữ dễ hiểu để AI diễn giải bám sát nguồn, không tự bịa thơ.
 */
export const POEMS: Readonly<Record<number, string>> = {
  21: "Nhị lượng nhất tiền: Số nhiều bôn ba vất vả buổi đầu, cần tự lực cánh sinh và giữ tâm vững vàng.",
  22: "Nhị lượng nhị tiền: Thân hàn cốt lạnh, sớm lo kế sinh nhai, muộn về sau bớt lao lực hơn.",
  23: "Nhị lượng tam tiền: Mưu sự buổi đầu khó thành, ít nhờ cậy họ hàng, hợp lập nghiệp phương xa.",
  24: "Nhị lượng tứ tiền: Tuổi trẻ bươn chải xa quê, tự thân gây dựng thì hậu vận tạm yên ổn.",
  25: "Nhị lượng ngũ tiền: Số tự lập, gia nghiệp ít chỗ dựa, chịu khó cần kiệm sẽ dần tích lũy được.",
  26: "Nhị lượng lục tiền: Tiền vận gian truân, rời quê lập thân mới dễ gặp cơ hội chuyển biến.",
  27: "Nhị lượng thất tiền: Một đời tự lực mưu cầu, ít hợp làm ăn chung, trung niên mới dần vững.",
  28: "Nhị lượng bát tiền: Cuộc sống nhiều biến động như bèo dạt, biết nhẫn nại sẽ qua giai đoạn khó.",
  29: "Nhị lượng cửu tiền: Tiền vận còn lận đận, qua tuổi trung niên có bước chuyển tích cực hơn.",
  30: "Tam lượng: Lao tâm khổ tứ lúc trẻ, cần giữ chữ tín để trung hậu vận được an vui.",
  31: "Tam lượng nhất tiền: Đời sống bình dị, chăm chỉ làm ăn đủ ăn đủ mặc, hậu vận khá dần.",
  32: "Tam lượng nhị tiền: Tiền vận vất vả mưu sinh, từ trung niên trở đi tài lộc và công việc thuận lợi hơn.",
  33: "Tam lượng tam tiền: Ban đầu công danh tài lộc chưa tụ, sau tuổi trung niên dần hưng vượng.",
  34: "Tam lượng tứ tiền: Phúc lộc ở mức khá, hợp rời quê lập nghiệp hoặc mở rộng giao thiệp.",
  35: "Tam lượng ngũ tiền: Số tự thân lập nghiệp, tiền vận chưa tụ nhưng trung hậu vận y lộc đủ đầy.",
  36: "Tam lượng lục tiền: Không phải lo quá nhiều cơm áo, tự tay dựng nên sự nghiệp vững vàng.",
  37: "Tam lượng thất tiền: Có tài xoay xở, đi xa dễ gặp quý nhân, hậu vận thanh nhàn hơn tiền vận.",
  38: "Tam lượng bát tiền: Cốt cách thanh cao, có lộc công danh hoặc chuyên môn, càng về sau càng sáng.",
  39: "Tam lượng cửu tiền: Có chí tiến thủ nhưng buổi đầu dễ hao tâm, trung vận gặt hái thành quả.",
  40: "Tứ lượng: Phúc khí dồi dào, tuổi trẻ có lúc thăng trầm nhưng hậu vận an nhàn, tài lộc ổn định.",
  41: "Tứ lượng nhất tiền: Người có tài năng và bản lĩnh, trung niên phát đạt, được mọi người nể trọng.",
  42: "Tứ lượng nhị tiền: Số có danh vị và tài lộc, càng lớn tuổi phúc lộc càng tăng.",
  43: "Tứ lượng tam tiền: Tính cách cương trực, thông minh, làm việc gì cũng có quý nhân nâng đỡ.",
  44: "Tứ lượng tứ tiền: Tài lộc tự nhiên đến vào trung vận, gia đạo hòa thuận, hậu vận hưng vượng.",
  45: "Tứ lượng ngũ tiền: Số bôn ba nhưng có thành tựu lớn, hậu vận hưởng phúc con cháu.",
  46: "Tứ lượng lục tiền: Phúc dày lộc đủ, đi xa gặp thời, công danh tài chính đều hanh thông.",
  47: "Tứ lượng thất tiền: Vượng về công danh và gia đạo, tuổi cao càng thêm an lạc sung túc.",
  48: "Tứ lượng bát tiền: Tiền vận chưa thật rực rỡ nhưng từ trung vận trở đi công danh rạng rỡ.",
  49: "Tứ lượng cửu tiền: Số có phúc phần lớn, tự tay gây dựng cơ đồ, nhà cửa hưng thịnh.",
  50: "Ngũ lượng: Nửa đời đầu nhiều nỗ lực, trung vận gặp thời cơ tốt để phát triển bền vững.",
  51: "Ngũ lượng nhất tiền: Một đời thanh nhàn, tài lộc công danh tự thuận, ít phải lo âu.",
  52: "Ngũ lượng nhị tiền: Có uy tín và năng lực lãnh đạo, gia đình yên ấm, sự nghiệp vững bền.",
  53: "Ngũ lượng tam tiền: Số có phúc lộc lớn, mưu sự dễ thành, tài sản tích tụ theo năm tháng.",
  54: "Ngũ lượng tứ tiền: Thông tuệ, có học thức và địa vị, trọn đời hưởng phúc thanh cao.",
  55: "Ngũ lượng ngũ tiền: Tuổi trẻ chăm chỉ, trung vận rực rỡ cả công danh lẫn tài chính.",
  56: "Ngũ lượng lục tiền: Phúc lộc song toàn, làm ăn thuận lợi, gia đạo thịnh vượng.",
  57: "Ngũ lượng thất tiền: Có danh vọng và quyền uy, được nhiều người kính trọng, hậu vận viên mãn.",
  58: "Ngũ lượng bát tiền: Công danh phú quý tự nhiên thành, một đời thuận lợi nhiều mặt.",
  59: "Ngũ lượng cửu tiền: Tài hoa xuất chúng, dễ đạt vị trí cao nếu giữ vững đạo đức và sự khiêm cung.",
  60: "Lục lượng: Phúc lộc rất lớn, công danh rạng rỡ, gia môn hưng vượng lâu dài.",
  61: "Lục lượng nhất tiền: Học vấn và tài năng nổi trội, công danh hiển đạt, tài lộc dồi dào.",
  62: "Lục lượng nhị tiền: Phúc đức tổ tiên dày, công danh rộng mở, cuộc sống sung túc an vui.",
  63: "Lục lượng tam tiền: Số cực quý, quyền lộc song toàn, danh tiếng lan xa.",
  64: "Lục lượng tứ tiền: Số quyền quý hiếm có, uy danh hưng thịnh, một đời vinh hiển.",
  65: "Lục lượng ngũ tiền: Phúc lộc sâu dày, công thành danh toại, giàu sang bền vững.",
  66: "Lục lượng lục tiền: Đại phú đại quý, mưu sự hanh thông, y lộc trọn vẹn.",
  67: "Lục lượng thất tiền: Sinh ra đã mang phúc khí lớn, công danh phú quý tự nhiên viên mãn.",
  68: "Lục lượng bát tiền: Số đại cát, cơ nghiệp vững chãi, phúc lộc truyền đời.",
  69: "Lục lượng cửu tiền: Vinh hoa phú quý bậc nhất, danh lộc đều vượt trội.",
  70: "Thất lượng: Phước lộc cực lớn, không cần lo toan thái quá mà y lộc vẫn đầy đủ vinh hiển.",
  71: "Thất lượng nhất tiền: Số cực hiếm, cốt cách phi phàm, trọn đời tiêu diêu và hưng long.",
  72: "Thất lượng nhị tiền: Đỉnh cao phúc lộc theo sách cổ, công danh và tài đức cùng viên mãn.",
};
