export type Locale = "en" | "fa";

export type Localized = {
  en: string;
  fa: string;
};

export type MenuItem = {
  id: string;
  category: CategoryId;
  name: Localized;
  description: Localized;
  price: number;
  image: string;
  signature?: boolean;
  tag?: Localized;
};

export type CategoryId =
  | "steak"
  | "pasta"
  | "burgers"
  | "seafood"
  | "desserts"
  | "drinks";

export type MenuCategory = {
  id: CategoryId;
  name: Localized;
  note: Localized;
  image: string;
  itemIds: string[];
};

export const menuItems: MenuItem[] = [
  {
    id: "ribeye",
    category: "steak",
    name: { en: "Dry-Aged Ribeye", fa: "ریبای استیک خشک‌عمر" },
    description: {
      en: "Forty-five day aged, bone marrow butter, charred shallot.",
      fa: "چهل‌وپنج روز عمر گرفته، کرهٔ مغز استخوان، موسیر زغالی.",
    },
    price: 2850000,
    image: "/elvar/dish-ribeye.webp",
    signature: true,
    tag: { en: "Signature", fa: "امضا" },
  },
  {
    id: "tomahawk",
    category: "steak",
    name: { en: "Tomahawk for Two", fa: "تاماهک برای دو نفر" },
    description: {
      en: "One point two kilograms, smoked salt, black garlic jus.",
      fa: "یک کیلو و دویست گرم، نمک دودی، سس سیر سیاه.",
    },
    price: 5400000,
    image: "/elvar/dish-ribeye.webp",
  },
  {
    id: "kofta",
    category: "steak",
    name: { en: "Saffron Kofta", fa: "کوفتهٔ زعفرانی" },
    description: {
      en: "Lamb, saffron rice, barberry, sumac onion.",
      fa: "گوشت بره، برنج زعفرانی، زرشک، پیاز سماق.",
    },
    price: 1480000,
    image: "/elvar/cat-steak.webp",
  },
  {
    id: "pork",
    category: "steak",
    name: { en: "Ibérico Pork Chop", fa: "راستهٔ ایبریکو" },
    description: {
      en: "Charred pork, roasted apple, mustard jus.",
      fa: "گوشت خوک زغالی، سیب برشته، سس خردل.",
    },
    price: 2150000,
    image: "/elvar/dish-pork.webp",
    signature: true,
    tag: { en: "Signature", fa: "امضا" },
  },
  {
    id: "linguine",
    category: "pasta",
    name: { en: "Saffron Prawn Linguine", fa: "لینگوئینی میگو و زعفران" },
    description: {
      en: "Tiger prawns, saffron cream, chili, lemon.",
      fa: "میگوی ببری، خامهٔ زعفرانی، فلفل تند، لیمو.",
    },
    price: 1680000,
    image: "/elvar/dish-linguine.webp",
    signature: true,
    tag: { en: "Signature", fa: "امضا" },
  },
  {
    id: "tagliatelle",
    category: "pasta",
    name: { en: "Black Truffle Tagliatelle", fa: "تاگلیاتله با ترافل سیاه" },
    description: {
      en: "Hand-cut pasta, winter truffle, aged parmesan.",
      fa: "پاستای دست‌برش، ترافل زمستانی، پارمزان کهنه.",
    },
    price: 1920000,
    image: "/elvar/cat-pasta.webp",
  },
  {
    id: "ragu",
    category: "pasta",
    name: { en: "Slow-Braised Ragu", fa: "راگو با پخت آرام" },
    description: {
      en: "Eight-hour beef, tomato, basil, pecorino.",
      fa: "گوشت هشت‌ساعته، گوجه، ریحان، پکورینو.",
    },
    price: 1350000,
    image: "/elvar/cat-pasta.webp",
  },
  {
    id: "burger",
    category: "burgers",
    name: { en: "ÉLVAR Black Label", fa: "برگر بلک لیبل الوار" },
    description: {
      en: "Dry-aged beef, smoked cheddar, black garlic aioli.",
      fa: "گوشت خشک‌عمر، چدار دودی، آیولی سیر سیاه.",
    },
    price: 1250000,
    image: "/elvar/dish-burger.webp",
    signature: true,
    tag: { en: "Signature", fa: "امضا" },
  },
  {
    id: "marrow-burger",
    category: "burgers",
    name: { en: "Truffle & Bone Marrow", fa: "ترافل و مغز استخوان" },
    description: {
      en: "Marrow butter, gruyère, caramelised onion.",
      fa: "کرهٔ مغز استخوان، گرویر، پیاز کاراملی.",
    },
    price: 1480000,
    image: "/elvar/dish-burger.webp",
  },
  {
    id: "chicken-burger",
    category: "burgers",
    name: { en: "Charcoal Chicken", fa: "برگر مرغ زغالی" },
    description: {
      en: "Charcoal bun, harissa, pickled fennel.",
      fa: "نان زغالی، هریسا، رازیانهٔ ترشی.",
    },
    price: 1050000,
    image: "/elvar/dish-burger.webp",
  },
  {
    id: "salmon",
    category: "seafood",
    name: { en: "Cedar Salmon", fa: "سالمون سدر" },
    description: {
      en: "Cedar-roasted, citrus butter, shaved fennel.",
      fa: "پخته روی چوب سدر، کرهٔ مرکبات، رازیانه.",
    },
    price: 1720000,
    image: "/elvar/cat-seafood.webp",
  },
  {
    id: "prawns",
    category: "seafood",
    name: { en: "Persian Gulf Prawns", fa: "میگوی خلیج فارس" },
    description: {
      en: "Charred prawns, tamarind, saffron, coriander.",
      fa: "میگوی زغالی، تمرهندی، زعفران، گشنیز.",
    },
    price: 1950000,
    image: "/elvar/chef-prawn.webp",
  },
  {
    id: "sea-bass",
    category: "seafood",
    name: { en: "Salt-Crust Sea Bass", fa: "سی‌باس در پوستهٔ نمک" },
    description: {
      en: "Whole bass, herb salt, lemon oil.",
      fa: "ماهی کامل، نمک گیاهی، روغن لیمو.",
    },
    price: 2100000,
    image: "/elvar/cat-seafood.webp",
  },
  {
    id: "dessert",
    category: "desserts",
    name: { en: "Burnt Honey & Vanilla", fa: "عسل سوخته و وانیل" },
    description: {
      en: "Burnt honey ice cream, vanilla sponge, sea salt.",
      fa: "بستنی عسل سوخته، اسفنج وانیلی، نمک دریایی.",
    },
    price: 680000,
    image: "/elvar/dish-dessert.webp",
    signature: true,
    tag: { en: "Signature", fa: "امضا" },
  },
  {
    id: "chocolate-tart",
    category: "desserts",
    name: { en: "70% Chocolate Tart", fa: "تارت شکلات ۷۰٪" },
    description: {
      en: "Smoked chocolate, olive oil, crème fraîche.",
      fa: "شکلات دودی، روغن زیتون، خامهٔ تازه.",
    },
    price: 620000,
    image: "/elvar/dish-dessert.webp",
  },
  {
    id: "pistachio",
    category: "desserts",
    name: { en: "Pistachio & Rose", fa: "پسته و گل محمدی" },
    description: {
      en: "Pistachio cream, rose, filo.",
      fa: "خامهٔ پسته، گلاب، فیلو.",
    },
    price: 590000,
    image: "/elvar/dish-dessert.webp",
  },
  {
    id: "old-fashioned",
    category: "drinks",
    name: { en: "Smoked Old Fashioned", fa: "اولد فشن دودی" },
    description: {
      en: "Bourbon, smoked maple, orange oil.",
      fa: "بوربن، شربت افرای دودی، روغن پرتقال.",
    },
    price: 590000,
    image: "/elvar/dish-old-fashioned.webp",
    signature: true,
    tag: { en: "Signature", fa: "امضا" },
  },
  {
    id: "negroni",
    category: "drinks",
    name: { en: "Brass Negroni", fa: "نگرونی برنزی" },
    description: {
      en: "Gin, bitter orange, vermouth.",
      fa: "جین، پرتقال تلخ، ورمونت.",
    },
    price: 540000,
    image: "/elvar/cat-drinks.webp",
  },
  {
    id: "spritz",
    category: "drinks",
    name: { en: "Garden Spritz — 0%", fa: "اسپریتز باغ — بدون الکل" },
    description: {
      en: "Verjus, cucumber, mint, tonic.",
      fa: "ورژو، خیار، نعنا، تونیک.",
    },
    price: 380000,
    image: "/elvar/cat-drinks.webp",
  },
];

