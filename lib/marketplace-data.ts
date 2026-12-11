import type { BiText } from "./i18n";

export type CategoryId =
  | "all"
  | "electrician"
  | "plumber"
  | "ac"
  | "cleaning"
  | "programmer"
  | "video"
  | "design"
  | "tutor";

export type DeliveryKind = "onsite" | "remote" | "hybrid";

export type CategoryMeta = {
  id: CategoryId;
  label: BiText;
  short: BiText;
  kind: "urgent" | "digital" | "all";
  suggestedPrice: number;
  accent: string;
  bgTint: string;
};

export type ServiceProviderListing = {
  id: string;
  providerName: string;
  providerNameUr: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  personaTag: BiText;
  category: Exclude<CategoryId, "all">;
  deliveryKind: DeliveryKind;
  urgentReady: boolean;
  online: boolean;
  cnicVerified: boolean;
  city: string;
  cityUr: string;
  area: BiText;
  etaOrSpeed: BiText;
  distanceKm?: number;
  title: BiText;
  summary: BiText;
  startingPrice: number;
  priceUnit: BiText;
  rating: number;
  reviewsCount: number;
  completedJobs: number;
  skills: BiText[];
  sampleReview: {
    author: string;
    text: BiText;
  };
};

export type OpenCustomerRequest = {
  id: string;
  customerName: string;
  customerInitials: string;
  customerBadge: BiText;
  category: Exclude<CategoryId, "all">;
  urgent: boolean;
  title: BiText;
  detail: BiText;
  location: BiText;
  city: string;
  budgetPkr: number;
  postedAgo: BiText;
  distanceKm?: number;
  paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa";
};

export type QuickUrgentPreset = {
  id: string;
  category: Exclude<CategoryId, "all">;
  urgent: boolean;
  label: BiText;
  promptTitle: BiText;
  suggestedPrice: number;
  etaHint: BiText;
};

export const categories: CategoryMeta[] = [
  {
    id: "all",
    label: { en: "All Services", ur: "تمام خدمات" },
    short: { en: "Everything", ur: "سب کچھ" },
    kind: "all",
    suggestedPrice: 1500,
    accent: "#16424a",
    bgTint: "#e3eff1",
  },
  {
    id: "electrician",
    label: { en: "Electrician", ur: "الیکٹریشن / بجلی" },
    short: { en: "Electrician", ur: "الیکٹریشن" },
    kind: "urgent",
    suggestedPrice: 1200,
    accent: "#d97706",
    bgTint: "#fef3c7",
  },
  {
    id: "plumber",
    label: { en: "Plumber", ur: "پلمبر / پانی" },
    short: { en: "Plumber", ur: "پلمبر" },
    kind: "urgent",
    suggestedPrice: 1100,
    accent: "#0369a1",
    bgTint: "#e0f2fe",
  },
  {
    id: "ac",
    label: { en: "AC & Appliances", ur: "اے سی اور مرمت" },
    short: { en: "AC Repair", ur: "اے سی مرمت" },
    kind: "urgent",
    suggestedPrice: 2200,
    accent: "#0f766e",
    bgTint: "#ccfbf1",
  },
  {
    id: "cleaning",
    label: { en: "Cleaning & Help", ur: "صفائی اور مددگار" },
    short: { en: "Cleaner", ur: "صفائی" },
    kind: "urgent",
    suggestedPrice: 1500,
    accent: "#15803d",
    bgTint: "#dcfce7",
  },
  {
    id: "programmer",
    label: { en: "Programmer", ur: "پروگرامر / کوڈنگ" },
    short: { en: "Programmer", ur: "پروگرامر" },
    kind: "digital",
    suggestedPrice: 4500,
    accent: "#16424a",
    bgTint: "#e3eff1",
  },
  {
    id: "video",
    label: { en: "Video Editor", ur: "ویڈیو ایڈیٹر" },
    short: { en: "Video Edit", ur: "ویڈیو ایڈٹ" },
    kind: "digital",
    suggestedPrice: 3000,
    accent: "#be123c",
    bgTint: "#ffe4e6",
  },
  {
    id: "design",
    label: { en: "Graphic Design", ur: "گرافک ڈیزائنر" },
    short: { en: "Designer", ur: "ڈیزائنر" },
    kind: "digital",
    suggestedPrice: 2500,
    accent: "#9a3412",
    bgTint: "#ffedd5",
  },
  {
    id: "tutor",
    label: { en: "Home & Online Tutor", ur: "ہوم و آن لائن ٹیوٹر" },
    short: { en: "Tutor", ur: "ٹیوٹر" },
    kind: "digital",
    suggestedPrice: 2000,
    accent: "#1d4ed8",
    bgTint: "#dbeafe",
  },
];

