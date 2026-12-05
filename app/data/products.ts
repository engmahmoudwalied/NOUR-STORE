export interface Product {
  id: string;
  name: string;
  nameEn: string;
  category: "men" | "women" | "outerwear" | "essentials";
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  colors: { name: string; hex: string }[];
  sizes: string[];
  description: string;
  material: string;
}

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=85";

export const EDITORIAL_BANNER =
  "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1600&q=85";

export const CATEGORIES = [
  { id: "all", label: "الكل" },
  { id: "women", label: "نسائي" },
  { id: "men", label: "رجالي" },
  { id: "outerwear", label: "معاطف وجواكت" },
  { id: "essentials", label: "كاجوال يومي" },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "coat-camel-01",
    name: "معطف صوف كلاسيكي",
    nameEn: "Classic Wool Overcoat",
    category: "outerwear",
    categoryLabel: "معاطف وجواكت",
    price: 3450,
    originalPrice: 4100,
    image:
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80",
    badge: "الأكثر مبيعاً",
    colors: [
      { name: "بيج رملي", hex: "#c8b094" },
      { name: "أسود فحمي", hex: "#1c1c1b" },
      { name: "بني داكن", hex: "#4a3728" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "معطف طويل بقصة إيطالية فاخرة مصنوع من الصوف الطبيعي المخلوط ليمنحك الدفء والأناقة في الإطلالات المسائية واليومية.",
    material: "80% صوف طبيعي، 20% كشمير",
  },
  {
    id: "jacket-leather-02",
    name: "جاكيت جلد ناعم",
    nameEn: "Atelier Leather Jacket",
    category: "outerwear",
    categoryLabel: "معاطف وجواكت",
    price: 4200,
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=80",
    badge: "إصدار محدود",
    colors: [
      { name: "أسود", hex: "#141413" },
      { name: "بني عتيق", hex: "#5c3a21" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "جاكيت جلد بتصميم عصري مع سحاب معدني متين وبطانة داخلية ناعمة، مثالي لإطلالة جريئة ومتميزة.",
    material: "100% جلد طبيعي معالج",
  },
  {
    id: "blazer-women-03",
    name: "بليزر أوفرسايز أنيق",
    nameEn: "Tailored Oversized Blazer",
    category: "women",
    categoryLabel: "نسائي",
    price: 2650,
    originalPrice: 3100,
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80",
    badge: "جديد",
    colors: [
      { name: "عاجي", hex: "#ede6dc" },
      { name: "رمادي", hex: "#7d7a74" },
      { name: "أسود", hex: "#181817" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "بليزر نسائي بقصة واسعة مريحة وأكتاف محددة بدقة، يجمع بين الطابع الرسمي والعصري في آنٍ واحد.",
    material: "كتان طبيعي مخلوط بالفيسكوز",
  },
  {
    id: "hoodie-men-04",
    name: "هودي قطن ثقيل",
    nameEn: "Heavyweight Boxy Hoodie",
    category: "essentials",
    categoryLabel: "كاجوال يومي",
    price: 1450,
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
    badge: "الأكثر مبيعاً",
    colors: [
      { name: "أوف وايت", hex: "#f0ede6" },
      { name: "فحمي", hex: "#2b2a29" },
      { name: "زيتوني", hex: "#4f5845" },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    description:
      "هودي بقصة عريضة مريحة من القطن العضوي الثقيل بوزن 450 جرام، ناعم من الداخل ومثالي للأجواء المعتدلة والباردة.",
    material: "100% قطن عضوي (450 GSM)",
  },
  {
    id: "trench-men-05",
    name: "جاكيت دينم كاجوال",
    nameEn: "Structured Denim Jacket",
    category: "men",
    categoryLabel: "رجالي",
    price: 2290,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80",
    colors: [
      { name: "أزرق نيلي", hex: "#2f435a" },
      { name: "أسود مغسول", hex: "#262626" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "جاكيت دينم ياباني متين بقصة كلاسيكية محدثة وتفاصيل خياطة دقيقة تمنحك مظهراً عملياً وأنيقاً.",
    material: "100% قطن دينم 14 أونصة",
  },
  {
    id: "tee-minimal-06",
    name: "تيشيرت بيسك فاخر",
    nameEn: "Essential Supima Tee",
    category: "essentials",
    categoryLabel: "كاجوال يومي",
    price: 780,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    badge: "جديد",
    colors: [
      { name: "أبيض ناصع", hex: "#ffffff" },
      { name: "أسود", hex: "#141413" },
      { name: "بيج", hex: "#d6cab8" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    description:
      "تيشيرت يومي أساسي بياقة دائرية محكمة وخامة قطن سوبما فائقة النعومة تحافظ على شكلها مع الغسيل المتكرر.",
    material: "100% قطن سوبما طويل التيلة",
  },
  {
    id: "dress-editorial-07",
    name: "فستان ميدي حريري",
    nameEn: "Silk Satin Midi Dress",
    category: "women",
    categoryLabel: "نسائي",
    price: 3150,
    originalPrice: 3600,
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=80",
    badge: "إصدار محدود",
    colors: [
      { name: "أسود", hex: "#141413" },
      { name: "شمبانيا", hex: "#dfd1be" },
    ],
    sizes: ["XS", "S", "M", "L"],
    description:
      "فستان ميدي انسيابي بلمعة هادئة وقصة تبرز الأناقة البسيطة، مناسب للمناسبات المسائية والسهرات الراقية.",
    material: "حرير ساتان طبيعي",
  },
  {
    id: "knit-men-08",
    name: "بلوفر صوف محبوك",
    nameEn: "Merino Knit Sweater",
    category: "men",
    categoryLabel: "رجالي",
    price: 1890,
    image:
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=80",
    colors: [
      { name: "كحلي", hex: "#1f2a3c" },
      { name: "رمادي فاتح", hex: "#b8b5ae" },
      { name: "كريمي", hex: "#ede7dc" },
    ],
    sizes: ["S", "M", "L", "XL"],
    description:
      "بلوفر خفيف الوزن محبوك من صوف الميرينو الناعم، يوفر تهوية ممتازة ودفئاً متوازناً طوال اليوم.",
    material: "100% صوف ميرينو أسترالي",
  },
];
