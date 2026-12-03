import Link from "next/link";
import type { ReactNode } from "react";

const NAV_LINKS = [
  { href: "/", label: "🏮 Chùa 3D" },
  { href: "/tu-vi", label: "Tử vi" },
  { href: "/can-xuong", label: "Cân xương" },
  { href: "/tarot", label: "Tarot" },
  { href: "/cung-hoang-dao", label: "Hoàng đạo" },
  { href: "/bat-tu", label: "Bát tự" },
  { href: "/than-so-hoc", label: "Thần số" },
  { href: "/history", label: "Lịch sử" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="subpage-shell">
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand">
            🏮 Chùa Linh — Huyền Học AI
          </Link>
          <nav aria-label="Điều hướng chính" className="main-nav">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="main-content" className="subpage-main">
        {children}
      </main>
    </div>
  );
}
