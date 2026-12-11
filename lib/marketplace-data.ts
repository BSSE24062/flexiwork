import type { BiText } from "./i18n";

export type CategoryId =
  | "all"
  | "electrician"
  | "barista"
  | "cashier"
  | "plumber"
  | "cleaning"
  | "ac"
  | "video"
  | "programmer"
  | "design"
  | "tutor";

export type DeliveryKind = "onsite" | "remote" | "hybrid";

export type SortOption = "top-rated" | "most-reviewed" | "lowest-price" | "fastest";

export type CategoryMeta = {
  id: CategoryId;
  label: BiText;
  short: BiText;
  kind: "urgent" | "digital" | "all";
  groupLabel?: BiText;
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
    label: { en: "All Jobs & Services", ur: "تمام جابز اور خدمات" },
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
    groupLabel: { en: "On-Site Service", ur: "مقامی سروس" },
    suggestedPrice: 1000,
    accent: "#c25e00",
    bgTint: "#fff2cc",
    emoji: "⚡",
  },
  {
    id: "barista",
    label: { en: "Barista & Café", ur: "بارسٹا اور کیفے" },
    short: { en: "Barista", ur: "بارسٹا" },
    kind: "urgent",
    groupLabel: { en: "Shift & Hospitality Job", ur: "کیفے و شفٹ جاب" },
    suggestedPrice: 1800,
    accent: "#7c3a16",
    bgTint: "#f9e8dc",
    emoji: "☕",
  },
  {
    id: "cashier",
    label: { en: "Cashier & POS", ur: "کیشیئر اور بلنگ" },
    short: { en: "Cashier", ur: "کیشیئر" },
    kind: "urgent",
    groupLabel: { en: "Retail & Store Job", ur: "اسٹور و کیشیئر جاب" },
    suggestedPrice: 1600,
    accent: "#0f6b56",
    bgTint: "#dcf7ee",
    emoji: "🧾",
  },
  {
    id: "plumber",
    label: { en: "Plumber", ur: "پلمبر" },
    short: { en: "Plumber", ur: "پلمبر" },
    kind: "urgent",
    groupLabel: { en: "On-Site Service", ur: "مقامی سروس" },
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
    groupLabel: { en: "On-Site Service", ur: "مقامی سروس" },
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
    groupLabel: { en: "On-Site Service", ur: "مقامی سروس" },
    suggestedPrice: 1800,
    accent: "#0f766e",
    bgTint: "#d7f5f2",
    emoji: "❄️",
  },
  {
    id: "video",
    label: { en: "Freelance Editing", ur: "فری لانس ویڈیو ایڈیٹنگ" },
    short: { en: "Video Editing", ur: "ویڈیو ایڈیٹنگ" },
    kind: "digital",
    groupLabel: { en: "Freelance Service", ur: "فری لانس سروس" },
    suggestedPrice: 2800,
    accent: "#be185d",
    bgTint: "#fde8f3",
    emoji: "🎬",
  },
  {
    id: "programmer",
    label: { en: "Freelance Programming", ur: "فری لانس پروگرامنگ" },
    short: { en: "Programming", ur: "پروگرامنگ" },
    kind: "digital",
    groupLabel: { en: "Freelance Service", ur: "فری لانس سروس" },
    suggestedPrice: 4000,
    accent: "#4c1d95",
    bgTint: "#efeafe",
    emoji: "💻",
  },
  {
    id: "design",
    label: { en: "Freelance Design", ur: "فری لانس ڈیزائننگ" },
    short: { en: "Graphic Design", ur: "ڈیزائننگ" },
    kind: "digital",
    groupLabel: { en: "Freelance Service", ur: "فری لانس سروس" },
    suggestedPrice: 2500,
    accent: "#c2410c",
    bgTint: "#ffede8",
    emoji: "🎨",
  },
  {
    id: "tutor",
    label: { en: "Tutor & Mentor", ur: "ٹیوٹر اور استاد" },
    short: { en: "Tutor", ur: "ٹیوٹر" },
    kind: "digital",
    groupLabel: { en: "Freelance & Home", ur: "ہوم و آن لائن" },
    suggestedPrice: 1800,
    accent: "#1d4ed8",
    bgTint: "#e6eeff",
    emoji: "📚",
  },
];

