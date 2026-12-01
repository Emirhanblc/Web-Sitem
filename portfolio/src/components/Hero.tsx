"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/contexts/LanguageContext";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;

function LinkedInIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

export function Hero() {
  const { t } = useLanguage();
  const h = t.hero;

  return (
    <header className="relative flex min-h-screen items-center overflow-hidden bg-[#FAFAFA] pt-20 dark:bg-[#0B0F14]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.32] dark:opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(113,113,122,0.45) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "linear-gradient(to bottom, black, transparent 88%)",
        }}
      />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-8 h-80 w-80 rounded-full bg-emerald-500/10 blur-3xl sm:h-[28rem] sm:w-[28rem]" />
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">

          {/* Left column */}
          <div className="lg:col-span-7 relative z-10">

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{h.badge}</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE }}
              className="mb-6 text-3xl font-bold leading-[1.12] tracking-tight text-zinc-950 sm:text-4xl lg:text-5xl dark:text-zinc-50"
            >
              {h.heading1}{" "}
              <span className="text-emerald-600 dark:text-emerald-400">{h.heading2}</span>{" "}
              <span className="text-zinc-500 dark:text-zinc-400">{h.heading3}</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.26, ease: EASE }}
              className="mb-8 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400"
            >
              {h.description}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                href="/#projects"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
              >
                {h.ctaProjects}
                <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                href="/cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-emerald-500/50 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-200"
              >
                <Download size={16} strokeWidth={2} className="group-hover:translate-y-0.5 transition-transform" />
                {h.ctaCV}
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.42, ease: EASE }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <span className="mr-1 text-sm font-medium text-zinc-700 dark:text-zinc-300">{h.findMe}</span>
              <a href="https://www.linkedin.com/in/emirhan-talha-b-886b2b265/" target="_blank" rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                <LinkedInIcon />
              </a>
              <a href="https://github.com/Emirhanblc" target="_blank" rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                <GitHubIcon />
              </a>
              <a href="mailto:emirhan_balci@hotmail.com"
                aria-label="E-posta"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                <MailIcon />
              </a>
            </motion.div>
          </div>

          {/* Right column — profile photo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: EASE }}
            className="mt-12 lg:col-span-5 lg:mt-0"
          >
            <div className="relative mx-auto w-full max-w-[360px] lg:max-w-[400px]">
              <div aria-hidden className="absolute inset-6 rounded-full bg-emerald-500/15 blur-3xl" />
              <div className="relative aspect-[4/5] max-h-[calc(100vh-8rem)] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-2xl ring-1 ring-emerald-500/20 dark:border-zinc-800 dark:bg-zinc-900">
                <Image
                  src="/profile.png"
                  alt="Emirhan Talha BALCI"
                  fill
                  priority
                  sizes="(max-width: 1024px) 360px, 400px"
                  className="h-full w-full object-cover object-[center_30%]"
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </header>
  );
}
