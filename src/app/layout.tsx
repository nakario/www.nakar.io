import type { Metadata } from "next";
import { M_PLUS_1p, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const mPlus1p = M_PLUS_1p({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-sans",
  display: "swap",
  preload: false,
});

const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-pixel",
  display: "swap",
  preload: false,
});

const siteTitle = "nakario";
const siteDescription =
  "nakario — リサーチエンジニア / プログラマー。2026年 難読プログラミング言語デザインコンテスト優勝 (Opelang)。";

export const metadata: Metadata = {
  metadataBase: new URL("https://nakar.io"),
  title: siteTitle,
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://nakar.io",
    siteName: siteTitle,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "nakario — 2026年 難読プログラミング言語デザインコンテスト優勝 (Opelang)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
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
