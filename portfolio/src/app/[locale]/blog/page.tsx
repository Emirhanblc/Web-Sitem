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
      "Yapay zeka, makine öğrenmesi ve modern web mühendisliği üzerine uygulamalı notlar.",
  },
  en: {
    eyebrow: "Articles",
    title: "Technical Blog",
    description:
      "Practical notes on artificial intelligence, machine learning, and modern web engineering.",
  },
  de: {
    eyebrow: "Artikel",
    title: "Technischer Blog",
    description:
      "Praxisnahe Beiträge über künstliche Intelligenz, maschinelles Lernen und moderne Webentwicklung.",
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
    published: post.published,
    readingTime: post.readingTime,
    readingMinutes: post.readingMinutes,
  }));

  return (
    <>
      <NavBar />
      <main className="min-h-screen bg-white pb-28 pt-36">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-emerald-600">
              {copy.eyebrow}
            </p>
            <h1 className="text-4xl font-black tracking-tight text-black sm:text-6xl">
              {copy.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-gray-600">
              {copy.description}
            </p>
          </header>
          <BlogListClient posts={posts} locale={locale} />
        </div>
      </main>
      <Footer />
    </>
  );
}
