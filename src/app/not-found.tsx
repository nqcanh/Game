import Link from "next/link";
import { AppShell } from "@/frontend/components/ui/AppShell";

export default function NotFound() {
  return (
    <AppShell>
      <div className="glass-panel" style={{ textAlign: "center", marginTop: 24 }}>
        <h1 style={{ color: "var(--gold)" }}>404 — Không tìm thấy gian này</h1>
        <p>Trang bạn tìm không tồn tại hoặc đã di chuyển.</p>
        <Link href="/" className="btn btn-primary" style={{ textDecoration: "none" }}>
          🏮 Quay lại Chùa Linh 3D
        </Link>
      </div>
    </AppShell>
  );
}
