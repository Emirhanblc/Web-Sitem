"use client";

import {
  ArrowUp,
  Check,
  ChevronDown,
  Link as LinkIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { BlogLocale, TocHeading } from "@/lib/blog";
import { LinkedInIcon, XIcon } from "./social-icons";

export const articleLabels = {
  tr: {
    contents: "İçindekiler",
    share: "Bu analizi paylaş",
    linkedIn: "LinkedIn'de Paylaş",
    x: "X'te Paylaş",
    copy: "Linki Kopyala",
    copied: "Kopyalandı!",
    top: "Yukarı Çık",
  },
  en: {
    contents: "On this page",
    share: "Share this analysis",
    linkedIn: "Share on LinkedIn",
    x: "Share on X",
    copy: "Copy link",
    copied: "Copied!",
    top: "Back to top",
  },
  de: {
    contents: "Inhalt",
    share: "Diese Analyse teilen",
    linkedIn: "Auf LinkedIn teilen",
    x: "Auf X teilen",
    copy: "Link kopieren",
    copied: "Kopiert!",
    top: "Nach oben",
  },
} as const;

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 right-0 top-20 z-[60] h-[3px] bg-zinc-200/50 dark:bg-zinc-800/60"
    >
      <div
        className="h-full bg-emerald-500 transition-[width] duration-150 ease-out"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
}

function TocLinks({
  headings,
  activeId,
  onNavigate,
}: {
  headings: TocHeading[];
  activeId: string;
  onNavigate?: () => void;
}) {
  return (
    <ol className="border-l border-zinc-200 dark:border-zinc-700">
      {headings.map((heading) => {
        const active = activeId === heading.id;
        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              onClick={(event) => {
                event.preventDefault();
                document
                  .getElementById(heading.id)
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
                window.history.replaceState(null, "", `#${heading.id}`);
                onNavigate?.();
              }}
              className={`-ml-px block border-l-2 py-1.5 text-sm leading-5 transition-colors ${
                heading.level === 3 ? "pl-7" : "pl-4"
              } ${
                active
                  ? "border-emerald-500 font-medium text-emerald-600 dark:text-emerald-400"
                  : "border-transparent text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ol>
  );
}

function useActiveHeading(headings: TocHeading[]) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    const elements = headings
      .map(({ id }) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              first.boundingClientRect.top - second.boundingClientRect.top,
          );
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-100px 0px -65% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  return activeId;
}

export function MobileTableOfContents({
  headings,
  locale,
}: {
  headings: TocHeading[];
  locale: BlogLocale;
}) {
  const [open, setOpen] = useState(false);
  const activeId = useActiveHeading(headings);

  if (headings.length === 0) return null;

  return (
    <div className="rounded-2xl border border-zinc-200/80 bg-white lg:hidden dark:border-zinc-800 dark:bg-zinc-900/80">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold text-zinc-900 dark:text-zinc-100"
      >
        {articleLabels[locale].contents}
        <ChevronDown
          size={18}
          className={`text-zinc-500 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <nav
          aria-label={articleLabels[locale].contents}
          className="border-t border-zinc-100 px-5 py-4 dark:border-zinc-800"
        >
          <TocLinks
            headings={headings}
            activeId={activeId}
            onNavigate={() => setOpen(false)}
          />
        </nav>
      )}
    </div>
  );
}

function ShareButtons({
  locale,
  url,
  title,
}: {
  locale: BlogLocale;
  url: string;
  title: string;
}) {
  const [copied, setCopied] = useState(false);
  const labels = articleLabels[locale];
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(title);
  const buttonClass =
    "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100";

  const copyLink = async () => {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-7 border-t border-zinc-200 pt-7 dark:border-zinc-800">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-900 dark:text-zinc-100">
        {labels.share}
      </p>
      <div className="space-y-0.5">
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noreferrer"
          className={buttonClass}
        >
          <LinkedInIcon className="h-4 w-4" />
          {labels.linkedIn}
        </a>
        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`}
          target="_blank"
          rel="noreferrer"
          className={buttonClass}
        >
          <XIcon className="h-4 w-4" />
          {labels.x}
        </a>
        <button type="button" onClick={copyLink} className={buttonClass}>
          {copied ? (
            <Check size={16} className="text-emerald-600" aria-hidden />
          ) : (
            <LinkIcon size={16} aria-hidden />
          )}
          <span className={copied ? "font-medium text-emerald-600" : ""}>
            {copied ? labels.copied : labels.copy}
          </span>
        </button>
      </div>
    </div>
  );
}

export function ArticleSidebar({
  headings,
  locale,
  url,
  title,
}: {
  headings: TocHeading[];
  locale: BlogLocale;
  url: string;
  title: string;
}) {
  const activeId = useActiveHeading(headings);
  const labels = articleLabels[locale];

  return (
    <div className="sticky top-24 self-start">
      {headings.length > 0 && (
        <nav aria-label={labels.contents}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-zinc-900 dark:text-zinc-100">
            {labels.contents}
          </p>
          <TocLinks headings={headings} activeId={activeId} />
        </nav>
      )}
      <ShareButtons locale={locale} url={url} title={title} />
    </div>
  );
}

export function BackToTop({ locale }: { locale: BlogLocale }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 700);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={articleLabels[locale].top}
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/95 px-3.5 py-2.5 text-xs font-semibold text-zinc-700 shadow-sm backdrop-blur transition-all hover:border-emerald-300 hover:text-emerald-700 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-300 dark:hover:border-emerald-500/50 dark:hover:text-emerald-400 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      {articleLabels[locale].top}
      <ArrowUp size={15} aria-hidden />
    </button>
  );
}
