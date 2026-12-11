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

export type SortOption = "top-rated" | "most-reviewed" | "lowest-price" | "fastest";

export type CategoryMeta = {
  id: CategoryId;
  label: BiText;
  short: BiText;
  kind: "urgent" | "digital" | "all";
  suggestedPrice: number;
  accent: string;
  bgTint: string;
  emoji: string;
};

export type CustomerReview = {
  id: string;
  author: string;
  roleTag: BiText;
  stars: number;
  dateLabel: BiText;
  comment: BiText;
};

export type ServiceProviderListing = {
  id: string;
  isMine?: boolean;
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
  etaMinutes: number;
  title: BiText;
  summary: BiText;
  startingPrice: number;
  priceUnit: BiText;
  rating: number;
  reviewsCount: number;
  fiveStarPct: number;
  completedJobs: number;
  skills: BiText[];
  reviews: CustomerReview[];
};

export const categories: CategoryMeta[] = [
  {
    id: "all",
    label: { en: "All Services", ur: "تمام خدمات" },
    short: { en: "All", ur: "سب کچھ" },
    kind: "all",
    suggestedPrice: 1500,
    accent: "#16424a",
    bgTint: "#e3f3f5",
    emoji: "✨",
  },
  {
    id: "electrician",
    label: { en: "Electrician", ur: "الیکٹریشن" },
    short: { en: "Electrician", ur: "الیکٹریشن" },
    kind: "urgent",
    suggestedPrice: 1000,
    accent: "#c25e00",
    bgTint: "#fff2cc",
    emoji: "⚡",
  },
  {
    id: "plumber",
    label: { en: "Plumber", ur: "پلمبر" },
    short: { en: "Plumber", ur: "پلمبر" },
    kind: "urgent",
    suggestedPrice: 950,
    accent: "#0369a1",
    bgTint: "#e3f2ff",
    emoji: "🔧",
  },
  {
    id: "cleaning",
    label: { en: "Home Cleaner", ur: "گھر کی صفائی" },
    short: { en: "Cleaner", ur: "صفائی" },
    kind: "urgent",
    suggestedPrice: 1500,
    accent: "#0d8558",
    bgTint: "#dff8ee",
    emoji: "🫧",
  },
  {
    id: "ac",
    label: { en: "AC & Appliances", ur: "اے سی مرمت" },
    short: { en: "AC Repair", ur: "اے سی" },
    kind: "urgent",
    suggestedPrice: 1800,
    accent: "#0f766e",
    bgTint: "#d7f5f2",
    emoji: "❄️",
  },
  {
    id: "programmer",
    label: { en: "Programmer", ur: "پروگرامر" },
    short: { en: "Programmer", ur: "پروگرامر" },
    kind: "digital",
    suggestedPrice: 4000,
    accent: "#4c1d95",
    bgTint: "#efeafe",
    emoji: "💻",
  },
  {
    id: "video",
    label: { en: "Video Editor", ur: "ویڈیو ایڈیٹر" },
    short: { en: "Video Editor", ur: "ویڈیو ایڈیٹر" },
    kind: "digital",
    suggestedPrice: 2800,
    accent: "#be185d",
    bgTint: "#fde8f3",
    emoji: "🎬",
  },
  {
    id: "design",
    label: { en: "Graphic Design", ur: "گرافک ڈیزائن" },
    short: { en: "Designer", ur: "ڈیزائنر" },
    kind: "digital",
    suggestedPrice: 2500,
    accent: "#c2410c",
    bgTint: "#ffede8",
    emoji: "🎨",
  },
  {
    id: "tutor",
    label: { en: "Tutor & Mentor", ur: "ٹیوٹر" },
    short: { en: "Tutor", ur: "ٹیوٹر" },
    kind: "digital",
    suggestedPrice: 1800,
    accent: "#1d4ed8",
    bgTint: "#e6eeff",
    emoji: "📚",
  },
];

