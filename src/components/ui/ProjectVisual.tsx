"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { CarFront, Database } from "lucide-react";
import type { PointerEvent } from "react";
import type { Project } from "@/data/projects";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

export function ProjectVisual({ project, featured = false }: { project: Project; featured?: boolean }) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const reducedMotion = useHydratedReducedMotion();
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [2.2, -2.2]), { stiffness: 140, damping: 20 });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-2.8, 2.8]), { stiffness: 140, damping: 20 });

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || !matchMedia("(pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }

  function resetTilt() {
    pointerX.set(0);
    pointerY.set(0);
  }

  if (project.visual === "barber") {
    return (
      <motion.div
        className={`browser-stage ${featured ? "featured" : ""}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={reducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
      >
        <div className="browser-preview" aria-label="Current Family Barber Shop homepage shown in a browser frame">
          <div className="browser-bar">
            <span className="browser-controls" aria-hidden="true"><i /><i /><i /></span>
            <span className="browser-address">familybarbershopusa.com</span>
            <span className="live-status"><i />LIVE WEBSITE</span>
          </div>
          <div className="browser-viewport">
            <Image
              className="site-screenshot"
              src="/projects/family-barber-shop-home.webp"
              width={1440}
              height={1100}
              sizes="(max-width: 760px) 92vw, (max-width: 1050px) 85vw, 58vw"
              alt="Family Barber Shop homepage hero with booking, calling, and directions actions"
            />
            <div className="browser-reflection" aria-hidden="true" />
          </div>
        </div>
        <div className="mobile-preview" aria-hidden="true">
          <div className="mobile-speaker" />
          <div className="mobile-screen">
            <Image src="/projects/family-barber-shop-home.webp" width={1440} height={1100} sizes="150px" alt="" />
          </div>
        </div>
      </motion.div>
    );
  }

  if (project.visual === "applypilot") {
    return (
      <motion.div
        className={`browser-stage ${featured ? "featured" : ""}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={reducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 1200 }}
      >
        <div className="browser-preview" aria-label="ApplyPilot career intelligence dashboard shown in a browser frame">
          <div className="browser-bar">
            <span className="browser-controls" aria-hidden="true"><i /><i /><i /></span>
            <span className="browser-address">applypilot-demo-omega.vercel.app</span>
            <span className="live-status"><i />LIVE DEMO</span>
          </div>
          <div className="browser-viewport applypilot-viewport">
            <Image
              className="site-screenshot"
              src="/projects/applypilot-dashboard.jpg"
              width={1800}
              height={965}
              sizes="(max-width: 760px) 92vw, (max-width: 1050px) 85vw, 58vw"
              alt="ApplyPilot career intelligence dashboard with application tracking and career readiness insights"
            />
            <div className="browser-reflection" aria-hidden="true" />
          </div>
        </div>
        <div className="applypilot-secondary" aria-hidden="true">
          <div className="applypilot-secondary-label"><i />MATCH ANALYSIS</div>
          <div className="applypilot-secondary-viewport">
            <Image src="/projects/applypilot-match-analysis.jpg" width={1800} height={970} sizes="300px" alt="" />
          </div>
        </div>
      </motion.div>
    );
  }

  if (project.visual === "parking") {
    return (
      <div className="system-visual parking-visual" aria-hidden="true">
        <div className="visual-top"><span>SCHOOL PROJECT</span><b>SMART PARKING</b></div>
        <div className="parking-grid">{Array.from({ length: 12 }, (_, i) => <span className={i === 2 || i === 7 || i === 10 ? "occupied" : ""} key={i}>{i === 2 || i === 7 || i === 10 ? <CarFront /> : i + 1}</span>)}</div>
        <div className="signal-line"><i /></div>
        <div className="system-caption"><span>SPACE-STATE MODEL</span><b>CONCEPT VIEW</b></div>
      </div>
    );
  }

  return (
    <div className="system-visual database-visual" aria-hidden="true">
      <Database />
      {["PERSON", "CASE", "OFFICER", "CHARGE"].map((table, i) => <div className={`db-node n${i + 1}`} key={table}><b>{table}</b><span>id · record · relation</span></div>)}
      <svg viewBox="0 0 400 240"><path d="M90 65L200 112L320 58M200 112L315 190M200 112L80 190" /><circle cx="200" cy="112" r="4" /></svg>
      <span className="query-pulse">RELATIONAL QUERY</span>
    </div>
  );
}
