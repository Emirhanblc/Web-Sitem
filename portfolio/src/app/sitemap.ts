import type { MetadataRoute } from "next";
import {
  getAllPublishedPosts,
  getTranslations,
  locales,
} from "@/lib/blog";

const BASE_URL = "https://www.emirhantalhabalci.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogLanguages = {
    tr: `${BASE_URL}/tr/blog`,
    en: `${BASE_URL}/en/blog`,
    de: `${BASE_URL}/de/blog`,
    "x-default": `${BASE_URL}/tr/blog`,
  };

  const blogPages: MetadataRoute.Sitemap = locales.map((locale) => ({
    url: `${BASE_URL}/${locale}/blog`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
    alternates: { languages: blogLanguages },
  }));

  const articles: MetadataRoute.Sitemap = getAllPublishedPosts().map((post) => {
    const translations = getTranslations(post.translationKey);
    const languages = Object.fromEntries(
      Object.entries(translations).map(([locale, translation]) => [
        locale,
        `${BASE_URL}/${locale}/blog/${translation.slug}`,
      ]),
    );
    const xDefault =
      languages.tr ?? `${BASE_URL}/${post.locale}/blog/${post.slug}`;

    return {
      url: `${BASE_URL}/${post.locale}/blog/${post.slug}`,
      lastModified: new Date(`${post.updatedAt ?? post.date}T00:00:00Z`),
      changeFrequency: "monthly",
      priority: 0.7,
      alternates: {
        languages: { ...languages, "x-default": xDefault },
      },
    };
  });

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...blogPages,
    ...articles,
  ];
}
