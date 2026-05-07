import { Target, BookOpen, Flag } from "lucide-react";
import { FadeIn } from "./FadeIn";

interface CurrentItem {
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  label: string;
  text: React.ReactNode;
}

const items: CurrentItem[] = [
  {
    Icon: Target,
    label: "Odak",
    text: (
      <>
        <Highlight>Deep Learning</Highlight> matematik temelleri ve{" "}
        <Highlight>Advanced Data Analysis</Highlight> üzerine çalışıyorum.
      </>
    ),
  },
  {
    Icon: BookOpen,
    label: "Kaynak",
    text: (
      <>
        Sektörel dokümantasyonlar ve{" "}
        <Highlight>&ldquo;Python for Data Analysis&rdquo;</Highlight> pratikleri.
      </>
    ),
  },
  {
    Icon: Flag,
    label: "Kısa Vadeli Hedef",
    text: (
      <>
        Önümüzdeki ay ilk <Highlight>Kaggle</Highlight> competition projemi
        yayınlamak.
      </>
    ),
  },
];

function Highlight({ children }: { children: React.ReactNode }) {
  return <span className="font-medium text-zinc-200">{children}</span>;
}

export function Currently() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          {/* Section eyebrow */}
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-600">
            Güncel Durum
          </p>

          {/* Glassmorphic card */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-7 backdrop-blur-md">
            {/* Card header */}
            <div className="mb-8 flex items-center gap-3">
              <h2 className="text-lg font-semibold tracking-tight text-white">
                Şu An{" "}
                <span className="font-normal text-zinc-500">/ Currently</span>
              </h2>
              {/* Live pulse indicator */}
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.6)]" />
              </span>
            </div>

            {/* Items */}
            <ul className="flex flex-col divide-y divide-zinc-800/60">
              {items.map(({ Icon, label, text }, i) => (
                <li
                  key={label}
                  className={`flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6 ${
                    i === 0 ? "pb-6" : i === items.length - 1 ? "pt-6" : "py-6"
                  }`}
                >
                  {/* Icon + label */}
                  <div className="flex w-full flex-shrink-0 items-center gap-2 sm:w-36">
                    <Icon
                      size={13}
                      strokeWidth={1.75}
                      className="flex-shrink-0 text-zinc-600"
                    />
                    <span className="text-xs font-medium uppercase tracking-widest text-zinc-600">
                      {label}
                    </span>
                  </div>

                  {/* Content */}
                  <p className="flex-1 text-sm leading-relaxed text-zinc-400">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
