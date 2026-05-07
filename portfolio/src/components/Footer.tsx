import { MapPin } from "lucide-react";
import { FadeIn } from "./FadeIn";

const links = [
  {
    label: "GitHub",
    href: "https://github.com/Emirhanblc",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/emirhan-talha-b-886b2b265/",
    external: true,
  },
  {
    label: "emirhan_balci@hotmail.com",
    href: "mailto:emirhan_balci@hotmail.com",
    external: false,
  },
];

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 px-6 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          {/* Left — copyright + location */}
          <FadeIn direction="none">
            <div className="flex flex-col gap-2">
              <p className="text-sm text-zinc-600">
                &copy; {new Date().getFullYear()} Emirhan Talha BALCI. Tüm hakları saklıdır.
              </p>
              <span className="inline-flex items-center gap-1 text-xs text-zinc-700">
                <MapPin size={11} strokeWidth={1.75} className="flex-shrink-0" />
                İstanbul / İzmit
              </span>
            </div>
          </FadeIn>

          {/* Right — links */}
          <FadeIn direction="none" delay={0.05}>
            <nav className="flex flex-wrap items-center gap-6">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="text-sm text-zinc-500 transition-colors duration-150 hover:text-zinc-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </FadeIn>
        </div>
      </div>
    </footer>
  );
}
