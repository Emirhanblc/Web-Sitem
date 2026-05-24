import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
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
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-white text-gray-900">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
