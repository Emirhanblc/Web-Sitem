"use client";

import { FadeIn } from "./FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";
import Image from "next/image";

const stack = [
  ["Python", "TensorFlow", "Pandas", "NumPy"],
  ["Figma", "User Testing", "React"],
];
const images = [
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&q=80",
];
const githubUrl = "https://github.com/Emirhanblc";

function ArrowIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

function GithubIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden className="flex-shrink-0">
      <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

export function Projects() {
  const { t } = useLanguage();
  const p = t.projects;

  return (
    <section id="projects" className="py-24 bg-gray-50 border-t border-gray-200 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-16 pb-6 border-b-2 border-black dark:border-zinc-700">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">{p.eyebrow}</p>
              <h2 className="text-4xl font-extrabold text-black mb-3 dark:text-zinc-100">{p.title}</h2>
              <p className="text-gray-600 text-lg dark:text-zinc-400">{p.subtitle}</p>
            </div>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer"
              className="mt-4 sm:mt-0 text-black font-bold text-base inline-flex items-center group hover:text-[#00e599] transition-colors gap-2 dark:text-zinc-100">
              {p.viewAll}
              <span className="transform group-hover:translate-x-2 transition-transform"><ArrowIcon /></span>
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Large card */}
          <FadeIn delay={0.05} className="lg:col-span-2">
            <div className="bg-white group border-2 border-transparent hover:border-black transition-all overflow-hidden flex flex-col shadow-sm h-full dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-emerald-500/40">
              <div className="h-72 sm:h-80 bg-gray-200 overflow-hidden relative border-b-2 border-transparent group-hover:border-black transition-all">
                <Image
                  alt={p.items[0].name}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  src={images[0]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                />
              </div>
              <div className="p-8 sm:p-10 flex-1 flex flex-col">
                <h3 className="text-3xl font-extrabold text-black mb-4 group-hover:text-[#00e599] transition-colors dark:text-zinc-100">{p.items[0].name}</h3>
                <p className="text-gray-600 text-lg mb-6 line-clamp-2 dark:text-zinc-400">{p.items[0].description}</p>
                <div className="flex flex-wrap gap-3 mb-6">
                  {stack[0].map((tech) => (
                    <span key={tech} className="px-3 py-1 text-xs font-bold uppercase tracking-wider border border-gray-300 text-gray-800 dark:border-zinc-700 dark:text-zinc-300">{tech}</span>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 flex-1">
                  <div>
                    <h4 className="text-sm font-bold text-black uppercase tracking-wider mb-2 dark:text-zinc-100">{p.problemLabel}</h4>
                    <p className="text-gray-600 text-sm dark:text-zinc-400">{p.items[0].problem}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-black uppercase tracking-wider mb-2 dark:text-zinc-100">{p.techLabel}</h4>
                    <p className="text-gray-600 text-sm dark:text-zinc-400">{p.items[0].tech}</p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-100 dark:border-zinc-800">
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex justify-center items-center gap-2 px-8 py-3 border-2 border-black text-sm font-bold text-white bg-black hover:bg-gray-800 transition-colors">
                    <GithubIcon /> {p.github}
                  </a>
                  <a href="#"
                    className="inline-flex justify-center items-center px-8 py-3 border-2 border-gray-300 text-sm font-bold text-black hover:border-black transition-colors dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-emerald-500">
                    {p.liveDemo}
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Small card */}
          <FadeIn delay={0.1}>
            <div className="bg-white group border-2 border-transparent hover:border-black transition-all flex flex-col shadow-sm h-full dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-emerald-500/40">
              <div className="h-56 bg-gray-100 overflow-hidden relative border-b-2 border-transparent group-hover:border-black transition-all">
                <Image
                  alt={p.items[1].name}
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  src={images[1]}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-extrabold text-black mb-3 group-hover:text-[#00e599] transition-colors dark:text-zinc-100">{p.items[1].name}</h3>
                <p className="text-gray-600 mb-5 line-clamp-3 text-sm dark:text-zinc-400">{p.items[1].description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {stack[1].map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs font-bold uppercase tracking-wider border border-gray-300 text-gray-800 dark:border-zinc-700 dark:text-zinc-300">{tech}</span>
                  ))}
                </div>
                <div className="mb-4">
                  <h4 className="text-sm font-bold text-black uppercase tracking-wider mb-1 dark:text-zinc-100">{p.problemLabel}</h4>
                  <p className="text-sm text-gray-600 dark:text-zinc-400">{p.items[1].problem}</p>
                </div>
                <div className="mb-8 flex-1">
                  <h4 className="text-sm font-bold text-black uppercase tracking-wider mb-1 dark:text-zinc-100">{p.techLabel}</h4>
                  <p className="text-sm text-gray-600 dark:text-zinc-400">{p.items[1].tech}</p>
                </div>
                <div className="mt-auto flex flex-col gap-3 pt-6 border-t border-gray-100 dark:border-zinc-800">
                  <a href={githubUrl} target="_blank" rel="noopener noreferrer"
                    className="inline-flex justify-center items-center gap-2 px-6 py-3 border-2 border-black text-sm font-bold text-white bg-black hover:bg-gray-800 transition-colors">
                    <GithubIcon /> {p.github}
                  </a>
                  <a href="#"
                    className="inline-flex justify-center items-center px-6 py-3 border-2 border-gray-300 text-sm font-bold text-black hover:border-black transition-colors dark:border-zinc-700 dark:text-zinc-100 dark:hover:border-emerald-500">
                    {p.liveDemo}
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
