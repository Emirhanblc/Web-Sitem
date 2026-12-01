import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { ThemeProvider } from "@/components/theme-provider";
import "../globals.css";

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
  metadataBase: new URL("https://www.emirhantalhabalci.com"),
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

export default function SiteLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="tr"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-full bg-[#FAFAFA] text-zinc-900 dark:bg-[#0B0F14] dark:text-zinc-100">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
