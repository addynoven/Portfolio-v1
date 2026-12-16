/**
 * Shared content for the v7 (Signal), v8 (Editorial) and v9 (Arcade) showcase versions.
 * One typed source of truth so the three directions never drift apart.
 */

export interface Project {
  readonly title: string;
  readonly kind: string;
  readonly description: string;
  /** Accent colour used for glow / preview / signpost. */
  readonly color: string;
}

export interface Stat {
  readonly value: string;
  readonly label: string;
}

export interface TimelineEntry {
  readonly year: string;
  readonly role: string;
  readonly company: string;
}

export interface ProfileLink {
  readonly label: string;
  readonly href: string;
}

export interface Profile {
  readonly name: string;
  readonly alias: string;
  readonly handle: string;
  readonly role: string;
  readonly company: string;
  readonly companyNote: string;
  readonly place: string;
  readonly timeZone: string;
  readonly stats: readonly Stat[];
  readonly projects: readonly Project[];
  readonly timeline: readonly TimelineEntry[];
  readonly links: readonly ProfileLink[];
}

export const PROFILE: Profile = {
  name: "Aditya Sahu",
  alias: "Neon",
  handle: "addynoven",
  role: "Software Engineer",
  company: "Shap Info Tech",
  companyNote: "a Shopify partner agency",
  place: "Bhopal, India",
  timeZone: "Asia/Kolkata",
  stats: [
    { value: "16.8K", label: "LinkedIn followers" },
    { value: "3,434", label: "contributions this year" },
    { value: "119", label: "public repos" },
  ],
  projects: [
    {
      title: "Neon Manga",
      kind: "Android · Kotlin",
      description:
        "Manga & anime reader with managed sources, Simple and Full modes, and its own updater.",
      color: "#ff2e88",
    },
    {
      title: "MusicStream SDK",
      kind: "Node.js · TypeScript",
      description:
        "A typed SDK for YouTube Music: search, stream, lyrics, download. No API key.",
      color: "#22e3c6",
    },
    {
      title: "RI Store",
      kind: "Next.js · Razorpay",
      description:
        "Live jewelry storefront with server-verified checkout and sub-second LCP.",
      color: "#ffb547",
    },
    {
      title: "NeonPlayer",
      kind: "Android · Compose",
      description: "Online and offline music player with native YouTube playback.",
      color: "#8b7bff",
    },
    {
      title: "Dog Lab",
      kind: "Python · ConvNeXt",
      description: "Identifies 120+ dog breeds at 99% accuracy, in real time.",
      color: "#5be37a",
    },
    {
      title: "SecureShare",
      kind: "Web Crypto · S3",
      description: "Zero-knowledge file sharing that forgets everything on expiry.",
      color: "#4fa8ff",
    },
  ],
  timeline: [
    { year: "Aug 2026 —", role: "Software Engineer", company: "Shap Info Tech" },
    { year: "2026", role: "Full Stack Engineer", company: "Capital Curv" },
    { year: "2024", role: "Full Stack Developer", company: "RI Beauty" },
    { year: "2023 – 24", role: "Full Stack Developer", company: "Orcus" },
  ],
  links: [
    { label: "GitHub", href: "https://github.com/addynoven" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aditya-sahu-34350b193/" },
    { label: "X", href: "https://x.com/addynoven" },
    { label: "Email", href: "mailto:dmcbaditya@gmail.com" },
  ],
};
