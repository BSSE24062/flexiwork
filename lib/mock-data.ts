import type { ShiftDraft } from "./pricing";

export type MatchedWorker = {
  id: string;
  name: string;
  rating: number;
  jobs: number;
  distanceKm: number;
  skills: string[];
  kycVerified: boolean;
  initials: string;
  etaMin: number;
};

export type ComparisonRow = {
  id: string;
  label: string;
  flexiwork: string;
  portals: string;
  ride: string;
  agencies: string;
  social: string;
  winner: "flexiwork" | "tie";
};

export type MarketSlice = {
  id: string;
  label: string;
  valueLabel: string;
  value: number;
  detail: string;
};

export const defaultShift: ShiftDraft = {
  role: "Barista",
  city: "Lahore",
  zone: "Gulberg",
  start: "17:00",
  end: "22:00",
  hours: 5,
  rate: 700,
  headcount: 2,
};

export const quickPrompts = [
  "Need 2 baristas in Gulberg tonight 5 PM–10 PM @ PKR 700/hr",
  "3 retail associates DHA Lahore, 4 PM–10 PM, PKR 550/hr",
  "1 waiter Blue Area Islamabad 6 PM–11 PM @ PKR 600/hr",
  "4 event ushers Johar Town, 3 PM–11 PM, PKR 500/hr",
] as const;

export const roles = [
  "Barista",
  "Waiter",
  "Retail Associate",
  "Cashier",
  "Kitchen Helper",
  "Event Usher",
  "Warehouse Picker",
  "Front Desk",
] as const;

export const cities = [
  { city: "Lahore", zones: ["Gulberg", "DHA Lahore", "Johar Town", "Township"] },
  { city: "Karachi", zones: ["Clifton", "DHA Karachi", "PECHS", "Bahria Town"] },
  { city: "Islamabad", zones: ["Blue Area", "F-7", "I-8", "Bahria Enclave"] },
  { city: "Rawalpindi", zones: ["Saddar", "Bahria Town", "Satellite Town"] },
  { city: "Faisalabad", zones: ["D Ground", "Madina Town", "Susan Road"] },
] as const;

export const matchedWorkers: MatchedWorker[] = [
  {
    id: "w1",
    name: "Ayesha Khan",
    rating: 4.9,
    jobs: 128,
    distanceKm: 1.4,
    skills: ["Barista", "POS", "Customer Care"],
    kycVerified: true,
    initials: "AK",
    etaMin: 12,
  },
  {
    id: "w2",
    name: "Hamza Ali",
    rating: 4.8,
    jobs: 96,
    distanceKm: 2.1,
    skills: ["Barista", "Latte Art", "Opening/Closing"],
    kycVerified: true,
    initials: "HA",
    etaMin: 18,
  },
  {
    id: "w3",
    name: "Sara Malik",
    rating: 4.7,
    jobs: 74,
    distanceKm: 3.6,
    skills: ["Waiter", "Barista", "English"],
    kycVerified: true,
    initials: "SM",
    etaMin: 22,
  },
  {
    id: "w4",
    name: "Bilal Ahmed",
    rating: 4.6,
    jobs: 61,
    distanceKm: 4.8,
    skills: ["Retail", "Cashier", "Inventory"],
    kycVerified: true,
    initials: "BA",
    etaMin: 28,
  },
  {
    id: "w5",
    name: "Zainab Noor",
    rating: 4.9,
    jobs: 141,
    distanceKm: 2.7,
    skills: ["Front Desk", "Hospitality", "Urdu/English"],
    kycVerified: true,
    initials: "ZN",
    etaMin: 16,
  },
];

export const comparisonRows: ComparisonRow[] = [
  {
    id: "speed",
    label: "Booking speed",
    flexiwork: "< 30 minutes",
    portals: "Days to weeks",
    ride: "Not shift-native",
    agencies: "1–2 weeks",
    social: "Hours–days, unreliable",
    winner: "flexiwork",
  },
  {
    id: "vetting",
    label: "Vetting",
    flexiwork: "AI-KYC in < 90s",
    portals: "Resume only",
    ride: "None for F&B/retail",
    agencies: "Manual, slow",
    social: "None",
    winner: "flexiwork",
  },
  {
    id: "fees",
    label: "Fee structure",
    flexiwork: "10% client + 3% worker + ~PKR 50",
    portals: "Employer job ads",
    ride: "15–25% take-rate",
    agencies: "25–40% markups",
    social: "Free, hidden cost of chaos",
    winner: "flexiwork",
  },
  {
    id: "coverage",
    label: "Shift coverage",
    flexiwork: "4–8h unified app",
    portals: "Full-time listings",
    ride: "Rides / deliveries",
    agencies: "Temp desks, not live",
    social: "Informal WhatsApp groups",
    winner: "flexiwork",
  },
  {
    id: "payout",
    label: "Payouts",
    flexiwork: "Raast & wallet, same day",
    portals: "Employer payroll",
    ride: "Wallet weekly",
    agencies: "Agency cycle",
    social: "Cash, disputes",
    winner: "flexiwork",
  },
  {
    id: "booking",
    label: "Double-booking",
    flexiwork: "Fair lock, zero collisions",
    portals: "N/A",
    ride: "Race to accept",
    agencies: "Phone tag",
    social: "Frequent no-shows",
    winner: "flexiwork",
  },
];

