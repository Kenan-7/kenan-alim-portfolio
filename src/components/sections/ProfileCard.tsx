"use client";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import type { PointerEvent } from "react";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

export function ProfileCard() {
  const reducedMotion = useHydratedReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [2.5, -2.5]), { stiffness: 130, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-3, 3]), { stiffness: 130, damping: 22 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || !matchMedia("(pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left) / bounds.width - 0.5);
    y.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      className="profile-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      style={reducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
    >
      <div className="profile-identity">
        <Image
          className="profile-photo"
          src="/img/profile.png"
          alt="Portrait of Kenan Alim in front of a city skyline at night"
          fill
          sizes="(max-width: 760px) calc(100vw - 72px), (max-width: 1050px) 460px, 34vw"
        />
        <div className="profile-photo-shade" aria-hidden="true" />
        <div className="profile-status"><i />IT INTERN AT FULTON COUNTY</div>
        <div className="identity-copy">
          <span>KENAN / 001</span>
          <h3>Kenan Alim</h3>
          <p>Computer Science student and IT intern building practical full-stack software and currently learning about applied AI.</p>
        </div>
      </div>
      <div className="scanline" aria-hidden="true" />
      <div className="profile-labels">
        <span>ROSWELL / ATLANTA AREA</span>
        <span>COMPUTER SCIENCE</span>
        <span>FULL-STACK + APPLIED AI DIRECTION</span>
      </div>
    </motion.div>
  );
}
