"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/v4/constants";
import { FiArrowRight } from "react-icons/fi";

const CATEGORIES = ["All", "Engineering", "Notes"] as const;

export default function V4BlogsPage() {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filteredPosts = BLOG_POSTS.filter(
    (post) => activeCategory === "All" || post.category === activeCategory
  );

  return (
    <div className="flex w-full flex-col gap-4">
      <section className="flex w-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <h1 className="font-serif text-3xl font-normal text-neutral-900 sm:text-4xl dark:text-white">
          Writing
        </h1>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          Notes from building RI Store, NeonTv, and MusicStream SDK — the
          decisions, the failure states, and the parts that were harder than
          they looked.
        </p>

        <div
          className="mt-6 flex items-center gap-1.5 overflow-x-auto py-0.5 no-scrollbar"
          role="group"
          aria-label="Filter posts by category"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 font-mono text-xs transition-colors ${
                activeCategory === category
                  ? "bg-neutral-900 font-semibold text-white dark:bg-white dark:text-black"
                  : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="flex w-full flex-col divide-y divide-neutral-100 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:divide-neutral-800/60 dark:border-neutral-900 dark:bg-[#111111]/80">
        {filteredPosts.length === 0 ? (
          <p className="py-4 text-sm text-neutral-500">Nothing filed under that category yet.</p>
        ) : (
          filteredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/v4/blogs/${post.slug}`}
              className="group -mx-3 flex flex-col gap-2 rounded-xl px-3 py-4 transition-colors first:pt-0 last:pb-0 hover:bg-neutral-50/60 sm:flex-row sm:items-center sm:justify-between dark:hover:bg-neutral-900/30"
            >
              <div className="min-w-0 pr-4">
                <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                  <span>{post.category}</span>
                  <span className="text-neutral-300 dark:text-neutral-700">/</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-[15px] font-medium leading-snug text-neutral-900 transition-colors group-hover:text-neutral-600 dark:text-neutral-200 dark:group-hover:text-white">
                  {post.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {post.excerpt}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3 font-mono text-xs text-neutral-400">
                <span>{post.date}</span>
                <FiArrowRight className="h-3.5 w-3.5 transition-all group-hover:translate-x-0.5 group-hover:text-neutral-900 dark:group-hover:text-white" />
              </div>
            </Link>
          ))
        )}
      </section>
    </div>
  );
}
