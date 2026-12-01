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

      themeTimer.current = window.setTimeout(() => {
        setThemeRef.current(detail.targetTheme);
      }, 480);

      cleanupTimer.current = window.setTimeout(() => setTransition(null), 760);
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
          className="pointer-events-none fixed inset-0 z-[99999] overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <motion.div
            className="absolute rounded-full will-change-transform"
            style={{
              left: transition.x,
              top: transition.y,
              width: "260vmax",
              height: "260vmax",
              backgroundColor:
                transition.targetTheme === "light" ? "#f9fafb" : "#0a0a0a",
            }}
            initial={{ x: "-50%", y: "-50%", scale: 0 }}
            animate={{ x: "-50%", y: "-50%", scale: 1 }}
            transition={{ duration: 0.72, ease: [0.4, 0, 0.2, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
