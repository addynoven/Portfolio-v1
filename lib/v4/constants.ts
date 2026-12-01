export type ProjectCategory = "Full Stack" | "Mobile" | "Open Source";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  detailedDescription?: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  heroImage?: string;
  preview?: "storefront" | "android" | "sdk" | "terminal";
  stats?: { label: string; value: string }[];
  features?: string[];
  featured?: boolean;
  year: string;
}

export interface PackageItem {
  id: string;
  name: string;
  registry: "npm" | "PyPI";
  version: string;
  description: string;
  installCommand: string;
  url: string;
  repoUrl?: string;
  tags: string[];
}

export interface BlogSection {
  id: string;
  title: string;
  paragraphs: string[];
  quote?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Engineering" | "Notes";
  date: string;
  readTime: string;
  sections: BlogSection[];
}

export interface PullRequest {
  id: string;
  title: string;
  repo: string;
  url: string;
  date: string;
  status: "merged" | "open";
}

export interface BuildLog {
  id: string;
  number: string;
  title: string;
  date: string;
  points: {
    text: string;
    link?: { label: string; url: string };
  }[];
}

export const PROFILE = {
  name: "Aditya Sahu",
  handle: "addynoven",
  tagline: "Full-Stack Developer",
  status: "Open to full-stack engineering roles",
  heroHeading: "Useful software, built end to end.",
  heroBio:
    "Full-stack developer in Bhopal, India. I build storefronts, Android apps, and developer tools — mostly with TypeScript, React, Kotlin, and Python.",
  email: "dmcbaditya@gmail.com",
  github: "https://github.com/addynoven",
  twitter: "https://x.com/addynoven",
  linkedin: "https://www.linkedin.com/in/aditya-sahu-34350b193/",
  youtube: "https://www.youtube.com/@neon7874",
  location: "Bhopal, India",
  timezone: "Asia/Kolkata",
};

