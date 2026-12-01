"use client";

import {
  AlertTriangle,
  CircleAlert,
  Info,
  Lightbulb,
} from "lucide-react";
import {
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  glossary,
  readingCopy,
  type GlossaryTermId,
} from "@/lib/blog-reading";

type CalloutType = "info" | "tip" | "warning" | "danger";

const calloutStyles = {
  tip: {
    icon: Lightbulb,
    shell:
      "border-emerald-500 bg-emerald-50/80 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-500/10 dark:text-emerald-100",
    iconClass: "text-emerald-600 dark:text-emerald-400",
  },
  danger: {
    icon: CircleAlert,
    shell:
      "border-rose-500 bg-rose-50/80 text-rose-950 dark:border-rose-500 dark:bg-rose-500/10 dark:text-rose-100",
    iconClass: "text-rose-600 dark:text-rose-400",
  },
  warning: {
    icon: AlertTriangle,
    shell:
      "border-amber-500 bg-amber-50/80 text-amber-950 dark:border-amber-500 dark:bg-amber-500/10 dark:text-amber-100",
    iconClass: "text-amber-600 dark:text-amber-400",
  },
  info: {
    icon: Info,
    shell:
      "border-sky-500 bg-sky-50/80 text-sky-950 dark:border-sky-500 dark:bg-sky-500/10 dark:text-sky-100",
    iconClass: "text-sky-600 dark:text-sky-400",
  },
} as const;

export function Callout({
  children,
  title,
  type = "info",
}: {
  children: ReactNode;
  title?: string;
  type?: CalloutType;
}) {
  const { locale } = useLanguage();
  const style = calloutStyles[type];
  const Icon = style.icon;

  return (
    <aside
      className={`not-prose my-7 rounded-r-xl border-l-4 px-5 py-4 ${style.shell}`}
    >
      <div className="flex items-start gap-3">
        <Icon
          size={19}
          className={`mt-0.5 shrink-0 ${style.iconClass}`}
          aria-hidden
        />
        <div className="min-w-0">
          <p className="font-bold">
            {title ?? readingCopy[locale].callouts[type]}
          </p>
          <div className="mt-1 text-sm leading-7 opacity-85">{children}</div>
        </div>
      </div>
    </aside>
  );
}

export function Term({
  id,
  children,
}: {
  id: GlossaryTermId;
  children?: ReactNode;
}) {
  const { locale } = useLanguage();
  const tooltipId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState<{
    left: number;
    top: number;
    above: boolean;
  } | null>(null);
  const entry = glossary[id];

  if (!entry) return <>{children ?? id}</>;

  function showTooltip() {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = Math.min(320, window.innerWidth - 24);
    const left = Math.max(
      12 + width / 2,
      Math.min(window.innerWidth - 12 - width / 2, rect.left + rect.width / 2),
    );
    const above = rect.top > 150;
    setPosition({
      left,
      top: above ? rect.top - 10 : rect.bottom + 10,
      above,
    });
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-describedby={position ? tooltipId : undefined}
        aria-expanded={Boolean(position)}
        onMouseEnter={showTooltip}
        onMouseLeave={() => setPosition(null)}
        onFocus={showTooltip}
        onBlur={() => setPosition(null)}
        onClick={() => (position ? setPosition(null) : showTooltip())}
        className="inline cursor-help border-0 bg-transparent p-0 font-medium text-inherit underline decoration-emerald-500/70 decoration-dotted underline-offset-4"
      >
        {children ?? entry.label}
      </button>
      {position && (
        <span
          id={tooltipId}
          role="tooltip"
          style={{
            left: position.left,
            top: position.top,
            transform: position.above
              ? "translate(-50%, -100%)"
              : "translate(-50%, 0)",
          }}
          className="fixed z-[80] w-[min(20rem,calc(100vw-1.5rem))] rounded-xl border border-zinc-200 bg-white p-4 text-left text-sm font-normal leading-6 text-zinc-600 shadow-2xl dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
        >
          <strong className="mb-1 block text-zinc-950 dark:text-zinc-100">
            {entry.label}
          </strong>
          {entry[locale]}
        </span>
      )}
    </>
  );
}
