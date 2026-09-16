"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { KaMark } from "@/components/brand/KaMark";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

const greetings = [
  { text: "Hello", lang: "en", dir: "ltr" },
  { text: "Merhaba", lang: "tr", dir: "ltr" },
  { text: "Hola", lang: "es", dir: "ltr" },
  { text: "Bonjour", lang: "fr", dir: "ltr" },
] as const;

const greetingDuration = 250;
const greetingStartDelay = 160;
const sequenceDuration = greetingStartDelay + greetings.length * greetingDuration;
const completionHold = 220;
const reducedCompletionHold = 280;

/**
 * Absolute ceiling on how long the overlay may stay on screen, measured from
 * mount. Nothing the sequence does can extend past this: a single unconditional
 * timer dismisses the loader even if every other timer misbehaves, so the
 * overlay can never permanently cover the page.
 */
const maxVisibleDuration = 1500;

const introStorageKey = "ka-intro-seen";

/** Storage can throw (private mode, blocked site data). Failing means "skip the intro". */
function hasSeenIntro() {
  try {
    return Boolean(sessionStorage.getItem(introStorageKey));
  } catch {
    return true;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(introStorageKey, "true");
  } catch {
    // Non-fatal: the intro simply plays again next time.
  }
}

export function FirstVisitLoader() {
  const [visible, setVisible] = useState(false);
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [complete, setComplete] = useState(false);
  const reducedMotion = useHydratedReducedMotion();
  const shouldShow = useRef<boolean | null>(null);

  useEffect(() => {
    if (shouldShow.current === null) {
      shouldShow.current = !hasSeenIntro();
    }
    if (!shouldShow.current) return;

    markIntroSeen();

    let nextGreeting = 1;
    let greetingInterval: number | undefined;
    let hideTimeout: number | undefined;
    const holdDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? reducedCompletionHold
      : completionHold;

    const hide = () => setVisible(false);

    const finish = () => {
      if (hideTimeout !== undefined) return;
      setComplete(true);
      hideTimeout = window.setTimeout(hide, holdDuration);
    };

    const showTimeout = window.setTimeout(() => setVisible(true), 0);
    const greetingStartTimeout = window.setTimeout(() => {
      greetingInterval = window.setInterval(() => {
        if (nextGreeting >= greetings.length) {
          if (greetingInterval !== undefined) window.clearInterval(greetingInterval);
          return;
        }
        setGreetingIndex(nextGreeting);
        nextGreeting += 1;
      }, greetingDuration);
    }, greetingStartDelay);
    const sequenceTimeout = window.setTimeout(() => {
      if (greetingInterval !== undefined) window.clearInterval(greetingInterval);
      finish();
    }, sequenceDuration);

    // Unconditional failsafe. It depends on no other timer, no state and no
    // network activity, so a stalled resource can no longer hold the overlay.
    const failsafeTimeout = window.setTimeout(hide, maxVisibleDuration);

    return () => {
      window.clearTimeout(showTimeout);
      window.clearTimeout(greetingStartTimeout);
      if (greetingInterval !== undefined) window.clearInterval(greetingInterval);
      window.clearTimeout(sequenceTimeout);
      window.clearTimeout(failsafeTimeout);
      if (hideTimeout !== undefined) window.clearTimeout(hideTimeout);
    };
  }, []);

  const greeting = greetings[greetingIndex];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={`loader${complete ? " is-complete" : ""}`}
          role="status"
          aria-live="polite"
          aria-atomic="true"
          initial={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
          style={{ transformOrigin: "50% 50%" }}
          transition={{ duration: reducedMotion ? 0.18 : 0.42, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="sr-only">Loading Kenan Alim’s portfolio</span>
          <div className="loader-glow" aria-hidden="true" />
          <div className="loader-content" aria-hidden="true">
            <div className="loader-mark">
              <span className="loader-mark-halo" />
              <KaMark className="loader-ka" title="KA" />
              <span className="loader-mark-lime" />
              {!reducedMotion && (
                <AnimatePresence initial={false}>
                  <motion.span
                    className="loader-mark-response"
                    key={greeting.lang}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.2 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                  />
                </AnimatePresence>
              )}
            </div>

            <motion.div
              className="loader-greeting"
              initial={{ opacity: 0 }}
              animate={{ opacity: complete ? 0 : 1 }}
              transition={{
                delay: complete ? 0 : greetingStartDelay / 1000,
                duration: complete ? 0.16 : 0.18,
                ease: "easeInOut",
              }}
            >
              <AnimatePresence initial={false}>
                <motion.span
                  key={greeting.lang}
                  lang={greeting.lang}
                  dir={greeting.dir}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: reducedMotion ? 0.1 : 0.16, ease: "easeInOut" }}
                >
                  {greeting.text}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: complete ? 0 : 0.66 }}
              transition={complete ? { duration: 0.16 } : { delay: 0.24, duration: 0.26 }}
            >
              KENAN ALIM / SOFTWARE BUILDER
            </motion.p>

            <div className={`loader-progress${complete ? " is-complete" : ""}`}>
              <motion.i
                initial={{ scaleX: 0 }}
                animate={{ scaleX: complete ? 1 : 0.94 }}
                transition={{
                  duration: complete ? 0.26 : sequenceDuration / 1000,
                  ease: complete ? [0.22, 1, 0.36, 1] : [0.45, 0, 0.55, 1],
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
