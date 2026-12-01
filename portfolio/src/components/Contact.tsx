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
    <section id="contact" className="py-24 bg-black text-white dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <FadeIn>
            <div className="flex flex-col justify-center">
              <h2 className="text-5xl font-extrabold mb-6 leading-tight">
                {titleLines[0]}<br />{titleLines[1]}<span className="text-[#00e599]">.</span>
              </h2>
              <p className="text-gray-400 text-lg mb-10 max-w-md">{c.subtitle}</p>
              <div className="flex items-center gap-6">
                <a href="https://www.linkedin.com/in/emirhan-talha-b-886b2b265/" target="_blank" rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border-2 border-gray-700 flex items-center justify-center text-white hover:bg-[#00e599] hover:border-[#00e599] hover:text-black transition-all">
                  <LinkedInIcon />
                </a>
                <a href="mailto:emirhan_balci@hotmail.com"
                  className="w-12 h-12 rounded-full border-2 border-gray-700 flex items-center justify-center text-white hover:bg-[#00e599] hover:border-[#00e599] hover:text-black transition-all">
                  <MailIcon />
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="bg-white p-10 lg:p-12 text-black relative dark:border dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#00e599] -z-10" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-4 border-[#00e599] -z-10" />
              <form action="mailto:emirhan_balci@hotmail.com" method="POST" encType="text/plain" className="space-y-6 bg-white dark:bg-zinc-900">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-black uppercase tracking-wider mb-2 dark:text-zinc-100">{c.nameLabel}</label>
                  <input id="name" name="name" type="text" placeholder={c.namePlaceholder}
                    className="block w-full border-b-2 border-gray-300 focus:border-black focus:outline-none py-3 px-0 text-black placeholder-gray-400 bg-transparent transition-colors dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-emerald-500" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-black uppercase tracking-wider mb-2 dark:text-zinc-100">{c.emailLabel}</label>
                  <input id="email" name="email" type="email" placeholder={c.emailPlaceholder}
                    className="block w-full border-b-2 border-gray-300 focus:border-black focus:outline-none py-3 px-0 text-black placeholder-gray-400 bg-transparent transition-colors dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-emerald-500" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-black uppercase tracking-wider mb-2 dark:text-zinc-100">{c.messageLabel}</label>
                  <textarea id="message" name="message" rows={4} placeholder={c.messagePlaceholder}
                    className="block w-full border-b-2 border-gray-300 focus:border-black focus:outline-none py-3 px-0 text-black placeholder-gray-400 bg-transparent transition-colors resize-none dark:border-zinc-700 dark:text-zinc-100 dark:focus:border-emerald-500" />
                </div>
                <div className="pt-4">
                  <button type="submit"
                    className="w-full flex justify-center items-center gap-2 py-4 px-8 border-2 border-black text-base font-bold text-white bg-black hover:bg-gray-800 transition-colors">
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
