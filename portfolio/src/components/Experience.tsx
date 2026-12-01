"use client";

import { FadeIn } from "./FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";

const isCurrent = [true, true, false, false];

export function Experience() {
  const { t } = useLanguage();
  const e = t.experience;
  const titleLines = e.title.split("\n");

  return (
    <section id="experience" className="py-24 bg-white dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">

          <FadeIn className="lg:col-span-4">
            <h2 className="text-4xl font-extrabold text-black lg:sticky lg:top-24 leading-tight dark:text-zinc-100">
              {titleLines[0]}<br />{titleLines[1]}
            </h2>
          </FadeIn>

          <div className="lg:col-span-8">
            <div className="relative border-l-4 border-gray-200 ml-4 lg:ml-0 dark:border-zinc-800">
              {e.items.map((entry, i) => (
                <FadeIn key={entry.title} delay={i * 0.08}>
                  <div className="mb-16 ml-10 relative group last:mb-0">
                    <span className={`absolute -left-[46px] top-1 h-6 w-6 rounded-full border-4 border-white shadow-sm transition-transform group-hover:scale-125 dark:border-zinc-950 ${
                      isCurrent[i] ? "bg-[#00e599]" : "bg-black"
                    }`} />
                    <div className="text-sm font-bold text-black uppercase tracking-wider mb-2 dark:text-emerald-400">
                      <time>{entry.period}</time>
                    </div>
                    <h3 className="text-2xl font-extrabold text-black mb-1 dark:text-zinc-100">{entry.title}</h3>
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
