"use client";

import React, { useEffect, useRef } from "react";
import { Project } from "@/lib/v4/constants";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FiX, FiExternalLink, FiGithub, FiCheckCircle } from "react-icons/fi";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!project) return;

    previousFocus.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const nodes = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((node) => !node.hasAttribute("disabled") && node.offsetParent !== null);

      if (nodes.length === 0) {
        event.preventDefault();
        return;
      }

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialogRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus.current?.focus();
    };
  }, [project]);

  const liveLabel =
    project?.category === "Open Source" ? "View package" : "Visit live site";

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) onClose();
            }}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-description"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97, y: 16 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="relative z-10 max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-elevated)] p-6 shadow-2xl sm:p-8"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-container)] text-[var(--text-muted)] transition-colors hover:bg-[var(--surface-container-high)] hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--status-active)]"
              aria-label="Close project details"
            >
              <FiX className="h-4 w-4" />
            </button>

            <div className="mb-6 flex flex-col gap-2 pr-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[var(--surface-border)] bg-[var(--surface-container)] px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {project.category}
                </span>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">{project.year}</span>
                {project.featured && (
                  <span className="rounded-full border border-[var(--status-active)]/20 bg-[var(--status-active)]/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--status-active)]">
                    Featured
                  </span>
                )}
              </div>
              <h2
                id="project-modal-title"
                className="font-serif text-3xl font-medium tracking-tight text-[var(--primary)]"
              >
                {project.title}
              </h2>
              <p id="project-modal-description" className="text-sm text-[var(--text-muted)]">
                {project.subtitle}
              </p>
            </div>

            {project.stats && project.stats.length > 0 && (
              <div className="mb-6 grid grid-cols-3 gap-3 rounded-xl border border-[var(--surface-border-subtle)] bg-[var(--surface-container-lowest)] p-4">
                {project.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {stat.label}
                    </span>
                    <span className="text-sm font-semibold text-[var(--primary)] sm:text-base">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mb-6 space-y-3 text-sm leading-relaxed text-[var(--on-surface-variant)]">
              {project.detailedDescription && project.detailedDescription.length > 0 ? (
                project.detailedDescription.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))
              ) : (
                <p>{project.description}</p>
              )}
            </div>

            {project.features && project.features.length > 0 && (
              <div className="mb-6">
                <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  What it does
                </h3>
                <div className="space-y-2">
                  {project.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 text-xs text-[var(--on-surface)]">
                      <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-active)]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mb-8">
              <h3 className="mb-3 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--surface-border)] bg-[var(--surface-container)] px-2.5 py-1 font-mono text-xs text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--surface-border)] pt-4">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-4 py-2 text-xs font-medium text-[var(--on-primary)] shadow-md transition-opacity hover:opacity-90 active:scale-95"
                >
                  <span>{liveLabel}</span>
                  <FiExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface-container)] px-4 py-2 text-xs font-medium text-[var(--on-surface)] transition-colors hover:bg-[var(--surface-container-high)] active:scale-95"
                >
                  <FiGithub className="h-3.5 w-3.5" />
                  <span>Source</span>
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
