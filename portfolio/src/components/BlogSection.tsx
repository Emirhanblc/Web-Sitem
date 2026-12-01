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
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex justify-between items-end mb-16 pb-6 border-b-2 border-black">
            <h2 className="text-4xl font-extrabold text-black">{b.title}</h2>
            <a href={`/${locale}/blog`} className="text-black font-bold text-base inline-flex items-center hover:text-[#00e599] transition-colors gap-2">
              {b.viewAll} <ArrowIcon />
            </a>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {posts.map((post, i) => (
            <FadeIn key={post.title} delay={i * 0.08}>
              <article className="group relative flex flex-col h-full border-2 border-gray-200 p-8 hover:border-black transition-colors">
                <div className="absolute top-0 left-0 w-full h-1 bg-[#00e599] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <h3 className="text-2xl font-extrabold text-black mb-4">{post.title}</h3>
                <p className="text-gray-600 text-base mb-8 flex-1 leading-relaxed">{post.description}</p>
                <div>
                  <a href={`/${locale}/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-black border-b-2 border-black pb-1 hover:text-[#00e599] hover:border-[#00e599] transition-colors">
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
