"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PACKAGES } from "@/lib/v4/constants";
import { FiArrowRight, FiCheck, FiCopy, FiExternalLink, FiGithub } from "react-icons/fi";

export function OpenSourceSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copy = async (id: string, command: string) => {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div
      data-section="Open Source"
      className="rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-[#111111]/80 p-6 sm:p-8 flex flex-col items-start w-full shadow-sm"
    >
      <div className="mb-6 flex w-full items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-3xl tracking-wide text-neutral-900 dark:text-white">
            Open Source
          </h2>
          <p className="mt-1 text-xs font-mono text-neutral-400 dark:text-neutral-400">
            Packages I maintain, plus patches sent upstream.
          </p>
        </div>
        <Link href="/v4/open-source" className="group flex items-center gap-2">
          <span className="text-sm font-medium text-neutral-500 transition-colors group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white">
            All work
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-neutral-300 dark:border-neutral-800/60 dark:bg-[#0f0f0f] dark:group-hover:border-neutral-700">
            <FiArrowRight className="h-3 w-3 text-neutral-500 transition-all group-hover:translate-x-0.5 group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white" />
          </span>
        </Link>
      </div>

      <div className="flex w-full flex-col divide-y divide-neutral-100 dark:divide-neutral-800/60">
        {PACKAGES.map((pkg) => (
          <div key={pkg.id} className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-mono text-sm font-semibold text-neutral-900 dark:text-white">
                    {pkg.name}
                  </h3>
                  <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                    {pkg.registry} · v{pkg.version}
                  </span>
                </div>
                <p className="mt-1 max-w-lg text-[12.5px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {pkg.description}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {pkg.repoUrl && (
                  <a
                    href={pkg.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${pkg.name} source on GitHub`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-500 transition-colors hover:text-neutral-900 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-400 dark:hover:text-white"
                  >
                    <FiGithub className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={pkg.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${pkg.name} on ${pkg.registry}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 text-neutral-500 transition-colors hover:text-neutral-900 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-400 dark:hover:text-white"
                >
                  <FiExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-neutral-800 dark:bg-[#0f0f0f]">
              <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap font-mono text-[11px] text-neutral-600 dark:text-neutral-300">
                <span className="select-none text-neutral-400">$ </span>
                {pkg.installCommand}
              </code>
              <button
                type="button"
                onClick={() => copy(pkg.id, pkg.installCommand)}
                aria-label={copiedId === pkg.id ? `Copied ${pkg.name} install command` : `Copy ${pkg.name} install command`}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                {copiedId === pkg.id ? <FiCheck className="h-3.5 w-3.5" /> : <FiCopy className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        ))}
      </div>

      <span className="sr-only" aria-live="polite">
        {copiedId ? "Install command copied to clipboard" : ""}
      </span>

      <p className="mt-5 border-t border-neutral-100 pt-4 text-xs text-neutral-500 dark:border-neutral-800/60 dark:text-neutral-400">
        Also contributed to <span className="font-medium text-neutral-700 dark:text-neutral-200">printing_backend</span>,{" "}
        <span className="font-medium text-neutral-700 dark:text-neutral-200">openoxide</span>, and{" "}
        <span className="font-medium text-neutral-700 dark:text-neutral-200">music-package</span>.
      </p>
    </div>
  );
}