export const PROJECTS: Project[] = [
  {
    id: "ri-store",
    title: "RI Store",
    subtitle: "Premium jewelry e-commerce, built end to end",
    category: "Full Stack",
    featured: true,
    year: "2026",
    description:
      "A complete storefront with catalog search, wishlist, accounts, and a Razorpay checkout whose totals are calculated on the server.",
    detailedDescription: [
      "RI Store is a Next.js 16 storefront for a premium jewelry brand. The catalog supports instant search, category and price filters, product galleries, reviews, and a persistent wishlist. Authentication is handled with NextAuth, and signed-in customers get an account dashboard for orders, addresses, and payment methods.",
      "The checkout is the part I care about most. The browser sends product IDs and quantities; the server looks up prices, applies tax and shipping, creates the Razorpay order in paise, and verifies the payment signature with HMAC-SHA256. The client never gets to decide what the customer pays.",
    ],
    techStack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Prisma", "PostgreSQL", "NextAuth", "Razorpay"],
    liveUrl: "https://ri-store-frontend.vercel.app",
    githubUrl: "https://github.com/addynoven/RI_store",
    heroImage: "/v4/ri-store.jpg",
    preview: "storefront",
    stats: [
      { label: "Status", value: "Live" },
      { label: "Payments", value: "Razorpay" },
      { label: "Stack", value: "Next.js 16" },
    ],
    features: [
      "Search, category filters, sorting, and product galleries",
      "Persistent cart and wishlist with localStorage-backed state",
      "NextAuth accounts with an order and address dashboard",
      "Server-side order totals and Razorpay HMAC signature verification",
      "Responsive storefront with accessible navigation and forms",
    ],
  },
  {
    id: "neon-tv",
    title: "NeonTv",
    subtitle: "A live TV guide for Android, built with Compose",
    category: "Mobile",
    featured: true,
    year: "2026",
    description:
      "An IPTV client that turns the open iptv-org catalogue into a searchable, filterable Android app with Media3 playback.",
    detailedDescription: [
      "NeonTv is a native Android app for browsing and watching live IPTV channels. It pulls the public iptv-org catalogue, then lets you search by name and filter by category, country, and language. Channels can be favorited, and the app filters out known-bad or geo-restricted feeds before you press play.",
      "The UI is Jetpack Compose with Material 3. Playback runs through AndroidX Media3 ExoPlayer with HLS support, while Hilt, Retrofit, Kotlinx Serialization, and Coil handle the app’s dependency graph, networking, and logos. State is exposed as StateFlows from ViewModels so list changes and playback state stay predictable.",
    ],
    techStack: ["Kotlin", "Jetpack Compose", "Material 3", "Media3 / ExoPlayer", "Hilt", "Retrofit", "Coil"],
    githubUrl: "https://github.com/addynoven/NeonTv",
    preview: "android",
    stats: [
      { label: "Platform", value: "Android" },
      { label: "UI", value: "Compose" },
      { label: "Player", value: "Media3" },
    ],
    features: [
      "Live HLS / IPTV playback with ExoPlayer",
      "Instant search across thousands of channels",
      "Filters for category, country, and language",
      "Persistent favorites and a configurable blocklist",
      "Reactive StateFlow + ViewModel architecture",
    ],
  },
  {
    id: "musicstream-sdk",
    title: "MusicStream SDK",
    subtitle: "A typed Node.js SDK for YouTube Music",
    category: "Open Source",
    featured: true,
    year: "2026",
    description:
      "Search, stream, lyrics, podcasts, and downloads through one typed Node API — no API keys required to get started.",
    detailedDescription: [
      "MusicStream SDK is a TypeScript package that wraps YouTube Music’s InnerTube API and falls back to yt-dlp when a stream cannot be resolved directly. It exposes typed search, track, album, playlist, artist, lyrics, podcast, and download methods, plus a playback queue with repeat and shuffle modes.",
      "The interesting work is in the failure paths: per-endpoint rate limiting, exponential backoff, visitor-ID rotation, optional proxy support, a seven-provider lyrics chain, and a SQLite cache built on Node 22’s built-in node:sqlite. The package has no native dependencies and ships with Zod schemas and typed events for request, retry, cache, and error states.",
    ],
    techStack: ["TypeScript", "Node.js 22", "node:sqlite", "Zod", "tsup", "Vitest", "yt-dlp"],
    liveUrl: "https://www.npmjs.com/package/musicstream-sdk",
    githubUrl: "https://github.com/addynoven/music-package",
    preview: "sdk",
    stats: [
      { label: "Registry", value: "npm" },
      { label: "Version", value: "4.4.0" },
      { label: "Runtime", value: "Node 22+" },
    ],
    features: [
      "Typed search, streaming, lyrics, podcast, and download APIs",
      "yt-dlp fallback when InnerTube clients fail",
      "Per-endpoint rate limiting, retries, and visitor-ID rotation",
      "SQLite cache with TTLs via Node 22’s node:sqlite",
      "Custom audio sources, lyrics providers, and typed events",
    ],
  },
  {
    id: "neetcode-rpg",
    title: "NeetCode RPG",
    subtitle: "DSA practice, reframed as an RPG",
    category: "Open Source",
    year: "2025",
    description:
      "A Python CLI that turns NeetCode progress into levels, XP, quests, and a progress dashboard. Published on PyPI.",
    detailedDescription: [
      "NeetCode RPG is a terminal companion for NeetCode practice. It keeps a local progress file, awards XP for solved problems, ranks you from Coding Seedling upward, and recommends what to work on next based on your history. A progress dashboard and code analyzer round out the loop.",
      "It is intentionally small and dependency-light: a Python package, a JSON problem list, and a CLI that runs on Windows, macOS, and Linux. The project is published on PyPI as neetcode-rpg and installs with pip.",
    ],
    techStack: ["Python", "CLI", "JSON", "PyPI"],
    liveUrl: "https://pypi.org/project/neetcode-rpg/",
    preview: "terminal",
    stats: [
      { label: "Registry", value: "PyPI" },
      { label: "Version", value: "1.1.1" },
      { label: "Runtime", value: "Python 3.8+" },
    ],
    features: [
      "XP, levels, and ranks tied to solved problems",
      "Smart recommendations and a progress dashboard",
      "Local progress with reset and backup helpers",
      "Windows, macOS, and Linux support",
    ],
  },
];

