"use client";

import {
  Children,
  isValidElement,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";
import { Check, Copy } from "lucide-react";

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
  const [copied, setCopied] = useState(false);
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
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="not-prose group relative my-7 overflow-hidden rounded-xl border border-zinc-800 bg-[#0b0f14] shadow-xl">
      <div className="flex h-10 items-center justify-between border-b border-zinc-800 px-4 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
        <span>{language}</span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 transition-colors hover:bg-white/10 hover:text-white"
          aria-label={copied ? "Kopyalandı" : "Kodu kopyala"}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Kopyalandı" : "Copy"}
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
