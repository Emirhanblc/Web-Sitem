"use client";

import { FadeIn } from "./FadeIn";
import { Code } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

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

export function Footer() {
  const { t, locale } = useLanguage();
  const f = t.footer;
  const nav = t.nav;

  const links = [
    { label: nav.projects, href: "/#projects" },
    { label: nav.experience, href: "/#experience" },
    { label: nav.blog, href: `/${locale}/blog` },
    { label: nav.cta, href: "#contact" },
  ];

  return (
    <footer className="border-t border-zinc-200/80 bg-[#FAFAFA] pb-10 pt-20 dark:border-zinc-800 dark:bg-[#0B0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xl font-extrabold text-black tracking-tight dark:text-zinc-100">
                <div className="w-7 h-7 rounded-full bg-[#00e599] flex items-center justify-center text-black">
                  <Code size={14} strokeWidth={2.5} />
                </div>
                Portfolio.Academic
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs dark:text-zinc-400">{f.description}</p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-black uppercase tracking-widest mb-6 dark:text-zinc-100">{f.links}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-gray-500 hover:text-[#00e599] transition-colors dark:text-zinc-400">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-black uppercase tracking-widest mb-6 dark:text-zinc-100">{f.contact}</h4>
              <ul className="space-y-4">
                <li>
                  <a href="mailto:emirhan_balci@hotmail.com" className="text-sm text-gray-500 hover:text-[#00e599] transition-colors break-all dark:text-zinc-400">
                    emirhan_balci@hotmail.com
                  </a>
                </li>
                <li className="text-sm text-gray-500 dark:text-zinc-400">Kocaeli Üniversitesi, TR</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold text-black uppercase tracking-widest mb-6 dark:text-zinc-100">{f.follow}</h4>
              <div className="flex gap-4">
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
              </div>
            </div>

          </div>
        </FadeIn>

        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 dark:border-zinc-800">
          <p className="text-xs text-gray-400 font-medium">
            &copy; {new Date().getFullYear()} Emirhan Talha BALCI. {f.copyright}
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs font-bold text-black hover:text-[#00e599] transition-colors dark:text-zinc-300">{f.privacy}</a>
            <a href="#" className="text-xs font-bold text-black hover:text-[#00e599] transition-colors dark:text-zinc-300">{f.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
