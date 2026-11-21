import type { Metadata, Viewport } from "next";
import { Noto_Nastaliq_Urdu, Vazirmatn } from "next/font/google";
import { BagProvider } from "@/components/cafe/bag-provider";
import { cn } from "@/lib/utils";
import "./cafe.css";

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic", "latin"],
  variable: "--font-nastaliq",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-cafe-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "کافه ماهور — قهوه‌تخصصی | MAHOOR Coffee Atelier",
  },
  description:
    "کافه ماهور؛ جایی برای طعمِ بهتر زندگی. قهوهٔ تک‌خاستگاه، برشته‌کاری روشن و دم‌آوری آرام در تهران.",
  openGraph: {
    title: "کافه ماهور — MAHOOR Coffee Atelier",
    description: "جایی برای طعمِ بهتر زندگی. قهوهٔ تخصصی در تهران.",
    locale: "fa_IR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#05070d",
  colorScheme: "dark",
};

export default function CafeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BagProvider>
      <div
        id="cafe-root"
        dir="rtl"
        lang="fa"
        className={cn("cafe-root", nastaliq.variable, vazirmatn.variable)}
      >
        {children}
      </div>
    </BagProvider>
  );
}
