"use client";

import { motion } from "framer-motion";

const navLinks = [
  { label: "Tech Stack", href: "/#stack" },
  { label: "Projeler", href: "/#projects" },
  { label: "Deneyim", href: "/#experience" },
  { label: "Blog", href: "/blog" },
];

export function NavBar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-zinc-950/70 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a
          href="#"
          className="text-sm font-medium tracking-tight text-zinc-100 transition-colors hover:text-white"
        >
          ETB
        </a>
        <nav className="flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