export const citiesList = [
  { id: "All", en: "All Cities & Remote", ur: "تمام شہر اور آن لائن" },
  { id: "Lahore", en: "Lahore", ur: "لاہور" },
  { id: "Karachi", en: "Karachi", ur: "کراچی" },
  { id: "Islamabad", en: "Islamabad", ur: "اسلام آباد" },
  { id: "Rawalpindi", en: "Rawalpindi", ur: "راولپنڈی" },
  { id: "Remote", en: "Remote / Online", ur: "آن لائن / ریموٹ" },
] as const;

export const quickUrgentPresets: QuickUrgentPreset[] = [
  {
    id: "preset-elec",
    category: "electrician",
    urgent: true,
    label: { en: "Urgent Electrician", ur: "فوری الیکٹریشن" },
    promptTitle: {
      en: "Main breaker / UPS wiring fault — need urgent checkup",
      ur: "مین بریکر یا یو پی ایس کی خرابی — فوری چیک اپ درکار ہے",
    },
    suggestedPrice: 1200,
    etaHint: { en: "Avg arrival 14 min", ur: "اوسط آمد 14 منٹ" },
  },
  {
    id: "preset-plumb",
    category: "plumber",
    urgent: true,
    label: { en: "Pipe Leak / Plumber", ur: "پائپ لیک / پلمبر" },
    promptTitle: {
      en: "Kitchen & washroom tap leak + water motor pressure fix",
      ur: "کچن کے نل کی لیکیج اور پانی کی موٹر کی مرمت",
    },
    suggestedPrice: 1100,
    etaHint: { en: "Avg arrival 18 min", ur: "اوسط آمد 18 منٹ" },
  },
  {
    id: "preset-clean",
    category: "cleaning",
    urgent: true,
    label: { en: "Home Deep Cleaning", ur: "گھر کی مکمل صفائی" },
    promptTitle: {
      en: "3-room lounge, kitchen & sofa deep cleaning today",
      ur: "آج 3 کمروں، کچن اور صوفوں کی مکمل صفائی",
    },
    suggestedPrice: 2200,
    etaHint: { en: "Same-day team", ur: "آج ہی دستیاب" },
  },
  {
    id: "preset-code",
    category: "programmer",
    urgent: false,
    label: { en: "Fix Website / App Bug", ur: "ویب سائٹ / ایپ بَگ فکس" },
    promptTitle: {
      en: "Fix Next.js / Shopify checkout bug & deploy tonight",
      ur: "ویب سائٹ یا شاپ فائی کا مسئلہ آج رات حل کریں",
    },
    suggestedPrice: 4500,
    etaHint: { en: "Replies in 4 min", ur: "4 منٹ میں جواب" },
  },
  {
    id: "preset-video",
    category: "video",
    urgent: false,
    label: { en: "Reels & Video Edit", ur: "ریلز اور ویڈیو ایڈیٹنگ" },
    promptTitle: {
      en: "Edit 3 punchy Instagram Reels / TikToks with captions",
      ur: "کیپشنز کے ساتھ 3 شاندار انسٹاگرام ریلز ایڈٹ کریں",
    },
    suggestedPrice: 3000,
    etaHint: { en: "24h delivery", ur: "24 گھنٹے میں مکمل" },
  },
];