export const menuCategories: MenuCategory[] = [
  {
    id: "steak",
    name: { en: "Steak & Grill", fa: "استیک و گریل" },
    note: {
      en: "Live fire, dry-aged cuts, rested before service.",
      fa: "آتش زنده، برش‌های خشک‌عمر، استراحت‌داده پیش از سرو.",
    },
    image: "/elvar/cat-steak.webp",
    itemIds: ["ribeye", "tomahawk", "kofta", "pork"],
  },
  {
    id: "pasta",
    name: { en: "Pasta", fa: "پاستا" },
    note: {
      en: "Rolled and cut each morning, finished to order.",
      fa: "هر صبح ورزیده و بریده می‌شود، هنگام سفارش تکمیل می‌شود.",
    },
    image: "/elvar/cat-pasta.webp",
    itemIds: ["linguine", "tagliatelle", "ragu"],
  },
  {
    id: "burgers",
    name: { en: "Gourmet Burgers", fa: "برگرهای گورمه" },
    note: {
      en: "Butchered in house, seared hard, served rare to medium.",
      fa: "گوشت در خانه آماده می‌شود، روی حرارت بالا، سرو رِیر تا مدیوم.",
    },
    image: "/elvar/dish-burger.webp",
    itemIds: ["burger", "marrow-burger", "chicken-burger"],
  },
  {
    id: "seafood",
    name: { en: "Seafood", fa: "دریایی" },
    note: {
      en: "Landing daily, cooked simply, seasoned late.",
      fa: "هر روز تازه، ساده پخته، دیر چاشنی‌خورده.",
    },
    image: "/elvar/cat-seafood.webp",
    itemIds: ["salmon", "prawns", "sea-bass"],
  },
  {
    id: "desserts",
    name: { en: "Desserts", fa: "دسر" },
    note: {
      en: "Less sugar, more salt, finished at the pass.",
      fa: "شکر کمتر، نمک بیشتر، تکمیل در پاس.",
    },
    image: "/elvar/dish-dessert.webp",
    itemIds: ["dessert", "chocolate-tart", "pistachio"],
  },
  {
    id: "drinks",
    name: { en: "Drinks", fa: "نوشیدنی" },
    note: {
      en: "A short list of classics, stirred with intent.",
      fa: "فهرستی کوتاه از کلاسیک‌ها، با دقت هم زده می‌شود.",
    },
    image: "/elvar/cat-drinks.webp",
    itemIds: ["old-fashioned", "negroni", "spritz"],
  },
];

