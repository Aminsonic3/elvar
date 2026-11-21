export type Lang = "fa" | "en";

export type SocialLink = {
  label: string;
  value: string;
  href: string;
  icon: "github" | "linkedin" | "telegram";
};

export type SkillGroup = {
  icon: "code" | "server" | "tools";
  title: string;
  items: string[];
};

export type SiteContent = {
  common: {
    skip: string;
    langLabel: string;
    langShort: string;
  };
  nav: {
    about: string;
    skills: string;
    projects: string;
    featured: string;
    order: string;
    music: string;
    contact: string;
    cta: string;
    menu: string;
    close: string;
  };
  hero: {
    badge: string;
    titleBefore: string;
    name: string;
    titleAfter: string;
    role: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    resume: string;
    resumeAria: string;
    photoAlt: string;
    badgeFirst: string;
    badgeLast: string;
    stack: string[];
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    factsTitle: string;
    facts: { label: string; value: string }[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  projects: {
    descriptions: Record<string, string>;
    imageAltPrefix: string;
    imageAltSuffix: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    emailLabel: string;
    email: string;
    phoneLabel: string;
    phone: string;
    dateLabel: string;
    datePlaceholder: string;
    clearDate: string;
    dateSummaryLabel: string;
    locationLabel: string;
    location: string;
    socialTitle: string;
    socials: SocialLink[];
    formTitle: string;
    name: string;
    namePlaceholder: string;
    emailField: string;
    emailPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    errors: {
      name: string;
      email: string;
      message: string;
    };
    successTitle: string;
    successBody: string;
    again: string;
    sending: string;
    toastSuccess: string;
    toastInvalid: string;
    toastRateLimit: string;
    toastUnavailable: string;
    toastError: string;
  };
  footer: {
    rights: string;
    backToTop: string;
    builtWith: string;
    designedBy: string;
    designerName: string;
    designerHref: string;
  };
};

export const defaultLang: Lang = "fa";

export const siteContent: Record<Lang, SiteContent> = {
  fa: {
    common: {
      skip: "رفتن به محتوای اصلی",
      langLabel: "تغییر زبان",
      langShort: "فا",
    },
    nav: {
      about: "درباره من",
      skills: "مهارت‌ها",
      projects: "پروژه‌ها",
      featured: "منتخب",
      order: "سفارش",
      music: "موسیقی",
      contact: "تماس",
      cta: "شروع گفتگو",
      menu: "باز کردن منو",
      close: "بستن منو",
    },
    hero: {
      badge: "آماده همکاری روی پروژه‌های جدید",
      titleBefore: "سلام، من",
      name: "امین محمدزاده",
      titleAfter: "هستم",
      role: "توسعه‌دهنده وب",
      description:
        "رابط‌های کاربری سریع، تمیز و کاربرپسند می‌سازم. از ایده اولیه تا محصول نهایی، کد می‌نویسم و روی جزئیاتی تمرکز می‌کنم که تجربه استفاده را بهتر می‌کند.",
      primaryCta: "تماس با من",
      secondaryCta: "دیدن مهارت‌ها",
      resume: "دانلود رزومه",
      resumeAria: "دانلود رزومه (PDF)",
      photoAlt: "پرتره امین محمدزاده",
      badgeFirst: "امین",
      badgeLast: "محمدزاده",
      stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    about: {
      eyebrow: "درباره من",
      title: "کمی بیشتر آشنا شویم",
      paragraphs: [
        "من امین هستم، توسعه‌دهنده وب ساکن اردبیل. چند سالی است که با تمرکز روی اکوسیستم جاوااسکریپت، رابط‌های کاربری مدرن و مقیاس‌پذیر می‌سازم و به تجربه کاربری و جزئیات آن اهمیت می‌دهم.",
        "برای من نوشتن کد فقط تحویل دادن پروژه نیست؛ ساختن چیزی است که سریع بارگذاری می‌شود، روی موبایل عالی کار می‌کند و نگهداری‌اش ساده است. ترجیح می‌دهم محصولی تمیز و قابل اتکا تحویل بدهم.",
      ],
      factsTitle: "در یک نگاه",
      facts: [
        { label: "محل", value: "اردبیل، ایران" },
        { label: "تمرکز", value: "فرانت‌اند و فول‌استک" },
        { label: "وضعیت", value: "آماده پروژه جدید" },
        { label: "زبان‌ها", value: "فارسی، انگلیسی" },
      ],
    },
    skills: {
      eyebrow: "مهارت‌ها",
      title: "ابزارهایی که هر روز با آن‌ها کار می‌کنم",
      subtitle:
        "از طراحی رابط کاربری تا پیاده‌سازی سمت سرور؛ مجموعه‌ای از تکنولوژی‌ها که برای ساخت محصولات وب استفاده می‌کنم.",
      groups: [
        {
          icon: "code",
          title: "فرانت‌اند",
          items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML / CSS"],
        },
        {
          icon: "server",
          title: "بک‌اند",
          items: ["Node.js", "REST API", "PostgreSQL", "Prisma", "Auth"],
        },
        {
          icon: "tools",
          title: "ابزارها",
          items: ["Git", "GitHub", "Figma", "Vercel", "Jest"],
        },
      ],
    },
    projects: {
      descriptions: {
        "Todos App":
          "برنامه مدیریت کارها با بک‌اند اختصاصی. کاربران وارد حساب خود می‌شوند و فهرست کارهای شخصی خودشان را مدیریت می‌کنند.",
        "Product List":
          "فهرست محصولات یک فروشگاه اینترنتی با جستجو، فیلتر دسته‌بندی، بازه قیمت، مرتب‌سازی و صفحه‌بندی، به‌همراه صفحه جزئیات محصول.",
        "Shopping Cart":
          "سبد خرید برای فروشگاه اینترنتی؛ کاربر محصولات را اضافه می‌کند و آیتم‌های سبد را مدیریت می‌کند.",
        "Weather App":
          "برنامه آب‌وهوا که داده‌های زنده را از یک API دریافت می‌کند و پیش‌بینی هوای شهر انتخاب‌شده را نشان می‌دهد.",
      },
      imageAltPrefix: "تصویر پروژه ",
      imageAltSuffix: "",
    },
    contact: {
      eyebrow: "تماس",
      title: "بیایید چیزی بسازیم",
      subtitle:
        "پروژه‌ای در ذهن دارید یا فقط می‌خواهید سلام کنید؟ فرم را پر کنید یا از راه‌های زیر در ارتباط باشید.",
      infoTitle: "راه‌های ارتباطی",
      emailLabel: "ایمیل",
      email: "sonicxmohammad3000@gmail.com",
      phoneLabel: "تلفن",
      phone: "+989038415016",
      dateLabel: "تاریخ تماس پیشنهادی (اختیاری)",
      datePlaceholder: "انتخاب تاریخ",
      clearDate: "حذف تاریخ",
      dateSummaryLabel: "تاریخ پیشنهادی",
      locationLabel: "موقعیت",
      location: "اردبیل، ایران",
      socialTitle: "شبکه‌های اجتماعی",
      socials: [
        {
          label: "GitHub",
          value: "github.com/Aminsonic3",
          href: "https://github.com/Aminsonic3",
          icon: "github",
        },
        {
          label: "Telegram",
          value: "t.me/Aminmo3",
          href: "https://t.me/Aminmo3",
          icon: "telegram",
        },
      ],
      formTitle: "ارسال پیام",
      name: "نام",
      namePlaceholder: "نام شما",
      emailField: "ایمیل",
      emailPlaceholder: "you@example.com",
      message: "پیام",
      messagePlaceholder: "کمی درباره پروژه یا سوال‌تان بنویسید...",
      submit: "ارسال پیام",
      errors: {
        name: "لطفاً نام خود را وارد کنید.",
        email: "یک ایمیل معتبر وارد کنید.",
        message: "لطفاً پیام خود را بنویسید (حداقل ۱۰ کاراکتر).",
      },
      successTitle: "پیام شما ارسال شد",
      successBody:
        "ممنون از پیام‌تان! در اولین فرصت پاسخ می‌دهم.",
      again: "ارسال پیام دیگر",
      sending: "در حال ارسال…",
      toastSuccess: "پیام شما با موفقیت ارسال شد.",
      toastInvalid: "اطلاعات فرم معتبر نیست. لطفاً فیلدها را بررسی کنید.",
      toastRateLimit:
        "تعداد درخواست‌ها زیاد است. لطفاً چند دقیقه دیگر دوباره تلاش کنید.",
      toastUnavailable:
        "ارسال ایمیل در حال حاضر در دسترس نیست. لطفاً بعداً تلاش کنید.",
      toastError: "ارسال پیام ناموفق بود. لطفاً دوباره تلاش کنید.",
    },
    footer: {
      rights: "© ۲۰۲۶ امین محمدزاده. تمام حقوق محفوظ است.",
      backToTop: "بازگشت به بالا",
      builtWith: "ساخته‌شده با Next.js و Tailwind CSS",
      designedBy: "طراحی وب‌سایت:",
      designerName: "امین محمدزاده",
      designerHref: "https://github.com/Aminsonic3",
    },
  },
  en: {
    common: {
      skip: "Skip to main content",
      langLabel: "Change language",
      langShort: "EN",
    },
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      featured: "Featured",
      order: "Order",
      music: "Music",
      contact: "Contact",
      cta: "Start a conversation",
      menu: "Open menu",
      close: "Close menu",
    },
    hero: {
      badge: "Available for new projects",
      titleBefore: "Hi, I'm",
      name: "Amin Mohammadzadeh",
      titleAfter: "",
      role: "Web Developer",
      description:
        "I build fast, clean, and user-friendly interfaces. From the first idea to the final product, I care about the details that make a website feel effortless to use.",
      primaryCta: "Get in touch",
      secondaryCta: "Explore skills",
      resume: "Download Resume",
      resumeAria: "Download resume PDF",
      photoAlt: "Portrait of Amin Mohammadzadeh",
      badgeFirst: "Amin",
      badgeLast: "Mohammadzadeh",
      stack: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    about: {
      eyebrow: "About",
      title: "A little more about me",
      paragraphs: [
        "I'm Amin, a web developer based in Ardebil. For the past few years I've focused on the JavaScript ecosystem, building modern and scalable interfaces with a strong attention to user experience.",
        "To me, writing code is more than shipping a project. It's about building something that loads fast, works beautifully on mobile, and stays easy to maintain. I'd rather deliver a product that is clean and dependable.",
      ],
      factsTitle: "At a glance",
      facts: [
        { label: "Location", value: "Ardebil, Iran" },
        { label: "Focus", value: "Frontend & full-stack" },
        { label: "Status", value: "Open to new projects" },
        { label: "Languages", value: "Persian, English" },
      ],
    },
    skills: {
      eyebrow: "Skills",
      title: "The tools I work with every day",
      subtitle:
        "From interface design to server-side implementation — the technologies I use to build reliable web products.",
      groups: [
        {
          icon: "code",
          title: "Frontend",
          items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML / CSS"],
        },
        {
          icon: "server",
          title: "Backend",
          items: ["Node.js", "REST API", "PostgreSQL", "Prisma", "Auth"],
        },
        {
          icon: "tools",
          title: "Tooling",
          items: ["Git", "GitHub", "Figma", "Vercel", "Jest"],
        },
      ],
    },
    projects: {
      descriptions: {
        "Todos App":
          "A todo app with its own backend. Users log in and manage their own personal todo list.",
        "Product List":
          "Online shop product list with search, category filter, price range, sorting, and pagination, plus a product details page.",
        "Shopping Cart":
          "Shopping cart for the online shop, where users add products and manage the items in their cart.",
        "Weather App":
          "A weather app that fetches live data from a weather API and shows the forecast for a chosen city.",
      },
      imageAltPrefix: "",
      imageAltSuffix: " screenshot",
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build something together",
      subtitle:
        "Have a project in mind, or just want to say hello? Fill in the form or reach out through one of the channels below.",
      infoTitle: "Contact details",
      emailLabel: "Email",
      email: "sonicxmohammad3000@gmail.com",
      phoneLabel: "Phone",
      phone: "+989038415016",
      dateLabel: "Preferred call date (optional)",
      datePlaceholder: "Pick a date",
      clearDate: "Clear date",
      dateSummaryLabel: "Preferred date",
      locationLabel: "Location",
      location: "Ardebil, Iran",
      socialTitle: "Social profiles",
      socials: [
        {
          label: "GitHub",
          value: "github.com/Aminsonic3",
          href: "https://github.com/Aminsonic3",
          icon: "github",
        },
        {
          label: "Telegram",
          value: "t.me/Aminmo3",
          href: "https://t.me/Aminmo3",
          icon: "telegram",
        },
      ],
      formTitle: "Send a message",
      name: "Name",
      namePlaceholder: "Your name",
      emailField: "Email",
      emailPlaceholder: "you@example.com",
      message: "Message",
      messagePlaceholder: "Tell me a little about your project or question...",
      submit: "Send message",
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        message: "Please write a short message (at least 10 characters).",
      },
      successTitle: "Your message has been sent",
      successBody:
        "Thanks for reaching out! I'll get back to you as soon as I can.",
      again: "Send another message",
      sending: "Sending…",
      toastSuccess: "Your message was sent successfully.",
      toastInvalid: "Please check the form fields and try again.",
      toastRateLimit: "Too many requests. Please try again in a few minutes.",
      toastUnavailable:
        "Email sending is currently unavailable. Please try again later.",
      toastError: "Your message could not be sent. Please try again.",
    },
    footer: {
      rights: "© 2026 Amin Mohammadzadeh. All rights reserved.",
      backToTop: "Back to top",
      builtWith: "Built with Next.js and Tailwind CSS",
      designedBy: "Website designed by",
      designerName: "Amin Mohammadzadeh",
      designerHref: "https://github.com/Aminsonic3",
    },
  },
};