export const PACKAGES: PackageItem[] = [
  {
    id: "musicstream-sdk",
    name: "musicstream-sdk",
    registry: "npm",
    version: "4.4.0",
    description:
      "A typed Node.js SDK for YouTube Music: search, stream, lyrics, podcasts, downloads, and a playback queue.",
    installCommand: "npm install musicstream-sdk",
    url: "https://www.npmjs.com/package/musicstream-sdk",
    repoUrl: "https://github.com/addynoven/music-package",
    tags: ["TypeScript", "Node 22", "SQLite", "Zod"],
  },
  {
    id: "neetcode-rpg",
    name: "neetcode-rpg",
    registry: "PyPI",
    version: "1.1.1",
    description:
      "A terminal RPG for NeetCode practice, with XP, levels, smart recommendations, and a progress dashboard.",
    installCommand: "pip install neetcode-rpg",
    url: "https://pypi.org/project/neetcode-rpg/",
    tags: ["Python", "CLI", "PyPI"],
  },
];

export const RECENT_PRS: PullRequest[] = [
  {
    id: "printing-3",
    title: "Coupons, task endpoints, and expanded analytics",
    repo: "addynoven/printing_backend",
    url: "https://github.com/addynoven/printing_backend/pull/3",
    date: "May 2026",
    status: "merged",
  },
  {
    id: "printing-2",
    title: "Pagination, password reset, and dead-code cleanup",
    repo: "addynoven/printing_backend",
    url: "https://github.com/addynoven/printing_backend/pull/2",
    date: "May 2026",
    status: "merged",
  },
  {
    id: "music-1",
    title: "Add streamPCM and remove accidentally committed files",
    repo: "addynoven/music-package",
    url: "https://github.com/addynoven/music-package/pull/1",
    date: "Apr 2026",
    status: "merged",
  },
  {
    id: "openoxide-5",
    title: "Neon frontend",
    repo: "ananddub/openoxide",
    url: "https://github.com/ananddub/openoxide/pull/5",
    date: "Aug 2026",
    status: "open",
  },
];

export const EXPERIENCE = [
  {
    role: "Full-Stack Developer",
    company: "RI Beauty",
    period: "2024 — Present",
    location: "Remote",
    description:
      "Built and maintain RI Store, the brand’s Next.js storefront: catalog and search, cart and wishlist, NextAuth accounts, and a Razorpay checkout with server-derived totals.",
    technologies: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Razorpay"],
  },
  {
    role: "Software Developer Intern",
    company: "Neocap",
    period: "Sep 2025 — Dec 2025",
    location: "Remote",
    description:
      "Developed full-stack features with Node.js and React.js, and designed an internal dashboard that streamlined team management.",
    technologies: ["React.js", "Node.js", "shadcn/ui", "Tailwind CSS"],
  },
  {
    role: "Software Developer",
    company: "Orcus",
    period: "Dec 2023 — May 2024",
    location: "Bhopal, India",
    description:
      "Worked on web product features and internal tooling across the frontend and backend.",
    technologies: ["React", "Node.js", "PostgreSQL"],
  },
];

export const EDUCATION = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Oriental Group of Institutes",
    period: "2024 — 2026",
  },
  {
    degree: "BCA, Artificial Intelligence & Data Analytics",
    institution: "LNCT Group of Colleges",
    period: "2021 — 2024",
  },
];

