"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useV4Theme } from "@/lib/v4/theme";
import { FiSun, FiMoon } from "react-icons/fi";
import { motion } from "framer-motion";

const NAV_LINKS = [
  { label: "Home", href: "/v4" },
  { label: "About", href: "/v4/about" },
  { label: "Projects", href: "/v4/projects" },
  { label: "Open Source", href: "/v4/open-source" },
  { label: "Writing", href: "/v4/blogs" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme } = useV4Theme();

  const handleThemeToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const targetTheme = theme === "dark" ? "light" : "dark";
    window.dispatchEvent(
      new CustomEvent("v4-theme-transition", {
        detail: { x: event.clientX, y: event.clientY, targetTheme },
      })
    );
  };

  return (
    <header className="flex w-full items-center justify-between rounded-2xl border border-neutral-200 bg-white px-4 py-2.5 shadow-sm backdrop-blur-md transition-colors sm:px-8 sm:py-3 dark:border-neutral-900 dark:bg-[#111111]/90">
      <nav
        aria-label="Primary"
        className="flex flex-wrap items-center gap-3 text-[12px] font-medium sm:gap-6 sm:text-sm"
      >
        {NAV_LINKS.map((link) => {
          const isActive =
            link.href === "/v4" ? pathname === "/v4" : pathname?.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={`relative py-0.5 transition-colors ${
                isActive
                  ? "font-medium text-neutral-900 dark:text-white"
                  : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              }`}
            >
              {link.label}
              {isActive && (
                <motion.span
                  layoutId="v4-nav-underline"
                  className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] rounded-full bg-neutral-900 dark:bg-white"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      <button
        type="button"
        onClick={handleThemeToggle}
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-50 text-neutral-600 shadow-sm transition-colors hover:border-neutral-300 hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-300 dark:hover:border-neutral-700 dark:hover:bg-neutral-800"
      >
        <motion.span
          key={theme}
          initial={false}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          {theme === "dark" ? (
            <FiSun className="h-3.5 w-3.5 text-amber-400" />
          ) : (
            <FiMoon className="h-3.5 w-3.5 text-indigo-500" />
          )}
        </motion.span>
      </button>
    </header>
  );
}
