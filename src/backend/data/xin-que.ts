export type XinQueTopicId = "tinh-duyen" | "su-nghiep" | "tai-loc" | "suc-khoe";
export type FortuneLevel = "Thượng cát" | "Trung cát" | "Bình";

export interface XinQueItem {
  number: number;
  title: string;
  level: FortuneLevel;
  meaning: string;
  luckyNumber: string;
  luckyColor: string;
}

export interface XinQueTopicGroup {
  id: XinQueTopicId;
  label: string;
  items: XinQueItem[];
}

export const XIN_QUE_TOPICS: Record<XinQueTopicId, XinQueTopicGroup> = {
  "tinh-duyen": {
    id: "tinh-duyen",
    label: "Tình duyên",
    items: [
      {
        number: 8,
        title: "Hoa Mai Gặp Nắng",
        level: "Thượng cát",
        meaning:
          "Nhân duyên hài hòa như cành mai đón nắng ấm đầu xuân. Một lời hỏi thăm chân thành hôm nay dễ mở ra sự gắn kết dịu dàng và bền lâu.",
        luckyNumber: "06",
        luckyColor: "Hồng đào",
      },
      {
        number: 18,
        title: "Trăng Sáng Gương Trong",
        level: "Thượng cát",
        meaning:
          "Tình cảm gia đình và bằng hữu thêm khắng khít nhờ sự lắng nghe. Dành thời gian trò chuyện nhẹ nhàng sẽ giúp đôi bên thấu hiểu nhau hơn.",
        luckyNumber: "15",
        luckyColor: "Vàng ấm",
      },
      {
        number: 33,
        title: "Gió Xuân Dịu Nhẹ",
        level: "Trung cát",
        meaning:
          "Chuyện tình cảm tiến triển từ tốn nhưng vững vàng. Sự kiên nhẫn và nụ cười cởi mở sẽ mang đến thiện cảm tự nhiên từ người xung quanh.",
        luckyNumber: "09",
        luckyColor: "Giấy kem",
      },
      {
        number: 52,
        title: "Nhịp Cầu Tương Tri",
        level: "Trung cát",
        meaning:
          "Có dịp gặp gỡ người đồng điệu trong một buổi sum họp ấm cúng. Cứ chia sẻ niềm vui giản dị, điều tốt đẹp sẽ đến đúng lúc.",
        luckyNumber: "22",
        luckyColor: "Đỏ son",
      },
      {
        number: 71,
        title: "Tĩnh Tâm An Hòa",
        level: "Bình",
        meaning:
          "Khoảng lặng êm đềm để bạn chăm chút cảm xúc của chính mình. Khi lòng bình yên, những mối nhân duyên lành tự khắc tìm về.",
        luckyNumber: "11",
        luckyColor: "Xanh ngọc",
      },
    ],
  },
  "su-nghiep": {
    id: "su-nghiep",
    label: "Sự nghiệp",
    items: [
      {
        number: 12,
        title: "Bút Hoa Khai Sáng",
        level: "Thượng cát",
        meaning:
          "Ý tưởng mới mẻ nhận được sự ủng hộ từ đồng nghiệp và bạn bè. Đây là thời điểm thuận lợi để khởi đầu kế hoạch học hỏi bạn đã ấp ủ.",
        luckyNumber: "08",
        luckyColor: "Vàng kim",
      },
      {
        number: 28,
        title: "Thuận Buồm Xuôi Gió",
        level: "Thượng cát",
        meaning:
          "Công việc hanh thông, những vướng mắc nhỏ dần được tháo gỡ. Tinh thần hợp tác và sự chỉn chu sẽ đem lại thành quả đáng mừng.",
        luckyNumber: "18",
        luckyColor: "Xanh lam",
      },
      {
        number: 45,
        title: "Từng Bước Vững Chãi",
        level: "Trung cát",
        meaning:
          "Thành tựu đến từ sự bền bỉ mỗi ngày. Hãy sắp xếp thứ tự ưu tiên rõ ràng, hoàn thành từng việc nhỏ để tạo đà tiến xa.",
        luckyNumber: "04",
        luckyColor: "Nâu trầm",
      },
      {
        number: 64,
        title: "Quý Nhân Đồng Hành",
        level: "Trung cát",
        meaning:
          "Một lời gợi ý hữu ích từ người đi trước giúp bạn nhìn sáng rõ hướng đi. Đừng ngại trao đổi và trau dồi thêm kỹ năng mới.",
        luckyNumber: "27",
        luckyColor: "Đỏ thẫm",
      },
      {
        number: 83,
        title: "Tích Lũy Nội Lực",
        level: "Bình",
        meaning:
          "Nhịp độ công việc ổn định, phù hợp để củng cố nền tảng và nghỉ ngơi điều độ. Giữ tâm thế lạc quan sẽ giúp bạn vững vàng trước chặng mới.",
        luckyNumber: "12",
        luckyColor: "Kem ấm",
      },
    ],
  },
  "tai-loc": {
    id: "tai-loc",
    label: "Tài lộc",
    items: [
      {
        number: 9,
        title: "Kim Ngọc Mãn Đường",
        level: "Thượng cát",
        meaning:
          "Vận khí tươi sáng, mang lại nhiều niềm vui và lộc nhỏ bất ngờ. Sự hào phóng và sẻ chia niềm vui giúp lộc lành thêm lan tỏa.",
        luckyNumber: "88",
        luckyColor: "Vàng kim",
      },
      {
        number: 26,
        title: "Mưa Xuân Tưới Mát",
        level: "Thượng cát",
        meaning:
          "Những nỗ lực chăm chỉ thời gian qua bắt đầu đơm hoa kết trái. Hãy trân trọng từng thành quả nhỏ và duy trì nếp sống cân đối.",
        luckyNumber: "68",
        luckyColor: "Đỏ son",
      },
      {
        number: 49,
        title: "Lộc Biếc Đầu Cành",
        level: "Trung cát",
        meaning:
          "Có tin vui nhỏ về quà tặng hoặc cơ hội giao lưu thú vị. Cứ bình tĩnh đón nhận và giữ sự minh bạch trong mọi việc.",
        luckyNumber: "16",
        luckyColor: "Xanh lục",
      },
      {
        number: 67,
        title: "An Nhiên Đủ Đầy",
        level: "Trung cát",
        meaning:
          "Nhịp sinh hoạt hài hòa giúp cuộc sống nhẹ nhàng, ít âu lo. Lập một kế hoạch đơn giản sẽ giúp bạn thêm chủ động.",
        luckyNumber: "05",
        luckyColor: "Cam đất",
      },
      {
        number: 91,
        title: "Bình An Là Lộc",
        level: "Bình",
        meaning:
          "Vận tài giữ ở mức êm đềm, ổn định. Niềm vui sum vầy bên gia đình chính là món quà quý giá nhất.",
        luckyNumber: "10",
        luckyColor: "Giấy kem",
      },
    ],
  },
  "suc-khoe": {
    id: "suc-khoe",
    label: "Sức khỏe",
    items: [
      {
        number: 3,
        title: "Thân Tâm An Khang",
        level: "Thượng cát",
        meaning:
          "Tinh thần phấn chấn, tràn đầy sinh khí. Duy trì thói quen dạo bộ hít thở không khí trong lành mỗi ngày nhé.",
        luckyNumber: "03",
        luckyColor: "Xanh lục",
      },
      {
        number: 19,
        title: "Nắng Ấm Ban Mai",
        level: "Thượng cát",
        meaning:
          "Nhịp sinh hoạt điều độ mang lại giấc ngủ êm và tâm trạng vui tươi. Tiếp tục lắng nghe cơ thể mỗi sáng.",
        luckyNumber: "19",
        luckyColor: "Vàng nhạt",
      },
      {
        number: 41,
        title: "Suối Nguồn Tươi Mát",
        level: "Trung cát",
        meaning:
          "Cơ thể đón nhận tốt những thói quen lành mạnh như uống đủ nước và vận động nhẹ. Mỗi ngày một chút thư giãn sẽ giúp bạn thêm dẻo dai.",
        luckyNumber: "07",
        luckyColor: "Xanh ngọc",
      },
      {
        number: 58,
        title: "Thư Thái Nhẹ Lòng",
        level: "Trung cát",
        meaning:
          "Buông bớt bộn bề giúp tâm trí nhẹ nhõm hơn rất nhiều. Hãy dành thời gian nghe nhạc êm hoặc trò chuyện cùng người thân.",
        luckyNumber: "21",
        luckyColor: "Tím nhạt",
      },
      {
        number: 88,
        title: "Điều Độ Bình Yên",
        level: "Bình",
        meaning:
          "Trạng thái ổn định nhờ biết cân bằng giữa làm việc và nghỉ ngơi. Chúc bạn luôn giữ được sự bình an trong từng khoảnh khắc.",
        luckyNumber: "14",
        luckyColor: "Kem ấm",
      },
    ],
  },
};
