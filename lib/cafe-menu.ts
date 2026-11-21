/**
 * MAHOOR — Persian-only content model.
 * Copy lives here so components stay presentational and the menu is
 * the single source of truth for the page, search and the bag.
 */

export type CafeDiet = "vegan" | "glutenFree" | "dairyFree";

export type CafeItem = {
  id: string;
  name: string;
  note: string;
  price: number;
  diet?: CafeDiet[];
  origin?: string;
};

export type CafeCategory = {
  id: string;
  number: string;
  name: string;
  kicker: string;
  blurb: string;
  items: CafeItem[];
};

export const cafeBrand = {
  name: "ماهور",
  latin: "MAHOOR",
  subtitle: "COFFEE ATELIER",
  tagline: "جایی برای طعمِ بهتر زندگی",
  established: "از ۱۳۹۸",
  issue: "شمارهٔ ۰۷",
  address: "تهران، خیابان کریمخان زند، پلاک ۴۲",
  hours: "هر روز، ۸:۰۰ تا ۲۳:۰۰",
  phone: "+98 21 8888 4207",
  phoneHref: "tel:+982188884207",
  instagram: "@mahoor.coffee",
  instagramHref: "https://instagram.com/mahoor.coffee",
  note: "بدون رزرو؛ صندلی‌ها کم است و قهوه آرام می‌آید.",
  roastery: "برشته‌کاری در تهران، دسته‌های کوچک",
};

export const cafeNav = [
  { href: "#home", label: "خانه" },
  { href: "#menu", label: "منو" },
  { href: "#about", label: "درباره ما" },
  { href: "#contact", label: "تماس با ما" },
] as const;

export const cafeCopy = {
  skip: "رفتن به محتوا",
  navLabel: "ناوبری اصلی",
  menuButton: "باز کردن منو",
  close: "بستن",

  hero: {
    cta: "کشف منو",
    scroll: "اسکرول",
    caption: "دم‌آوری دستی، هر روز از هشت صبح",
    meta: "کافه‌تخصصی · تهران",
  },

  menu: {
    eyebrow: "۰۲ — منوی کامل",
    title: "منوی کامل",
    intro:
      "قیمت‌ها به تومان است. هر نوشیدنی را می‌توانید با شیر گیاهی سفارش دهید؛ برای حساسیت‌های غذایی با ما هم‌صحبت شوید.",
    navLabel: "دسته‌های منو",
    addHint: "برای افزودن به سبد",
    showcase: {
      eyebrow: "OUR MENU",
      title: "منوی ماهور",
      subtitle: "طعم‌های خاص، برای لحظه‌های خاص شما",
      cta: "مشاهده کامل منو",
      open: "دیدن محصولات",
      dialogCta: "دیدن در منوی کامل",
      count: "آیتم",
    },
  },

  about: {
    eyebrow: "۰۳ — درباره ما",
    title: "دربارهٔ ماهور",
    lead: "ما قهوه را مثل یک صفحهٔ موسیقی می‌خوانیم.",
    body: [
      "ماهور نام یکی از مقام‌های موسیقی ایرانی است؛ هفت نُت که با صبر و شنیدن ساخته می‌شوند. همان صبر را به فنجان آورده‌ایم: دانه‌های تک‌خاستگاه، برشته‌کاری روشن و دم‌آوری آرام.",
      "هر دسته در تهران و در همین کارگاه برشته می‌شود؛ کوچک، قابل ردیابی و تازه. هیچ‌چیز اینجا عجله ندارد، جز یخی که آب می‌شود.",
    ],
    quote: "«هفت نُت، یک فنجان.»",
    caption: "کارگاه برشته‌کاری، تهران",
    cta: "دیدن منو",
  },

  featured: {
    eyebrow: "پیشنهاد این شماره",
    cta: "در منوی دمی",
  },

  contact: {
    eyebrow: "۰۴ — تماس با ما",
    title: "به ما سر بزنید",
    addressLabel: "نشانی",
    hoursLabel: "ساعت کار",
    phoneLabel: "تلفن",
    instagramLabel: "اینستاگرام",
    call: "تماس با ما",
    mapNote: "کریمخان زند، بین ایرانشهر و سپهبد قرنی",
    note: "بدون رزرو؛ صندلی‌ها کم است و قهوه آرام می‌آید.",
    caption: "سالن اصلی، عصر",
  },

  search: {
    trigger: "جستجو",
    title: "جستجو در منو",
    placeholder: "نام قهوه، طعم یا خاستگاه…",
    hint: "برای بستن ESC",
    shortcut: "⌘K",
    empty: "چیزی پیدا نشد؛ نام دیگری را امتحان کنید.",
    emptyHint: "پیشنهادهای امروز",
    results: "نتیجه",
    category: "دسته",
  },

  bag: {
    trigger: "سبد خرید",
    title: "سبد شما",
    empty: "سبد شما خالی است.",
    emptyBody: "از منو انتخاب کنید؛ قهوه را تازه دم می‌کنیم.",
    emptyCta: "دیدن منو",
    subtotal: "جمع",
    order: "تماس برای سفارش",
    clear: "خالی کردن سبد",
    add: "افزودن به سبد",
    added: "افزوده شد",
    remove: "حذف",
    decrease: "یکی کم",
    increase: "یکی بیشتر",
    count: "قلم",
    serviceNote: "سفارش نهایی تلفنی هماهنگ می‌شود.",
  },

  footer: {
    tagline: "جایی برای طعمِ بهتر زندگی",
    rights: "© ۱۴۰۵ کافه ماهور — تهران",
    top: "بازگشت به بالا",
    designerLabel: "طراحی وب‌سایت:",
    designerName: "امین محمدزاده",
    designerHref: "https://github.com/Aminsonic3",
  },

  common: {
    toman: "تومان",
    menu: "منو",
  },
};

