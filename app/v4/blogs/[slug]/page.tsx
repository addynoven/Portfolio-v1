import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, PROFILE } from "@/lib/v4/constants";
import { FiArrowLeft, FiCalendar, FiClock } from "react-icons/fi";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) return {};

  const socialTitle = `${post.title} — ${PROFILE.name}`;

  return {
    title: socialTitle,
    description: post.excerpt,
    alternates: { canonical: `/v4/blogs/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/v4/blogs/${post.slug}`,
      title: socialTitle,
      description: post.excerpt,
      authors: [PROFILE.name],
      images: [{ url: "/og-v4.png", width: 1200, height: 630, alt: socialTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: post.excerpt,
      images: ["/og-v4.png"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== slug);

  return (
    <article className="flex w-full flex-col gap-4">
      <div className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-5 py-3 shadow-sm dark:border-neutral-900 dark:bg-[#111111]/80">
        <Link
          href="/v4/blogs"
          className="group inline-flex items-center gap-2 text-xs font-mono text-neutral-500 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
        >
          <FiArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          <span>Back to writing</span>
        </Link>
        <span className="font-mono text-xs text-neutral-400">{post.category}</span>
      </div>

      <div className="flex w-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
        <div className="mb-3 flex items-center gap-3 font-mono text-xs text-neutral-500">
          <span className="inline-flex items-center gap-1">
            <FiCalendar className="h-3 w-3" />
            {post.date}
          </span>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1">
            <FiClock className="h-3 w-3" />
            {post.readTime}
          </span>
        </div>

        <h1 className="font-serif text-3xl font-normal leading-tight text-neutral-900 sm:text-4xl dark:text-white">
          {post.title}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-neutral-500 dark:text-neutral-400">
          {post.excerpt}
        </p>

        <div className="my-6 flex items-center gap-3 border-y border-neutral-100 py-4 dark:border-neutral-800/60">
          <div
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-neutral-900 dark:border-neutral-700 dark:bg-white"
          >
            <span className="font-serif text-[13px] text-white dark:text-neutral-900">AS</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-neutral-900 dark:text-white">
              {PROFILE.name}
            </span>
            <span className="font-mono text-[11px] text-neutral-400">{PROFILE.tagline}</span>
          </div>
        </div>

        {post.sections.length > 2 && (
          <nav aria-label="Table of contents" className="mb-7 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-[#0f0f0f]">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-neutral-400">
              In this post
            </p>
            <ol className="flex flex-col gap-1.5">
              {post.sections.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-xs text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
                  >
                    {index + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="space-y-8 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
          {post.sections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="mb-3 font-serif text-2xl font-normal text-neutral-900 dark:text-white">
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="leading-7">
                    {paragraph}
                  </p>
                ))}
              </div>
              {section.quote && (
                <blockquote className="my-5 border-l-2 border-neutral-900 pl-4 font-serif text-lg italic text-neutral-900 dark:border-white dark:text-neutral-100">
                  &ldquo;{section.quote}&rdquo;
                </blockquote>
              )}
            </section>
          ))}
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <div className="flex w-full flex-col rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-900 dark:bg-[#111111]/80">
          <h2 className="mb-4 font-serif text-2xl font-normal text-neutral-900 dark:text-white">
            More writing
          </h2>
          <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800/60">
            {relatedPosts.slice(0, 2).map((related) => (
              <Link
                key={related.slug}
                href={`/v4/blogs/${related.slug}`}
                className="group flex items-center justify-between py-3.5 first:pt-0 last:pb-0"
              >
                <div>
                  <h3 className="text-[14.5px] font-medium text-neutral-900 transition-colors group-hover:text-neutral-600 dark:text-neutral-200 dark:group-hover:text-white">
                    {related.title}
                  </h3>
                  <span className="mt-0.5 block font-mono text-xs text-neutral-400">
                    {related.date} · {related.readTime}
                  </span>
                </div>
                <span className="font-mono text-xs text-neutral-400 transition-colors group-hover:text-neutral-900 dark:group-hover:text-white">
                  Read →
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
