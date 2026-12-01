import type { Metadata } from "next";
import { PROFILE } from "@/lib/v4/constants";

const siteName = `${PROFILE.name} — ${PROFILE.tagline}`;

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const socialTitle = `${title} — ${PROFILE.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName,
      title: socialTitle,
      description,
      images: [
        {
          url: "/og-v4.png",
          width: 1200,
          height: 630,
          alt: socialTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: ["/og-v4.png"],
    },
  };
}
