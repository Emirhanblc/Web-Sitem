"use client";

import { FadeIn } from "./FadeIn";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Locale } from "@/lib/translations";

function ArrowIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

export interface HomeBlogPost {
  slug: string;
  title: string;
  description: string;
}

export function BlogSection({
  postsByLocale,
}: {
  postsByLocale: Record<Locale, HomeBlogPost[]>;
}) {
  const { t, locale } = useLanguage();
  const b = t.blog;
  const posts = postsByLocale[locale];

  return (
    <section className="border-t border-zinc-200/80 bg-white py-24 dark:border-zinc-800 dark:bg-[#0B0F14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-12 flex items-end justify-between border-b border-zinc-200 pb-6 dark:border-zinc-800">
            <h2 className="text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">{b.title}</h2>
            <a href={`/${locale}/blog`} className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-700 transition-colors hover:text-emerald-600 dark:text-zinc-300 dark:hover:text-emerald-400">
              {b.viewAll} <ArrowIcon />
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {posts.map((post, i) => (
            <FadeIn key={post.title} delay={i * 0.08}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5 dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="absolute left-0 top-0 h-0.5 w-full origin-left scale-x-0 bg-emerald-500 transition-transform group-hover:scale-x-100" />
                <h3 className="mb-4 text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">{post.title}</h3>
                <p className="mb-8 flex-1 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{post.description}</p>
                <div>
                  <a href={`/${locale}/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-800 transition-colors hover:text-emerald-600 dark:text-zinc-200 dark:hover:text-emerald-400">
                    {b.readArticle} <ArrowIcon size={14} />
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
