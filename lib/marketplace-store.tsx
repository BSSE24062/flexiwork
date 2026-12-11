"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { BiText } from "./i18n";
import {
  categories,
  initialListings,
  type CategoryId,
  type DeliveryKind,
  type ServiceProviderListing,
  type SortOption,
} from "./marketplace-data";

export type UserRoleMode = "taker" | "provider";

export type OrderStage = "matched" | "enroute" | "working" | "completed";

export type ChatEntry = {
  id: string;
  sender: "me" | "counterpart" | "system";
  text: string;
  time: string;
};

export type ActiveOrder = {
  id: string;
  listingId: string;
  roleWhenBooked: UserRoleMode;
  counterpartName: string;
  counterpartNameUr: string;
  counterpartInitials: string;
  avatarBg: string;
  avatarText: string;
  title: BiText;
  category: Exclude<CategoryId, "all">;
  agreedPkr: number;
  scheduleSlot: string;
  paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa";
  etaOrSpeed: BiText;
  stage: OrderStage;
  pinCode: string;
  messages: ChatEntry[];
};

export type UserProfile = {
  name: string;
  nameUr: string;
  initials: string;
  city: string;
  cnicVerified: boolean;
  providerOnline: boolean;
  earnedPkr: number;
  spentPkr: number;
  completedAsProvider: number;
  bookedAsTaker: number;
};

type PersistedAccount = {
  roleMode: UserRoleMode;
  profile: UserProfile;
  customListings: ServiceProviderListing[];
};

const STORAGE_KEY = "fw-marketplace-v2";

const DEFAULT_PERSISTED: PersistedAccount = {
  roleMode: "taker",
  profile: {
    name: "Rayyan Malik",
    nameUr: "ریان ملک",
    initials: "RM",
    city: "Lahore",
    cnicVerified: true,
    providerOnline: true,
    earnedPkr: 18400,
    spentPkr: 6200,
    completedAsProvider: 9,
    bookedAsTaker: 5,
  },
  customListings: [],
};

let accountCache: PersistedAccount | null = null;
const accountListeners = new Set<() => void>();

function readAccountStore(): PersistedAccount {
  if (accountCache) return accountCache;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedAccount>;
      accountCache = {
        roleMode:
          parsed.roleMode === "provider" || parsed.roleMode === "taker"
            ? parsed.roleMode
            : DEFAULT_PERSISTED.roleMode,
        profile: parsed.profile
          ? { ...DEFAULT_PERSISTED.profile, ...parsed.profile }
          : DEFAULT_PERSISTED.profile,
        customListings: Array.isArray(parsed.customListings)
          ? parsed.customListings
          : [],
      };
      return accountCache;
    }
  } catch {
    // ignore storage errors
  }
  accountCache = DEFAULT_PERSISTED;
  return accountCache;
}

function updateAccountStore(
  updater: (prev: PersistedAccount) => PersistedAccount,
) {
  const next = updater(readAccountStore());
  accountCache = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  accountListeners.forEach((fn) => fn());
}

function subscribeAccountStore(listener: () => void) {
  accountListeners.add(listener);
  return () => {
    accountListeners.delete(listener);
  };
}

function getServerAccountStore(): PersistedAccount {
  return DEFAULT_PERSISTED;
}

