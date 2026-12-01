import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PROFILE } from "@/lib/v4/constants";
import { pageMetadata } from "@/lib/v4/metadata";
import { FiArrowUpRight } from "react-icons/fi";

export const metadata: Metadata = pageMetadata({
  title: "Colophon",
  description:
    "How this portfolio is built: the stack, the type, the accessibility choices, and what it deliberately does not track.",
  path: "/v4/colophon",
});

const stack = [
  ["Framework", "Next.js 16.1 (App Router, Turbopack)"],
  ["UI", "React 19.3, TypeScript 5.9"],
  ["Styling", "Tailwind CSS 3.4, custom CSS tokens"],
  ["Motion", "Framer Motion 11"],
  ["Type", "Instrument Serif, Inter, JetBrains Mono"],
  ["Hosting", "Vercel"],
];

export default function ColophonPage() {
  return (
    <div className="flex w-full flex-col gap-4">
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400 dark:text-neutral-400">
          About this site
        </p>
        <h1 className="font-serif text-3xl font-normal text-neutral-900 sm:text-4xl dark:text-white">
          Colophon
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
          Version 4 is a small editorial site: one column, one type scale, and
          no dashboard pretending to be a homepage. Everything on it now points
          to work in my public repositories.
        </p>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <h2 className="mb-4 font-serif text-2xl text-neutral-900 dark:text-white">Stack</h2>
        <dl className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
          {stack.map(([label, value]) => (
            <div key={label} className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-baseline">
              <dt className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                {label}
              </dt>
              <dd className="text-xs text-neutral-700 dark:text-neutral-300">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-900 dark:bg-[#111111]/80">
          <h2 className="mb-3 font-serif text-2xl text-neutral-900 dark:text-white">Accessibility</h2>
          <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
            Project cards are buttons, the case-study modal traps focus and
            returns it on close, the heatmap scales to its container, and
            reduced-motion preferences are respected. I run axe and a keyboard
            pass before publishing.
          </p>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-900 dark:bg-[#111111]/80">
          <h2 className="mb-3 font-serif text-2xl text-neutral-900 dark:text-white">Privacy</h2>
          <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
            No analytics, no advertising cookies, no third-party trackers. The
            GitHub contribution data is a static snapshot generated from the
            public GitHub API — it is not a live request from your browser.
          </p>
        </section>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <h2 className="mb-3 font-serif text-2xl text-neutral-900 dark:text-white">Source</h2>
        <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
          The code is public. If something here is wrong, the repository is the
          fastest way to tell me.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href="https://github.com/addynoven/Portfolio-v1"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-medium text-neutral-700 transition-colors hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-300 dark:hover:text-white"
          >
            Repository <FiArrowUpRight className="h-3 w-3" />
          </a>
          <Link
            href="/v4"
            className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-xs font-medium text-neutral-700 transition-colors hover:text-neutral-950 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-300 dark:hover:text-white"
          >
            Back home
          </Link>
        </div>
        <p className="mt-5 font-mono text-[10px] text-neutral-400">
          Built by {PROFILE.name} · {new Date().getFullYear()}
        </p>
      </section>
    </div>
  );
}
