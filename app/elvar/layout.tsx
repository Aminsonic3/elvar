import type { Metadata, Viewport } from "next";
import { DM_Sans, Italiana, Vazirmatn } from "next/font/google";
import { cn } from "@/lib/utils";
import { ElvarProviders } from "@/components/elvar/elvar-providers";
import "./elvar.css";

const italiana = Italiana({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-elvar-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-elvar-body",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-elvar-fa",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "ÉLVAR — A Taste Beyond Ordinary",
  },
  description:
    "ÉLVAR is a fine-dining restaurant in Tehran. Live fire, dry-aged cuts, a short menu, and a room made for long evenings.",
  openGraph: {
    title: "ÉLVAR — A Taste Beyond Ordinary",
    description:
      "Exceptional ingredients. Extraordinary experiences. A signature dining experience in Tehran.",
    locale: "en_US",
    type: "website",
    siteName: "ÉLVAR",
  },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "dark",
};

export default function ElvarLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ElvarProviders
      fontClassName={cn(
        italiana.variable,
        dmSans.variable,
        vazirmatn.variable,
      )}
    >
      {children}
    </ElvarProviders>
  );
}
