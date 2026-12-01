import type { Metadata } from "next";
import { pageMetadata } from "@/lib/v4/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Aditya Sahu is a full-stack developer in Bhopal, India, building storefronts, Android apps, and developer tools.",
  path: "/v4/about",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
