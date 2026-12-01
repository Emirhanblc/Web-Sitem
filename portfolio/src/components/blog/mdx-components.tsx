import Image, { type ImageProps } from "next/image";
import { type ComponentPropsWithoutRef, type ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import { CodeBlock } from "./code-block";

type CalloutType = "info" | "tip" | "warning";

function Callout({
  children,
  title,
  type = "info",
}: {
  children: ReactNode;
  title?: string;
  type?: CalloutType;
}) {
  const styles = {
    info: "border-blue-400 bg-blue-50",
    tip: "border-[#00e599] bg-emerald-50",
    warning: "border-amber-400 bg-amber-50",
  };

  return (
    <aside className={`not-prose my-7 border-l-4 p-5 ${styles[type]}`}>
      {title && <p className="mb-1 font-bold text-gray-950">{title}</p>}
      <div className="text-sm leading-7 text-gray-700">{children}</div>
    </aside>
  );
}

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
    <span className="not-prose my-8 block overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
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
    <div className="not-prose my-8 overflow-x-auto rounded-xl border border-gray-200">
      <table
        {...props}
        className="w-full border-collapse text-left text-sm text-gray-700"
      />
    </div>
  );
}

export const mdxComponents: MDXComponents = {
  pre: CodeBlock,
  Callout,
  img: MdxImage,
  table: Table,
  th: (props) => (
    <th
      {...props}
      className="border-b border-gray-200 bg-gray-50 px-4 py-3 font-bold text-gray-950"
    />
  ),
  td: (props) => (
    <td {...props} className="border-b border-gray-100 px-4 py-3" />
  ),
};
