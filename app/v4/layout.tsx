import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import { V4ThemeProvider } from "@/lib/v4/theme";
import { Navbar } from "@/components/v4/layout/navbar";
import { FloatingDock } from "@/components/v4/layout/floating-dock";
import { Footer } from "@/components/v4/layout/footer";
import V4ThemeTransitionOverlay from "@/components/v4/ui/theme-transition-overlay";
import { PROFILE } from "@/lib/v4/constants";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://portfolio-v1-tau-lake.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.tagline}`,
    template: `%s — ${PROFILE.name}`,
  },
  description: PROFILE.heroBio,
  applicationName: `${PROFILE.name} Portfolio`,
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  keywords: [
    "Aditya Sahu",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Kotlin",
    "Portfolio",
  ],
  alternates: {
    canonical: "/v4",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/v4",
    siteName: `${PROFILE.name} — ${PROFILE.tagline}`,
    title: `${PROFILE.name} — ${PROFILE.tagline}`,
    description: PROFILE.heroBio,
    images: [
      {
        url: "/og-v4.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name}, ${PROFILE.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.tagline}`,
    description: PROFILE.heroBio,
    creator: "@addynoven",
    images: ["/og-v4.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function V4Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${inter.variable} ${instrumentSerif.variable} min-h-screen selection:bg-[var(--surface-container-high)] selection:text-[var(--primary)]`}>
      <V4ThemeProvider>
        <a
          href="#main-content"
          className="sr-only rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] dark:bg-white dark:text-neutral-900"
        >
          Skip to content
        </a>
        <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col gap-4 px-4 py-4 sm:px-0 sm:py-6">
          <Navbar />
          <main id="main-content" className="flex w-full flex-1 flex-col gap-4">
            {children}
          </main>
          <Footer />
        </div>
        <FloatingDock />
        <V4ThemeTransitionOverlay />
      </V4ThemeProvider>
    </div>
  );
}
