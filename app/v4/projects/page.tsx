"use client";

import React, { useState } from "react";
import { PROJECTS, Project } from "@/lib/v4/constants";
import { ProjectModal } from "@/components/v4/ui/project-modal";
import { ProjectVisual } from "@/components/v4/ui/project-visual";
import { FiArrowUpRight, FiSearch } from "react-icons/fi";

const CATEGORIES = ["All", "Full Stack", "Mobile", "Open Source"] as const;

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#0a0a0a]";

export default function V4ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory;
    const matchesSearch =
      normalizedQuery.length === 0 ||
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.techStack.some((tech) => tech.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex w-full flex-col gap-4">
      <section
        data-section="Projects"
        className="flex w-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-normal text-neutral-900 sm:text-4xl dark:text-white">
              Projects
            </h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
              Four products I built and maintain: a storefront with a real
              checkout, an Android IPTV client, and two published developer
              packages.
            </p>
          </div>
          <a
            href="https://github.com/addynoven?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-600 transition-colors hover:text-neutral-900 dark:border-neutral-800 dark:bg-[#181818] dark:text-neutral-300 dark:hover:text-white"
          >
            All repos <FiArrowUpRight className="h-3 w-3" />
          </a>
        </div>

        <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar" role="group" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors ${focusRing} ${
                  activeCategory === category
                    ? "bg-neutral-900 font-semibold text-white dark:bg-white dark:text-black"
                    : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-52">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <FiSearch className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-neutral-400" />
            <input
              id="project-search"
              type="search"
              placeholder="Search projects…"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full rounded-lg border border-neutral-200 bg-neutral-50 py-1.5 pl-8 pr-3 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none focus:ring-1 focus:ring-neutral-400 dark:border-neutral-800 dark:bg-[#181818] dark:text-white dark:focus:border-neutral-600 dark:focus:ring-neutral-600"
            />
          </div>
        </div>
      </section>

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 bg-white p-8 text-center shadow-sm dark:border-neutral-900 dark:bg-[#111111]/80">
          <p className="text-sm text-neutral-600 dark:text-neutral-300">
            No projects match that search.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
            }}
            className={`mt-3 rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900 ${focusRing}`}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              aria-haspopup="dialog"
              aria-label={`Open ${project.title} case study`}
              className={`group flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left shadow-sm transition-colors hover:border-neutral-300 dark:border-neutral-900 dark:bg-[#111111]/80 dark:hover:border-neutral-700 ${focusRing}`}
            >
              <span className="relative aspect-[4/3] w-full overflow-hidden border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800/60 dark:bg-[#0f0f0f]">
                <ProjectVisual project={project} priority={index === 0} />
              </span>
              <span className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
                <span className="flex items-start justify-between gap-2">
                  <span>
                    <span className="block font-serif text-xl text-neutral-900 dark:text-white">
                      {project.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      {project.category} · {project.year}
                    </span>
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-neutral-300 dark:border-neutral-800 dark:bg-[#181818] dark:group-hover:border-neutral-700">
                    <FiArrowUpRight className="h-3.5 w-3.5 text-neutral-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-neutral-400" />
                  </span>
                </span>
                <span className="line-clamp-2 text-[12.5px] leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {project.description}
                </span>
                <span className="mt-auto flex flex-wrap gap-1.5 pt-1">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[9px] text-neutral-500 dark:border-neutral-800 dark:bg-[#151515] dark:text-neutral-400"
                    >
                      {tech}
                    </span>
                  ))}
                </span>
              </span>
            </button>
          ))}
        </div>
      )}

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