export const menuItemIndex = new Map(
  menuItems.map((item) => [item.id, item] as const),
);

export const signatureDishes = menuItems.filter((item) => item.signature);

export const chefSlides = [
  {
    itemId: "prawns",
    course: { en: "From the sea", fa: "از دریا" },
    note: {
      en: "Charred fast over tamarind wood, then dressed with saffron and lime while still warm.",
      fa: "سریع روی چوب تمرهندی زغالی می‌شود، سپس هنوز گرم با زعفران و لیمو آماده می‌شود.",
    },
  },
  {
    itemId: "pork",
    course: { en: "From the fire", fa: "از آتش" },
    note: {
      en: "Rested for eleven minutes, carved against the grain, finished with apple and mustard.",
      fa: "یازده دقیقه استراحت، برخلاف الیاف بریده، با سیب و خردل تکمیل می‌شود.",
    },
  },
  {
    itemId: "ribeye",
    course: { en: "From the grill", fa: "از گریل" },
    note: {
      en: "A quiet cut, aged in house and cooked close to the bone for a darker crust.",
      fa: "برشی آرام، در خانه عمر گرفته و نزدیک استخوان پخته تا پوستهٔ تیره‌تر بگیرد.",
    },
  },
  {
    itemId: "dessert",
    course: { en: "From the pastry", fa: "از قنادی" },
    note: {
      en: "Honey taken past caramel, salt added at the last second, served cold.",
      fa: "عسل تا مرز کاراملی شدن پیش می‌رود، نمک در ثانیهٔ آخر، سرد سرو می‌شود.",
    },
  },
] as const;
