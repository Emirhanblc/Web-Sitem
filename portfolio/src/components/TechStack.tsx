"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";

const skillsByCategory = [
  ["Python", "Next.js", "React", "TypeScript", "C++"],
  ["Pandas", "NumPy", "TensorFlow", "Scikit-learn", "SciPy"],
  ["Git", "Docker", "Linux (Ubuntu)", "Vercel", "Figma"],
  ["Problem Solving", "Technical Writing", "Team Leadership"],
];

export function TechStack() {
  const { t } = useLanguage();
  const s = t.stack;
  const [query, setQuery] = useState("");

  const filtered = s.categories
    .map((cat, i) => ({
      label: cat.label,
      skills: skillsByCategory[i].filter((sk) =>
        sk.toLowerCase().includes(query.toLowerCase())
      ),
    }))
    .filter((cat) => cat.skills.length > 0);

  return (
    <section id="stack" className="border-y border-zinc-200/80 bg-white py-24 dark:border-zinc-800 dark:bg-[#0B0F14]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">{s.title}</h2>
            <p className="text-lg text-zinc-600 dark:text-zinc-400">{s.subtitle}</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div className="relative mb-16 max-w-2xl mx-auto">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={22} className="text-gray-400" />
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={s.searchPlaceholder}
              className="block w-full rounded-xl border border-zinc-200 bg-white py-4 pl-14 pr-4 text-lg text-zinc-950 shadow-sm transition-colors placeholder:text-zinc-400 focus:border-emerald-500/60 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100 dark:placeholder:text-zinc-500"
            />
          </div>
        </FadeIn>

        <div className="space-y-10 text-left max-w-3xl mx-auto">
          {filtered.map((cat, i) => (
            <FadeIn key={cat.label} delay={i * 0.07}>
              <div className="flex flex-col gap-4 border-b border-zinc-200 pb-8 last:border-b-0 sm:flex-row dark:border-zinc-800">
                <h3 className="w-56 text-sm font-bold text-black uppercase tracking-wider pt-2 shrink-0 dark:text-zinc-100">
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill) => (
                    <span key={skill}
                      className="inline-flex cursor-default items-center rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-700 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:text-emerald-400">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-gray-400 py-8">{s.noResults}</p>
          )}
        </div>
      </div>
    </section>
  );
}
