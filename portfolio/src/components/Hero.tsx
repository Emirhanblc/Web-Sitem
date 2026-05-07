"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-start justify-center overflow-hidden px-6 pt-24 pb-32">

      {/* Diffused radial glow — deep indigo, barely perceptible */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 select-none"
      >
        <div
          style={{
            position: "absolute",
            top: "-10%",
            left: "5%",
            width: "680px",
            height: "680px",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(79,70,229,0.09) 0%, rgba(99,102,241,0.04) 40%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-5xl">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 duration-1000" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
          </span>
          <span className="text-xs tracking-wide text-zinc-400">
            Staj &amp; İş Tekliflerine Açık
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-5xl font-semibold leading-[1.1] tracking-[-0.03em] text-white sm:text-6xl md:text-7xl"
        >
          Emirhan Talha BALCI.
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.26, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-4 text-2xl font-medium tracking-[-0.02em] text-zinc-400 sm:text-3xl md:text-4xl"
        >
          Bilgisayar Mühendisliği Öğrencisi
          <br />
          <span className="text-zinc-300">&amp; AI Developer.</span>
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-8 max-w-xl text-base leading-relaxed text-zinc-400"
        >
          Machine Learning ve modern software engineering&apos;in kesişiminde
          çalışarak data-driven ve scalable sistemler inşa ediyorum.
          Karmaşık veriyi değer yaratan ürünlere dönüştürmeyi hedefliyorum.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.42, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href="/#projects"
            className="inline-flex h-10 items-center rounded-md bg-zinc-100 px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-white"
          >
            Projeleri İncele
          </a>
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-zinc-700 px-5 text-sm font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-zinc-100"
          >
            <Download size={13} strokeWidth={1.75} />
            CV İndir
          </a>
          <a
            href="https://github.com/Emirhanblc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center rounded-md border border-zinc-800 px-5 text-sm font-medium text-zinc-500 transition-colors hover:border-zinc-700 hover:text-zinc-300"
          >
            GitHub
          </a>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.55, ease: [0.21, 0.47, 0.32, 0.98] }}
          style={{ transformOrigin: "left" }}
          className="mt-20 h-px w-full bg-zinc-800"
        />
      </div>
    </section>
  );
}
