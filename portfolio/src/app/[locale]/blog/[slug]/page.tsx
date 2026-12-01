import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { ArrowLeft } from "lucide-react";
import { mdxComponents } from "@/components/blog/mdx-components";
import { TableOfContents } from "@/components/blog/table-of-contents";
import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";
import {
  formatBlogDate,
  getAllPublishedPosts,
  getPost,
  getTranslations,
  isBlogLocale,
} from "@/lib/blog";

const BASE_URL = "https://www.emirhantalhabalci.com";
const AUTHOR = "Emirhan Talha Balcı";

const copy = {
  tr: { back: "Tüm yazılar", minutes: "dk okuma", updated: "Güncellendi" },
  en: { back: "All articles", minutes: "min read", updated: "Updated" },
  de: { back: "Alle Artikel", minutes: "Min. Lesezeit", updated: "Aktualisiert" },
} as const;

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return getAllPublishedPosts().map(({ locale, slug }) => ({ locale, slug }));
}

export const dynamicParams = false;

function absolutePostUrl(locale: string, slug: string) {
  return `${BASE_URL}/${locale}/blog/${slug}`;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isBlogLocale(locale)) return {};
  const post = getPost(locale, slug);
  if (!post) return {};

  const translations = getTranslations(post.translationKey);
  const languages = Object.fromEntries(
    Object.entries(translations).map(([language, translation]) => [
      language,
      absolutePostUrl(language, translation.slug),
    ]),
  );
  const canonical = absolutePostUrl(locale, slug);
  const xDefault = translations.tr
    ? absolutePostUrl("tr", translations.tr.slug)
    : canonical;
  const image = `${canonical}/opengraph-image`;

  return {
    title: `${post.title} | ${AUTHOR}`,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: AUTHOR, url: BASE_URL }],
    alternates: {
      canonical,
      languages: { ...languages, "x-default": xDefault },
    },
    openGraph: {
      type: "article",
      url: canonical,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,
      authors: [AUTHOR],
      tags: post.tags,
      locale: locale === "tr" ? "tr_TR" : locale === "de" ? "de_DE" : "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isBlogLocale(locale)) notFound();
  const post = getPost(locale, slug);
  if (!post) notFound();

  const text = copy[locale];
  const canonical = absolutePostUrl(locale, slug);
  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,
    inLanguage: locale,
    mainEntityOfPage: canonical,
    image: `${canonical}/opengraph-image`,
    keywords: post.tags.join(", "),
    author: { "@type": "Person", name: AUTHOR, url: BASE_URL },
    publisher: { "@type": "Person", name: AUTHOR, url: BASE_URL },
  };
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: AUTHOR,
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${BASE_URL}/${locale}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonical,
      },
    ],
  };
  const jsonLd = JSON.stringify([blogPosting, breadcrumb]).replace(
    /</g,
    "\\u003c",
  );

  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-white pb-28 pt-32">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${locale}/blog`}
            className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-gray-500 transition-colors hover:text-black"
          >
            <ArrowLeft size={16} />
            {text.back}
          </Link>

          <header className="max-w-4xl border-b border-gray-200 pb-10">
            <div className="mb-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl font-black leading-tight tracking-tight text-black sm:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">
              {post.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm text-gray-500">
              <span className="font-semibold text-gray-900">{AUTHOR}</span>
              <span aria-hidden>•</span>
              <time dateTime={post.date}>{formatBlogDate(post.date, locale)}</time>
              <span aria-hidden>•</span>
              <span>
                {post.readingMinutes} {text.minutes}
              </span>
              {post.updatedAt && (
                <>
                  <span aria-hidden>•</span>
                  <span>
                    {text.updated}: {formatBlogDate(post.updatedAt, locale)}
                  </span>
                </>
              )}
            </div>
          </header>

          <div className="mt-12 grid gap-14 lg:grid-cols-[minmax(0,800px)_240px] lg:items-start lg:justify-between">
            <article className="prose prose-lg max-w-none prose-headings:scroll-mt-28 prose-headings:font-black prose-a:font-semibold prose-a:decoration-[#00e599] prose-a:decoration-2">
              <MDXRemote
                source={post.content}
                components={mdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                    rehypePlugins: [
                      rehypeSlug,
                      [rehypeAutolinkHeadings, { behavior: "wrap" }],
                      [
                        rehypePrettyCode,
                        { theme: "github-dark", keepBackground: false },
                      ],
                    ],
                  },
                }}
              />
            </article>
            <aside className="hidden lg:block">
              <TableOfContents headings={post.headings} locale={locale} />
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
