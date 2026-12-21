import type { Metadata } from "next";
import { M_PLUS_1p, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const mPlus1p = M_PLUS_1p({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "nakario",
  description:
    "nakario — リサーチエンジニア / プログラマー。2026年 難読プログラミング言語デザインコンテスト優勝 (Opelang)。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${mPlus1p.variable} ${pixelifySans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
