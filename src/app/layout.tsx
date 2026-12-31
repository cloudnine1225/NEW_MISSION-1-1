import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moodmap (무드맵) — 기분에 맞는 국내 여행지 추천 서비스",
  description:
    "지금 당신의 마음에 어울리는 국내 여행지와 지역 여행 지원 혜택을 발견할 수 있도록 돕는 Moodmap 서비스입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans font-medium antialiased">
        {children}
      </body>
    </html>
  );
}
