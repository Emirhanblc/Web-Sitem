"use client";

import { FadeIn } from "./FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";

const isCurrent = [true, true, false, false];

export function Experience() {
  const { t } = useLanguage();
  const e = t.experience;
  const titleLines = e.title.split("\n");

  return (
    <section id="experience" className="bg-[#FAFAFA] py-24 dark:bg-[#0B0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          <FadeIn className="lg:col-span-4">
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-zinc-950 lg:sticky lg:top-24 dark:text-zinc-50">
              {titleLines[0]}<br />{titleLines[1]}
            </h2>
          </FadeIn>

          <div className="lg:col-span-8">
            <div className="relative ml-4 border-l border-zinc-200 lg:ml-0 dark:border-zinc-800">
              {e.items.map((entry, i) => (
                <FadeIn key={entry.title} delay={i * 0.08}>
                  <div className="mb-16 ml-10 relative group last:mb-0">
                    <span className={`absolute -left-[47px] top-1 h-3.5 w-3.5 rounded-full ring-4 ring-[#FAFAFA] transition-transform group-hover:scale-125 dark:ring-[#0B0F14] ${
                      isCurrent[i] ? "bg-emerald-500" : "bg-zinc-400 dark:bg-zinc-600"
                    }`} />
                    <div className="mb-2 text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <time>{entry.period}</time>
                    </div>
                    <h3 className="mb-1 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">{entry.title}</h3>
                    <p className="text-base font-medium text-gray-500 mb-4 dark:text-zinc-400">{entry.organization}</p>
                    <p className="text-gray-600 text-lg leading-relaxed dark:text-zinc-400">{entry.description}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
