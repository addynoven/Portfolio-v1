"use client";

import React from "react";
import Link from "next/link";
import { PROFILE } from "@/lib/v4/constants";
import { FiGithub, FiTwitter, FiLinkedin, FiMail, FiArrowRight } from "react-icons/fi";

const socialLinks = [
  { icon: FiGithub, label: "GitHub", href: PROFILE.github, external: true },
  { icon: FiTwitter, label: "X", href: PROFILE.twitter, external: true },
  { icon: FiLinkedin, label: "LinkedIn", href: PROFILE.linkedin, external: true },
  { icon: FiMail, label: "Email", href: `mailto:${PROFILE.email}`, external: false },
];

export function Hero() {
  return (
    <div
      data-section="Home"
      className="rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-[#111111]/80 p-6 sm:p-8 flex flex-col items-start w-full shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between w-full gap-2">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-[#181818] text-xs font-mono text-neutral-600 dark:text-neutral-400"
          title={PROFILE.status}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
          <span>Open to work</span>
        </div>
        <span className="text-xs font-mono text-neutral-400 dark:text-neutral-400">
          {PROFILE.location}
        </span>
      </div>

      <h1 className="mt-6 flex flex-col gap-2">
        <span className="font-serif text-2xl font-normal text-neutral-900 sm:text-3xl dark:text-white">
          {PROFILE.name}{" "}
        </span>
        <span className="font-serif text-3xl font-normal leading-[1.15] tracking-normal text-neutral-900 sm:text-4xl dark:text-white">
          {PROFILE.heroHeading}
        </span>
      </h1>
      <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-neutral-600 dark:text-neutral-400">
        {PROFILE.heroBio}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <Link
          href="/v4/projects"
          className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          Selected work
          <FiArrowRight className="w-3.5 h-3.5" />
        </Link>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 transition-colors hover:bg-neutral-50 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-200 dark:hover:bg-neutral-800"
        >
          <FiMail className="w-3.5 h-3.5" />
          Email me
        </a>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-neutral-100 pt-4 dark:border-neutral-800/60">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
          >
            <link.icon className="w-3.5 h-3.5" />
            <span>{link.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
