"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { PROFILE } from "@/lib/v4/constants";

const socials = [
  { label: "GitHub", href: PROFILE.github },
  { label: "X", href: PROFILE.twitter },
  { label: "LinkedIn", href: PROFILE.linkedin },
  { label: "YouTube", href: PROFILE.youtube },
  { label: "Email", href: `mailto:${PROFILE.email}` },
];

export function Footer() {
  const [timeString, setTimeString] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeFormatter = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTimeString(`${timeFormatter.format(now)} GMT+5:30`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      data-section="Connect"
      className="mb-20 flex w-full flex-col gap-5 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:px-8 sm:py-6 dark:border-neutral-900 dark:bg-[#111111]/80"
    >
      <div className="flex w-full flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1.5 text-sm text-neutral-500 dark:text-neutral-400">
          <p>
            Designed &amp; built by{" "}
            <span className="font-medium text-neutral-900 dark:text-white">{PROFILE.name}</span>
          </p>
          <p className="text-xs">© {new Date().getFullYear()} · All rights reserved.</p>
        </div>

        <div className="flex flex-col gap-1.5 text-left text-sm text-neutral-500 sm:text-right dark:text-neutral-400">
          <p>{PROFILE.location}</p>
          <p className="text-xs font-mono text-neutral-400 dark:text-neutral-500">
            {timeString || "IST GMT+5:30"}
          </p>
          <Link
            href="/v4/colophon"
            className="text-xs font-mono text-neutral-400 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
          >
            Colophon →
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-neutral-100 pt-4 dark:border-neutral-800/60">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target={social.href.startsWith("http") ? "_blank" : undefined}
            rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="text-xs font-mono text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
          >
            {social.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
