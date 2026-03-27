import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOUL ATLAS — あなたの魂の地図",
  description:
    "12星座と3種族から、本来の自分と社会適応のズレを発見する。動物占いのように軽く、でも深い自己理解に繋がるハイブリッド診断サービス。",
  openGraph: {
    title: "SOUL ATLAS — あなたの魂の地図",
    description: "12星座と3種族から、本来の自分と社会適応のズレを発見する。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
