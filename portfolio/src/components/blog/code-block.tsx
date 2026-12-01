"use client";

import {
  Children,
  isValidElement,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Check, Copy } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { readingCopy } from "@/lib/blog-reading";

function nodeToText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeToText).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return nodeToText(node.props.children);
  }
  return "";
}

export function CodeBlock({
  children,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  const { locale } = useLanguage();
  const [copied, setCopied] = useState(false);
  const labels = readingCopy[locale];
  const code = nodeToText(children).replace(/\n$/, "");
  const child = Children.toArray(children).find(isValidElement);
  const childProps = child?.props as
    | { "data-language"?: string; className?: string }
    | undefined;
  const language =
    childProps?.["data-language"] ??
    childProps?.className?.replace(/^language-/, "") ??
    "text";

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="not-prose group relative my-7 overflow-hidden rounded-xl border border-zinc-800 bg-[#0D1117] text-zinc-100 shadow-xl">
      <div className="flex h-11 items-center justify-between border-b border-zinc-800 bg-zinc-900/70 px-4 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
        <span>{language}</span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 transition-colors hover:bg-white/10 hover:text-white"
          aria-label={copied ? labels.copied : labels.copy}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? labels.copied : labels.copy}
        </button>
      </div>
      <pre
        {...props}
        className="m-0 overflow-x-auto border-0 bg-transparent p-5 text-[13px] leading-7"
      >
        {children}
      </pre>
    </div>
  );
}
