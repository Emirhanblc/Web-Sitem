"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { BlogLocale, BlogPostSummary } from "@/lib/blog";

const copy = {
  tr: {
    search: "Yazılarda ara…",
    all: "Tümü",
    empty: "Bu filtrelerle eşleşen yazı bulunamadı.",
    minute: "dk okuma",
  },
  en: {
    search: "Search articles…",
    all: "All",
    empty: "No articles match these filters.",
    minute: "min read",
  },
  de: {
    search: "Artikel durchsuchen…",
    all: "Alle",
    empty: "Keine Artikel entsprechen diesen Filtern.",
    minute: "Min. Lesezeit",
  },
} as const;

function localizedDate(date: string, locale: BlogLocale) {
  return new Intl.DateTimeFormat(
    locale === "tr" ? "tr-TR" : locale === "de" ? "de-DE" : "en-US",
    { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
  ).format(new Date(`${date}T00:00:00Z`));
}

export function BlogListClient({
  posts,
  locale,
}: {
  posts: BlogPostSummary[];
  locale: BlogLocale;
}) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const text = copy[locale];
  const tags = useMemo(
    () => Array.from(new Set(posts.flatMap((post) => post.tags))).sort(),
    [posts],
  );
  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase(locale);
    return posts.filter((post) => {
      const searchable = `${post.title} ${post.description} ${post.tags.join(" ")}`
        .toLocaleLowerCase(locale);
      return (!tag || post.tags.includes(tag)) &&
        (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [locale, posts, query, tag]);

  return (
    <>
      <div className="mb-10 space-y-5">
        <label className="relative block max-w-xl">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <span className="sr-only">{text.search}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={text.search}
            className="h-12 w-full rounded-full border border-gray-200 bg-white pl-11 pr-5 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-[#00e599]/30"
          />
        </label>

        <div className="flex flex-wrap gap-2" aria-label="Tags">
          <button
            type="button"
            onClick={() => setTag(null)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition ${
              tag === null
                ? "bg-black text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:border-black"
            }`}
          >
            {text.all}
          </button>
          {tags.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setTag(item)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                tag === item
                  ? "bg-black text-white"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-black"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <p className="border-y border-gray-200 py-12 text-center text-gray-500">
          {text.empty}
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex h-full flex-col border-2 border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-black hover:shadow-lg"
            >
              <div className="mb-5 flex flex-wrap gap-2">
                {post.tags.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <h2 className="text-xl font-extrabold leading-snug text-black">
                <Link href={`/${locale}/blog/${post.slug}`} className="after:absolute">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
                {post.description}
              </p>
              <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5 text-xs text-gray-500">
                <time dateTime={post.date}>{localizedDate(post.date, locale)}</time>
                <span aria-hidden>•</span>
                <span>
                  {post.readingMinutes} {text.minute}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
