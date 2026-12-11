"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { fade, spring } from "@/lib/motion";

/**
 * Fast, light B2B page transition (remounts on every App Router route change).
 * Settles within 320ms so enterprise buyers never wait on navigation.
 */
export default function Template({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fade}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className="relative">
      {/* Subtle architectural hairline progress sweep under sticky header */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
        className="pointer-events-none fixed left-0 right-0 top-[72px] z-30 h-[2px] origin-left bg-accent"
      />

      {/* Incoming page content settles cleanly */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={spring.smooth}
      >
        {children}
      </motion.div>
    </div>
  );
}
