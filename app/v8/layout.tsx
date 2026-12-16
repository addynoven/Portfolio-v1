import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-v8-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-v8-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya Sahu — Editorial (v8)",
  description:
    "Aditya Sahu (Neon, @addynoven), Software Engineer at Shap Info Tech. v8 · Editorial: a warm, typographic portfolio.",
};

export default function V8Layout({ children }: { children: React.ReactNode }) {
  return <div className={`v8 ${instrumentSerif.variable} ${inter.variable}`}>{children}</div>;
}