export const TOOLBOX = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "Kotlin", "Dart", "SQL"] },
  { label: "Web", items: ["React 19", "Next.js", "Tailwind CSS", "Framer Motion", "Radix UI"] },
  { label: "Backend", items: ["Node.js", "Prisma", "PostgreSQL", "MongoDB", "REST APIs"] },
  { label: "Mobile", items: ["Jetpack Compose", "Media3", "Hilt", "Flutter", "Firebase"] },
  { label: "Tooling", items: ["Git", "Docker", "Linux", "Vercel", "Vitest"] },
];

export const PRINCIPLES = [
  "Ship the smallest complete loop, then make it fast.",
  "Keep the server authoritative for money and identity.",
  "Design the failure state before the happy path.",
  "Accessibility is part of the interface, not a polish pass.",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "server-side-checkout-razorpay",
    title: "Your checkout total belongs on the server",
    excerpt:
      "What I changed while building RI Store’s Razorpay flow — and why the browser should never decide what a customer pays.",
    category: "Engineering",
    date: "Dec 2026",
    readTime: "5 min read",
    sections: [
      {
        id: "cart-is-a-suggestion",
        title: "The cart is a suggestion",
        paragraphs: [
          "In RI Store, the cart lives in localStorage. That makes it fast, offline-friendly, and completely untrustworthy. A customer can edit it. A script can edit it. The only number that matters is the one the server builds from product IDs and quantities.",
          "The create-order route accepts `{ items }`, looks up prices on the server, applies tax and shipping, and sends Razorpay an amount in paise. The client never posts a total. The response includes the calculated breakdown, so the UI can still show a receipt without becoming the source of truth.",
        ],
        quote: "If the browser can change the number, the browser owns the number.",
      },
      {
        id: "verify-the-signature",
        title: "Verify the signature, then persist the result",
        paragraphs: [
          "Razorpay returns `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature`. The verify route rebuilds `order_id|payment_id`, HMAC-SHA256s it with the key secret, and compares the digest. If it matches, the payment is authentic; if not, the request is rejected.",
          "The next step is the one most demos skip: persist the order and make the webhook idempotent. A successful checkout response is a hint, not a ledger. Production needs a database row, a unique payment ID, and a webhook handler that can safely run twice.",
        ],
      },
      {
        id: "failure-states",
        title: "Failure states are part of the UI",
        paragraphs: [
          "The checkout has three visible states: creating the order, waiting for Razorpay, and verifying. Each one can fail. I keep the cart intact on failure, show a retry path, and never clear local state until verification succeeds.",
          "That sounds small. It is the difference between a demo and a checkout a customer can trust.",
        ],
      },
    ],
  },
  {
    slug: "android-iptv-compose-media3",
    title: "What an IPTV app taught me about Compose state",
    excerpt:
      "Channels, filters, favorites, and a player that outlives the screen — notes from building NeonTv.",
    category: "Engineering",
    date: "Nov 2026",
    readTime: "6 min read",
    sections: [
      {
        id: "channel-list-state",
        title: "A channel list is a state machine",
        paragraphs: [
          "NeonTv loads thousands of channels from the iptv-org catalogue. Search, category, country, language, and favorites all narrow the same list. If each filter keeps its own copy of the data, the screen quickly becomes a set of lists that disagree with each other.",
          "The app keeps a single source of truth in the ViewModel and exposes the filtered result as a StateFlow. The composable only renders the current state and sends events back. That keeps search and filters composable instead of turning them into a chain of effects.",
        ],
      },
      {
        id: "playback-outside-composable",
        title: "Keep playback out of the composable",
        paragraphs: [
          "An ExoPlayer instance is expensive, and a composable can be recomposed or recreated for reasons that have nothing to do with the stream. I keep the player in a lifecycle-aware holder and release it when the screen is really gone, not when a recomposition happens.",
          "That also makes playback state easier to reason about: the UI observes whether a channel is playing, buffering, or failed, while the player owns the actual media session.",
        ],
      },
      {
        id: "filtering-without-jank",
        title: "Filtering without jank",
        paragraphs: [
          "The first version filtered the full catalogue on every keystroke and showed a loading spinner. The fix was to do the cheap work first: normalize the query, filter on a background dispatcher, and debounce the search field. Country flags and logos load lazily through Coil.",
          "The result is a list that feels instant without pretending the network is. Compose is good at rendering state; it is not a substitute for deciding where the work belongs.",
        ],
      },
    ],
  },
  {
    slug: "publishing-node-sdk",
    title: "Publishing a Node SDK is mostly failure design",
    excerpt:
      "The happy path is one line of code. The rest of MusicStream SDK is retries, fallbacks, and types that make failure legible.",
    category: "Engineering",
    date: "Oct 2026",
    readTime: "4 min read",
    sections: [
      {
        id: "happy-path",
        title: "The happy path is one line",
        paragraphs: [
          "The first example in the MusicStream SDK README is deliberately boring: create a client, search for a track, stream it. That is the product. Everything else exists to keep that line working when YouTube changes a response shape or a request gets rate-limited.",
          "The SDK wraps InnerTube endpoints and falls back to yt-dlp for streams. A fallback is not a nice-to-have here; it is the difference between an SDK that works on a laptop and one that works on a server with a different IP reputation.",
        ],
      },
      {
        id: "fallbacks-are-architecture",
        title: "Fallbacks are the architecture",
        paragraphs: [
          "Requests go through per-endpoint rate limits, exponential backoff, and visitor-ID rotation. Responses are cached in SQLite with TTLs that differ by data type. Lyrics come from a chain of providers, and the first non-null result wins.",
          "None of that is visible in the happy-path example. All of it is why the example keeps working. The code is organized around failure boundaries: a source can fail without taking down search, and a lyrics provider can fail without taking down playback.",
        ],
      },
      {
        id: "types-and-errors",
        title: "Ship the types, test the errors",
        paragraphs: [
          "TypeScript makes the public surface pleasant, but types alone do not make an SDK reliable. The package ships Zod schemas for runtime validation, typed events for request and retry states, and tests for the paths users hit when the network is slow or a stream is unavailable.",
          "Publishing is the easy part. The work is making the failure modes predictable enough that someone else can build on them.",
        ],
      },
    ],
  },
];

