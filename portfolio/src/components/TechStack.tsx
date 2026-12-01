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
    <section id="stack" className="py-24 bg-gray-50 border-y border-gray-200 dark:border-zinc-800 dark:bg-[#0B0F14]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-black mb-4 dark:text-zinc-100">{s.title}</h2>
            <p className="text-gray-600 text-lg dark:text-zinc-400">{s.subtitle}</p>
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
              className="block w-full pl-14 pr-4 py-4 border-2 border-gray-300 text-lg text-black placeholder-gray-500 focus:outline-none focus:border-black focus:ring-0 transition-colors bg-white dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-emerald-500"
            />
          </div>
        </FadeIn>

        <div className="space-y-10 text-left max-w-3xl mx-auto">
          {filtered.map((cat, i) => (
            <FadeIn key={cat.label} delay={i * 0.07}>
              <div className="flex flex-col sm:flex-row gap-4 border-b-2 border-gray-200 pb-8 last:border-b-0 dark:border-zinc-800">
                <h3 className="w-56 text-sm font-bold text-black uppercase tracking-wider pt-2 shrink-0 dark:text-zinc-100">
                  {cat.label}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {cat.skills.map((skill) => (
                    <span key={skill}
                      className="inline-flex items-center px-4 py-2 text-sm font-bold border-2 border-black text-black hover:bg-black hover:text-white transition-colors cursor-default dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-emerald-500 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400">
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