type MarketplaceContextValue = {
  roleMode: UserRoleMode;
  setRoleMode: (mode: UserRoleMode) => void;
  toggleRoleMode: () => void;
  profile: UserProfile;
  toggleProviderOnline: () => void;
  verifyUserCnic: () => void;
  // Shared search & review-sorting controls
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: CategoryId;
  setSelectedCategory: (cat: CategoryId) => void;
  cityFilter: string;
  setCityFilter: (city: string) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  listings: ServiceProviderListing[];
  myPostedListings: ServiceProviderListing[];
  // Taker Continue / Booking flow
  selectedListing: ServiceProviderListing | null;
  openOfferModal: (listing: ServiceProviderListing) => void;
  closeOfferModal: () => void;
  confirmServiceBooking: (
    listing: ServiceProviderListing,
    scheduleSlot: string,
    note: string,
    paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa",
  ) => void;
  // Provider Direct Service Posting flow
  publishMyService: (input: {
    providerDisplayName?: string;
    category: Exclude<CategoryId, "all">;
    deliveryKind: DeliveryKind;
    urgentReady: boolean;
    city: string;
    title: string;
    summary: string;
    startingPrice: number;
    skillsCsv?: string;
  }) => ServiceProviderListing;
  removeMyService: (id: string) => void;
  // Active Order & Reviews
  activeOrder: ActiveOrder | null;
  orderDrawerOpen: boolean;
  setOrderDrawerOpen: (open: boolean) => void;
  advanceOrderStage: () => void;
  sendOrderMessage: (text: string) => void;
  completeAndRateOrder: (stars: number, reviewText?: string) => void;
  withdrawEarnings: (method: "Raast" | "JazzCash" | "EasyPaisa") => string | null;
  toast: BiText | null;
  dismissToast: () => void;
};

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