export const dietLabels: Record<CafeDiet, string> = {
  vegan: "وگان",
  glutenFree: "بدون گلوتن",
  dairyFree: "بدون لبنیات",
};

export const cafeCategories: CafeCategory[] = [
  {
    id: "espresso",
    number: "۰۱",
    name: "بار اسپرسو",
    kicker: "بار",
    blurb:
      "دانهٔ خانه، برشته‌کاری روشن. هر فنجان با ۱۸ گرم قهوه و نسبت یک به دو.",
    items: [
      {
        id: "espresso",
        name: "اسپرسو",
        note: "شکلات تلخ، پوست پرتقال، پایانی کوتاه",
        price: 95000,
      },
      {
        id: "ristretto",
        name: "ریسترتو",
        note: "غلیظ‌تر و شیرین‌تر، بی‌تلخی",
        price: 105000,
      },
      {
        id: "cortado",
        name: "کورتادو",
        note: "اسپرسو با شیر مخملی، یک به یک",
        price: 145000,
      },
      {
        id: "flat-white",
        name: "فلت وایت",
        note: "میکروفوم نازک، بدنهٔ کرمی",
        price: 165000,
      },
      {
        id: "cappuccino",
        name: "کاپوچینو",
        note: "کلاسیک، با کاکائوی تلخ روی سطح",
        price: 155000,
      },
      {
        id: "mocha",
        name: "موکا",
        note: "گاناش شکلات تلخ خانگی، اسپرسو دوگانه",
        price: 185000,
      },
    ],
  },
  {
    id: "filter",
    number: "۰۲",
    name: "دمی",
    kicker: "بار آهسته",
    blurb:
      "دم‌آوری دستی با آب ۹۲ درجه و نسبت یک به شانزده. کمی صبر کنید.",
    items: [
      {
        id: "v60-ethiopia",
        name: "V60 اتیوپی",
        note: "یاس، هلوی سفید، چای سیاه",
        origin: "یرگاچف، اتیوپی · شسته",
        price: 220000,
        diet: ["vegan", "glutenFree", "dairyFree"],
      },
      {
        id: "v60-kenya",
        name: "V60 کنیا",
        note: "گوجه‌فرنگی شیرین، انگور قرمز، اسیدیتهٔ روشن",
        origin: "نیری، کنیا · شسته",
        price: 260000,
        diet: ["vegan", "glutenFree", "dairyFree"],
      },
      {
        id: "chemex-colombia",
        name: "کمکس کلمبیا",
        note: "کارامل، بادام، بدنهٔ ابریشمی",
        origin: "هویلا، کلمبیا · شسته",
        price: 245000,
        diet: ["vegan", "glutenFree", "dairyFree"],
      },
      {
        id: "aeropress",
        name: "ایروپرس",
        note: "بدنهٔ پر، تمیز، مناسب صبح",
        price: 195000,
        diet: ["vegan", "glutenFree", "dairyFree"],
      },
      {
        id: "turkish",
        name: "قهوهٔ ترک",
        note: "ریزآسیاب، روی شعلهٔ ماسه، با راحت‌الحلقوم",
        price: 135000,
      },
    ],
  },
  {
    id: "cold",
    number: "۰۳",
    name: "سرد",
    kicker: "روی یخ",
    blurb: "دم سرد هجده ساعته، سرو روی یخ شفاف.",
    items: [
      {
        id: "cold-brew",
        name: "کلد برو",
        note: "کاکائو، کشمش، پایانی خشک",
        price: 175000,
        diet: ["vegan", "glutenFree", "dairyFree"],
      },
      {
        id: "iced-latte",
        name: "آیس لاته",
        note: "دو شات روی شیر سرد و یخ",
        price: 175000,
      },
      {
        id: "espresso-tonic",
        name: "اسپرسو تونیک",
        note: "تونیک تلخ، پوست لیمو، حباب ریز",
        price: 195000,
        diet: ["vegan", "glutenFree", "dairyFree"],
      },
      {
        id: "affogato",
        name: "آفوگاتو",
        note: "اسپرسو روی بستنی وانیل",
        price: 195000,
      },
      {
        id: "matcha",
        name: "ماتچا لاته",
        note: "ماتچای تشریفاتی، شیر جو",
        price: 185000,
        diet: ["vegan", "dairyFree"],
      },
    ],
  },
  {
    id: "kitchen",
    number: "۰۴",
    name: "آشپزخانه",
    kicker: "تمام روز",
    blurb: "از صبحانهٔ دیر تا ناهار سبک، همه از آشپزخانهٔ باز.",
    items: [
      {
        id: "sourdough",
        name: "نان خمیرمایه",
        note: "خمیر سه‌روزه، کرهٔ تخمیری، نمک دریایی",
        price: 145000,
      },
      {
        id: "shakshuka",
        name: "شاکشوکا",
        note: "تخم‌مرغ محلی، گوجهٔ کبابی، نان بربری",
        price: 380000,
      },
      {
        id: "granola",
        name: "گرانولای هل",
        note: "ماست چکیده، گلابی پخته، عسل",
        price: 260000,
      },
      {
        id: "halloumi",
        name: "ساندویچ حلوم",
        note: "حلوم کبابی، انجیر، عسل، نان تست",
        price: 320000,
      },
      {
        id: "omelette",
        name: "املت قارچ",
        note: "قارچ جنگلی، پنیر بز، سبزی تازه",
        price: 295000,
        diet: ["glutenFree"],
      },
    ],
  },
  {
    id: "sweets",
    number: "۰۵",
    name: "شیرینی",
    kicker: "پیشخوان",
    blurb: "شیرینی‌های کوچک، هر روز صبح در همین آشپزخانه.",
    items: [
      {
        id: "saffron-cake",
        name: "کیک زعفران",
        note: "زعفران قائنات، خامهٔ گل محمدی",
        price: 210000,
      },
      {
        id: "basque",
        name: "چیزکیک باسک",
        note: "سطح سوخته، مرکز نرم",
        price: 240000,
        diet: ["glutenFree"],
      },
      {
        id: "pistachio-cookie",
        name: "کوکی پسته",
        note: "پستهٔ رفسنجان، نمک درشت",
        price: 95000,
      },
      {
        id: "cardamom-croissant",
        name: "کرواسان هل",
        note: "هل سبز، کرهٔ فرانسوی، لایه‌های باز",
        price: 135000,
      },
    ],
  },
];

