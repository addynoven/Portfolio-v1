import React from "react";
import type { Metadata } from "next";
import { PACKAGES, RECENT_PRS } from "@/lib/v4/constants";
import { FiArrowUpRight, FiExternalLink, FiGitMerge, FiGitPullRequest } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "Packages and pull requests by Aditya Sahu — musicstream-sdk on npm, neetcode-rpg on PyPI, and contributions to printing_backend and openoxide.",
};

export default function OpenSourcePage() {
  return (
    <div className="flex w-full flex-col gap-4">
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-400">
          Packages & patches
        </p>
        <h1 className="font-serif text-4xl tracking-tight text-neutral-900 dark:text-white">
          Open Source
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Two packages I maintain, plus the pull requests I have sent to other
          repositories. Everything here is linked to the source.
        </p>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <h2 className="mb-5 font-serif text-2xl text-neutral-900 dark:text-white">Packages</h2>
        <div className="flex flex-col gap-3">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-[#0f0f0f]"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-mono text-sm font-semibold text-neutral-900 dark:text-white">
                      {pkg.name}
                    </h3>
                    <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                      {pkg.registry} · v{pkg.version}
                    </span>
                  </div>
                  <p className="mt-1 max-w-xl text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {pkg.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {pkg.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[9px] text-neutral-500 dark:border-neutral-800 dark:bg-[#151515] dark:text-neutral-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {pkg.repoUrl && (
                    <a
                      href={pkg.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-700 transition-colors hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-300 dark:hover:text-white"
                    >
                      Source <FiArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={pkg.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs font-medium text-neutral-700 transition-colors hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-300 dark:hover:text-white"
                  >
                    {pkg.registry} <FiExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
              <div className="mt-3 overflow-x-auto rounded-lg border border-neutral-200 bg-white px-3 py-2 dark:border-neutral-800 dark:bg-[#111]">
                <code className="whitespace-nowrap font-mono text-[11px] text-neutral-600 dark:text-neutral-300">
                  <span className="select-none text-neutral-400">$ </span>
                  {pkg.installCommand}
                </code>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <h2 className="mb-5 font-serif text-2xl text-neutral-900 dark:text-white">
          Pull requests
        </h2>
        <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800/60">
          {RECENT_PRS.map((pr) => (
            <a
              key={pr.id}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 py-3.5 first:pt-0 last:pb-0"
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                  pr.status === "merged"
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "bg-sky-500/10 text-sky-600 dark:text-sky-400"
                }`}
              >
                {pr.status === "merged" ? (
                  <FiGitMerge className="h-3.5 w-3.5" />
                ) : (
                  <FiGitPullRequest className="h-3.5 w-3.5" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-neutral-900 transition-colors group-hover:text-neutral-600 dark:text-neutral-200 dark:group-hover:text-white">
                  {pr.title}
                </span>
                <span className="mt-1 block font-mono text-[11px] text-neutral-500">
                  {pr.repo} · {pr.status} · {pr.date}
                </span>
              </span>
              <FiArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
