import { NavBar } from "@/components/NavBar";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { TechStack } from "@/components/TechStack";
import { Experience } from "@/components/Experience";
import { BlogSection, type HomeBlogPost } from "@/components/BlogSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { getAllPosts, locales } from "@/lib/blog";
import type { Locale } from "@/lib/translations";

export default function Home() {
  const postsByLocale = Object.fromEntries(
    locales.map((locale) => [
      locale,
      getAllPosts(locale)
        .slice(0, 3)
        .map(
          ({ slug, title, description }): HomeBlogPost => ({
            slug,
            title,
            description,
          }),
        ),
    ]),
  ) as Record<Locale, HomeBlogPost[]>;

  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Projects />
        <TechStack />
        <Experience />
        <BlogSection postsByLocale={postsByLocale} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
