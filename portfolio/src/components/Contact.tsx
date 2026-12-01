"use client";

import { FadeIn } from "./FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";

function LinkedInIcon() {
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

export function Contact() {
  const { t } = useLanguage();
  const c = t.contact;
  const titleLines = c.title.split("\n");

  return (
    <section id="contact" className="border-t border-zinc-200/80 bg-[#FAFAFA] py-24 text-zinc-950 dark:border-zinc-800 dark:bg-[#0B0F14] dark:text-zinc-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <FadeIn>
            <div className="flex flex-col justify-center">
              <h2 className="mb-6 text-5xl font-bold leading-tight tracking-tight">
                {titleLines[0]}<br />{titleLines[1]}<span className="text-emerald-500">.</span>
              </h2>
              <p className="mb-10 max-w-md text-lg text-zinc-600 dark:text-zinc-400">{c.subtitle}</p>
              <div className="flex items-center gap-3">
                <a href="https://www.linkedin.com/in/emirhan-talha-b-886b2b265/" target="_blank" rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                  <LinkedInIcon />
                </a>
                <a href="mailto:emirhan_balci@hotmail.com"
                  aria-label="E-posta"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-emerald-500/50 hover:text-emerald-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                  <MailIcon />
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative rounded-2xl border border-zinc-200/80 bg-white p-8 shadow-xl shadow-zinc-950/5 sm:p-10 lg:p-12 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100 dark:shadow-black/20">
              <div aria-hidden className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-emerald-500/5 blur-3xl" />
              <form action="mailto:emirhan_balci@hotmail.com" method="POST" encType="text/plain" className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-black uppercase tracking-wider mb-2 dark:text-zinc-100">{c.nameLabel}</label>
                  <input id="name" name="name" type="text" placeholder={c.namePlaceholder}
                    className="block w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-emerald-500/60 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-black uppercase tracking-wider mb-2 dark:text-zinc-100">{c.emailLabel}</label>
                  <input id="email" name="email" type="email" placeholder={c.emailPlaceholder}
                    className="block w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-emerald-500/60 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-black uppercase tracking-wider mb-2 dark:text-zinc-100">{c.messageLabel}</label>
                  <textarea id="message" name="message" rows={4} placeholder={c.messagePlaceholder}
                    className="block w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-zinc-950 transition-colors placeholder:text-zinc-400 focus:border-emerald-500/60 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 dark:border-zinc-700 dark:bg-zinc-950/60 dark:text-zinc-100 dark:placeholder:text-zinc-500" />
                </div>
                <div className="pt-4">
                  <button type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-8 py-4 text-base font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition-colors hover:bg-emerald-400">
                    {c.submit}
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </form>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
