import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { BackgroundEffect } from "@/components/BackgroundEffect";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Emirhan Talha BALCI | Bilgisayar Mühendisliği & Yapay Zeka",
  description:
    "Kocaeli Üniversitesi Bilgisayar Mühendisliği öğrencisi. Yapay zeka, veri bilimi ve modern web teknolojileri üzerine çalışmalar yapıyorum.",
  openGraph: {
    title: "Emirhan Talha BALCI | Bilgisayar Mühendisliği & Yapay Zeka",
    description:
      "Kocaeli Üniversitesi Bilgisayar Mühendisliği öğrencisi. Yapay zeka, veri bilimi ve modern web teknolojileri üzerine çalışmalar yapıyorum.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-[#09090b] text-[#fafafa]">
        <BackgroundEffect />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}
