import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ZaloWidget from "@/components/ZaloWidget";
import StickyBookingBar from "@/components/StickyBookingBar";

export const metadata: Metadata = {
  title: {
    default: "DS LAN SPA — Chuyên gia điều trị nám Thủ Dầu Một, Bình Dương",
    template: "%s | DS LAN SPA",
  },
  description:
    "Spa chuyên sâu điều trị nám da mặt tại Phú Lợi, Thủ Dầu Một, Bình Dương. Thăm khám phân loại nám cá nhân hoá trước mỗi liệu trình. Tư vấn miễn phí.",
  keywords: ["điều trị nám", "spa nám Bình Dương", "trị nám Thủ Dầu Một", "nám sau sinh", "DS LAN SPA"],
  openGraph: {
    title: "DS LAN SPA — Chuyên gia điều trị nám Bình Dương",
    description: "Spa chuyên sâu điều trị nám da mặt tại Phú Lợi, Thủ Dầu Một. Thăm khám phân loại nám miễn phí.",
    type: "website",
    locale: "vi_VN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className="h-full scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ZaloWidget />
        <StickyBookingBar />
      </body>
    </html>
  );
}
