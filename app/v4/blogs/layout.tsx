import type { Metadata } from "next";
import { pageMetadata } from "@/lib/v4/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Writing",
  description: "Notes from building RI Store, NeonTv, and MusicStream SDK.",
  path: "/v4/blogs",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
