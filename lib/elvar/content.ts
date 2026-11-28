export type Locale = "en" | "fa";

export type Localized = {
  en: string;
  fa: string;
};

const en = {
  brand: {
    signature: "A Signature Experience",
    tagline: "A Taste Beyond Ordinary.",
    support: "Exceptional ingredients. Extraordinary experiences.",
    established: "Est. 2019",
    city: "Tehran",
  },
  nav: {
    home: "Home",
    menu: "Menu",
    philosophy: "Philosophy",
    experience: "Experience",
    contact: "Contact",
    reserve: "Reserve a table",
    bag: "Bag",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    language: "Language",
    english: "English",
    persian: "Persian",
    primary: "Primary navigation",
  },
  hero: {
    eyebrow: "A Signature Experience",
    title: "A Taste Beyond Ordinary.",
    support: "Exceptional ingredients. Extraordinary experiences.",
    primary: "Explore menu",
    secondary: "Our story",
    location: "Fereshteh Street, Tehran",
    hours: "Dinner from 18:00",
    scroll: "Scroll to enter",
    imageAlt:
      "The ÉLVAR dining room at night, lit by warm pendant lights over dark timber tables.",
  },
  signature: {
    eyebrow: "The signature table",
    title: "Signature Dishes",
    intro:
      "Six plates from our kitchen, each built around a single ingredient and a slow, deliberate fire.",
    viewMenu: "View the full menu",
    add: "Add to bag",
    added: "Added",
    currencyNote: "Prices in Toman",
    carouselLabel: "Signature dishes",
    prev: "Previous dish",
    next: "Next dish",
    slideOf: "of",
  },
  philosophy: {
    eyebrow: "Our philosophy",
    title: "Fire, patience, and the discipline of less.",
    intro:
      "A short menu, shaped by the season and finished over live fire.",
    body: [
      "ÉLVAR began with a simple conviction: a great table is not abundance. It is precision.",
      "We source narrowly, cook over live flame, and let the ingredient finish the sentence.",
    ],
    quote:
      "“Fire does not hurry. It asks for the right ingredient, the right moment, and the patience to leave both alone.”",
    quoteSource: "From the ÉLVAR kitchen",
    principles: [
      {
        title: "Sourced narrowly",
        body: "Few suppliers, named farms, and cuts we can trace back to the animal.",
      },
      {
        title: "Cooked over flame",
        body: "Live fire, real smoke, and no shortcut between the ingredient and the plate.",
      },
      {
        title: "Served without hurry",
        body: "Time is an ingredient here, not an obstacle to work around.",
      },
    ],
    caption: "The ÉLVAR kitchen, before service",
    imageAlt:
      "A chef's hands slicing spring onions on a white board beside salmon and mushrooms.",
  },
  collage: {
    eyebrow: "The ÉLVAR world",
    title: "A house of warm brass and low light.",
    intro:
      "Long tables, quiet corners, and a room that keeps its voice down so the food can speak.",
    pause: "Pause the moving gallery",
    play: "Play the moving gallery",
    caption: "A SIGNATURE EXPERIENCE",
  },
  categories: {
    eyebrow: "The menu",
    title: "Six ways to begin.",
    intro:
      "The menu is arranged by fire, sea, and sweetness. Open a chapter to see what is cooking tonight.",
    expand: "Open category",
    add: "Add",
    added: "Added",
    items: "dishes",
    item: "dish",
    imageAlt: "A dish from the ÉLVAR menu",
  },
  chef: {
    eyebrow: "Chef's selection",
    title: "Tonight, from the pass.",
    intro:
      "Four plates chosen by the kitchen today — cooked once, served once, and gone by midnight.",
    prev: "Previous selection",
    next: "Next selection",
    play: "Play the selection",
    pause: "Pause the selection",
    slide: "Selection",
    of: "of",
    chefNote: "Chef's note",
  },
  room: {
    eyebrow: "The room",
    title: "Designed for the hours that follow dinner.",
    body: "Low light, warm stone, and a measured distance between tables. ÉLVAR was designed for conversation, not for a quick turn.",
    quote: "“Light is the first seasoning.”",
    quoteSource: "The ÉLVAR house note",
    details: [
      { label: "Dinner", value: "18:00 — 01:00" },
      { label: "Dress", value: "Smart, relaxed" },
      { label: "Private dining", value: "Up to 14 guests" },
      { label: "Address", value: "12 Fereshteh St, Tehran" },
    ],
    caption: "The main room, from above",
    imageAlt:
      "An aerial view of the ÉLVAR dining room with white tablecloths and dark marble floors.",
    insetAlt:
      "The ÉLVAR terrace at night, glowing under warm café lights.",
  },
  testimonials: {
    eyebrow: "Guest notes",
    title: "In their words.",
    // Placeholder guest notes. Replace with verified reviews before launch.
    note: "Notes shared after dinner, with permission.",
    items: [
      {
        quote:
          "The steak arrived at exactly the moment it should have. The service was so unhurried that we forgot to check the time.",
        name: "Sara M.",
        detail: "Guest since 2022",
      },
      {
        quote:
          "The menu is short, but nothing is missing. Every plate has a reason to be there.",
        name: "Arman K.",
        detail: "Guest since 2023",
      },
      {
        quote:
          "I came for a work dinner and, for the first time in years, forgot where my phone was.",
        name: "Negar R.",
        detail: "Guest since 2024",
      },
    ],
  },
  footer: {
    eyebrow: "A Signature Experience",
    tagline: "A Taste Beyond Ordinary.",
    explore: "Explore",
    house: "The house",
    contact: "Contact",
    hoursTitle: "Hours",
    hours: "Dinner · 18:00 — 01:00\nDaily, including holidays",
    addressTitle: "Find us",
    address: "12 Fereshteh Street\nTehran, Iran",
    phoneLabel: "Call",
    emailLabel: "Write",
    reserve: "Reserve a table",
    note: "For parties of seven or more, please write to us directly.",
    rights: "© 2026 ÉLVAR. All rights reserved.",
    credit: "A Signature Experience",
    backToTop: "Back to top",
  },
  bag: {
    title: "Your bag",
    description: "A summary of the dishes you have chosen.",
    empty: "Your bag is empty.",
    emptyBody:
      "Begin with one of the signature plates, or open the menu to see what is cooking tonight.",
    browse: "Browse the menu",
    subtotal: "Subtotal",
    item: "item",
    items: "items",
    remove: "Remove",
    increase: "Increase quantity",
    decrease: "Decrease quantity",
    clear: "Clear the bag",
    note: "Checkout and delivery will open in the next phase. For a table tonight, call the house.",
    close: "Close bag",
    imageAlt: "Dish",
  },
  common: {
    skip: "Skip to content",
    close: "Close",
    menu: "Menu",
    language: "Language",
    currency: "Toman",
  },
};

