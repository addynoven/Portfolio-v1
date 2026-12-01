import type { Metadata } from "next";
import { pageMetadata } from "@/lib/v4/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: "Selected work by Aditya Sahu: RI Store, NeonTv, MusicStream SDK, and NeetCode RPG.",
  path: "/v4/projects",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
