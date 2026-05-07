"use client";

import { useScroll, useTransform, motion } from "framer-motion";

export function BackgroundEffect() {
  const { scrollY } = useScroll();

  // Dot grid drifts upward at 4% of scroll distance — barely perceptible
  const gridY = useTransform(scrollY, [0, 4000], [0, -160]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    >
      {/* Animated atmospheric orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      {/* Parallax dot grid — 3% opacity, moves slightly slower than scroll */}
      <motion.div
        style={{
          y: gridY,
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        className="absolute inset-x-0 top-0 h-[200%] opacity-[0.85]"
      />
    </div>
  );
}
