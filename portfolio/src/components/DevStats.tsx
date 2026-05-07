import { GitCommitHorizontal, Clock, Code2 } from "lucide-react";
import { FadeIn } from "./FadeIn";

// ─── Data layer ────────────────────────────────────────────────────────────
// Replace these values with the results of fetch() calls to GitHub / WakaTime
// APIs when you're ready to make the section live. Each property maps 1-to-1
// to what those APIs return.

interface StatCard {
  id: string;
  title: string;
  value: string;
  subtext: string;
  icon: React.ReactNode;
  progress?: number; // 0–100, renders a bar when present
  progressLabel?: string;
}

function GithubIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

const stats: StatCard[] = [
  {
    id: "repos",
    title: "Public Repos",
    value: "12",
    subtext: "Open source contributions",
    icon: <GithubIcon size={15} />,
  },
  {
    id: "commits",
    title: "Commits (Last Year)",
    value: "340+",
    subtext: "Consistent building",
    icon: <GitCommitHorizontal size={15} strokeWidth={1.75} />,
  },
  {
    id: "weekly",
    title: "Weekly Coding",
    value: "~24 hrs",
    subtext: "Python, TS, Bash",
    icon: <Clock size={15} strokeWidth={1.75} />,
  },
  {
    id: "language",
    title: "Most Used",
    value: "Python",
    subtext: "Data & ML focus",
    icon: <Code2 size={15} strokeWidth={1.75} />,
    progress: 75,
    progressLabel: "75% of total coding time",
  },
];

// ─── Sub-components ────────────────────────────────────────────────────────

function ProgressBar({ value, label }: { value: number; label?: string }) {
  return (
    <div className="mt-4">
      <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-zinc-400 transition-all duration-700"
          style={{ width: `${value}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label}
        />
      </div>
      {label && (
        <p className="mt-1.5 text-xs text-zinc-600">{label}</p>
      )}
    </div>
  );
}

function StatCardUI({ card }: { card: StatCard }) {
  return (
    <div className="group flex h-full flex-col rounded-xl border border-zinc-800/50 bg-zinc-900/30 p-6 backdrop-blur-md transition-all duration-200 hover:border-zinc-700 hover:bg-zinc-800/40">
      {/* Icon + title row */}
      <div className="mb-4 flex items-center gap-2 text-zinc-600 transition-colors group-hover:text-zinc-500">
        {card.icon}
        <span className="text-xs font-medium uppercase tracking-widest">
          {card.title}
        </span>
      </div>

      {/* Big number */}
      <p className="text-3xl font-semibold tracking-tight text-white">
        {card.value}
      </p>

      {/* Subtext */}
      <p className="mt-1.5 flex-1 text-xs text-zinc-500">{card.subtext}</p>

      {/* Optional progress bar */}
      {card.progress !== undefined && (
        <ProgressBar value={card.progress} label={card.progressLabel} />
      )}
    </div>
  );
}

// ─── Section ───────────────────────────────────────────────────────────────

export function DevStats() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-600">
            Aktivite
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Geliştirici İstatistikleri
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Mock data — GitHub API ve WakaTime entegrasyonuna hazır yapı.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {stats.map((card) => (
              <StatCardUI key={card.id} card={card} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
