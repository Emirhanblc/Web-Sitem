import Image, { type ImageProps } from "next/image";
import { type ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "./code-block";
import { Callout, Term } from "./reading-components";

function MdxImage({
  src,
  alt = "",
  width = 1200,
  height = 675,
  ...props
}: Omit<ImageProps, "src" | "alt"> & {
  src?: string;
  alt?: string;
}) {
  if (!src) return null;

  return (
    <span className="not-prose my-8 block overflow-hidden rounded-xl border border-gray-200 bg-gray-50 dark:border-zinc-800 dark:bg-zinc-900">
      <Image
        {...props}
        src={src}
        alt={alt}
        width={Number(width)}
        height={Number(height)}
        sizes="(max-width: 768px) 100vw, 800px"
        className="h-auto w-full"
        unoptimized={src.startsWith("http")}
      />
    </span>
  );
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="not-prose my-8 overflow-x-auto rounded-xl border border-gray-200 dark:border-zinc-800">
      <table
        {...props}
        className="w-full border-collapse text-left text-sm text-gray-700 dark:text-zinc-300"
      />
    </div>
  );
}

export const mdxComponents: MDXComponents = {
  pre: CodeBlock,
  Callout,
  Term,
  img: MdxImage,
  table: Table,
  th: (props) => (
    <th
      {...props}
      className="border-b border-gray-200 bg-gray-50 px-4 py-3 font-bold text-gray-950 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
    />
  ),
  td: (props) => (
    <td
      {...props}
      className="border-b border-gray-100 px-4 py-3 dark:border-zinc-800"
    />
  ),
};
