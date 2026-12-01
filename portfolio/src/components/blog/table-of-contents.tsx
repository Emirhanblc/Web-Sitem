"use client";

import { useEffect, useState } from "react";
import type { TocHeading } from "@/lib/blog";

const labels = {
  tr: "İçindekiler",
  en: "On this page",
  de: "Inhalt",
} as const;

export function TableOfContents({
  headings,
  locale,
}: {
  headings: TocHeading[];
  locale: keyof typeof labels;
}) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    const elements = headings
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -70% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label={labels[locale]} className="sticky top-28">
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gray-950">
        {labels[locale]}
      </p>
      <ol className="space-y-2 border-l border-gray-200">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={`block border-l py-1 text-sm leading-5 transition-colors ${
                heading.level === 3 ? "pl-7" : "pl-4"
              } ${
                activeId === heading.id
                  ? "-ml-px border-[#00e599] font-semibold text-black"
                  : "-ml-px border-transparent text-gray-500 hover:text-black"
              }`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
