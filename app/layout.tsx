import type { Metadata } from "next";
import { Cairo, Amiri_Quran } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const amiriQuran = Amiri_Quran({
  subsets: ["arabic"],
  weight: ["400"],
  variable: "--font-amiri-quran",
  display: "swap",
});

export const metadata: Metadata = {
  title: "سَنَد | رحلتك في طلب العلم",
  description: "منصة لتنظيم مصادر العلم الشرعي والمسارات العلمية.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${amiriQuran.variable}`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
