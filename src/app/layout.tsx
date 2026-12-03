import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Chùa Linh 3D — Huyền Học AI (Tử vi, Cân xương, Tarot, Hoàng đạo)",
  description:
    "Hành hương Chùa Linh 3D tương tác: Xin quẻ, Tử vi 12 cung, Cân xương, Tarot, Cung hoàng đạo, Bát tự & Thần số học với Gemini AI và giọng đọc tiếng Việt.",
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
