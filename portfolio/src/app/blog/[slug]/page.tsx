import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost, formatDate } from "@/lib/mdx";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} — Emirhan Talha BALCI`,
    description: post.summary,
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  return (
    <>
      <NavBar />
      <main className="mx-auto min-h-screen w-full max-w-3xl px-6 pt-32 pb-28">
        {/* Back link */}
        <Link
          href="/blog"
          className="mb-12 inline-flex items-center gap-1.5 text-xs text-zinc-600 transition-colors hover:text-zinc-300"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden
          >
            <path
              d="M10 6H2M2 6L6 2M2 6L6 10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Tüm Yazılar
        </Link>

        {/* Post header */}
        <header className="mb-12 border-b border-zinc-800 pb-10">
          <time
            dateTime={post.date}
            className="mb-4 block text-xs tabular-nums text-zinc-600"
          >
            {formatDate(post.date)}
          </time>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            {post.title}
          </h1>
          {post.summary && (
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              {post.summary}
            </p>
          )}
        </header>

        {/* Post body */}
        <article className="prose prose-zinc prose-invert max-w-none">
          <MDXRemote source={post.content} />
        </article>
      </main>
      <Footer />
    </>
  );
}
