"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, Project } from "@/lib/v4/constants";
import { ProjectModal } from "../ui/project-modal";
import { ProjectVisual } from "../ui/project-visual";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0a0a0a]";

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [heroProject, ...secondaryProjects] = PROJECTS;

  return (
    <div
      data-section="Projects"
      className="rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-[#111111]/80 p-6 sm:p-8 flex flex-col items-start w-full shadow-sm"
    >
      <div className="mb-6 flex w-full items-center justify-between">
        <div>
          <h2 className="font-serif text-3xl tracking-wide text-neutral-900 dark:text-white">
            Selected Work
          </h2>
          <p className="mt-1 text-xs font-mono text-neutral-400 dark:text-neutral-400">
            Things I shipped, not things I pinned.
          </p>
        </div>
        <Link href="/v4/projects" className="group flex items-center gap-2">
          <span className="text-sm font-medium text-neutral-500 transition-colors group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white">
            All projects
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-neutral-300 dark:border-neutral-800/60 dark:bg-[#0f0f0f] dark:group-hover:border-neutral-700">
            <FiArrowRight className="w-3 h-3 text-neutral-500 transition-all group-hover:translate-x-0.5 group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white" />
          </span>
        </Link>
      </div>

      <div className="flex w-full flex-col gap-3">
        <button
          type="button"
          onClick={() => setSelectedProject(heroProject)}
          aria-haspopup="dialog"
          aria-label={`Open ${heroProject.title} case study`}
          className={`group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 text-left dark:border-neutral-800/60 dark:bg-[#0f0f0f] ${focusRing}`}
        >
          <ProjectVisual project={heroProject} priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-white/20 bg-black/30 px-2.5 py-0.5 font-mono text-[10px] text-white/70 backdrop-blur-sm">
                {heroProject.category}
              </span>
              <span className="font-mono text-[10px] text-white/70">{heroProject.year}</span>
            </div>
            <h3 className="font-serif text-2xl text-white sm:text-3xl">{heroProject.title}</h3>
            <p className="max-w-md text-[13px] leading-relaxed text-white/70">{heroProject.description}</p>
            <span className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-300">
              View case study <FiArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </button>

        <div className="grid gap-3 sm:grid-cols-2">
          {secondaryProjects.slice(0, 2).map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-haspopup="dialog"
              aria-label={`Open ${project.title} case study`}
              className={`group flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-50 text-left transition-colors hover:border-neutral-300 dark:border-neutral-800/60 dark:bg-[#0f0f0f] dark:hover:border-neutral-700 ${focusRing}`}
            >
              <span className="relative aspect-[4/3] w-full overflow-hidden border-b border-neutral-200/70 dark:border-neutral-800/60">
                <ProjectVisual project={project} />
              </span>
              <span className="flex flex-col gap-1 p-4">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-serif text-xl text-neutral-900 dark:text-white">{project.title}</span>
                  <span className="font-mono text-[10px] text-neutral-400">{project.year}</span>
                </span>
                <span className="line-clamp-2 text-[12.5px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {project.subtitle}
                </span>
                <span className="mt-1 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[9px] text-neutral-500 dark:border-neutral-800 dark:bg-[#151515] dark:text-neutral-400"
                    >
                      {tech}
                    </span>
                  ))}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}