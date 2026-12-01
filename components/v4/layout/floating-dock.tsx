"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { FiArrowUp, FiCircle } from "react-icons/fi";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export function FloatingDock() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("Home");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (pathname === "/v4/about") setActiveSection("About");
    else if (pathname === "/v4/projects") setActiveSection("Projects");
    else if (pathname === "/v4/open-source" || pathname === "/v4/components")
      setActiveSection("Open Source");
    else if (pathname?.startsWith("/v4/blogs")) setActiveSection("Writing");
    else if (pathname === "/v4/colophon" || pathname === "/v4/stats")
      setActiveSection("Colophon");
    else setActiveSection("Home");

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? Math.min(Math.max(scrollY / totalHeight, 0), 1) : 0;
      setScrollProgress(progress);

      if (pathname === "/v4" || pathname === "/v4/") {
        const sections = document.querySelectorAll("[data-section]");
        let current = "Home";
        sections.forEach((section) => {
          const rect = section.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            current = section.getAttribute("data-section") || current;
          }
        });
        setActiveSection(current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const isScrolled = scrollProgress > 0.05;
  const radius = 6.5;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - scrollProgress * circumference;

  return (
    <motion.aside
      aria-label="Scroll to top"
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
      initial={reduceMotion ? false : { y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: reduceMotion ? 0 : 0.4, duration: 0.4, ease: "easeOut" }}
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label={`Scroll to top — currently ${activeSection}`}
        className="group flex items-center gap-2.5 rounded-full border border-neutral-200/80 bg-white/90 px-3.5 py-1.5 font-mono text-xs tracking-wide text-neutral-900 shadow-xl backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-neutral-700/80 dark:bg-[#1c1c1c]/90 dark:text-neutral-200 dark:hover:bg-[#222]"
      >
        <AnimatePresence mode="wait" initial={false}>
          {isScrolled ? (
            <motion.span
              key="arrow"
              initial={reduceMotion ? false : { rotate: 180, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={reduceMotion ? undefined : { rotate: -180, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiArrowUp className="h-3.5 w-3.5 text-blue-500 transition-colors group-hover:text-blue-600 dark:text-neutral-400 dark:group-hover:text-white" />
            </motion.span>
          ) : (
            <motion.span
              key="dot"
              initial={reduceMotion ? false : { scale: 0 }}
              animate={{ scale: 1 }}
              exit={reduceMotion ? undefined : { scale: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FiCircle className="h-2.5 w-2.5 fill-emerald-500 text-emerald-500" />
            </motion.span>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={activeSection}
            initial={reduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="text-[13px] font-medium text-neutral-800 transition-colors group-hover:text-black dark:text-neutral-200 dark:group-hover:text-white"
          >
            {activeSection}
          </motion.span>
        </AnimatePresence>

        <span className="relative ml-0.5 flex h-4 w-4 items-center justify-center">
          <svg className="h-4 w-4 -rotate-90" viewBox="0 0 16 16" aria-hidden="true">
            <circle
              cx="8"
              cy="8"
              r={radius}
              className="stroke-current text-neutral-200 dark:text-neutral-700/80"
              strokeWidth="1.8"
              fill="transparent"
            />
            <motion.circle
              cx="8"
              cy="8"
              r={radius}
              className="stroke-current text-blue-500 dark:text-white"
              strokeWidth="1.8"
              fill="transparent"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset: strokeOffset }}
              transition={{ duration: 0.1, ease: "linear" }}
              strokeLinecap="round"
            />
          </svg>
        </span>
      </button>
    </motion.aside>
  );
}