export type CafeSearchItem = CafeItem & {
  categoryId: string;
  categoryName: string;
};

export const cafeAllItems: CafeSearchItem[] = cafeCategories.flatMap(
  (category) =>
    category.items.map((item) => ({
      ...item,
      categoryId: category.id,
      categoryName: category.name,
    })),
);

export const cafeItemIndex = new Map(
  cafeAllItems.map((item) => [item.id, item]),
);

export type CafeMenuGroupId =
  | "espresso"
  | "filter"
  | "cold"
  | "kitchen"
  | "sweets";

export type CafeMenuGroup = {
  id: CafeMenuGroupId;
  title: string;
  latin: string;
  description: string;
  image: string;
  /** Larger image used by the product dialog banner. */
  dialogImage?: string;
  alt: string;
  itemIds: string[];
  /** Category the "view in full menu" action lands on. */
  targetCategory: string;
};

const railMeta: Record<
  CafeMenuGroupId,
  { latin: string; image: string; dialogImage: string; alt: string }
> = {
  espresso: {
    latin: "ESPRESSO BAR",
    image: "/cafe/rail-espresso.jpg",
    dialogImage: "/cafe/category-hot.jpg",
    alt: "دستگاه اسپرسو در حال استخراج قهوه",
  },
  filter: {
    latin: "FILTER & POUR OVER",
    image: "/cafe/rail-filter.jpg",
    dialogImage: "/cafe/featured-cup.jpg",
    alt: "دم‌آوری قهوه با کتری و درامیر",
  },
  cold: {
    latin: "COLD",
    image: "/cafe/rail-cold.jpg",
    dialogImage: "/cafe/category-cold.jpg",
    alt: "لیوان قهوهٔ سرد با یخ",
  },
  kitchen: {
    latin: "KITCHEN",
    image: "/cafe/rail-kitchen.jpg",
    dialogImage: "/cafe/about-detail.jpg",
    alt: "آماده‌سازی در آشپزخانهٔ کافه",
  },
  sweets: {
    latin: "SWEETS",
    image: "/cafe/rail-sweets.jpg",
    dialogImage: "/cafe/category-dessert.jpg",
    alt: "کرواسان‌های تازه روی سینی",
  },
};

