import type { MetadataRoute } from "next";
import { BLOG_POSTS } from "@/lib/v4/constants";

const baseUrl = "https://portfolio-v1-tau-lake.vercel.app";
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/v4", priority: 1, changeFrequency: "monthly" as const },
    { path: "/v4/projects", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/v4/open-source", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/v4/about", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/v4/blogs", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/v4/colophon", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const posts = BLOG_POSTS.map((post) => ({
    path: `/v4/blogs/${post.slug}`,
    priority: 0.6,
    changeFrequency: "yearly" as const,
  }));

  return [...pages, ...posts].map((page) => ({
    url: `${baseUrl}${page.path}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
}