export const citiesList = [
  { id: "All", en: "All Cities & Online", ur: "تمام شہر اور آن لائن" },
  { id: "Lahore", en: "Lahore", ur: "لاہور" },
  { id: "Karachi", en: "Karachi", ur: "کراچی" },
  { id: "Islamabad", en: "Islamabad", ur: "اسلام آباد" },
  { id: "Rawalpindi", en: "Rawalpindi", ur: "راولپنڈی" },
  { id: "Remote", en: "Online / Remote", ur: "آن لائن / ریموٹ" },
] as const;

export const popularSearches: {
  label: BiText;
  query: string;
  category: CategoryId;
  bg: string;
  color: string;
}[] = [
  {
    label: { en: "⚡ Urgent Electrician", ur: "⚡ فوری الیکٹریشن" },
    query: "",
    category: "electrician",
    bg: "#fff2cc",
    color: "#9a4a00",
  },
  {
    label: { en: "🔧 Plumber Near Me", ur: "🔧 قریبی پلمبر" },
    query: "",
    category: "plumber",
    bg: "#e3f2ff",
    color: "#035388",
  },
  {
    label: { en: "🫧 Home Cleaning", ur: "🫧 گھر کی صفائی" },
    query: "",
    category: "cleaning",
    bg: "#dff8ee",
    color: "#0b6b46",
  },
  {
    label: { en: "💻 Programmer / Web Fix", ur: "💻 پروگرامر / ویب سائٹ" },
    query: "",
    category: "programmer",
    bg: "#efeafe",
    color: "#4c1d95",
  },
  {
    label: { en: "🎬 Video & Reels Editor", ur: "🎬 ویڈیو ایڈیٹر" },
    query: "",
    category: "video",
    bg: "#fde8f3",
    color: "#9d174d",
  },
  {
    label: { en: "❄️ AC Service", ur: "❄️ اے سی سروس" },
    query: "",
    category: "ac",
    bg: "#d7f5f2",
    color: "#0f625c",
  },
];

