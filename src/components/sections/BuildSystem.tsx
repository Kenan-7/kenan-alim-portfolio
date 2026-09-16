"use client";

import { motion } from "motion/react";
import { Binoculars, Boxes, Code2, GitMerge, RefreshCcw } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type PointerEvent,
} from "react";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

const steps = [
  { title: "Understand", text: "Identify the real problem.", icon: Binoculars },
  { title: "Design", text: "Shape the experience and system.", icon: Boxes },
  { title: "Build", text: "Write maintainable code.", icon: Code2 },
  { title: "Connect", text: "Integrate data, APIs, and workflows.", icon: GitMerge },
  { title: "Improve", text: "Test, learn, and iterate.", icon: RefreshCcw },
];

const placements = [
  { angle: -92, radius: 258, tilt: -8, z: 4, drift: "0s" },
  { angle: -14, radius: 276, tilt: 7, z: 3, drift: "1.1s" },
  { angle: 58, radius: 250, tilt: -5, z: 5, drift: "2s" },
  { angle: 126, radius: 282, tilt: 9, z: 2, drift: "0.6s" },
  { angle: 202, radius: 266, tilt: -6, z: 3, drift: "1.6s" },
];

const STEP_MS = 3600;
const RESUME_MS = 2200;
const STEP_ANGLE = 360 / steps.length;

type WheelStyle = CSSProperties & { "--wheel-turn": string };
type SlotStyle = CSSProperties & {
  "--angle": string;
  "--tilt": string;
  "--radius": string;
  "--z": string;
  "--drift-delay": string;
};

export function BuildSystem() {
  const reducedMotion = useHydratedReducedMotion();
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [cycleKey, setCycleKey] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const resumeAt = useRef(0);

  const current = steps[active] ?? steps[0];
  const stepLabel = String(active + 1).padStart(2, "0");
  const paused = reducedMotion || hovered || focusInside || !inView || !pageVisible;
  const live = inView && pageVisible && !reducedMotion;

  const selectStep = useCallback((index: number) => {
    setActive(index);
    resumeAt.current = Date.now() + RESUME_MS;
    setCycleKey((key) => key + 1);
  }, []);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting && entry.intersectionRatio >= 0.2)),
      { threshold: [0, 0.2, 0.4] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setPageVisible(document.visibilityState === "visible");
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    if (paused) return;
    const delay = Math.max(STEP_MS, resumeAt.current - Date.now());
    const id = window.setTimeout(() => {
      setActive((step) => (step + 1) % steps.length);
    }, delay);
    return () => window.clearTimeout(id);
  }, [active, paused, cycleKey]);

  function onSectionEnter(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    setHovered(true);
  }

  function onSectionLeave(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    setHovered(false);
  }

  function onSectionBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocusInside(false);
    }
  }

  return (
    <section
      ref={sectionRef}
      className="section build-section"
      id="build"
      onPointerEnter={onSectionEnter}
      onPointerLeave={onSectionLeave}
      onFocusCapture={() => setFocusInside(true)}
      onBlurCapture={onSectionBlur}
    >
      <div className="section-heading">
        <div>
          <span className="section-index">04 / HOW I BUILD</span>
          <h2>From problem<br /><em>to working product.</em></h2>
        </div>
        <p className="build-progress" aria-hidden="true">
          <b>{stepLabel}</b>
          {" / "}
          {String(steps.length).padStart(2, "0")}
        </p>
      </div>
      <motion.div
        className={`build-map${hovered || focusInside ? " is-paused" : ""}${live ? " is-live" : ""}`}
        style={{ "--wheel-turn": reducedMotion ? "0deg" : `${-active * STEP_ANGLE}deg` } as WheelStyle}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.22 }}
      >
        <div className="build-wheel" aria-hidden="true">
          <i className="build-ring build-ring-outer" />
          <i className="build-ring build-ring-mid" />
          <i className="build-ring build-ring-inner" />
          <div className="build-wheel-core">
            <b>{stepLabel}</b>
            <span>{current.title}</span>
          </div>
        </div>
        <div className="build-wheel-stage" role="group" aria-label="Build process steps">
          {steps.map(({ title, text, icon: Icon }, index) => {
            const isActive = active === index;
            const placement = placements[index] ?? placements[0];
            return (
              <motion.div
                className={`build-slot${isActive ? " is-active" : ""}`}
                key={title}
                style={{
                  "--angle": `${placement.angle}deg`,
                  "--tilt": `${placement.tilt}deg`,
                  "--radius": `${placement.radius}px`,
                  "--z": String(isActive ? 10 : placement.z),
                  "--drift-delay": placement.drift,
                } as SlotStyle}
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                transition={{ delay: reducedMotion ? 0 : 0.12 + index * 0.08, duration: reducedMotion ? 0.01 : 0.55 }}
              >
                <div className="build-face">
                  <button
                    type="button"
                    className={`build-card${isActive ? " is-active" : ""}`}
                    aria-pressed={isActive}
                    aria-current={isActive ? "step" : undefined}
                    onClick={(event) => {
                      selectStep(index);
                      if (event.detail > 0) event.currentTarget.blur();
                    }}
                  >
                    <span className="build-card-index">0{index + 1}</span>
                    <Icon aria-hidden="true" />
                    <span className="build-card-title">{title}</span>
                    <span className="build-card-text">{text}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
      <p className="build-active">
        <b>{stepLabel} — {current.title}</b>
        <span>{current.text}</span>
      </p>
    </section>
  );
}
