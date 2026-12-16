import type { Metadata } from "next";
import { Press_Start_2P, VT323 } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-v9-pixel",
  display: "swap",
});

const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-v9-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya Sahu — Arcade (v9)",
  description:
    "Aditya Sahu (Neon, @addynoven), Software Engineer at Shap Info Tech. v9 · Arcade: a playable pixel side-scroller portfolio. Scroll or use the arrow keys to walk.",
};

export default function V9Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v9 ${pressStart.variable} ${vt323.variable}`}>{children}</div>;
}
