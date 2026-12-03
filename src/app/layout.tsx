import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "The Hidden Subway Game — 3D City Roleplay & Heritage Temple",
  description:
    "Khám phá thành phố nhập vai 3D kết nối qua ga tàu điện ngầm ẩn, khu di sản Chùa Linh với Gemini AI, hệ thống nghề nghiệp, cửa hàng và nhiều người chơi trực tuyến.",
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
