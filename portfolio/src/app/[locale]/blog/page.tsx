import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogListClient } from "@/components/blog/blog-list-client";
import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";
import {
  getAllPosts,
  isBlogLocale,
  locales,
  type BlogPostSummary,
} from "@/lib/blog";

const pageCopy = {
  tr: {
    eyebrow: "Yazılar",
    title: "Teknik Blog",
    description:
      "Siber güvenlik, yapay zeka ve modern yazılım mühendisliği üzerine uygulamalı analizler ve teknik notlar.",
  },
  en: {
    eyebrow: "Articles",
    title: "Technical Blog",
    description:
      "Practical analyses and technical notes on cybersecurity, artificial intelligence, and modern software engineering.",
  },
  de: {
    eyebrow: "Artikel",
    title: "Technischer Blog",
    description:
      "Praxisnahe Analysen und technische Notizen zu Cybersicherheit, künstlicher Intelligenz und moderner Softwareentwicklung.",
  },
} as const;

interface PageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isBlogLocale(locale)) return {};
  const copy = pageCopy[locale];

  return {
    title: `${copy.title} | Emirhan Talha Balcı`,
    description: copy.description,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: {
        tr: "/tr/blog",
        en: "/en/blog",
        de: "/de/blog",
        "x-default": "/tr/blog",
      },
    },
    openGraph: {
      title: copy.title,
      description: copy.description,
      type: "website",
      url: `/${locale}/blog`,
    },
  };
}

export default async function BlogPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isBlogLocale(locale)) notFound();
  const copy = pageCopy[locale];
  const posts: BlogPostSummary[] = getAllPosts(locale).map((post) => ({
    slug: post.slug,
    locale: post.locale,
    title: post.title,
    description: post.description,
    date: post.date,
    updatedAt: post.updatedAt,
    tags: post.tags,
    translationKey: post.translationKey,
    coverImage: post.coverImage,
    featured: post.featured,
    published: post.published,
    readingTime: post.readingTime,
    readingMinutes: post.readingMinutes,
  }));

  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-[#FAFAFA] pb-28 pt-20 dark:bg-[#0B0F14]">
        <header className="relative overflow-hidden pb-16 pt-16 sm:pb-20 sm:pt-24">
          <div
            aria-hidden="true"
            className="blog-dot-pattern absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(24,24,27,0.13) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage:
                "linear-gradient(to bottom, black 0%, black 35%, transparent 100%)",
            }}
          />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-emerald-600">
              {copy.eyebrow}
            </p>
            <h1 className="text-4xl font-black tracking-tight text-black sm:text-6xl dark:text-zinc-100">
              {copy.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-gray-600 dark:text-zinc-400">
              {copy.description}
            </p>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListClient posts={posts} locale={locale} />
        </div>
      </main>
      <Footer />
    </>
  );
}
