"use client";

import { motion } from "framer-motion";
import { Code } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Locale } from "@/lib/translations";
import { ThemeToggle } from "./theme-toggle";

const LOCALES: { code: Locale; label: string }[] = [
  { code: "tr", label: "TR" },
  { code: "en", label: "EN" },
  { code: "de", label: "AL" },
];

export function NavBar() {
  const { t, locale, setLocale } = useLanguage();

  const navLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.projects, href: "/#projects" },
    { label: t.nav.experience, href: "/#experience" },
    { label: t.nav.blog, href: `/${locale}/blog` },
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur-md dark:border-zinc-800 dark:bg-[#0B0F14]/90"
    >
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-black tracking-tight shrink-0 dark:text-zinc-100">
          <div className="w-8 h-8 rounded-full bg-[#00e599] flex items-center justify-center text-black">
            <Code size={16} strokeWidth={2.5} />
          </div>
          Emirhan Talha BALCI
        </Link>

        {/* Center nav */}
        <nav className="hidden lg:flex space-x-8 items-center absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-500 hover:text-black transition-colors dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side — CTA + language switcher */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          {/* Language buttons */}
          <div className="flex items-center gap-1 border border-gray-200 rounded-full px-1 py-1 dark:border-zinc-700">
            {LOCALES.map(({ code, label }) => (
              <button
                key={code}
                onClick={() => setLocale(code)}
                className={`px-2 sm:px-3 py-1 text-xs sm:text-sm font-bold rounded-full transition-all ${
                  locale === code
                    ? "bg-[#00e599] text-black shadow-sm"
                    : "text-gray-400 hover:text-black dark:text-zinc-500 dark:hover:text-zinc-100"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <ThemeToggle />

          {/* CTA */}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-black hover:bg-gray-800 rounded-full transition-all group dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            {t.nav.cta}
            <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>
    </motion.header>
  );
}