export const initialListings: ServiceProviderListing[] = [
  {
    id: "srv-zoya",
    providerName: "Zoya Siddiqui",
    providerNameUr: "زویا صدیقی",
    initials: "ZS",
    avatarBg: "#efeafe",
    avatarText: "#4c1d95",
    personaTag: { en: "Top Rated · Full-Stack Dev", ur: "ٹاپ ریٹڈ · فل اسٹیک ڈیولپر" },
    category: "programmer",
    deliveryKind: "remote",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Remote",
    cityUr: "آن لائن",
    area: { en: "Islamabad & Online", ur: "اسلام آباد اور آن لائن" },
    etaOrSpeed: { en: "Replies in 5 mins", ur: "5 منٹ میں جواب" },
    etaMinutes: 5,
    title: {
      en: "React, Next.js, Python & Shopify Website Build or Urgent Bug Fix",
      ur: "ویب سائٹ، نیکسٹ جے ایس، پائتھن اور شاپ فائی بَگ فکسنگ",
    },
    summary: {
      en: "Clean, reliable code for startups, students, and online stores — payment setup, UI polish, and fast bug fixes.",
      ur: "آن لائن اسٹورز، طلبہ اور کاروبار کے لیے تیز رفتار اور معیاری ویب ڈیولپمنٹ۔",
    },
    startingPrice: 4000,
    priceUnit: { en: "starting price", ur: "ابتدائی ریٹ" },
    rating: 4.99,
    reviewsCount: 184,
    fiveStarPct: 99,
    completedJobs: 215,
    skills: [
      { en: "Next.js & React", ur: "نیکسٹ جے ایس" },
      { en: "Python & AI", ur: "پائتھن" },
      { en: "Shopify Fix", ur: "شاپ فائی" },
    ],
    reviews: [
      {
        id: "rz1",
        author: "Daniyal K.",
        roleTag: { en: "Store Founder", ur: "کاروباری صارف" },
        stars: 5,
        dateLabel: { en: "2 days ago", ur: "2 دن پہلے" },
        comment: {
          en: "Fixed our live checkout bug in 40 minutes and explained everything clearly!",
          ur: "صرف 40 منٹ میں ہماری ویب سائٹ کا مسئلہ حل کر دیا۔ بہترین اخلاق اور مہارت!",
        },
      },
      {
        id: "rz2",
        author: "Mahnoor A.",
        roleTag: { en: "University Student", ur: "یونیورسٹی طالبہ" },
        stars: 5,
        dateLabel: { en: "1 week ago", ur: "1 ہفتہ پہلے" },
        comment: {
          en: "Helped me deploy my final-year web project smoothly. 10/10!",
          ur: "میرا فائنل ایئر پروجیکٹ بہت شاندار طریقے سے لائیو کروایا۔",
        },
      },
    ],
  },
  {
    id: "srv-tariq",
    providerName: "Ustad Tariq Mahmood",
    providerNameUr: "استاد طارق محمود",
    initials: "TM",
    avatarBg: "#fff2cc",
    avatarText: "#9a4a00",
    personaTag: { en: "Master Electrician · 15 yrs", ur: "سینئر استاد · 15 سال تجربہ" },
    category: "electrician",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Lahore",
    cityUr: "لاہور",
    area: { en: "Johar Town, Gulberg & Model Town", ur: "جوہر ٹاؤن، گلبرگ اور ماڈل ٹاؤن" },
    etaOrSpeed: { en: "Arrives in ~12 mins", ur: "12 منٹ میں آمد" },
    etaMinutes: 12,
    title: {
      en: "Urgent Electrician — Breaker, UPS, Solar Inverter & Home Wiring",
      ur: "فوری الیکٹریشن — بریکر، یو پی ایس، سولر اور مکمل وائرنگ",
    },
    summary: {
      en: "Safe, neat electrical diagnosis for homes and shops. Carries digital tester and genuine replacement breakers.",
      ur: "گھروں اور دکانوں کے بجلی کے مسائل کا فوری اور محفوظ حل۔ مکمل اوزار ہمراہ۔",
    },
    startingPrice: 1000,
    priceUnit: { en: "visit + checkup", ur: "وزٹ اور چیک اپ" },
    rating: 4.98,
    reviewsCount: 342,
    fiveStarPct: 98,
    completedJobs: 430,
    skills: [
      { en: "UPS & Solar", ur: "یو پی ایس / سولر" },
      { en: "DB Breaker Box", ur: "مین بریکر باکس" },
      { en: "Switchboards", ur: "سوئچ بورڈ مرمت" },
    ],
    reviews: [
      {
        id: "rt1",
        author: "Mrs. Farida S.",
        roleTag: { en: "Senior Homeowner", ur: "سینئر شہری" },
        stars: 5,
        dateLabel: { en: "Yesterday", ur: "کل" },
        comment: {
          en: "Arrived in 11 minutes when our main phase tripped. Very polite and honest pricing.",
          ur: "بجلی خراب ہونے پر صرف 11 منٹ میں پہنچ گئے۔ نہایت بااخلاق اور ایماندار کاریگر۔",
        },
      },
      {
        id: "rt2",
        author: "Hassan R.",
        roleTag: { en: "Café Manager", ur: "کیفے منیجر" },
        stars: 5,
        dateLabel: { en: "4 days ago", ur: "4 دن پہلے" },
        comment: {
          en: "Balanced our 3-phase load cleanly. Zero flickering since then.",
          ur: "تھری فیز وائرنگ کا مسئلہ مستقل طور پر حل کر دیا۔",
        },
      },
    ],
  },
  {
    id: "srv-shazia",
    providerName: "Shazia Bibi & Team",
    providerNameUr: "شازیہ بی بی اور ٹیم",
    initials: "SB",
    avatarBg: "#dff8ee",
    avatarText: "#0b6b46",
    personaTag: { en: "Family-Trusted Female Crew", ur: "فیملی کے لیے قابلِ اعتماد خواتین ٹیم" },
    category: "cleaning",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Islamabad",
    cityUr: "اسلام آباد",
    area: { en: "F-6, F-7, F-10, G-11 & Bahria", ur: "ایف-7، ایف-10، جی-11 اور بحریہ" },
    etaOrSpeed: { en: "Arrives in ~22 mins", ur: "22 منٹ میں آمد" },
    etaMinutes: 22,
    title: {
      en: "Sparkling Home Deep Clean, Kitchen Reset, Sofa Wash & Family Help",
      ur: "گھر، کچن اور صوفوں کی چمکتی دمکتی صفائی — تصدیق شدہ خواتین اسٹاف",
    },
    summary: {
      en: "CNIC-verified female cleaning staff trusted by families and elderly parents for gentle, spotless housework.",
      ur: "فیملیز اور بزرگ والدین کے لیے مکمل تصدیق شدہ، نفیس اور محنتی خواتین عملہ۔",
    },
    startingPrice: 1500,
    priceUnit: { en: "3-hour session", ur: "3 گھنٹے سیشن" },
    rating: 4.97,
    reviewsCount: 295,
    fiveStarPct: 98,
    completedJobs: 398,
    skills: [
      { en: "Female Staff", ur: "خواتین اسٹاف" },
      { en: "Kitchen & Lounge", ur: "کچن اور لاؤنج" },
      { en: "Sofa Shampoo", ur: "صوفہ واش" },
    ],
    reviews: [
      {
        id: "rs1",
        author: "Dr. Samina T.",
        roleTag: { en: "Working Mother", ur: "فیملی ممبر" },
        stars: 5,
        dateLabel: { en: "3 days ago", ur: "3 دن پہلے" },
        comment: {
          en: "Our lounge and kitchen looked brand new, and my elderly mother felt so comfortable!",
          ur: "گھر شیشے کی طرح صاف کر دیا اور میری والدہ ان کے کام سے بے حد خوش ہوئیں۔",
        },
      },
      {
        id: "rs2",
        author: "Zainab M.",
        roleTag: { en: "Apartment Resident", ur: "رہائشی صارف" },
        stars: 5,
        dateLabel: { en: "1 week ago", ur: "1 ہفتہ پہلے" },
        comment: {
          en: "Punctual, cheerful, and super thorough with every corner.",
          ur: "وقت کی پابند اور ہر کونے کی بہترین صفائی۔",
        },
      },
    ],
  },
  {
    id: "srv-ayan",
    providerName: "Ayan Raza",
    providerNameUr: "عیان رضا",
    initials: "AR",
    avatarBg: "#fde8f3",
    avatarText: "#9d174d",
    personaTag: { en: "Gen-Z Video Creator · NCA", ur: "این سی اے اسٹوڈنٹ · ویڈیو ایڈیٹر" },
    category: "video",
    deliveryKind: "remote",
    urgentReady: false,
    online: true,
    cnicVerified: true,
    city: "Lahore",
    cityUr: "لاہور",
    area: { en: "Lahore & Online Nationwide", ur: "لاہور اور پورے پاکستان میں آن لائن" },
    etaOrSpeed: { en: "Same-day 12h cut", ur: "12 گھنٹے میں ڈلیوری" },
    etaMinutes: 30,
    title: {
      en: "Scroll-Stopping Reels, TikTok, YouTube Vlog & Podcast Editing",
      ur: "وائرل انسٹاگرام ریلز، ٹک ٹاک اور یوٹیوب ویڈیو ایڈیٹنگ",
    },
    summary: {
      en: "Crisp Urdu & English animated captions, punchy sound effects, color grading, and viral pacing.",
      ur: "اردو اور انگلش اینیمیٹڈ کیپشنز، ساؤنڈ ڈیزائن اور کلر گریڈنگ کے ساتھ شاندار ایڈیٹنگ۔",
    },
    startingPrice: 2800,
    priceUnit: { en: "per video", ur: "فی ویڈیو" },
    rating: 4.96,
    reviewsCount: 192,
    fiveStarPct: 97,
    completedJobs: 248,
    skills: [
      { en: "Premiere & AE", ur: "پریمیئر پرو" },
      { en: "Urdu/EN Subtitles", ur: "اردو/انگلش کیپشنز" },
      { en: "Color Grading", ur: "کلر گریڈنگ" },
    ],
    reviews: [
      {
        id: "ra1",
        author: "Maha Studio",
        roleTag: { en: "Clothing Brand", ur: "کپڑوں کا برانڈ" },
        stars: 5,
        dateLabel: { en: "2 days ago", ur: "2 دن پہلے" },
        comment: {
          en: "Our Reel hit 420K organic views! Ayan nailed the beat cuts and Urdu captions.",
          ur: "ہماری ریل نے چار لاکھ ویوز حاصل کیے! کمال کی ایڈیٹنگ اور اردو کیپشنز۔",
        },
      },
      {
        id: "ra2",
        author: "Saad Vlogs",
        roleTag: { en: "YouTuber", ur: "یوٹیوبر" },
        stars: 5,
        dateLabel: { en: "5 days ago", ur: "5 دن پہلے" },
        comment: {
          en: "Delivered ahead of schedule with zero revisions needed.",
          ur: "وقت سے پہلے اور بالکل پرفیکٹ ویڈیو تیار کر کے دی۔",
        },
      },
    ],
  },
  {
    id: "srv-kamran",
    providerName: "Kamran Bashir",
    providerNameUr: "کامران بشیر",
    initials: "KB",
    avatarBg: "#e3f2ff",
    avatarText: "#035388",
    personaTag: { en: "Senior Plumber · 11 yrs", ur: "ماہر پلمبر · 11 سال تجربہ" },
    category: "plumber",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Karachi",
    cityUr: "کراچی",
    area: { en: "DHA, Clifton, PECHS & Gulshan", ur: "ڈی ایچ اے، کلفٹن، پی ای سی ایچ ایس اور گلشن" },
    etaOrSpeed: { en: "Arrives in ~15 mins", ur: "15 منٹ میں آمد" },
    etaMinutes: 15,
    title: {
      en: "Urgent Pipe Leak, Water Motor, Geyser & Bathroom Mixer Repair",
      ur: "پائپ لیکیج، پانی کی موٹر، گیزر اور باتھ روم فٹنگ کی فوری مرمت",
    },
    summary: {
      en: "Clean leak sealing without breaking tiles unnecessarily, water pump pressure fix, and sanitary installation.",
      ur: "بغیر توڑ پھوڑ کے پائپ لیکیج کا حل، پانی کی موٹر اور گیزر کی تسلی بخش مرمت۔",
    },
    startingPrice: 950,
    priceUnit: { en: "visit + quick fix", ur: "وزٹ اور مرمت" },
    rating: 4.94,
    reviewsCount: 256,
    fiveStarPct: 95,
    completedJobs: 340,
    skills: [
      { en: "Pipe & Tap Leak", ur: "پائپ اور نل لیکیج" },
      { en: "Water Motor", ur: "پانی کی موٹر" },
      { en: "Geyser Service", ur: "گیزر مرمت" },
    ],
    reviews: [
      {
        id: "rk1",
        author: "Haji Abdul Rehman",
        roleTag: { en: "Senior Citizen", ur: "سینئر شہری" },
        stars: 5,
        dateLabel: { en: "3 days ago", ur: "3 دن پہلے" },
        comment: {
          en: "Honest craftsman. Repaired our rooftop tank valve quickly without wasting parts.",
          ur: "بہت ایماندار کاریگر، مناسب خرچے میں ٹینکی کا والو بالکل ٹھیک کر دیا۔",
        },
      },
      {
        id: "rk2",
        author: "Nadia F.",
        roleTag: { en: "Homeowner", ur: "گھریلو صارف" },
        stars: 5,
        dateLabel: { en: "1 week ago", ur: "1 ہفتہ پہلے" },
        comment: {
          en: "Fixed a burst kitchen sink pipe in 20 minutes and left the floor clean.",
          ur: "صرف 20 منٹ میں کچن کے سنک کی لیکیج ختم کر دی۔",
        },
      },
    ],
  },
  {
    id: "srv-naveed",
    providerName: "Naveed Iqbal",
    providerNameUr: "نوید اقبال",
    initials: "NI",
    avatarBg: "#d7f5f2",
    avatarText: "#0f625c",
    personaTag: { en: "Inverter AC Specialist", ur: "انورٹر اے سی اسپیشلسٹ" },
    category: "ac",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Lahore",
    cityUr: "لاہور",
    area: { en: "DHA Phase 1–8, Cantt & Bahria", ur: "ڈی ایچ اے، کینٹ اور بحریہ ٹاؤن" },
    etaOrSpeed: { en: "Arrives in ~20 mins", ur: "20 منٹ میں آمد" },
    etaMinutes: 20,
    title: {
      en: "Inverter AC Jet Bag Wash, Gas Refill, PCB & Refrigerator Repair",
      ur: "انورٹر اے سی جیٹ واش، گیس ری فلنگ اور فریج مرمت",
    },
    summary: {
      en: "Zero-mess waterproof jacket wash, genuine R410A/R32 gas charging, and 15-day cooling warranty.",
      ur: "دیوار خراب کیے بغیر جیٹ سروس، اصلی گیس ری فلنگ اور 15 دن کی کولنگ وارنٹی۔",
    },
    startingPrice: 1800,
    priceUnit: { en: "per AC unit", ur: "فی اے سی یونٹ" },
    rating: 4.95,
    reviewsCount: 214,
    fiveStarPct: 96,
    completedJobs: 310,
    skills: [
      { en: "Jet Bag Wash", ur: "جیٹ واش" },
      { en: "R410A Gas", ur: "گیس ری فل" },
      { en: "15-Day Warranty", ur: "15 دن وارنٹی" },
    ],
    reviews: [
      {
        id: "rn1",
        author: "Usman Ghani",
        roleTag: { en: "Homeowner", ur: "گھریلو صارف" },
        stars: 5,
        dateLabel: { en: "2 days ago", ur: "2 دن پہلے" },
        comment: {
          en: "Ice-cold cooling again and not a single drop spilled on our bedroom wall!",
          ur: "اے سی بالکل نئے جیسی کولنگ کر رہا ہے اور کمرے کی دیوار بھی بالکل صاف رہی۔",
        },
      },
    ],
  },
  {
    id: "srv-hira",
    providerName: "Hira Mansoor",
    providerNameUr: "حرا منصور",
    initials: "HM",
    avatarBg: "#ffede8",
    avatarText: "#b93815",
    personaTag: { en: "Brand & Figma Designer", ur: "برانڈ اور گرافک ڈیزائنر" },
    category: "design",
    deliveryKind: "remote",
    urgentReady: false,
    online: true,
    cnicVerified: true,
    city: "Karachi",
    cityUr: "کراچی",
    area: { en: "Karachi & Online", ur: "کراچی اور آن لائن" },
    etaOrSpeed: { en: "First draft in 6 hrs", ur: "6 گھنٹے میں ڈرافٹ" },
    etaMinutes: 45,
    title: {
      en: "Cute Brand Logos, Packaging, Social Media Kits & App UI Design",
      ur: "دیدہ زیب لوگو ڈیزائن، پیکجنگ، سوشل میڈیا پوسٹرز اور ایپ یو آئی",
    },
    summary: {
      en: "Warm, memorable visual identity for cafés, boutiques, student clubs, and mobile apps.",
      ur: "کیفے، بوتیک، اسٹارٹ اپس اور طلبہ کے لیے خوبصورت اور منفرد ڈیزائننگ۔",
    },
    startingPrice: 2500,
    priceUnit: { en: "per design pack", ur: "فی ڈیزائن پیکج" },
    rating: 4.95,
    reviewsCount: 141,
    fiveStarPct: 97,
    completedJobs: 176,
    skills: [
      { en: "Logo & Packaging", ur: "لوگو اور پیکجنگ" },
      { en: "Urdu Typography", ur: "اردو خطاطی" },
      { en: "Figma UI", ur: "فگما یو آئی" },
    ],
    reviews: [
      {
        id: "rh1",
        author: "Chai Khana PK",
        roleTag: { en: "Café Owner", ur: "کیفے اونر" },
        stars: 5,
        dateLabel: { en: "4 days ago", ur: "4 دن پہلے" },
        comment: {
          en: "Designed our takeaway cups and menu in 24 hours — customers keep complimenting it!",
          ur: "ہمارا مینو اور کپ ڈیزائن اتنا پیارا بنایا کہ ہر گاہک تعریف کرتا ہے!",
        },
      },
    ],
  },
  {
    id: "srv-bilal",
    providerName: "Prof. Bilal Haider",
    providerNameUr: "پروفیسر بلال حیدر",
    initials: "BH",
    avatarBg: "#e6eeff",
    avatarText: "#1d4ed8",
    personaTag: { en: "LUMS Scholar · 1-on-1 Tutor", ur: "لمز اسکالر · تجربہ کار ٹیوٹر" },
    category: "tutor",
    deliveryKind: "hybrid",
    urgentReady: false,
    online: true,
    cnicVerified: true,
    city: "Rawalpindi",
    cityUr: "راولپنڈی",
    area: { en: "Bahria, Saddar & Zoom Online", ur: "بحریہ، صدر اور آن لائن زوم" },
    etaOrSpeed: { en: "Slot open today", ur: "آج کلاس دستیاب" },
    etaMinutes: 25,
    title: {
      en: "Friendly O/A Level Maths, Physics, Coding & Spoken English Tutor",
      ur: "او/اے لیول میتھس، فزکس، کوڈنگ اور انگلش بول چال کے ماہر ٹیوٹر",
    },
    summary: {
      en: "Patient step-by-step teaching for school/college students plus easy smartphone/computer lessons for seniors.",
      ur: "طلبہ کے لیے آسان فہم تدریس، اور بزرگوں کے لیے موبائل/کمپیوٹر سیکھنے کی سہولت۔",
    },
    startingPrice: 1800,
    priceUnit: { en: "per session", ur: "فی کلاس" },
    rating: 4.99,
    reviewsCount: 172,
    fiveStarPct: 100,
    completedJobs: 254,
    skills: [
      { en: "Maths & Physics", ur: "میتھس اور فزکس" },
      { en: "Coding Basics", ur: "کوڈنگ" },
      { en: "Home or Online", ur: "گھر یا آن لائن" },
    ],
    reviews: [
      {
        id: "rb1",
        author: "Amna's Mother",
        roleTag: { en: "Parent", ur: "والدہ" },
        stars: 5,
        dateLabel: { en: "1 week ago", ur: "1 ہفتہ پہلے" },
        comment: {
          en: "My daughter jumped from a C to an A in Physics within 6 weeks. Very patient teacher!",
          ur: "صرف 6 ہفتوں میں میری بیٹی کا فزکس گریڈ شاندار ہو گیا۔ بہترین استاد!",
        },
      },
    ],
  },
];

export function formatPkrAmount(amount: number, lang: "en" | "ur" = "en"): string {
  const formatted = Math.round(amount).toLocaleString("en-PK");
  return lang === "ur" ? `روپے ${formatted}` : `PKR ${formatted}`;
}
