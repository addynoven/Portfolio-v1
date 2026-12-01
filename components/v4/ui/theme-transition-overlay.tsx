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
  const cleanupTimer = useRef<number | null>(null);

  useEffect(() => {
    const handleTransition = (event: Event) => {
      const detail = (event as CustomEvent<TransitionState>).detail;

      if (reduceMotion) {
        setTheme(detail.targetTheme);
        return;
      }

      if (cleanupTimer.current) window.clearTimeout(cleanupTimer.current);
      setTransition(detail);
      setTheme(detail.targetTheme);
      cleanupTimer.current = window.setTimeout(() => setTransition(null), 750);
    };

    window.addEventListener("v4-theme-transition", handleTransition);
    return () => {
      window.removeEventListener("v4-theme-transition", handleTransition);
      if (cleanupTimer.current) window.clearTimeout(cleanupTimer.current);
    };
  }, [reduceMotion, setTheme]);

  return (
    <AnimatePresence>
      {transition && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[99999]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0 bg-black/5 backdrop-blur-xl backdrop-grayscale-[0.5] dark:bg-white/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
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
            transition={{ duration: 0.55, delay: 0.05, ease: [0.25, 1, 0.5, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
