"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/data/profile";
import { contactData } from "@/data/contact";
import { KaMark } from "@/components/brand/KaMark";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const reducedMotion = useHydratedReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionIds = navigation.map(({ href }) => href.slice(1));
    const visibleSections = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSections.add(entry.target.id);
          else visibleSections.delete(entry.target.id);
        });
        // Resolve in document order so an overlap picks the earlier section,
        // and fall back to "" so the indicator clears completely once nothing
        // is in the detection band — which is the case in the hero.
        setActive(sectionIds.find((id) => visibleSections.has(id)) ?? "");
      },
      { rootMargin: "-35% 0px -55%" },
    );

    navigation.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const trigger = menuButton.current;
    const menu = document.getElementById("mobile-nav");
    const links = Array.from(menu?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
    links[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab" || links.length === 0) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  function closeMenu() {
    // Release the scroll lock in this same tick. The browser performs the
    // native anchor jump after the click handler returns, and it cannot scroll
    // while `overflow:hidden` is still on <body>. The effect cleanup also
    // resets this, so running it twice is harmless.
    document.body.style.overflow = "";
    setOpen(false);
  }

  return (
    <header className={`nav-shell ${scrolled ? "is-scrolled" : ""}`}>
      <nav className="nav" aria-label="Primary navigation">
        <a href="#top" className="brand-link" aria-label="Kenan Alim — home">
          <KaMark />
          <span>KENAN ALIM</span>
        </a>
        <div className="desktop-nav">
          {navigation.map((item) => (
            <a
              className={active === item.href.slice(1) ? "active" : ""}
              href={item.href}
              aria-current={active === item.href.slice(1) ? "location" : undefined}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
          {contactData.resume && (
            <a
              className="nav-resume"
              href={contactData.resume}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kenan Alim résumé, opens in a new tab"
            >
              <span className="nav-resume-label">RESUME</span>
              <span className="nav-resume-icon" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </a>
          )}
        </div>
        <button ref={menuButton} className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div id="mobile-nav" className="mobile-nav" initial={reducedMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}>
            {navigation.map((item, index) => (
              <motion.a href={item.href} key={item.href} onClick={closeMenu} initial={reducedMotion ? false : { opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: reducedMotion ? 0 : index * 0.04 }}>
                <span>0{index + 1}</span>{item.label}
              </motion.a>
            ))}
            {contactData.resume && (
              <motion.a
                className="mobile-resume"
                href={contactData.resume}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kenan Alim résumé, opens in a new tab"
                onClick={closeMenu}
                initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span>CV</span>RESUME
              </motion.a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
