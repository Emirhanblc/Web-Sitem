import "server-only";

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { z } from "zod";

export const locales = ["tr", "en", "de"] as const;
export type BlogLocale = (typeof locales)[number];

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export const frontmatterSchema = z.object({
  title: z.string().min(10),
  description: z.string().min(30).max(165),
  date: z.string().regex(datePattern, "Tarih YYYY-MM-DD biçiminde olmalıdır"),
  updatedAt: z
    .string()
    .regex(datePattern, "updatedAt YYYY-MM-DD biçiminde olmalıdır")
    .optional(),
  tags: z.array(z.string().min(1)).min(1),
  translationKey: z.string().min(1),
  coverImage: z.string().startsWith("/").optional(),
  featured: z.boolean().default(false),
  published: z.boolean().default(true),
});

export type BlogFrontmatter = z.infer<typeof frontmatterSchema>;

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface BlogPost extends BlogFrontmatter {
  slug: string;
  locale: BlogLocale;
  content: string;
  readingTime: string;
  readingMinutes: number;
  headings: TocHeading[];
}

export type BlogPostSummary = Omit<BlogPost, "content" | "headings">;

const BLOG_DIRECTORY = path.join(process.cwd(), "content", "blog");

export function isBlogLocale(value: string): value is BlogLocale {
  return locales.includes(value as BlogLocale);
}

function slugifyHeading(value: string, occurrences: Map<string, number>) {
  const base = value
    .trim()
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/[^\p{L}\p{N}\s_-]/gu, "")
    .replace(/\s+/g, "-");
  const count = occurrences.get(base) ?? 0;
  occurrences.set(base, count + 1);
  return count === 0 ? base : `${base}-${count}`;
}

export function extractHeadings(content: string): TocHeading[] {
  const occurrences = new Map<string, number>();

  return Array.from(content.matchAll(/^(##|###)\s+(.+)$/gm), ([, marks, raw]) => {
    const text = raw
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/<[^>]*>/g, "")
      .replace(/[*_`~]/g, "")
      .trim();

    return {
      id: slugifyHeading(text, occurrences),
      text,
      level: marks.length as 2 | 3,
    };
  });
}

function readPostFile(locale: BlogLocale, filename: string): BlogPost {
  const filePath = path.join(BLOG_DIRECTORY, locale, filename);
  const source = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(source);
  const result = frontmatterSchema.safeParse(data);

  if (!result.success) {
    throw new Error(
      `Geçersiz blog frontmatter: content/blog/${locale}/${filename}\n${z.prettifyError(result.error)}`,
    );
  }

  const stats = readingTime(content);

  return {
    ...result.data,
    slug: filename.replace(/\.mdx?$/, ""),
    locale,
    content,
    readingTime: stats.text,
    readingMinutes: Math.max(1, Math.ceil(stats.minutes)),
    headings: extractHeadings(content),
  };
}

export function getAllPosts(
  locale: BlogLocale,
  options: { includeUnpublished?: boolean } = {},
): BlogPost[] {
  const localeDirectory = path.join(BLOG_DIRECTORY, locale);
  if (!fs.existsSync(localeDirectory)) return [];

  return fs
    .readdirSync(localeDirectory)
    .filter((filename) => /\.mdx?$/.test(filename))
    .map((filename) => readPostFile(locale, filename))
    .filter(
      (post) =>
        post.published ||
        options.includeUnpublished === true ||
        process.env.NODE_ENV !== "production",
    )
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getAllPublishedPosts(): BlogPost[] {
  return locales.flatMap((locale) => getAllPosts(locale));
}

export function getPost(
  locale: BlogLocale,
  slug: string,
): BlogPost | undefined {
  return getAllPosts(locale).find((post) => post.slug === slug);
}

export function getPostsByTag(locale: BlogLocale, tag: string): BlogPost[] {
  const normalizedTag = tag.toLocaleLowerCase(locale);
  return getAllPosts(locale).filter((post) =>
    post.tags.some(
      (postTag) => postTag.toLocaleLowerCase(locale) === normalizedTag,
    ),
  );
}

export function getTranslations(
  translationKey: string,
): Partial<Record<BlogLocale, BlogPost>> {
  return Object.fromEntries(
    locales.flatMap((locale) => {
      const match = getAllPosts(locale).find(
        (post) => post.translationKey === translationKey,
      );
      return match ? [[locale, match]] : [];
    }),
  );
}

export function getTranslationRoutes(): Record<
  string,
  Partial<Record<BlogLocale, string>>
> {
  return Object.fromEntries(
    getAllPublishedPosts().map((post) => [
      `${post.locale}/${post.slug}`,
      Object.fromEntries(
        Object.entries(getTranslations(post.translationKey)).map(
          ([locale, translation]) => [
            locale,
            `/${locale}/blog/${translation.slug}`,
          ],
        ),
      ),
    ]),
  );
}

export function formatBlogDate(date: string, locale: BlogLocale): string {
  return new Intl.DateTimeFormat(
    locale === "tr" ? "tr-TR" : locale === "de" ? "de-DE" : "en-US",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
  ).format(new Date(`${date}T00:00:00Z`));
}
