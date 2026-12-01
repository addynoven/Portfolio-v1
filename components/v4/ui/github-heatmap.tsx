"use client";

import React from "react";
import { GITHUB_CONTRIBUTIONS } from "@/lib/v4/contributions";
import { PROFILE } from "@/lib/v4/constants";
import { FiArrowUpRight } from "react-icons/fi";

const LEVEL_CLASS = [
  "bg-neutral-200/70 dark:bg-neutral-800/70",
  "bg-emerald-200 dark:bg-emerald-900/70",
  "bg-emerald-300 dark:bg-emerald-700/80",
  "bg-emerald-400 dark:bg-emerald-500/90",
  "bg-emerald-500 dark:bg-emerald-400",
];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function GitHubHeatmap() {
  const { days, total, activeDays, start, end } = GITHUB_CONTRIBUTIONS;

  const weeks: (typeof days)[] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  const socials = [
    { label: "GitHub", href: PROFILE.github },
    { label: "X", href: PROFILE.twitter },
    { label: "LinkedIn", href: PROFILE.linkedin },
    { label: "YouTube", href: PROFILE.youtube },
    { label: "Email", href: `mailto:${PROFILE.email}` },
  ];

  return (
    <div
      data-section="GitHub"
      className="rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-[#111111]/80 p-6 sm:p-8 flex flex-col items-start w-full shadow-sm"
    >
      <div className="mb-5 flex w-full flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-3xl tracking-wide text-neutral-900 dark:text-white">
            GitHub
          </h2>
          <p className="mt-1 text-xs font-mono text-neutral-400 dark:text-neutral-400">
            {formatDate(start)} — {formatDate(end)}
          </p>
        </div>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-900 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-300 dark:hover:text-white"
        >
          @{PROFILE.handle}
          <FiArrowUpRight className="h-3 w-3" />
        </a>
      </div>

      <div className="mb-4 flex w-full items-end justify-between gap-3">
        <div>
          <p className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
            {total.toLocaleString("en-US")} contributions
          </p>
          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
            {activeDays} active days in the last year
          </p>
        </div>
        <LinkLegend />
      </div>

      <div className="-mx-1 w-full overflow-x-auto px-1 pb-1">
        <div
          className="grid w-max grid-flow-col gap-[2px]"
          style={{
            gridAutoColumns: "9px",
            gridTemplateRows: "repeat(7, 9px)",
            minWidth: `${weeks.length * 9 + (weeks.length - 1) * 2}px`,
          }}
          role="img"
          aria-label={`GitHub contribution calendar for ${PROFILE.name}: ${total} contributions and ${activeDays} active days between ${formatDate(start)} and ${formatDate(end)}.`}
        >
          {weeks.map((week) =>
            week.map((day) => (
              <span
                key={day.date}
                title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`}
                className={`aspect-square w-full rounded-[2px] ${LEVEL_CLASS[day.level] ?? LEVEL_CLASS[0]}`}
                aria-hidden="true"
              />
            ))
          )}
        </div>
      </div>

      <div className="mt-5 flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-neutral-100 pt-4 dark:border-neutral-800/60">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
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
        <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-400">
          via GitHub
        </span>
      </div>
    </div>
  );
}

function LinkLegend() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-400">Less</span>
      {LEVEL_CLASS.map((className) => (
        <span key={className} className={`h-2.5 w-2.5 rounded-[2px] ${className}`} />
      ))}
      <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-400">More</span>
    </div>
  );
}
