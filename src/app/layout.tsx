import type { Metadata } from "next";
import { Playfair_Display, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Data Diary: Giải Mã Cơn Sốt Giá Cà Phê Tây Nguyên (2014 - 2026) | SGU",
  description:
    "Đồ Án Khám Phá Tri Thức KDD & Hồi Quy Thực Nghiệm Kinh Tế Lượng — Phong cách Tạp chí Khoa học Ivory Slate Academic — Bộ môn CNTT, Đại học Sài Gòn (SGU)",
  authors: [{ name: "SGU Data Intelligence Lab" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${playfairDisplay.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="h-full w-full overflow-hidden bg-[#18231f] font-sans text-teal-slate select-none">
        {children}
      </body>
    </html>
  );
}