export const alternatives = [
  { id: "flexiwork", label: "FlexiWork" },
  { id: "portals", label: "Job Portals (Rozee.pk)" },
  { id: "ride", label: "Ride / Delivery Apps" },
  { id: "agencies", label: "Staffing Agencies" },
  { id: "social", label: "Social Media Groups" },
] as const;

export const marketSlices: MarketSlice[] = [
  {
    id: "tam",
    label: "TAM",
    valueLabel: "PKR 420B",
    value: 420,
    detail: "Pakistan informal + flexible hourly labour opportunity.",
  },
  {
    id: "sam",
    label: "SAM",
    valueLabel: "PKR 54B",
    value: 54,
    detail: "Addressable across Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad.",
  },
  {
    id: "som",
    label: "SOM (Y3 GMV)",
    valueLabel: "PKR 812.5M",
    value: 8.125,
    detail: "Year 3 gross merchandise volume target on live shifts.",
  },
];

export const cityMix = [
  { city: "Lahore", share: 32 },
  { city: "Karachi", share: 28 },
  { city: "Islamabad", share: 18 },
  { city: "Rawalpindi", share: 12 },
  { city: "Faisalabad", share: 10 },
];

export const subscriptionTiers = [
  {
    name: "Starter",
    price: 7500,
    seats: "1–2 branches",
    perks: ["First job free", "Priority matching", "Shift templates"],
  },
  {
    name: "Growth",
    price: 15000,
    seats: "3–6 branches",
    perks: ["Multi-branch roster", "Manager seats", "Analytics"],
  },
  {
    name: "Enterprise",
    price: 25000,
    seats: "7+ branches",
    perks: ["SLA matching", "Custom KYC", "Dedicated CSM"],
  },
];

export const heroStats = [
  { label: "TAM", value: "PKR 420B" },
  { label: "Matching", value: "< 30 min" },
  { label: "AI-KYC", value: "< 90s" },
  { label: "Payouts", value: "Raast & wallet" },
];

export const navLinks = [
  { href: "/#prototype", label: "Prototype" },
  { href: "/#compare", label: "Compare" },
  { href: "/#market", label: "Market" },
  { href: "/#waitlist", label: "Early Access" },
] as const;

export function parseShiftPrompt(prompt: string): Partial<ShiftDraft> {
  const next: Partial<ShiftDraft> = {};
  const rateMatch = prompt.match(/PKR\s*(\d+)/i);
  if (rateMatch) next.rate = Number(rateMatch[1]);

  const headMatch = prompt.match(/\b(\d+)\s+(barista|waiter|retail|usher|associate|cashier|helper|picker)/i);
  if (headMatch) {
    next.headcount = Number(headMatch[1]);
    const roleMap: Record<string, string> = {
      barista: "Barista",
      waiter: "Waiter",
      retail: "Retail Associate",
      usher: "Event Usher",
      associate: "Retail Associate",
      cashier: "Cashier",
      helper: "Kitchen Helper",
      picker: "Warehouse Picker",
    };
    next.role = roleMap[headMatch[2].toLowerCase()] ?? "Barista";
  }

  for (const c of cities) {
    if (prompt.toLowerCase().includes(c.city.toLowerCase())) next.city = c.city;
    for (const zone of c.zones) {
      if (prompt.toLowerCase().includes(zone.toLowerCase())) {
        next.zone = zone;
        next.city = c.city;
      }
    }
  }

  const timeMatch = prompt.match(/(\d{1,2})\s*(AM|PM)\s*[–\-to]+\s*(\d{1,2})\s*(AM|PM)/i);
  if (timeMatch) {
    const to24 = (h: string, ap: string) => {
      let n = Number(h) % 12;
      if (ap.toUpperCase() === "PM") n += 12;
      return `${String(n).padStart(2, "0")}:00`;
    };
    next.start = to24(timeMatch[1], timeMatch[2]);
    next.end = to24(timeMatch[3], timeMatch[4]);
  }

  return next;
}
