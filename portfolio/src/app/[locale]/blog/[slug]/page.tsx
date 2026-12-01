import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  ArticleSidebar,
  BackToTop,
  MobileTableOfContents,
  ReadingProgress,
} from "@/components/blog/article-controls";
import { mdxComponents } from "@/components/blog/mdx-components";
import {
  GitHubIcon,
  LinkedInIcon,
} from "@/components/blog/social-icons";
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
  tr: {
    back: "Tüm yazılar",
    minutes: "dk okuma",
    updated: "Güncellendi",
    authorBio:
      "Siber güvenlik ve yapay zeka odağında araştıran, güvenli ve anlaşılır teknoloji ürünleri geliştiren bilgisayar mühendisi.",
    previous: "Önceki Yazı",
    next: "Sonraki Yazı",
    allPosts: "Tüm Yazılara Dön",
  },
  en: {
    back: "All articles",
    minutes: "min read",
    updated: "Updated",
    authorBio:
      "Computer engineer researching cybersecurity and artificial intelligence, focused on building secure and understandable technology products.",
    previous: "Previous Article",
    next: "Next Article",
    allPosts: "Back to All Articles",
  },
  de: {
    back: "Alle Artikel",
    minutes: "Min. Lesezeit",
    updated: "Aktualisiert",
    authorBio:
      "Computeringenieur mit Schwerpunkt auf Cybersicherheit und künstlicher Intelligenz sowie sicheren, verständlichen Technologieprodukten.",
    previous: "Vorheriger Artikel",
    next: "Nächster Artikel",
    allPosts: "Zurück zu allen Artikeln",
  },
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
  const posts = getAllPublishedPosts().filter(
    (candidate) => candidate.locale === locale,
  );
  const postIndex = posts.findIndex((candidate) => candidate.slug === slug);
  const previousPost = posts[postIndex + 1];
  const nextPost = posts[postIndex - 1];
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
      <ReadingProgress />
      <main className="min-h-screen bg-[#FAFAFA] pb-28 pt-28 sm:pt-32 dark:bg-[#0B0F14]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${locale}/blog`}
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-zinc-500 transition-colors hover:text-emerald-700 dark:text-zinc-400 dark:hover:text-emerald-400"
          >
            <ArrowLeft size={16} />
            {text.back}
          </Link>

          <header>
            <div className="max-w-4xl">
              <div className="mb-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl font-bold leading-[1.15] tracking-tight text-zinc-950 sm:text-4xl lg:text-[40px] dark:text-zinc-100">
                {post.title}
              </h1>
              <p className="mt-5 line-clamp-2 max-w-3xl text-base leading-7 text-zinc-600 sm:text-lg dark:text-zinc-400">
                {post.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
                <span className="font-semibold text-zinc-900 dark:text-zinc-100">{AUTHOR}</span>
                <span aria-hidden>•</span>
                <time dateTime={post.date}>
                  {formatBlogDate(post.date, locale)}
                </time>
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
            </div>

            {post.coverImage && (
              <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  priority
                  sizes="(max-width: 1152px) 100vw, 1152px"
                  className="object-cover object-center"
                />
              </div>
            )}

            <div className="mt-5">
              <MobileTableOfContents
                headings={post.headings}
                locale={locale}
              />
            </div>
          </header>

          <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <article className="prose prose-zinc prose-lg max-w-[72ch] leading-relaxed prose-headings:scroll-mt-24 prose-headings:font-bold prose-a:font-semibold prose-a:decoration-emerald-400 prose-a:decoration-2 dark:prose-invert">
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

              <section className="mt-14 rounded-2xl border border-zinc-200/80 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/80">
                <h2 className="text-lg font-bold text-zinc-950 dark:text-zinc-100">{AUTHOR}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {text.authorBio}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href="https://www.linkedin.com/in/emirhan-talha-b-886b2b265/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-emerald-300 hover:text-emerald-700 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
                  >
                    <LinkedInIcon className="h-[15px] w-[15px]" />
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/Emirhanblc"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-3.5 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:border-emerald-300 hover:text-emerald-700 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400"
                  >
                    <GitHubIcon className="h-[15px] w-[15px]" />
                    GitHub
                  </a>
                </div>
              </section>

              <nav
                aria-label={text.allPosts}
                className="mt-6 grid gap-3 border-t border-zinc-200 pt-6 sm:grid-cols-2 dark:border-zinc-800"
              >
                {previousPost && (
                  <Link
                    href={`/${locale}/blog/${previousPost.slug}`}
                    className="group rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:border-emerald-300 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-emerald-500/40"
                  >
                    <span className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <ArrowLeft size={14} />
                      {text.previous}
                    </span>
                    <span className="mt-2 line-clamp-2 block text-sm font-semibold leading-5 text-zinc-900 dark:text-zinc-100">
                      {previousPost.title}
                    </span>
                  </Link>
                )}
                {nextPost && (
                  <Link
                    href={`/${locale}/blog/${nextPost.slug}`}
                    className="group rounded-xl border border-zinc-200 bg-white p-4 text-right transition-colors hover:border-emerald-300 sm:col-start-2 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-emerald-500/40"
                  >
                    <span className="flex items-center justify-end gap-1.5 text-xs font-semibold text-emerald-700">
                      {text.next}
                      <ArrowRight size={14} />
                    </span>
                    <span className="mt-2 line-clamp-2 block text-sm font-semibold leading-5 text-zinc-900 dark:text-zinc-100">
                      {nextPost.title}
                    </span>
                  </Link>
                )}
                {!previousPost && !nextPost && (
                  <Link
                    href={`/${locale}/blog`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 hover:text-emerald-700"
                  >
                    <ArrowLeft size={15} />
                    {text.allPosts}
                  </Link>
                )}
              </nav>
            </div>

            <aside className="hidden lg:col-span-4 lg:block">
              <ArticleSidebar
                headings={post.headings}
                locale={locale}
                url={canonical}
                title={post.title}
              />
            </aside>
          </div>
        </div>
      </main>
      <BackToTop locale={locale} />
      <Footer />
    </>
  );
}
