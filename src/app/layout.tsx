import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Data Diary: Giải Mã Cơn Sốt Giá Cà Phê Tây Nguyên (2014 - 2026) | SGU",
  description:
    "Đồ Án Khám Phá Tri Thức KDD & Hồi Quy Thực Nghiệm Kinh Tế Lượng - Bộ môn CNTT, Đại học Sài Gòn (SGU)",
  authors: [{ name: "SGU Data Science Team" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${plusJakartaSans.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="h-full w-full overflow-hidden bg-espresso-dark font-body text-cream-text select-none">
        {children}
      </body>
    </html>
  );
}
