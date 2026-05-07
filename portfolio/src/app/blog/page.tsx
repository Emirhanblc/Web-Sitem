import Link from "next/link";
import { getAllPosts, formatDate } from "@/lib/mdx";
import { NavBar } from "@/components/NavBar";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog — Emirhan Talha BALCI",
  description:
    "Machine Learning, Data Engineering, Linux ve modern development süreçleri üzerine notlar.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <NavBar />
      <main className="mx-auto min-h-screen w-full max-w-5xl px-6 pt-32 pb-28">
        <div className="mb-16 border-b border-zinc-800 pb-10">
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-600">
            Yazılar
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Blog
          </h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Machine Learning, Data Engineering, Linux ve modern development
            süreçleri üzerine notlar.
          </p>
        </div>

        {posts.length === 0 ? (
          <p className="text-sm text-zinc-600">Henüz yazı yok.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-zinc-800/60">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col gap-1 py-7 transition-opacity hover:opacity-80 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10"
                >
                  <div className="flex-1">
                    <h2 className="text-base font-medium text-zinc-100 transition-colors group-hover:text-white">
                      {post.title}
                    </h2>
                    {post.summary && (
                      <p className="mt-1 text-sm leading-relaxed text-zinc-500">
                        {post.summary}
                      </p>
                    )}
                  </div>
                  <time
                    dateTime={post.date}
                    className="flex-shrink-0 text-xs tabular-nums text-zinc-600 sm:text-right"
                  >
                    {formatDate(post.date)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
      <Footer />
    </>
  );
}