export const citiesList = [
  { id: "All", en: "All Cities & Freelance Online", ur: "تمام شہر اور آن لائن فری لانس" },
  { id: "Lahore", en: "Lahore", ur: "لاہور" },
  { id: "Karachi", en: "Karachi", ur: "کراچی" },
  { id: "Islamabad", en: "Islamabad", ur: "اسلام آباد" },
  { id: "Rawalpindi", en: "Rawalpindi", ur: "راولپنڈی" },
  { id: "Remote", en: "Freelance / Online", ur: "فری لانس / آن لائن" },
] as const;

export const popularSearches: {
  label: BiText;
  query: string;
  category: CategoryId;
  bg: string;
  color: string;
}[] = [
  {
    label: { en: "⚡ Electrician", ur: "⚡ الیکٹریشن" },
    query: "",
    category: "electrician",
    bg: "#fff2cc",
    color: "#9a4a00",
  },
  {
    label: { en: "☕ Barista", ur: "☕ بارسٹا" },
    query: "",
    category: "barista",
    bg: "#f9e8dc",
    color: "#7c3a16",
  },
  {
    label: { en: "🧾 Cashier", ur: "🧾 کیشیئر" },
    query: "",
    category: "cashier",
    bg: "#dcf7ee",
    color: "#0f6b56",
  },
  {
    label: { en: "🔧 Plumber", ur: "🔧 پلمبر" },
    query: "",
    category: "plumber",
    bg: "#e3f2ff",
    color: "#035388",
  },
  {
    label: { en: "🫧 Cleaner", ur: "🫧 صفائی" },
    query: "",
    category: "cleaning",
    bg: "#dff8ee",
    color: "#0b6b46",
  },
  {
    label: { en: "🎬 Freelance Editing", ur: "🎬 ویڈیو ایڈیٹنگ" },
    query: "",
    category: "video",
    bg: "#fde8f3",
    color: "#9d174d",
  },
  {
    label: { en: "💻 Freelance Programming", ur: "💻 پروگرامنگ" },
    query: "",
    category: "programmer",
    bg: "#efeafe",
    color: "#4c1d95",
  },
];