export const cafeRailGroups: CafeMenuGroup[] = cafeCategories.map(
  (category) => {
    const id = category.id as CafeMenuGroupId;
    const meta = railMeta[id];

    return {
      id,
      title: category.name,
      latin: meta.latin,
      description: category.blurb,
      image: meta.image,
      dialogImage: meta.dialogImage,
      alt: meta.alt,
      itemIds: category.items.map((item) => item.id),
      targetCategory: category.id,
    };
  },
);

export const cafeFeatured = {
  id: "v60-ethiopia",
  eyebrow: cafeCopy.featured.eyebrow,
  name: "V60 اتیوپی",
  origin: "یرگاچف، اتیوپی",
  price: 220000,
  image: "/cafe/featured-cup.jpg",
  story:
    "یک دانهٔ شسته از ارتفاع دو هزار متر؛ گل یاس در بینی، هلوی سفید در میانه و پایانی مثل چای سیاه. با ۱۵ گرم قهوه، ۲۴۰ گرم آب و سه دقیقه صبر دم می‌شود.",
  specs: [
    { label: "ارتفاع", value: "۲٬۰۰۰ متر" },
    { label: "فرآوری", value: "شسته" },
    { label: "رست", value: "روشن" },
    { label: "دم‌آوری", value: "V60 · ۱:۱۶" },
  ],
};
