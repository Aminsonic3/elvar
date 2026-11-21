import type { Metadata } from "next";
import { Inter, Space_Grotesk, Vazirmatn } from "next/font/google";
import type { ReactNode } from "react";
import "./portfolio.css";
import { LanguageProvider } from "./_components/LanguageProvider";
import { Toaster } from "@/components/ui/sonner";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "امین محمدزاده — توسعه‌دهنده وب",
  description:
    "پورتفولیوی امین محمدزاده، توسعه‌دهنده وب. ساخت رابط‌های کاربری سریع، مدرن و کاربرپسند با React، Next.js و TypeScript.",
  authors: [{ name: "Amin Mohammadzadeh" }],
  keywords: [
    "Amin Mohammadzadeh",
    "امین محمدزاده",
    "web developer",
    "frontend developer",
    "React",
    "Next.js",
    "TypeScript",
    "portfolio",
  ],
  openGraph: {
    title: "امین محمدزاده — توسعه‌دهنده وب",
    description:
      "ساخت رابط‌های کاربری سریع، مدرن و کاربرپسند با React، Next.js و TypeScript.",
    type: "website",
    locale: "fa_IR",
  },
  robots: { index: true, follow: true },
};

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${vazirmatn.variable} ${inter.variable} ${spaceGrotesk.variable} pf-root`}
    >
      <LanguageProvider>{children}</LanguageProvider>
      <Toaster position="top-center" richColors />
    </div>
  );
}
