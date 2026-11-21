export type FeaturedProject = {
  title: string;
  tech: string[];
  image?: string;
  liveUrl?: string;
  githubUrl: string;
  description: {
    fa: string;
    en: string;
  };
};

/**
 * Featured projects are kept separate from the main Projects section.
 * Add or replace entries here when new repositories are ready.
 */
export const featuredProjects: FeaturedProject[] = [
  {
    title: "Sports Science",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://sports-science-ten.vercel.app",
    githubUrl: "https://github.com/Aminsonic3/sports-science",
    description: {
      fa: "پروژه علوم ورزشی. توضیحات مخزن به‌زودی اضافه می‌شود.",
      en: "Sports science project. Repository description coming soon.",
    },
  },
  {
    title: "AMIN Shop",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://amin-shop.vercel.app",
    githubUrl: "https://github.com/Aminsonic3/amin-shop",
    description: {
      fa: "فروشگاه AMIN — فروشگاه لوازم جانبی موبایل دوزبانه (فارسی/انگلیسی) ساخته‌شده با Next.js 16، React 19 و Tailwind v4.",
      en: "AMIN store - bilingual (fa/en) mobile-accessory shop built with Next.js 16, React 19 and Tailwind v4.",
    },
  },
  {
    title: "Next Featured Project",
    tech: ["Next.js", "TypeScript"],
    githubUrl: "https://github.com/Aminsonic3",
    description: {
      fa: "جای‌نگهدار پروژه منتخب بعدی. لینک مخزن و توضیحات را بفرستید تا این کارت تکمیل شود.",
      en: "Placeholder for the next featured project. Send the repository link and description to fill this card.",
    },
  },
];