export const initialListings: ServiceProviderListing[] = [
  {
    id: "srv-tariq",
    providerName: "Ustad Tariq Mahmood",
    providerNameUr: "استاد طارق محمود",
    initials: "TM",
    avatarBg: "#16424a",
    avatarText: "#c8f169",
    personaTag: { en: "Master Ustad · 15 yrs", ur: "سینئر استاد · 15 سال تجربہ" },
    category: "electrician",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Lahore",
    cityUr: "لاہور",
    area: { en: "Johar Town & Gulberg", ur: "جوہر ٹاؤن اور گلبرگ" },
    etaOrSpeed: { en: "Arrives in ~12 min", ur: "12 منٹ میں آمد" },
    distanceKm: 1.6,
    title: {
      en: "24/7 Emergency Electrician — Breaker, UPS, Solar & Wiring",
      ur: "ایمرجنسی الیکٹریشن — بریکر، یو پی ایس، سولر اور وائرنگ",
    },
    summary: {
      en: "Fast, honest fault diagnosis for homes & shops. Brings full digital multimeter & genuine spare breakers.",
      ur: "گھروں اور دکانوں کے بجلی کے مسائل کا فوری اور تسلی بخش حل۔ مکمل اوزار ہمراہ۔",
    },
    startingPrice: 1000,
    priceUnit: { en: "visit + inspection", ur: "وزٹ اور معائنہ" },
    rating: 4.96,
    reviewsCount: 318,
    completedJobs: 412,
    skills: [
      { en: "UPS & Inverter", ur: "یو پی ایس / انورٹر" },
      { en: "3-Phase DB Box", ur: "ڈی بی باکس" },
      { en: "Solar Check", ur: "سولر چیک اپ" },
    ],
    sampleReview: {
      author: "Mrs. Farida S.",
      text: {
        en: "Reached in 11 minutes at night when our main phase tripped. Very respectful to elders.",
        ur: "رات کو بجلی خراب ہونے پر صرف 11 منٹ میں پہنچ گئے۔ نہایت بااخلاق کاریگر۔",
      },
    },
  },
  {
    id: "srv-zoya",
    providerName: "Zoya Siddiqui",
    providerNameUr: "زویا صدیقی",
    initials: "ZS",
    avatarBg: "#112e28",
    avatarText: "#eef9cf",
    personaTag: { en: "FAST CS Grad · Full-Stack", ur: "فاسٹ یونیورسٹی · فل اسٹیک ڈیولپر" },
    category: "programmer",
    deliveryKind: "remote",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Remote",
    cityUr: "آن لائن",
    area: { en: "Islamabad / Remote Worldwide", ur: "اسلام آباد / آن لائن" },
    etaOrSpeed: { en: "Starts in 10 min", ur: "10 منٹ میں کام شروع" },
    title: {
      en: "Urgent React, Next.js, Python & Shopify Bug Fix or Feature",
      ur: "ری ایکٹ، نیکسٹ جے ایس، پائتھن اور شاپ فائی بَگ فکسنگ",
    },
    summary: {
      en: "Clean production code, payment gateway integration, API debugging, and fast deployment for founders & students.",
      ur: "ویب سائٹس، ایپس اور پیمنٹ سسٹمز کی فوری کوڈنگ، بَگ فکسنگ اور ڈپلائمنٹ۔",
    },
    startingPrice: 4000,
    priceUnit: { en: "per sprint / fix", ur: "فی ٹاسک" },
    rating: 4.98,
    reviewsCount: 146,
    completedJobs: 189,
    skills: [
      { en: "Next.js & TypeScript", ur: "نیکسٹ جے ایس" },
      { en: "Python / AI APIs", ur: "پائتھن اور اے آئی" },
      { en: "Shopify", ur: "شاپ فائی" },
    ],
    sampleReview: {
      author: "Daniyal K.",
      text: {
        en: "Fixed our live checkout bug in 45 minutes on screen-share. Lifesaver!",
        ur: "صرف 45 منٹ میں ہماری لائیو ویب سائٹ کا مسئلہ حل کر دیا۔ بہترین کام!",
      },
    },
  },
  {
    id: "srv-kamran",
    providerName: "Kamran Bashir",
    providerNameUr: "کامران بشیر",
    initials: "KB",
    avatarBg: "#0c4a6e",
    avatarText: "#e0f2fe",
    personaTag: { en: "Verified Plumber · 11 yrs", ur: "تصدیق شدہ پلمبر · 11 سال" },
    category: "plumber",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Karachi",
    cityUr: "کراچی",
    area: { en: "DHA, Clifton & PECHS", ur: "ڈی ایچ اے، کلفٹن اور پی ای سی ایچ ایس" },
    etaOrSpeed: { en: "Arrives in ~16 min", ur: "16 منٹ میں آمد" },
    distanceKm: 2.3,
    title: {
      en: "Instant Pipe Leak, Water Motor, Geyser & Sanitary Fitting",
      ur: "پائپ لیکیج، پانی کی موٹر، گیزر اور باتھ روم فٹنگ",
    },
    summary: {
      en: "Zero-mess leak sealing, tank motor pressure tuning, concealed pipe repair, and modern mixer installation.",
      ur: "پانی کی لیکیج، موٹر پریشر اور گیزر کی صفائی کے ساتھ فوری مرمت۔",
    },
    startingPrice: 950,
    priceUnit: { en: "visit + quick fix", ur: "وزٹ اور فوری مرمت" },
    rating: 4.91,
    reviewsCount: 244,
    completedJobs: 330,
    skills: [
      { en: "Leak Detection", ur: "لیکیج مرمت" },
      { en: "Water Pump", ur: "پانی کی موٹر" },
      { en: "Geyser Setup", ur: "گیزر سروس" },
    ],
    sampleReview: {
      author: "Hاجی عبدالرحمٰن",
      text: {
        en: "Very fair rate. Fixed our rooftop tank valve without replacing unnecessary parts.",
        ur: "بہت مناسب ریٹ اور ایمانداری سے ٹینکی کا والو ٹھیک کیا۔",
      },
    },
  },
  {
    id: "srv-ayan",
    providerName: "Ayan Raza",
    providerNameUr: "عیان رضا",
    initials: "AR",
    avatarBg: "#881337",
    avatarText: "#ffe4e6",
    personaTag: { en: "Gen-Z Creator · NCA Student", ur: "این سی اے اسٹوڈنٹ · کریئیٹر" },
    category: "video",
    deliveryKind: "remote",
    urgentReady: false,
    online: true,
    cnicVerified: true,
    city: "Lahore",
    cityUr: "لاہور",
    area: { en: "Lahore & Remote", ur: "لاہور اور آن لائن" },
    etaOrSpeed: { en: "Same-day 12h cut", ur: "12 گھنٹے میں ڈلیوری" },
    title: {
      en: "High-Retention Reels, TikTok, YouTube & Podcast Video Editing",
      ur: "وائرل ریلز، ٹک ٹاک، یوٹیوب اور پوڈکاسٹ ویڈیو ایڈیٹنگ",
    },
    summary: {
      en: "Bilingual Urdu/English kinetic captions, sound design, color grading, and scroll-stopping hooks.",
      ur: "اردو اور انگلش کیپشنز، ساؤنڈ ڈیزائن اور کلر گریڈنگ کے ساتھ جدید ویڈیو ایڈیٹنگ۔",
    },
    startingPrice: 2800,
    priceUnit: { en: "per edited video", ur: "فی ویڈیو" },
    rating: 4.95,
    reviewsCount: 179,
    completedJobs: 235,
    skills: [
      { en: "Premiere & After Effects", ur: "پریمیئر پرو" },
      { en: "Urdu/EN Captions", ur: "اردو/انگلش سب ٹائٹل" },
      { en: "Color Grade", ur: "کلر گریڈنگ" },
    ],
    sampleReview: {
      author: "Maha Clothing",
      text: {
        en: "Our Lawn campaign Reel crossed 420k views! Super snappy pacing.",
        ur: "ہماری برانڈ ریل پر چار لاکھ سے زیادہ ویوز آئے، کمال ایڈیٹنگ!",
      },
    },
  },
  {
    id: "srv-shazia",
    providerName: "Shazia Bibi & Team",
    providerNameUr: "شازیہ بی بی اور ٹیم",
    initials: "SB",
    avatarBg: "#14532d",
    avatarText: "#dcfce7",
    personaTag: { en: "Family-Trusted Crew", ur: "فیملی کے لیے قابلِ اعتماد ٹیم" },
    category: "cleaning",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Islamabad",
    cityUr: "اسلام آباد",
    area: { en: "F-6, F-7, F-10, G-11 & Bahria", ur: "ایف-7، ایف-10، جی-11 اور بحریہ" },
    etaOrSpeed: { en: "Arrives in ~25 min", ur: "25 منٹ میں آمد" },
    distanceKm: 3.1,
    title: {
      en: "Verified Female Home Cleaning, Kitchen Reset & Elder Care Help",
      ur: "تصدیق شدہ خواتین عملہ برائے گھر کی صفائی اور بزرگوں کی مدد",
    },
    summary: {
      en: "Police & CNIC verified staff for daily/deep home cleaning, post-guest kitchen cleanup, and gentle household support.",
      ur: "مکمل تصدیق شدہ خواتین اسٹاف برائے گھر، کچن اور صوفہ صفائی۔ فیملیز کے لیے محفوظ۔",
    },
    startingPrice: 1600,
    priceUnit: { en: "3-hour session", ur: "3 گھنٹے سیشن" },
    rating: 4.97,
    reviewsCount: 289,
    completedJobs: 390,
    skills: [
      { en: "Female Staff", ur: "خواتین اسٹاف" },
      { en: "Deep Kitchen Clean", ur: "کچن ڈیپ کلین" },
      { en: "Sofa Shampoo", ur: "صوفہ واش" },
    ],
    sampleReview: {
      author: "Dr. Samina T.",
      text: {
        en: "Spotless cleaning and my elderly parents felt completely comfortable with Shazia.",
        ur: "بہترین صفائی اور میرے والدین ان کے کام سے بے حد مطمئن ہوئے۔",
      },
    },
  },
  {
    id: "srv-naveed",
    providerName: "Naveed Iqbal",
    providerNameUr: "نوید اقبال",
    initials: "NI",
    avatarBg: "#134e4a",
    avatarText: "#ccfbf1",
    personaTag: { en: "Inverter AC Specialist", ur: "انورٹر اے سی ماہر" },
    category: "ac",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Lahore",
    cityUr: "لاہور",
    area: { en: "DHA Phase 1–8 & Cantt", ur: "ڈی ایچ اے فیز 1 تا 8 اور کینٹ" },
    etaOrSpeed: { en: "Arrives in ~20 min", ur: "20 منٹ میں آمد" },
    distanceKm: 2.8,
    title: {
      en: "DC Inverter AC Jet Service, Gas Refill, PCB & Fridge Repair",
      ur: "انورٹر اے سی جیٹ سروس، گیس ری فل اور فریج مرمت",
    },
    summary: {
      en: "Jacket pressure wash with zero wall stains, R410a/R32 gas charging, cooling coil repair, and 15-day warranty.",
      ur: "دیوار خراب کیے بغیر جیٹ واش، اوریجنل گیس ری فلنگ اور 15 دن کی گارنٹی۔",
    },
    startingPrice: 1800,
    priceUnit: { en: "per AC unit", ur: "فی اے سی یونٹ" },
    rating: 4.93,
    reviewsCount: 205,
    completedJobs: 298,
    skills: [
      { en: "Jet Bag Wash", ur: "جیٹ واش" },
      { en: "R410A Gas", ur: "گیس ری فل" },
      { en: "15-Day Warranty", ur: "15 دن وارنٹی" },
    ],
    sampleReview: {
      author: "Usman Ghani",
      text: {
        en: "Cooling feels brand new and they cleaned every drop before leaving.",
        ur: "اے سی بالکل نئے جیسی کولنگ کر رہا ہے اور صفائی کا خاص خیال رکھا۔",
      },
    },
  },
  {
    id: "srv-hira",
    providerName: "Hira Mansoor",
    providerNameUr: "حرا منصور",
    initials: "HM",
    avatarBg: "#7c2d12",
    avatarText: "#ffedd5",
    personaTag: { en: "Brand & UI Designer", ur: "برانڈ اور یو آئی ڈیزائنر" },
    category: "design",
    deliveryKind: "remote",
    urgentReady: false,
    online: true,
    cnicVerified: true,
    city: "Karachi",
    cityUr: "کراچی",
    area: { en: "Karachi & Remote", ur: "کراچی اور آن لائن" },
    etaOrSpeed: { en: "First draft in 6h", ur: "6 گھنٹے میں پہلا ڈرافٹ" },
    title: {
      en: "Brand Identity, Packaging, Urdu/English Social Kits & Figma UI",
      ur: "لوگو ڈیزائن، پیکجنگ، اردو/انگلش پوسٹرز اور فگما یو آئی",
    },
    summary: {
      en: "Tasteful, non-generic brand visuals for restaurants, D2C startups, student societies, and creators.",
      ur: "ریسٹورنٹس، اسٹارٹ اپس اور برانڈز کے لیے منفرد اور دیدہ زیب ڈیزائننگ۔",
    },
    startingPrice: 2500,
    priceUnit: { en: "per design pack", ur: "فی ڈیزائن پیکج" },
    rating: 4.94,
    reviewsCount: 132,
    completedJobs: 171,
    skills: [
      { en: "Figma & Illustrator", ur: "فگما اور السٹریٹر" },
      { en: "Urdu Calligraphy", ur: "اردو ٹائپوگرافی" },
      { en: "Packaging", ur: "پیکجنگ ڈیزائن" },
    ],
    sampleReview: {
      author: "Chai Khana PK",
      text: {
        en: "Designed our entire takeaway cup & menu system in 24 hours. Gorgeous work.",
        ur: "صرف ایک دن میں ہمارا مینو اور پیکجنگ ڈیزائن تیار کیا۔ لاجواب!",
      },
    },
  },
  {
    id: "srv-bilal",
    providerName: "Prof. Bilal Haider",
    providerNameUr: "پروفیسر بلال حیدر",
    initials: "BH",
    avatarBg: "#1e3a8a",
    avatarText: "#dbeafe",
    personaTag: { en: "LUMS Scholar · STEM Tutor", ur: "لمز اسکالر · تجربہ کار ٹیوٹر" },
    category: "tutor",
    deliveryKind: "hybrid",
    urgentReady: false,
    online: true,
    cnicVerified: true,
    city: "Rawalpindi",
    cityUr: "راولپنڈی",
    area: { en: "Bahria, Saddar & Zoom Online", ur: "بحریہ، صدر اور آن لائن زوم" },
    etaOrSpeed: { en: "Trial slot today", ur: "آج ٹرائل کلاس دستیاب" },
    title: {
      en: "1-on-1 O/A Level Maths, Physics, CS & Exam Crash Prep",
      ur: "او/اے لیول میتھس، فزکس، کمپیوٹر اور امتحانی تیاری",
    },
    summary: {
      en: "Patient bilingual explanations for school & university students, plus adult basic computer/phone literacy.",
      ur: "طلبہ کے لیے آسان فہم تدریس، اور بزرگوں کے لیے موبائل/کمپیوٹر سیکھنے کی سہولت۔",
    },
    startingPrice: 1800,
    priceUnit: { en: "per 90-min session", ur: "فی 90 منٹ کلاس" },
    rating: 4.99,
    reviewsCount: 164,
    completedJobs: 240,
    skills: [
      { en: "O/A Levels & Matric", ur: "او/اے لیول اور میٹرک" },
      { en: "Coding Basics", ur: "کوڈنگ کی بنیاد" },
      { en: "Home or Zoom", ur: "گھر یا آن لائن" },
    ],
    sampleReview: {
      author: "Amna's Mother",
      text: {
        en: "My daughter jumped from a C to an A in Physics within 6 weeks!",
        ur: "میری بیٹی نے صرف 6 ہفتوں میں فزکس میں شاندار گریڈ حاصل کیا۔",
      },
    },
  },
];

