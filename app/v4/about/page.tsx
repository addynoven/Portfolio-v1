"use client";

import React from "react";
import Link from "next/link";
import {
  PROFILE,
  EXPERIENCE,
  EDUCATION,
  TOOLBOX,
  PRINCIPLES,
  RECENT_PRS,
} from "@/lib/v4/constants";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiTwitter,
  FiYoutube,
} from "react-icons/fi";

const socials = [
  { label: "GitHub", href: PROFILE.github, icon: FiGithub },
  { label: "X", href: PROFILE.twitter, icon: FiTwitter },
  { label: "LinkedIn", href: PROFILE.linkedin, icon: FiLinkedin },
  { label: "YouTube", href: PROFILE.youtube, icon: FiYoutube },
  { label: "Email", href: `mailto:${PROFILE.email}`, icon: FiMail },
];

export function V4AboutPage() {
  return (
    <div className="flex w-full flex-col gap-4">
      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <div className="mb-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-900 shadow-md dark:border-neutral-700 dark:bg-white"
          >
            <span className="font-serif text-2xl text-white dark:text-neutral-900">AS</span>
          </div>
          <div>
            <h1 className="font-serif text-3xl font-normal text-neutral-900 sm:text-4xl dark:text-white">
              {PROFILE.name}
            </h1>
            <p className="mt-1 font-mono text-sm text-neutral-500">{PROFILE.tagline}</p>
            <p className="mt-1 text-xs font-mono text-emerald-600 dark:text-emerald-400">
              ● {PROFILE.status}
            </p>
          </div>
        </div>

        <div className="space-y-3.5 text-[14.5px] leading-relaxed text-neutral-600 dark:text-neutral-400">
          <p>
            I&apos;m a full-stack developer based in {PROFILE.location}. I build products end
            to end — from the Postgres schema and payment verification to the interface
            people actually use.
          </p>
          <p>
            Most of my work sits in TypeScript, React, and Node, with detours into Kotlin
            for Android and Python for developer tools. I care about software that still
            holds up after the demo: server-owned totals, predictable failure states, and
            interfaces that work with a keyboard.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-neutral-100 pt-4 dark:border-neutral-800/60">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              <social.icon className="h-3.5 w-3.5" />
              {social.label}
            </a>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <h2 className="mb-6 font-serif text-2xl tracking-wide text-neutral-900 dark:text-white">
          Experience
        </h2>
        <div className="flex w-full flex-col divide-y divide-neutral-100 dark:divide-neutral-800/60">
          {EXPERIENCE.map((item) => (
            <div key={item.company} className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <h3 className="text-[15px] font-medium text-neutral-900 dark:text-white">
                  {item.role} <span className="font-normal text-neutral-400">at</span>{" "}
                  {item.company}
                </h3>
                <span className="font-mono text-xs text-neutral-500">{item.period}</span>
              </div>
              <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                {item.description}
              </p>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {item.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-900 dark:bg-[#111111]/80">
          <h2 className="mb-4 font-serif text-2xl text-neutral-900 dark:text-white">Education</h2>
          <div className="flex flex-col gap-4">
            {EDUCATION.map((item) => (
              <div key={item.degree} className="flex flex-col gap-1">
                <h3 className="text-[13px] font-medium leading-snug text-neutral-900 dark:text-white">
                  {item.degree}
                </h3>
                <p className="text-xs text-neutral-500">{item.institution}</p>
                <p className="font-mono text-[10px] text-neutral-400">{item.period}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-900 dark:bg-[#111111]/80">
          <h2 className="mb-4 font-serif text-2xl text-neutral-900 dark:text-white">Toolbox</h2>
          <div className="flex flex-col gap-3">
            {TOOLBOX.map((group) => (
              <div key={group.label}>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                  {group.label}
                </p>
                <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {group.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <h2 className="mb-4 font-serif text-2xl text-neutral-900 dark:text-white">
          How I work
        </h2>
        <ul className="flex flex-col gap-2.5">
          {PRINCIPLES.map((principle) => (
            <li
              key={principle}
              className="flex items-start gap-2.5 text-[13px] leading-relaxed text-neutral-600 dark:text-neutral-400"
            >
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
              {principle}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-serif text-2xl text-neutral-900 dark:text-white">
            Recent contributions
          </h2>
          <Link
            href="/v4/open-source"
            className="text-xs font-medium text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
          >
            All open source
          </Link>
        </div>
        <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800/60">
          {RECENT_PRS.slice(0, 3).map((pr) => (
            <a
              key={pr.id}
              href={pr.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-medium text-neutral-900 dark:text-neutral-200">
                  {pr.title}
                </span>
                <span className="mt-0.5 block font-mono text-[11px] text-neutral-500">
                  {pr.repo} · {pr.status} · {pr.date}
                </span>
              </span>
              <FiArrowUpRight className="h-4 w-4 shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

export default V4AboutPage;
