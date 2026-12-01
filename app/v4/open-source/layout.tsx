import type { Metadata } from "next";
import { pageMetadata } from "@/lib/v4/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Open Source",
  description: "Open-source packages and pull requests by Aditya Sahu.",
  path: "/v4/open-source",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
