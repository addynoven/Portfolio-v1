"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";

interface TransitionState {
  x: number;
  y: number;
  targetTheme: "light" | "dark";
}

export default function V4ThemeTransitionOverlay() {
  const { setTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [transition, setTransition] = useState<TransitionState | null>(null);
  const themeTimer = useRef<number | null>(null);
  const cleanupTimer = useRef<number | null>(null);
  // next-themes returns a new setTheme function when the theme changes. Keep it
  // in a ref so that change cannot tear down the effect and cancel the overlay
  // timers mid-transition.
  const setThemeRef = useRef(setTheme);

  useEffect(() => {
    setThemeRef.current = setTheme;
  }, [setTheme]);

  useEffect(() => {
    const handleTransition = (event: Event) => {
      const detail = (event as CustomEvent<TransitionState>).detail;

      if (reduceMotion) {
        setThemeRef.current(detail.targetTheme);
        return;
      }

      if (themeTimer.current) window.clearTimeout(themeTimer.current);
      if (cleanupTimer.current) window.clearTimeout(cleanupTimer.current);

      setTransition(detail);

      // Let the circle cover the viewport first, then switch the theme
      // underneath it. The fade then reveals the new colors instead of
      // showing the UI change while the circle is still expanding.
      themeTimer.current = window.setTimeout(() => {
        setThemeRef.current(detail.targetTheme);
      }, 600);

      cleanupTimer.current = window.setTimeout(() => setTransition(null), 1200);
    };

    window.addEventListener("v4-theme-transition", handleTransition);
    return () => {
      window.removeEventListener("v4-theme-transition", handleTransition);
      if (themeTimer.current) window.clearTimeout(themeTimer.current);
      if (cleanupTimer.current) window.clearTimeout(cleanupTimer.current);
    };
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {transition && (
        <motion.div
          key="v4-theme-transition"
          className="pointer-events-none fixed inset-0 z-[99999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0 bg-black/5 backdrop-blur-xl backdrop-grayscale-[0.5] dark:bg-white/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
          <motion.div
            className="absolute rounded-full"
            style={{
              left: transition.x,
              top: transition.y,
              backgroundColor:
                transition.targetTheme === "light" ? "#f9fafb" : "#0a0a0a",
              transform: "translate(-50%, -50%)",
            }}
            initial={{ width: 0, height: 0 }}
            animate={{ width: "300vmax", height: "300vmax" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 1, 0.5, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