export const BUILD_LOG: BuildLog[] = [
  {
    id: "log-004",
    number: "Build Log #004",
    title: "v4, rebuilt around my own work",
    date: "Dec 2026",
    points: [
      { text: "Replaced inherited case studies with RI Store, NeonTv, MusicStream SDK, and NeetCode RPG." },
      { text: "Rewrote the writing and build log so every entry points to something I actually shipped." },
      { text: "Fixed the mobile heatmap, keyboard access to project cards, modal focus, and the theme flash." },
    ],
  },
  {
    id: "log-003",
    number: "Build Log #003",
    title: "Checkout, verified",
    date: "Nov 2026",
    points: [
      { text: "Moved RI Store order totals to the server and added Razorpay signature verification." },
      { text: "Made the checkout keep the cart intact when payment creation or verification fails." },
    ],
  },
  {
    id: "log-002",
    number: "Build Log #002",
    title: "NeonTv on Compose",
    date: "Oct 2026",
    points: [
      { text: "Moved channel search, filters, and favorites onto a single StateFlow." },
      { text: "Added Media3 playback with lifecycle-aware player ownership." },
    ],
  },
  {
    id: "log-001",
    number: "Build Log #001",
    title: "The SDK ships",
    date: "Apr 2026",
    points: [
      { text: "Published musicstream-sdk to npm with typed search, streaming, lyrics, and downloads." },
      { text: "Added rate limiting, retries, visitor-ID rotation, and a SQLite cache." },
    ],
  },
];
