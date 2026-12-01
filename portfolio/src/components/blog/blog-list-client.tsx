"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";
import type { BlogLocale, BlogPostSummary } from "@/lib/blog";

const copy = {
  tr: {
    search: "Analizlerde ara…",
    all: "Tümü",
    empty: "Bu filtrelerle eşleşen yazı bulunamadı.",
    minute: "dk okuma",
    featured: "Öne Çıkan",
    read: "Analizi Oku",
  },
  en: {
    search: "Search analyses…",
    all: "All",
    empty: "No articles match these filters.",
    minute: "min read",
    featured: "Featured",
    read: "Read the analysis",
  },
  de: {
    search: "Analysen durchsuchen…",
    all: "Alle",
    empty: "Keine Artikel entsprechen diesen Filtern.",
    minute: "Min. Lesezeit",
    featured: "Hervorgehoben",
    read: "Analyse lesen",
  },
} as const;

function localizedDate(date: string, locale: BlogLocale) {
  return new Intl.DateTimeFormat(
    locale === "tr" ? "tr-TR" : locale === "de" ? "de-DE" : "en-US",
    { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
  ).format(new Date(`${date}T00:00:00Z`));
}

function PostCover({
  post,
  featured = false,
}: {
  post: BlogPostSummary;
  featured?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative aspect-video h-full min-h-52 w-full overflow-hidden bg-zinc-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.32),transparent_35%),radial-gradient(circle_at_80%_75%,rgba(5,150,105,0.2),transparent_30%),linear-gradient(135deg,#09090b_0%,#18181b_55%,#052e24_100%)] transition-transform duration-500 group-hover:scale-105">
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:32px_32px]" />
        <ShieldCheck
          aria-hidden="true"
          className="absolute bottom-6 right-6 h-12 w-12 text-emerald-400/60"
          strokeWidth={1.25}
        />
      </div>
      {post.coverImage && !imageFailed ? (
        <Image
          src={post.coverImage}
          alt=""
          fill
          priority={featured}
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 58vw"
              : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          onError={() => setImageFailed(true)}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : null}
    </div>
  );
}

function PostMeta({
  post,
  locale,
}: {
  post: BlogPostSummary;
  locale: BlogLocale;
}) {
  const text = copy[locale];

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
      <time dateTime={post.date}>{localizedDate(post.date, locale)}</time>
      <span aria-hidden="true">•</span>
      <span>
        {post.readingMinutes} {text.minute}
      </span>
    </div>
  );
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
  const tagCounts = useMemo(
    () =>
      new Map(
        tags.map((item) => [
          item,
          posts.filter((post) => post.tags.includes(item)).length,
        ]),
      ),
    [posts, tags],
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
  const featuredPost =
    filteredPosts.find((post) => post.featured) ?? filteredPosts[0];
  const standardPosts = featuredPost
    ? filteredPosts.filter((post) => post.slug !== featuredPost.slug)
    : [];

  return (
    <>
      <div className="mb-10 flex flex-col gap-3 rounded-2xl border border-zinc-200/80 bg-white p-3 shadow-sm lg:flex-row lg:items-center dark:border-zinc-800 dark:bg-zinc-900/80">
        <label className="relative block min-w-0 lg:w-80 lg:shrink-0">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400"
          />
          <span className="sr-only">{text.search}</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={text.search}
            className="h-11 w-full rounded-xl border border-zinc-200 bg-[#FAFAFA] pl-10 pr-4 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
        </label>

        <div
          className="hidden h-7 w-px bg-zinc-200 lg:block dark:bg-zinc-700"
          aria-hidden="true"
        />
        <div className="flex flex-wrap gap-2" aria-label="Tags">
          <button
            type="button"
            onClick={() => setTag(null)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 ${
              tag === null
                ? "border-zinc-950 bg-zinc-950 text-white shadow-sm dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300"
                : "border-transparent text-zinc-600 hover:border-zinc-200 hover:bg-zinc-50 hover:text-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            }`}
          >
            {text.all}
            {tag === null ? (
              <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px]">
                {posts.length}
              </span>
            ) : null}
          </button>
          {tags.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setTag(item)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 ${
                tag === item
                  ? "border-zinc-950 bg-zinc-950 text-white shadow-sm dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300"
                  : "border-transparent text-zinc-600 hover:border-emerald-200 hover:bg-emerald-50/60 hover:text-emerald-800 dark:text-zinc-400 dark:hover:border-emerald-500/30 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-400"
              }`}
            >
              {item}
              {tag === item ? (
                <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px]">
                  {tagCounts.get(item)}
                </span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <p className="rounded-2xl border border-zinc-200 bg-white py-16 text-center text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
          {text.empty}
        </p>
      ) : (
        <div className="space-y-6">
          {featuredPost ? (
            <Link
              href={`/${locale}/blog/${featuredPost.slug}`}
              className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              aria-label={featuredPost.title}
            >
              <article className="grid overflow-hidden rounded-2xl border border-zinc-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5 lg:grid-cols-12 dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="lg:col-span-7">
                  <PostCover post={featuredPost} featured />
                </div>
                <div className="flex min-h-full flex-col p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div className="mb-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-zinc-950">
                      {text.featured}
                    </span>
                    {featuredPost.tags.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl font-black leading-tight tracking-tight text-zinc-950 transition-colors duration-300 group-hover:text-emerald-700 sm:text-3xl dark:text-zinc-100 dark:group-hover:text-emerald-400">
                    {featuredPost.title}
                  </h2>
                  <p className="mt-4 line-clamp-3 text-sm leading-7 text-zinc-600 sm:text-base dark:text-zinc-400">
                    {featuredPost.description}
                  </p>
                  <div className="mt-6">
                    <PostMeta post={featuredPost} locale={locale} />
                  </div>
                  <span className="mt-8 inline-flex items-center gap-2 self-start text-sm font-bold text-zinc-950 lg:mt-auto lg:self-end dark:text-zinc-100">
                    {text.read}
                    <ArrowRight
                      aria-hidden="true"
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </article>
            </Link>
          ) : null}

          {standardPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {standardPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/${locale}/blog/${post.slug}`}
                  className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                  aria-label={post.title}
                >
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200/80 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5 dark:border-zinc-800 dark:bg-zinc-900/80">
                    <PostCover post={post} />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="mb-4 flex flex-wrap gap-2">
                        {post.tags.map((item) => (
                          <span
                            key={item}
                            className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                      <h2 className="text-xl font-extrabold leading-snug text-zinc-950 transition-colors duration-300 group-hover:text-emerald-700 dark:text-zinc-100 dark:group-hover:text-emerald-400">
                        {post.title}
                      </h2>
                      <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                        {post.description}
                      </p>
                      <div className="mt-6 border-t border-zinc-100 pt-5 dark:border-zinc-800">
                        <PostMeta post={post} locale={locale} />
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      )}
    </>
  );
}