export type Copy = typeof en;

const fa: Copy = {
  brand: {
    signature: "یک تجربهٔ امضا",
    tagline: "طعمی فراتر از معمول.",
    support: "مواد اولیهٔ استثنایی. تجربه‌های استثنایی.",
    established: "از ۱۳۹۸",
    city: "تهران",
  },
  nav: {
    home: "خانه",
    menu: "منو",
    philosophy: "فلسفه",
    experience: "تجربه",
    contact: "تماس",
    reserve: "رزرو میز",
    bag: "سبد",
    openMenu: "باز کردن منوی ناوبری",
    closeMenu: "بستن منوی ناوبری",
    language: "زبان",
    english: "انگلیسی",
    persian: "فارسی",
    primary: "ناوبری اصلی",
  },
  hero: {
    eyebrow: "یک تجربهٔ امضا",
    title: "طعمی فراتر از معمول.",
    support: "مواد اولیهٔ استثنایی. تجربه‌های استثنایی.",
    primary: "مشاهدهٔ منو",
    secondary: "داستان ما",
    location: "تهران، خیابان فرشته",
    hours: "شام از ساعت ۱۸:۰۰",
    scroll: "برای ورود به پایین بروید",
    imageAlt:
      "سالن غذاخوری الوار در شب، با نور گرم آویزها روی میزهای چوبی تیره.",
  },
  signature: {
    eyebrow: "میز امضا",
    title: "غذاهای امضا",
    intro:
      "شش بشقاب از آشپزخانهٔ ما؛ هر یک بر پایهٔ یک مادهٔ اولیه و آتشی آرام و سنجیده.",
    viewMenu: "دیدن منوی کامل",
    add: "افزودن به سبد",
    added: "افزوده شد",
    currencyNote: "قیمت‌ها به تومان",
    carouselLabel: "غذاهای امضا",
    prev: "غذای قبلی",
    next: "غذای بعدی",
    slideOf: "از",
  },
  philosophy: {
    eyebrow: "فلسفهٔ ما",
    title: "آتش، صبر، و نظمِ کم‌گویی.",
    intro: "منویی کوتاه، شکل‌گرفته از فصل و تکمیل‌شده روی شعلهٔ زنده.",
    body: [
      "الوار با یک باور ساده آغاز شد: میزِ خوب، فراوانی نیست؛ دقت است.",
      "ما محدود و دقیق خرید می‌کنیم، روی شعلهٔ زنده می‌پزیم و می‌گذاریم مادهٔ اولیه جمله را تمام کند.",
    ],
    quote:
      "«آتش شتاب نمی‌کند؛ مادهٔ درست، لحظهٔ درست، و صبرِ رها کردنِ آن دو را می‌خواهد.»",
    quoteSource: "از آشپزخانهٔ الوار",
    principles: [
      {
        title: "خرید محدود",
        body: "تأمین‌کنندگان اندک، مزرعه‌های نام‌دار، و برش‌هایی که تا خود دام قابل پیگیری‌اند.",
      },
      {
        title: "پخت روی شعله",
        body: "آتش زنده، دود واقعی، و هیچ میان‌بری میان مادهٔ اولیه و بشقاب.",
      },
      {
        title: "سرو بدون شتاب",
        body: "زمان اینجا یک مادهٔ اولیه است، نه مانعی برای دور زدن.",
      },
    ],
    caption: "آشپزخانهٔ الوار، پیش از سرویس",
    imageAlt:
      "دست‌های آشپز در حال بریدن پیازچه روی تختهٔ سفید، کنار سالمون و قارچ.",
  },
  collage: {
    eyebrow: "جهان الوار",
    title: "خانه‌ای از برنج گرم و نور کم.",
    intro:
      "میزهای بلند، گوشه‌های آرام، و اتاقی که صدایش را پایین نگه می‌دارد تا غذا حرف بزند.",
    pause: "توقف گالری متحرک",
    play: "پخش گالری متحرک",
    caption: "یک تجربهٔ امضا",
  },
  categories: {
    eyebrow: "منو",
    title: "شش راه برای شروع.",
    intro:
      "منو بر اساس آتش، دریا و شیرینی چیده شده است. هر بخش را باز کنید تا ببینید امشب چه در حال پختن است.",
    expand: "باز کردن دسته",
    add: "افزودن",
    added: "افزوده شد",
    items: "بشقاب",
    item: "بشقاب",
    imageAlt: "یک بشقاب از منوی الوار",
  },
  chef: {
    eyebrow: "انتخاب سرآشپز",
    title: "امشب، از پاس.",
    intro:
      "چهار بشقاب که آشپزخانه امروز انتخاب کرده است؛ یک بار پخته، یک بار سرو، و تا نیمه‌شب تمام.",
    prev: "انتخاب قبلی",
    next: "انتخاب بعدی",
    play: "پخش انتخاب‌ها",
    pause: "توقف انتخاب‌ها",
    slide: "انتخاب",
    of: "از",
    chefNote: "یادداشت سرآشپز",
  },
  room: {
    eyebrow: "فضا",
    title: "برای ساعت‌هایی که بعد از شام می‌آیند.",
    body: "نور کم، سنگ گرم، و فاصله‌ای حساب‌شده میان میزها. الوار برای گفت‌وگو طراحی شده است، نه برای عبور سریع.",
    quote: "«نور، اولین چاشنی است.»",
    quoteSource: "یادداشت خانهٔ الوار",
    details: [
      { label: "شام", value: "۱۸:۰۰ تا ۰۱:۰۰" },
      { label: "پوشش", value: "هوشمند، راحت" },
      { label: "اتاق خصوصی", value: "تا ۱۴ مهمان" },
      { label: "نشانی", value: "تهران، خیابان فرشته، پلاک ۱۲" },
    ],
    caption: "سالن اصلی، از بالا",
    imageAlt:
      "نمای از بالای سالن غذاخوری الوار با رومیزی‌های سفید و کف سنگ مرمر تیره.",
    insetAlt: "تراس الوار در شب، زیر نورهای گرم.",
  },
  testimonials: {
    eyebrow: "یادداشت مهمانان",
    title: "از زبان آن‌ها.",
    note: "یادداشت‌هایی که پس از شام، با اجازهٔ خودشان منتشر شده‌اند.",
    items: [
      {
        quote:
          "استیک دقیقاً در همان لحظه‌ای رسید که باید. سرویس آن‌قدر آرام بود که یادمان رفت ساعت را نگاه کنیم.",
        name: "سارا م.",
        detail: "مهمان از ۱۴۰۱",
      },
      {
        quote:
          "منو کوتاه است، اما هیچ‌چیز کم ندارد. هر بشقاب دلیلی برای بودنش دارد.",
        name: "آرمان ک.",
        detail: "مهمان از ۱۴۰۲",
      },
      {
        quote:
          "برای یک شام کاری آمدم و برای اولین بار در سال‌های اخیر یادم رفت گوشی‌ام کجاست.",
        name: "نگار ر.",
        detail: "مهمان از ۱۴۰۳",
      },
    ],
  },
  footer: {
    eyebrow: "یک تجربهٔ امضا",
    tagline: "طعمی فراتر از معمول.",
    explore: "کاوش",
    house: "خانه",
    contact: "تماس",
    hoursTitle: "ساعت‌ها",
    hours: "شام · ۱۸:۰۰ تا ۰۱:۰۰\nهر روز، شامل تعطیلات",
    addressTitle: "ما را پیدا کنید",
    address: "تهران، خیابان فرشته، پلاک ۱۲\nایران",
    phoneLabel: "تماس",
    emailLabel: "نوشتن",
    reserve: "رزرو میز",
    note: "برای جمع‌های هفت‌نفره و بیشتر، لطفاً مستقیم به ما بنویسید.",
    rights: "© ۲۰۲۶ الوار. تمام حقوق محفوظ است.",
    credit: "یک تجربهٔ امضا",
    backToTop: "بازگشت به بالا",
  },
  bag: {
    title: "سبد شما",
    description: "خلاصهٔ بشقاب‌هایی که انتخاب کرده‌اید.",
    empty: "سبد شما خالی است.",
    emptyBody:
      "با یکی از بشقاب‌های امضا شروع کنید، یا منو را باز کنید تا ببینید امشب چه در حال پختن است.",
    browse: "دیدن منو",
    subtotal: "جمع",
    item: "مورد",
    items: "مورد",
    remove: "حذف",
    increase: "افزایش تعداد",
    decrease: "کاهش تعداد",
    clear: "خالی کردن سبد",
    note: "پرداخت و ارسال در مرحلهٔ بعد فعال می‌شود. برای میز امشب، با خانه تماس بگیرید.",
    close: "بستن سبد",
    imageAlt: "بشقاب",
  },
  common: {
    skip: "پرش به محتوا",
    close: "بستن",
    menu: "منو",
    language: "زبان",
    currency: "تومان",
  },
};

export const content: Record<Locale, Copy> = { en, fa };

export function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "fa";
}

export const brandDetails = {
  // Placeholder contact details. Replace before launch.
  phone: "+98 21 2264 1180",
  phoneHref: "tel:+982122641180",
  email: "reservations@elvar.rest",
  emailHref: "mailto:reservations@elvar.rest",
  instagram: "@elvar.restaurant",
  instagramHref: "https://instagram.com/elvar.restaurant",
};
