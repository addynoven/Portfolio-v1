"use client";

import React from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/v4/constants";
import { FiArrowRight } from "react-icons/fi";

export function RecentBlogs() {
  return (
    <div
      data-section="Writing"
      className="rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-[#111111]/80 p-6 sm:p-8 flex flex-col items-start w-full shadow-sm"
    >
      <div className="mb-4 flex w-full items-center justify-between">
        <div>
          <h2 className="font-serif text-3xl tracking-wide text-neutral-900 dark:text-white">
            Writing
          </h2>
          <p className="mt-1 text-xs font-mono text-neutral-400 dark:text-neutral-400">
            Notes from the build.
          </p>
        </div>
        <Link href="/v4/blogs" className="group flex items-center gap-2">
          <span className="text-sm font-medium text-neutral-500 transition-colors group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white">
            All posts
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50 transition-colors group-hover:border-neutral-300 dark:border-neutral-800/60 dark:bg-[#0f0f0f] dark:group-hover:border-neutral-700">
            <FiArrowRight className="h-3 w-3 text-neutral-500 transition-all group-hover:translate-x-0.5 group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-white" />
          </span>
        </Link>
      </div>

      <div className="flex w-full flex-col divide-y divide-neutral-100 dark:divide-neutral-800/60">
        {BLOG_POSTS.map((post) => (
          <Link
            key={post.slug}
            href={`/v4/blogs/${post.slug}`}
            className="group -mx-3 flex flex-col gap-1.5 rounded-xl px-3 py-3.5 transition-colors hover:bg-neutral-50 sm:-mx-4 sm:flex-row sm:items-center sm:justify-between sm:px-4 dark:hover:bg-neutral-900/50"
          >
            <div className="min-w-0">
              <h3 className="text-[15px] font-medium leading-snug text-neutral-900 transition-colors group-hover:text-neutral-950 dark:text-neutral-200 dark:group-hover:text-white">
                {post.title}
              </h3>
              <p className="mt-1 line-clamp-1 text-xs text-neutral-500 dark:text-neutral-400">
                {post.excerpt}
              </p>
            </div>
            <div className="mt-1 flex shrink-0 items-center gap-3 font-mono text-[11px] text-neutral-500 sm:mt-0 sm:pl-4">
              <span>{post.category}</span>
              <span className="text-neutral-300 dark:text-neutral-700">/</span>
              <span>{post.readTime}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
