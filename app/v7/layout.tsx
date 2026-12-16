import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-v7-grotesk",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-v7-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya Sahu — Signal (v7)",
  description:
    "Aditya Sahu (Neon, @addynoven), Software Engineer at Shap Info Tech. v7 · Signal: a dark, shader-driven portfolio.",
};

export default function V7Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v7 ${spaceGrotesk.variable} ${jetbrains.variable}`}>{children}</div>;
}
