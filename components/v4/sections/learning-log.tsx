"use client";

import React from "react";
import { BUILD_LOG } from "@/lib/v4/constants";
import { FiArrowUpRight } from "react-icons/fi";

export function LearningLog() {
  return (
    <div
      data-section="Log"
      className="rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-[#111111]/80 p-6 sm:p-8 flex flex-col items-start w-full shadow-sm"
    >
      <div className="mb-6 w-full">
        <h2 className="font-serif text-3xl tracking-wide text-neutral-900 dark:text-white">
          Build Log
        </h2>
        <p className="mt-1 text-xs font-mono text-neutral-400 dark:text-neutral-400">
          A short record of what changed.
        </p>
      </div>

      <ol className="relative flex w-full flex-col gap-6 border-l border-neutral-200 pl-6 dark:border-neutral-800">
        {BUILD_LOG.map((entry) => (
          <li key={entry.id} className="relative">
            <span className="absolute -left-[30px] top-1.5 h-2 w-2 rounded-full border border-white bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.12)] dark:border-[#111111]" />
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="text-sm font-medium text-neutral-900 dark:text-white">
                {entry.title}
              </h3>
              <span className="font-mono text-[10px] text-neutral-400 dark:text-neutral-400">
                {entry.number} · {entry.date}
              </span>
            </div>
            <ul className="flex flex-col gap-1.5">
              {entry.points.map((point) => (
                <li
                  key={point.text}
                  className="flex items-start gap-2 text-[12.5px] leading-relaxed text-neutral-600 dark:text-neutral-400"
                >
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-neutral-300 dark:bg-neutral-600" />
                  <span>
                    {point.text}
                    {point.link && (
                      <a
                        href={point.link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-1 inline-flex items-center gap-0.5 font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-900 dark:text-white dark:decoration-neutral-600 dark:hover:decoration-white"
                      >
                        {point.link.label}
                        <FiArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