export const initialOpenRequests: OpenCustomerRequest[] = [
  {
    id: "req-101",
    customerName: "Salman Qureshi",
    customerInitials: "SQ",
    customerBadge: { en: "Homeowner · Verified", ur: "تصدیق شدہ صارف" },
    category: "electrician",
    urgent: true,
    title: {
      en: "AC breaker sparking + change 2 wall sockets",
      ur: "اے سی کا بریکر اسپارک کر رہا ہے + 2 ساکٹ تبدیل کرنے ہیں",
    },
    detail: {
      en: "Ground floor lounge, spare 32A Schneider breaker needed. Immediate visit preferred.",
      ur: "گراؤنڈ فلور لاؤنج میں فوری چیک اپ، نیا 32 ایمپیئر بریکر بھی لگانا ہے۔",
    },
    location: { en: "Block H-3, Johar Town, Lahore", ur: "بلاک H-3، جوہر ٹاؤن، لاہور" },
    city: "Lahore",
    budgetPkr: 1400,
    postedAgo: { en: "Just now · 2m ago", ur: "ابھی · 2 منٹ پہلے" },
    distanceKm: 1.8,
    paymentMethod: "Raast",
  },
  {
    id: "req-102",
    customerName: "hamza.builds (Student)",
    customerInitials: "HB",
    customerBadge: { en: "GIKI Student", ur: "یونیورسٹی طالب علم" },
    category: "video",
    urgent: true,
    title: {
      en: "Edit a 60-sec startup demo Reel tonight with Urdu subtitles",
      ur: "آج رات 60 سیکنڈ کی اسٹارٹ اپ ڈیمو ریل اردو سب ٹائٹلز کے ساتھ",
    },
    detail: {
      en: "Raw clips (4 files) ready on Drive. Need clean zoom cuts & upbeat background track.",
      ur: "خام کلپس تیار ہیں، صاف کٹس اور بہترین اردو کیپشنز درکار ہیں۔",
    },
    location: { en: "Remote · Instant transfer", ur: "آن لائن · فوری ادائیگی" },
    city: "Remote",
    budgetPkr: 3200,
    postedAgo: { en: "5m ago", ur: "5 منٹ پہلے" },
    paymentMethod: "JazzCash",
  },
  {
    id: "req-103",
    customerName: "Uncle Rasheed Ahmed",
    customerInitials: "RA",
    customerBadge: { en: "Senior Citizen · Easy View", ur: "سینئر شہری" },
    category: "plumber",
    urgent: true,
    title: {
      en: "Kitchen sink drain blocked & mixer tap dripping",
      ur: "کچن کے سنک کی نالی بند ہے اور نل سے پانی ٹپک رہا ہے",
    },
    detail: {
      en: "Please call at gate bell on arrival. Cash ready on completion.",
      ur: "پہنچ کر گیٹ کی گھنٹی بجائیں۔ کام مکمل ہوتے ہی نقد ادائیگی۔",
    },
    location: { en: "Sector F-10/3, Islamabad", ur: "سیکٹر ایف-10/3، اسلام آباد" },
    city: "Islamabad",
    budgetPkr: 1300,
    postedAgo: { en: "8m ago", ur: "8 منٹ پہلے" },
    distanceKm: 2.4,
    paymentMethod: "Cash",
  },
  {
    id: "req-104",
    customerName: "Komal Boutique",
    customerInitials: "KB",
    customerBadge: { en: "Small Business", ur: "چھوٹا کاروبار" },
    category: "programmer",
    urgent: false,
    title: {
      en: "Connect WhatsApp Order Button + Raast QR on Shopify store",
      ur: "شاپ فائی اسٹور پر واٹس ایپ آرڈر بٹن اور راست کیو آر لگائیں",
    },
    detail: {
      en: "Theme is Dawn. Need mobile sticky button & Urdu COD confirmation text.",
      ur: "موبائل پر خوبصورت واٹس ایپ بٹن اور اردو آرڈر میسج سیٹ اپ۔",
    },
    location: { en: "Karachi / Remote", ur: "کراچی / آن لائن" },
    city: "Remote",
    budgetPkr: 5000,
    postedAgo: { en: "14m ago", ur: "14 منٹ پہلے" },
    paymentMethod: "EasyPaisa",
  },
];

export function formatPkrAmount(amount: number, lang: "en" | "ur" = "en"): string {
  const formatted = Math.round(amount).toLocaleString("en-PK");
  return lang === "ur" ? `روپے ${formatted}` : `PKR ${formatted}`;
}