export const initialListings: ServiceProviderListing[] = [
  {
    id: "srv-tariq",
    providerName: "Ustad Tariq Mahmood",
    providerNameUr: "استاد طارق محمود",
    initials: "TM",
    avatarBg: "#fff2cc",
    avatarText: "#9a4a00",
    personaTag: { en: "Verified Master Electrician · 15 yrs", ur: "تصدیق شدہ استاد الیکٹریشن · 15 سال" },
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
        author: "Mrs. Farida S. (Verified)",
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
        author: "Hassan R. (Verified)",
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
    id: "srv-ayesha-barista",
    providerName: "Ayesha Noor",
    providerNameUr: "عائشہ نور",
    initials: "AN",
    avatarBg: "#f9e8dc",
    avatarText: "#7c3a16",
    personaTag: { en: "Verified Specialty Barista · 4 yrs", ur: "تصدیق شدہ اسپیشلٹی بارسٹا · 4 سال" },
    category: "barista",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Lahore",
    cityUr: "لاہور",
    area: { en: "Gulberg, DHA & MM Alam Cafés", ur: "گلبرگ، ڈی ایچ اے اور ایم ایم عالم روڈ" },
    etaOrSpeed: { en: "Ready for shift in 20 mins", ur: "20 منٹ میں شفٹ کے لیے تیار" },
    etaMinutes: 20,
    title: {
      en: "Trained Espresso Barista — Latte Art, Cold Brews & Café Rush Shifts",
      ur: "ماہر بارسٹا — ایسپریسو، لاٹے آرٹ، کولڈ کافی اور کیفے شفٹ سروس",
    },
    summary: {
      en: "Experienced on La Marzocco & Simonelli machines. Perfect for urgent café shift cover, private events, and pop-up coffee bars.",
      ur: "جدید کافی مشینوں پر مکمل مہارت۔ کیفے شفٹس، ایونٹس اور کافی بار کے لیے فوری دستیاب۔",
    },
    startingPrice: 2200,
    priceUnit: { en: "per shift / event", ur: "فی شفٹ / ایونٹ" },
    rating: 4.98,
    reviewsCount: 168,
    fiveStarPct: 99,
    completedJobs: 214,
    skills: [
      { en: "Espresso & Latte Art", ur: "ایسپریسو اور لاٹے آرٹ" },
      { en: "Speed Workflow", ur: "تیز سروس" },
      { en: "Event Coffee Bar", ur: "ایونٹ کافی بار" },
    ],
    reviews: [
      {
        id: "rab1",
        author: "Roast & Bloom Café (Verified)",
        roleTag: { en: "Café Owner", ur: "کیفے اونر" },
        stars: 5,
        dateLabel: { en: "2 days ago", ur: "2 دن پہلے" },
        comment: {
          en: "Covered our Friday evening rush seamlessly — dialled in the grinder in 5 minutes!",
          ur: "جمعہ کی شام کے رش میں شاندار کافی سروس دی، گاہک بہت خوش ہوئے!",
        },
      },
      {
        id: "rab2",
        author: "Omar S. (Verified)",
        roleTag: { en: "Event Host", ur: "ایونٹ ہوسٹ" },
        stars: 5,
        dateLabel: { en: "1 week ago", ur: "1 ہفتہ پہلے" },
        comment: {
          en: "Served 120 guests at our corporate brunch with gorgeous latte art.",
          ur: "ہمارے کارپوریٹ ایونٹ میں 120 مہمانوں کو بہترین کافی پیش کی۔",
        },
      },
    ],
  },
  {
    id: "srv-hamza-cashier",
    providerName: "Hamza Tariq",
    providerNameUr: "حمزہ طارق",
    initials: "HT",
    avatarBg: "#dcf7ee",
    avatarText: "#0f6b56",
    personaTag: { en: "Verified POS Cashier · B.Com", ur: "تصدیق شدہ پی او ایس کیشیئر" },
    category: "cashier",
    deliveryKind: "onsite",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Karachi",
    cityUr: "کراچی",
    area: { en: "Clifton, Tariq Road, PECHS & DHA", ur: "کلفٹن، طارق روڈ، پی ای سی ایچ ایس اور ڈی ایچ اے" },
    etaOrSpeed: { en: "Ready in ~25 mins", ur: "25 منٹ میں اسٹور پر دستیاب" },
    etaMinutes: 25,
    title: {
      en: "Trusted Retail, Mart & Restaurant Cashier — POS Billing & Closing Tally",
      ur: "قابلِ اعتماد اسٹور، مارٹ اور ریسٹورنٹ کیشیئر — کمپیوٹر بلنگ اور کیش کلوزنگ",
    },
    summary: {
      en: "100% verified background, fluent in Foodpanda/ retail POS terminals, card machines, Raast QR, and zero-discrepancy daily cash closing.",
      ur: "مکمل تصدیق شدہ کیشیئر — پی او ایس سافٹ ویئر، کارڈ مشین، راست کیو آر اور درست حساب کتاب کا ماہر۔",
    },
    startingPrice: 1800,
    priceUnit: { en: "per shift", ur: "فی شفٹ" },
    rating: 4.97,
    reviewsCount: 154,
    fiveStarPct: 98,
    completedJobs: 203,
    skills: [
      { en: "POS & Barcode", ur: "پی او ایس بلنگ" },
      { en: "Card & Raast QR", ur: "کارڈ اور راست" },
      { en: "Exact Cash Tally", ur: "درست کیش کلوزنگ" },
    ],
    reviews: [
      {
        id: "rhc1",
        author: "Al-Madina Supermarket (Verified)",
        roleTag: { en: "Store Owner", ur: "اسٹور مالک" },
        stars: 5,
        dateLabel: { en: "3 days ago", ur: "3 دن پہلے" },
        comment: {
          en: "Zero billing errors during weekend sale rush and super polite with customers.",
          ur: "ویک اینڈ سیل کے رش میں ایک روپے کی بھی غلطی نہیں ہوئی، نہایت ایماندار نوجوان۔",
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
    personaTag: { en: "Verified Senior Plumber · 11 yrs", ur: "تصدیق شدہ ماہر پلمبر · 11 سال" },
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
        author: "Haji Abdul Rehman (Verified)",
        roleTag: { en: "Senior Citizen", ur: "سینئر شہری" },
        stars: 5,
        dateLabel: { en: "3 days ago", ur: "3 دن پہلے" },
        comment: {
          en: "Honest craftsman. Repaired our rooftop tank valve quickly without wasting parts.",
          ur: "بہت ایماندار کاریگر، مناسب خرچے میں ٹینکی کا والو بالکل ٹھیک کر دیا۔",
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
    personaTag: { en: "Verified Female Cleaning Crew", ur: "تصدیق شدہ خواتین صفائی ٹیم" },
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
        author: "Dr. Samina T. (Verified)",
        roleTag: { en: "Working Mother", ur: "فیملی ممبر" },
        stars: 5,
        dateLabel: { en: "3 days ago", ur: "3 دن پہلے" },
        comment: {
          en: "Our lounge and kitchen looked brand new, and my elderly mother felt so comfortable!",
          ur: "گھر شیشے کی طرح صاف کر دیا اور میری والدہ ان کے کام سے بے حد خوش ہوئیں۔",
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
    personaTag: { en: "Verified Inverter AC Specialist", ur: "تصدیق شدہ انورٹر اے سی ماہر" },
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
        author: "Usman Ghani (Verified)",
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
    id: "srv-ayan",
    providerName: "Ayan Raza",
    providerNameUr: "عیان رضا",
    initials: "AR",
    avatarBg: "#fde8f3",
    avatarText: "#9d174d",
    personaTag: { en: "Verified Freelance Editor · NCA", ur: "تصدیق شدہ فری لانس ویڈیو ایڈیٹر" },
    category: "video",
    deliveryKind: "remote",
    urgentReady: false,
    online: true,
    cnicVerified: true,
    city: "Remote",
    cityUr: "آن لائن",
    area: { en: "Freelance Online Nationwide", ur: "پورے پاکستان میں آن لائن فری لانس" },
    etaOrSpeed: { en: "Same-day 12h cut", ur: "12 گھنٹے میں ڈلیوری" },
    etaMinutes: 30,
    title: {
      en: "Freelance Video Editing — Viral Reels, TikTok, YouTube & Podcasts",
      ur: "فری لانس ویڈیو ایڈیٹنگ — وائرل ریلز، ٹک ٹاک اور یوٹیوب ویڈیوز",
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
        author: "Maha Studio (Verified)",
        roleTag: { en: "Clothing Brand", ur: "کپڑوں کا برانڈ" },
        stars: 5,
        dateLabel: { en: "2 days ago", ur: "2 دن پہلے" },
        comment: {
          en: "Our Reel hit 420K organic views! Ayan nailed the beat cuts and Urdu captions.",
          ur: "ہماری ریل نے چار لاکھ ویوز حاصل کیے! کمال کی ایڈیٹنگ اور اردو کیپشنز۔",
        },
      },
    ],
  },
  {
    id: "srv-zoya",
    providerName: "Zoya Siddiqui",
    providerNameUr: "زویا صدیقی",
    initials: "ZS",
    avatarBg: "#efeafe",
    avatarText: "#4c1d95",
    personaTag: { en: "Verified Freelance Programmer", ur: "تصدیق شدہ فری لانس پروگرامر" },
    category: "programmer",
    deliveryKind: "remote",
    urgentReady: true,
    online: true,
    cnicVerified: true,
    city: "Remote",
    cityUr: "آن لائن",
    area: { en: "Islamabad & Freelance Online", ur: "اسلام آباد اور آن لائن فری لانس" },
    etaOrSpeed: { en: "Replies in 5 mins", ur: "5 منٹ میں جواب" },
    etaMinutes: 5,
    title: {
      en: "Freelance Programming — React, Next.js, Python & Shopify Builds/Fixes",
      ur: "فری لانس پروگرامنگ — ویب سائٹ، نیکسٹ جے ایس، پائتھن اور شاپ فائی",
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
        author: "Daniyal K. (Verified)",
        roleTag: { en: "Store Founder", ur: "کاروباری صارف" },
        stars: 5,
        dateLabel: { en: "2 days ago", ur: "2 دن پہلے" },
        comment: {
          en: "Fixed our live checkout bug in 40 minutes and explained everything clearly!",
          ur: "صرف 40 منٹ میں ہماری ویب سائٹ کا مسئلہ حل کر دیا۔ بہترین اخلاق اور مہارت!",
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
    personaTag: { en: "Verified Freelance Designer", ur: "تصدیق شدہ فری لانس ڈیزائنر" },
    category: "design",
    deliveryKind: "remote",
    urgentReady: false,
    online: true,
    cnicVerified: true,
    city: "Remote",
    cityUr: "آن لائن",
    area: { en: "Karachi & Freelance Online", ur: "کراچی اور آن لائن فری لانس" },
    etaOrSpeed: { en: "First draft in 6 hrs", ur: "6 گھنٹے میں ڈرافٹ" },
    etaMinutes: 45,
    title: {
      en: "Freelance Graphic Design — Logos, Packaging, Social Kits & Figma UI",
      ur: "فری لانس گرافک ڈیزائن — لوگو، پیکجنگ، پوسٹرز اور ایپ یو آئی",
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
        author: "Chai Khana PK (Verified)",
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
    personaTag: { en: "Verified Tutor · LUMS Scholar", ur: "تصدیق شدہ ٹیوٹر · لمز اسکالر" },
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
        author: "Amna's Mother (Verified)",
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
