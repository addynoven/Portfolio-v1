import React from "react";
import { Hero } from "@/components/v4/sections/hero";
import { FeaturedProjects } from "@/components/v4/sections/featured-projects";
import { OpenSourceSection } from "@/components/v4/sections/open-source";
import { RecentBlogs } from "@/components/v4/sections/recent-blogs";
import { GitHubHeatmap } from "@/components/v4/ui/github-heatmap";
import { LearningLog } from "@/components/v4/sections/learning-log";

export default function V4HomePage() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Hero />
      <FeaturedProjects />
      <OpenSourceSection />
      <RecentBlogs />
      <GitHubHeatmap />
      <LearningLog />
    </div>
  );
}
