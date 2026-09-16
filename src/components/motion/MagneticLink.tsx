"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

export function MagneticLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const reducedMotion = useHydratedReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 240, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 240, damping: 18 });

  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (reducedMotion || !matchMedia("(pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.1);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.1);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      href={href}
      className={className}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerDown={() => { x.set(0); y.set(1); }}
      onPointerUp={reset}
      style={{ x, y }}
    >
      {children}
    </motion.a>
  );
}
