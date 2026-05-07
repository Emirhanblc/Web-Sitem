import { FadeIn } from "./FadeIn";

function GithubIcon({ size = 13 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="flex-shrink-0"
    >
      <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222 0 1.606-.015 2.898-.015 3.293 0 .322.216.694.825.576C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

interface Project {
  name: string;
  description: string;
  stack: string[];
  githubUrl: string;
  status?: string;
}

const projects: Project[] = [
  {
    name: "Data Analytics Pipeline",
    description:
      "Pandas ve NumPy kullanarak büyük veri setlerini temizleyen, analiz eden ve insights çıkaran bir Data Pipeline. Python ile geliştirildi.",
    stack: ["Python", "Pandas", "Data Analysis"],
    githubUrl: "https://github.com/Emirhanblc",
    status: "Aktif",
  },
  {
    name: "Linux Dev Environment",
    description:
      "Machine Learning workload'ları ve sistem yönetimi için optimize edilmiş, sağlam bir dual-boot Ubuntu Linux ortamının yapılandırılması.",
    stack: ["Linux", "Shell", "System Admin"],
    githubUrl: "https://github.com/Emirhanblc",
    status: "Tamamlandı",
  },
  {
    name: "E-Commerce Analytics Dashboard",
    description:
      "Dropshipping ve e-ticaret metrics'lerini izlemek için geliştirilmiş kavramsal bir dashboard. Performance Optimization ve satış verisi görselleştirmesine odaklanır.",
    stack: ["Next.js", "Data Visualization"],
    githubUrl: "https://github.com/Emirhanblc",
    status: "Devam Ediyor",
  },
];

export function Projects() {
  return (
    <section id="projects" className="px-6 py-28">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <p className="mb-3 text-xs font-medium uppercase tracking-widest text-zinc-600">
            Seçme Çalışmalar
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Projeler
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
            Mühendislik yaklaşımımı yansıtan; sistematik, veriye duyarlı ve
            uzun ömürlü olacak şekilde tasarlanmış çalışmalardan bir seçki.
          </p>
        </FadeIn>

        <div className="mt-14 grid grid-cols-1 gap-px border border-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <FadeIn key={project.name} delay={i * 0.07}>
              <article className="group relative flex h-full flex-col bg-zinc-900/30 p-7 backdrop-blur-sm transition-colors hover:bg-zinc-800/40">
                {/* Header row */}
                <div className="mb-5 flex items-start justify-between gap-4">
                  <h3 className="text-base font-medium leading-tight text-zinc-100">
                    {project.name}
                  </h3>
                  {project.status && (
                    <span className="flex-shrink-0 rounded-full border border-zinc-800 px-2 py-0.5 text-xs text-zinc-500">
                      {project.status}
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="flex-1 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                {/* Tech stack badges */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-zinc-800 px-2 py-0.5 font-mono text-xs text-zinc-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* GitHub link */}
                <div className="mt-5 border-t border-zinc-800/60 pt-5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition-colors duration-150 hover:text-white"
                  >
                    <GithubIcon size={13} />
                    GitHub&apos;da İncele
                  </a>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
