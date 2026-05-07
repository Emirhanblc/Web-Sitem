"use client";

import {
  Brain,
  Code2,
  Database,
  Activity,
  FlaskConical,
  Terminal,
  Globe,
  Palette,
  type LucideIcon,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Tech {
  label: string;
  Icon: LucideIcon;
}

interface Category {
  label: string;
  eyebrow: string;
  techs: Tech[];
}

const categories: Category[] = [
  {
    label: "Data & AI",
    eyebrow: "Veri Bilimi ve Makine Öğrenmesi",
    techs: [
      { label: "Python",            Icon: Code2        },
      { label: "Machine Learning",  Icon: Brain        },
      { label: "NumPy",             Icon: Activity     },
      { label: "Pandas",            Icon: Database     },
      { label: "SciPy",             Icon: FlaskConical },
    ],
  },
  {
    label: "Systems & Web",
    eyebrow: "Sistem ve Web Geliştirme",
    techs: [
      { label: "Linux (Ubuntu)", Icon: Terminal },
      { label: "Next.js",        Icon: Globe    },
      { label: "Tailwind CSS",   Icon: Palette  },
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const EASE = [0.21, 0.47, 0.32, 0.98] as [number, number, number, number];

const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const badgeVariants = {
  hidden:  { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

export function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stack" ref={ref} className="px-6 py-28">
      <div className="mx-auto max-w-5xl">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-600">
            Teknik Yetkinlikler
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Tech Stack
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Güvenilir sistemler geliştirmek ve production ortamına taşımak için
            kullandığım odaklı araç ve teknoloji seti.
          </p>
        </motion.div>

        {/* Category cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.label}
              variants={cardVariants}
              className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur-md"
            >
              {/* Card header */}
              <div className="mb-6">
                <p className="text-xs font-medium uppercase tracking-widest text-zinc-600">
                  {cat.eyebrow}
                </p>
                <h3 className="mt-1 text-base font-semibold tracking-tight text-zinc-100">
                  {cat.label}
                </h3>
              </div>

              {/* Badge grid — staggered */}
              <motion.div
                variants={containerVariants}
                className="flex flex-wrap gap-2"
              >
                {cat.techs.map(({ label, Icon }) => (
                  <motion.span
                    key={label}
                    variants={badgeVariants}
                    className="group inline-flex cursor-default items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-sm text-zinc-400 transition-all duration-200 hover:scale-105 hover:border-zinc-700 hover:bg-zinc-800/70 hover:text-zinc-100 hover:shadow-[0_0_12px_rgba(255,255,255,0.04)]"
                  >
                    <Icon
                      size={14}
                      strokeWidth={1.75}
                      className="flex-shrink-0 text-zinc-600 transition-colors duration-200 group-hover:text-zinc-300"
                    />
                    {label}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