function nowClock() {
  return new Date().toLocaleTimeString("en-PK", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const persisted = useSyncExternalStore(
    subscribeAccountStore,
    readAccountStore,
    getServerAccountStore,
  );
  const { roleMode, profile, customListings } = persisted;

  // Shared Search & Rating Sort State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [cityFilter, setCityFilter] = useState("All");
  const [sortBy, setSortBy] = useState<SortOption>("top-rated");

  const [extraReviews, setExtraReviews] = useState<
    Record<string, ServiceProviderListing["reviews"]>
  >({});

  const listings = useMemo(() => {
    const combined = [...customListings, ...initialListings];
    return combined.map((item) => {
      const added = extraReviews[item.id];
      if (!added || added.length === 0) return item;
      const allRevs = [...added, ...item.reviews];
      const totalCount = item.reviewsCount + added.length;
      const newAvg =
        Math.round(
          ((item.rating * item.reviewsCount +
            added.reduce((acc, r) => acc + r.stars, 0)) /
            totalCount) *
            100,
        ) / 100;
      return {
        ...item,
        rating: Math.min(5, newAvg),
        reviewsCount: totalCount,
        reviews: allRevs,
      };
    });
  }, [customListings, extraReviews]);

  const [selectedListing, setSelectedListing] =
    useState<ServiceProviderListing | null>(null);
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(null);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [toast, setToast] = useState<BiText | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: BiText) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 4200);
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const setRoleMode = useCallback(
    (mode: UserRoleMode) => {
      updateAccountStore((prev) => ({ ...prev, roleMode: mode }));
      showToast(
        mode === "provider"
          ? {
              en: "Provider Mode active — post the service you offer and get discovered!",
              ur: "فراہم کنندہ موڈ فعال — اپنی سروس پوسٹ کریں اور کمائیں!",
            }
          : {
              en: "Finder Mode active — search services, compare ★ reviews, and continue!",
              ur: "کسٹمر موڈ فعال — سروس تلاش کریں، ریویوز دیکھیں اور آگے بڑھیں!",
            },
      );
    },
    [showToast],
  );

  const toggleRoleMode = useCallback(() => {
    setRoleMode(roleMode === "taker" ? "provider" : "taker");
  }, [roleMode, setRoleMode]);

  const toggleProviderOnline = useCallback(() => {
    const nextOnline = !readAccountStore().profile.providerOnline;
    updateAccountStore((prev) => ({
      ...prev,
      profile: { ...prev.profile, providerOnline: nextOnline },
    }));
    showToast(
      nextOnline
        ? {
            en: "Your posted services are marked Online & Ready!",
            ur: "آپ کی سروسز اب آن لائن اور دستیاب ہیں!",
          }
        : {
            en: "Paused availability on your posted services.",
            ur: "آپ کی دستیابی عارضی طور پر بند کر دی گئی ہے۔",
          },
    );
  }, [showToast]);

  const verifyUserCnic = useCallback(() => {
    updateAccountStore((prev) => ({
      ...prev,
      profile: { ...prev.profile, cnicVerified: true },
    }));
    showToast({
      en: "CNIC Verified badge enabled on your profile!",
      ur: "شناختی کارڈ تصدیق کا بیج فعال ہو گیا!",
    });
  }, [showToast]);

  const openOfferModal = useCallback((listing: ServiceProviderListing) => {
    setSelectedListing(listing);
  }, []);

  const closeOfferModal = useCallback(() => {
    setSelectedListing(null);
  }, []);

  const confirmServiceBooking = useCallback(
    (
      listing: ServiceProviderListing,
      scheduleSlot: string,
      note: string,
      paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa",
    ) => {
      const pin = String(Math.floor(1000 + Math.random() * 9000));
      const order: ActiveOrder = {
        id: `FW-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        listingId: listing.id,
        roleWhenBooked: "taker",
        counterpartName: listing.providerName,
        counterpartNameUr: listing.providerNameUr,
        counterpartInitials: listing.initials,
        avatarBg: listing.avatarBg,
        avatarText: listing.avatarText,
        title: listing.title,
        category: listing.category,
        agreedPkr: listing.startingPrice,
        scheduleSlot,
        paymentMethod,
        etaOrSpeed: listing.etaOrSpeed,
        stage: "matched",
        pinCode: pin,
        messages: [
          {
            id: crypto.randomUUID(),
            sender: "system",
            text: `Booking confirmed (${scheduleSlot}) · PKR ${listing.startingPrice.toLocaleString("en-PK")} via ${paymentMethod} · Safety PIN: ${pin}`,
            time: nowClock(),
          },
          ...(note.trim()
            ? [
                {
                  id: crypto.randomUUID(),
                  sender: "me" as const,
                  text: note.trim(),
                  time: nowClock(),
                },
              ]
            : []),
          {
            id: crypto.randomUUID(),
            sender: "counterpart",
            text:
              listing.deliveryKind === "onsite"
                ? `Salam! Thank you for choosing my service (${listing.rating}★). Heading out shortly for your ${scheduleSlot} slot!`
                : `Salam! Excited to work with you. Starting right away for your ${scheduleSlot} request!`,
            time: nowClock(),
          },
        ],
      };
      setSelectedListing(null);
      setActiveOrder(order);
      setOrderDrawerOpen(true);
      showToast({
        en: `Confirmed with ${listing.providerName}! Live tracker is ready.`,
        ur: `${listing.providerNameUr} کے ساتھ بکنگ کنفرم ہو گئی!`,
      });
    },
    [showToast],
  );

  const publishMyService = useCallback(
    (input: {
      providerDisplayName?: string;
      category: Exclude<CategoryId, "all">;
      deliveryKind: DeliveryKind;
      urgentReady: boolean;
      city: string;
      title: string;
      summary: string;
      startingPrice: number;
      skillsCsv?: string;
    }) => {
      const curProfile = readAccountStore().profile;
      const catMeta = categories.find((c) => c.id === input.category);
      const cleanName = input.providerDisplayName?.trim() || curProfile.name;
      const initials = cleanName
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? "")
        .join("") || curProfile.initials;

      const parsedSkills = (input.skillsCsv ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 4)
        .map((s) => ({ en: s, ur: s }));

      const skills =
        parsedSkills.length > 0
          ? parsedSkills
          : [
              { en: "Verified Member", ur: "تصدیق شدہ ممبر" },
              { en: "Fast Response", ur: "فوری رابطہ" },
            ];

      const created: ServiceProviderListing = {
        id: `my-srv-${Date.now()}`,
        isMine: true,
        providerName: cleanName,
        providerNameUr:
          cleanName === curProfile.name ? curProfile.nameUr : cleanName,
        initials,
        avatarBg: catMeta?.bgTint ?? "#effbd0",
        avatarText: catMeta?.accent ?? "#15352d",
        personaTag: {
          en: "Verified FlexiWork Provider",
          ur: "تصدیق شدہ فلیکسی ورک ماہر",
        },
        category: input.category,
        deliveryKind: input.deliveryKind,
        urgentReady: input.urgentReady,
        online: true,
        cnicVerified: curProfile.cnicVerified,
        city: input.deliveryKind === "remote" ? "Remote" : input.city,
        cityUr:
          input.deliveryKind === "remote" || input.city === "Remote"
            ? "آن لائن"
            : input.city,
        area: {
          en:
            input.deliveryKind === "remote"
              ? "Online Nationwide"
              : `${input.city} Area`,
          ur:
            input.deliveryKind === "remote"
              ? "پورے پاکستان میں آن لائن"
              : input.city,
        },
        etaOrSpeed: input.urgentReady
          ? { en: "Available in ~15 mins", ur: "15 منٹ میں دستیاب" }
          : { en: "Same-day service", ur: "آج ہی دستیاب" },
        etaMinutes: input.urgentReady ? 15 : 30,
        title: { en: input.title, ur: input.title },
        summary: { en: input.summary, ur: input.summary },
        startingPrice: input.startingPrice,
        priceUnit: { en: "service rate", ur: "سروس ریٹ" },
        rating: 5.0,
        reviewsCount: 1,
        fiveStarPct: 100,
        completedJobs: curProfile.completedAsProvider + 1,
        skills,
        reviews: [
          {
            id: `rev-${Date.now()}`,
            author: "FlexiWork Verified",
            roleTag: { en: "Community Badge", ur: "کمیونٹی تصدیق" },
            stars: 5,
            dateLabel: { en: "Just listed", ur: "ابھی شامل ہوئی" },
            comment: {
              en: "CNIC-verified member ready to take bookings with full FlexiWork Safety PIN protection.",
              ur: "شناختی کارڈ سے تصدیق شدہ ممبر — فوری بکنگ کے لیے دستیاب۔",
            },
          },
        ],
      };

      updateAccountStore((prev) => ({
        ...prev,
        customListings: [created, ...prev.customListings],
      }));

      setSelectedCategory(input.category);
      setSearchQuery("");
      setCityFilter("All");

      showToast({
        en: "Woohoo! Your service is now live in the search directory!",
        ur: "مبارک ہو! آپ کی سروس اب تلاش کی فہرست میں لائیو شامل ہو گئی ہے!",
      });
      return created;
    },
    [showToast],
  );

  const removeMyService = useCallback(
    (id: string) => {
      updateAccountStore((prev) => ({
        ...prev,
        customListings: prev.customListings.filter((item) => item.id !== id),
      }));
      showToast({
        en: "Removed service from the directory.",
        ur: "سروس فہرست سے ہٹا دی گئی ہے۔",
      });
    },
    [showToast],
  );

  const advanceOrderStage = useCallback(() => {
    setActiveOrder((prev) => {
      if (!prev) return null;
      const order: OrderStage[] = ["matched", "enroute", "working", "completed"];
      const idx = order.indexOf(prev.stage);
      const nextStage = order[Math.min(order.length - 1, idx + 1)];
      const stageNotes: Record<OrderStage, string> = {
        matched: "Booking confirmed.",
        enroute: "Provider is on the way / preparing deliverables.",
        working: "Safety PIN verified — service in progress.",
        completed: `Service completed! PKR ${prev.agreedPkr.toLocaleString("en-PK")} ready via ${prev.paymentMethod}.`,
      };
      return {
        ...prev,
        stage: nextStage,
        messages: [
          ...prev.messages,
          {
            id: crypto.randomUUID(),
            sender: "system",
            text: stageNotes[nextStage],
            time: nowClock(),
          },
        ],
      };
    });
  }, []);

  const sendOrderMessage = useCallback((text: string) => {
    if (!text.trim()) return;
    const clean = text.trim();
    setActiveOrder((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        messages: [
          ...prev.messages,
          {
            id: crypto.randomUUID(),
            sender: "me",
            text: clean,
            time: nowClock(),
          },
        ],
      };
    });

    window.setTimeout(() => {
      setActiveOrder((prev) => {
        if (!prev) return null;
        return {
          ...prev,
          messages: [
            ...prev.messages,
            {
              id: crypto.randomUUID(),
              sender: "counterpart",
              text: "Got your message! Everything is on track.",
              time: nowClock(),
            },
          ],
        };
      });
    }, 800);
  }, []);

  const completeAndRateOrder = useCallback(
    (stars: number, reviewText?: string) => {
      if (!activeOrder) return;
      const amount = activeOrder.agreedPkr;
      const listingId = activeOrder.listingId;

      if (reviewText?.trim()) {
        setExtraReviews((prev) => ({
          ...prev,
          [listingId]: [
            {
              id: crypto.randomUUID(),
              author: readAccountStore().profile.name,
              roleTag: { en: "Verified Booking", ur: "تصدیق شدہ بکنگ" },
              stars,
              dateLabel: { en: "Just now", ur: "ابھی" },
              comment: { en: reviewText.trim(), ur: reviewText.trim() },
            },
            ...(prev[listingId] ?? []),
          ],
        }));
      }

      updateAccountStore((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          spentPkr: prev.profile.spentPkr + amount,
          bookedAsTaker: prev.profile.bookedAsTaker + 1,
        },
      }));
      setActiveOrder(null);
      setOrderDrawerOpen(false);
      showToast({
        en: `Thank you for your ${stars}★ review! It now helps others pick the best pro.`,
        ur: `${stars} اسٹار ریویو کا شکریہ! آپ کا ریویو شامل کر دیا گیا ہے۔`,
      });
    },
    [activeOrder, showToast],
  );

  const withdrawEarnings = useCallback(
    (method: "Raast" | "JazzCash" | "EasyPaisa") => {
      const amount = readAccountStore().profile.earnedPkr;
      if (amount <= 0) return null;
      const ref = `RST-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      updateAccountStore((prev) => ({
        ...prev,
        profile: { ...prev.profile, earnedPkr: 0 },
      }));
      showToast({
        en: `Transferred PKR ${amount.toLocaleString("en-PK")} instantly via ${method} (${ref}).`,
        ur: `روپے ${amount.toLocaleString("en-PK")} فوری طور پر ${method} کے ذریعے منتقل ہو گئے (${ref})۔`,
      });
      return ref;
    },
    [showToast],
  );

  const value = useMemo<MarketplaceContextValue>(
    () => ({
      roleMode,
      setRoleMode,
      toggleRoleMode,
      profile,
      toggleProviderOnline,
      verifyUserCnic,
      searchQuery,
      setSearchQuery,
      selectedCategory,
      setSelectedCategory,
      cityFilter,
      setCityFilter,
      sortBy,
      setSortBy,
      listings,
      myPostedListings: customListings,
      selectedListing,
      openOfferModal,
      closeOfferModal,
      confirmServiceBooking,
      publishMyService,
      removeMyService,
      activeOrder,
      orderDrawerOpen,
      setOrderDrawerOpen,
      advanceOrderStage,
      sendOrderMessage,
      completeAndRateOrder,
      withdrawEarnings,
      toast,
      dismissToast,
    }),
    [
      roleMode,
      setRoleMode,
      toggleRoleMode,
      profile,
      toggleProviderOnline,
      verifyUserCnic,
      searchQuery,
      selectedCategory,
      cityFilter,
      sortBy,
      listings,
      customListings,
      selectedListing,
      openOfferModal,
      closeOfferModal,
      confirmServiceBooking,
      publishMyService,
      removeMyService,
      activeOrder,
      orderDrawerOpen,
      advanceOrderStage,
      sendOrderMessage,
      completeAndRateOrder,
      withdrawEarnings,
      toast,
      dismissToast,
    ],
  );

  return (
    <MarketplaceContext.Provider value={value}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) {
    throw new Error("useMarketplace must be used inside MarketplaceProvider");
  }
  return ctx;
}
