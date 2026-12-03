import Link from "next/link";
import { TempleGameClient } from "@/frontend/components/game/TempleGameClient";
import { HistoryClient } from "@/frontend/components/reading/HistoryClient";
import { ReadingClient } from "@/frontend/components/reading/ReadingClient";
import { AppShell } from "@/frontend/components/ui/AppShell";
import type { FortuneType } from "@/shared/constants/fortune";

function FortuneSubPage({
  title,
  subtitle,
  type,
}: {
  title: string;
  subtitle: string;
  type: FortuneType;
}) {
  return (
    <AppShell>
      <div className="page-top">
        <Link href="/">← Quay lại Chùa Linh 3D</Link>
        <h1>{title}</h1>
        <p className="subpage-subtitle">{subtitle}</p>
      </div>
      <ReadingClient type={type} />
    </AppShell>
  );
}

export function HomePage() {
  return <TempleGameClient />;
}

export function CanXuongPage() {
  return (
    <FortuneSubPage
      title="⚖️ Cân xương tính số"
      subtitle="Quy đổi dương lịch sang âm lịch, tính lượng chỉ xương theo Viên Thiên Cang và luận giải."
      type="can-xuong"
    />
  );
}

export function TarotPage() {
  return (
    <FortuneSubPage
      title="🃏 Trải bài Tarot"
      subtitle="Xáo bài bằng nguồn ngẫu nhiên mật mã, tự chọn lá bài úp và nghe luận giải."
      type="tarot"
    />
  );
}

export function CungHoangDaoPage() {
  return (
    <FortuneSubPage
      title="✨ Cung hoàng đạo"
      subtitle="Xem vận trình theo cung hoàng đạo hoặc kiểm tra độ hòa hợp giữa hai cung."
      type="zodiac"
    />
  );
}

export function TuViPage() {
  return (
    <FortuneSubPage
      title="📜 Tử vi 12 cung"
      subtitle="Lập lá số 12 cung chuẩn Tử Vi Đẩu Số Tân Biên trước khi luận giải theo chủ đề và lưu niên."
      type="tu-vi"
    />
  );
}

export function BatTuPage() {
  return (
    <FortuneSubPage
      title="🧭 Bát tự Tứ trụ"
      subtitle="Xác định 4 trụ Năm – Tháng – Ngày – Giờ, Nhật chủ và tỷ lệ Ngũ hành."
      type="bat-tu"
    />
  );
}

export function ThanSoHocPage() {
  return (
    <FortuneSubPage
      title="🔢 Thần số học"
      subtitle="Tính Số chủ đạo, Số ngày sinh, Năm cá nhân và Số định mệnh theo Pythagoras."
      type="than-so-hoc"
    />
  );
}

export function HistoryPage() {
  return (
    <AppShell>
      <div className="page-top">
        <Link href="/">← Quay lại Chùa Linh 3D</Link>
        <h1>📜 Lịch sử hành hương</h1>
      </div>
      <HistoryClient />
    </AppShell>
  );
}
