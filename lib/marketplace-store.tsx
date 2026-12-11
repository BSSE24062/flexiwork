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
  initialOpenRequests,
  type CategoryId,
  type DeliveryKind,
  type OpenCustomerRequest,
  type ServiceProviderListing,
} from "./marketplace-data";

export type UserRoleMode = "taker" | "provider";

export type IncomingBid = {
  id: string;
  listingId: string;
  providerName: string;
  providerNameUr: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  rating: number;
  completedJobs: number;
  offerPkr: number;
  isExactMatch: boolean;
  etaText: BiText;
  note: BiText;
};

export type ActiveBroadcast = {
  id: string;
  category: Exclude<CategoryId, "all">;
  urgent: boolean;
  title: string;
  city: string;
  offerPkr: number;
  paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa";
  createdAt: string;
  bids: IncomingBid[];
};

export type OrderStage = "matched" | "enroute" | "working" | "completed";

export type ChatEntry = {
  id: string;
  sender: "me" | "counterpart" | "system";
  text: string;
  time: string;
};

export type ActiveOrder = {
  id: string;
  roleWhenBooked: UserRoleMode;
  counterpartName: string;
  counterpartNameUr: string;
  counterpartInitials: string;
  avatarBg: string;
  avatarText: string;
  title: BiText;
  category: Exclude<CategoryId, "all">;
  agreedPkr: number;
  paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa";
  etaOrSpeed: BiText;
  stage: OrderStage;
  pinCode: string;
  messages: ChatEntry[];
  rated?: number;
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

const STORAGE_KEY = "fw-marketplace-v1";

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
  listings: ServiceProviderListing[];
  openRequests: OpenCustomerRequest[];
  selectedListing: ServiceProviderListing | null;
  openOfferModal: (listing: ServiceProviderListing) => void;
  closeOfferModal: () => void;
  bookListingWithOffer: (
    listing: ServiceProviderListing,
    offerPkr: number,
    note: string,
    paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa",
  ) => void;
  broadcast: ActiveBroadcast | null;
  launchBroadcast: (input: {
    category: Exclude<CategoryId, "all">;
    urgent: boolean;
    title: string;
    city: string;
    offerPkr: number;
    paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa";
  }) => void;
  updateBroadcastPrice: (delta: number) => void;
  clearBroadcast: () => void;
  acceptIncomingBid: (bid: IncomingBid) => void;
  respondToCustomerRequest: (
    req: OpenCustomerRequest,
    yourOfferPkr: number,
  ) => void;
  publishMyService: (input: {
    category: Exclude<CategoryId, "all">;
    deliveryKind: DeliveryKind;
    urgentReady: boolean;
    city: string;
    title: string;
    summary: string;
    startingPrice: number;
  }) => ServiceProviderListing;
  activeOrder: ActiveOrder | null;
  orderDrawerOpen: boolean;
  setOrderDrawerOpen: (open: boolean) => void;
  advanceOrderStage: () => void;
  sendOrderMessage: (text: string) => void;
  completeAndRateOrder: (stars: number) => void;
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

  const listings = useMemo(
    () => [...customListings, ...initialListings],
    [customListings],
  );

  const [openRequests, setOpenRequests] =
    useState<OpenCustomerRequest[]>(initialOpenRequests);
  const [selectedListing, setSelectedListing] =
    useState<ServiceProviderListing | null>(null);
  const [broadcast, setBroadcast] = useState<ActiveBroadcast | null>(null);
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(null);
  const [orderDrawerOpen, setOrderDrawerOpen] = useState(false);
  const [toast, setToast] = useState<BiText | null>(null);

  const bidTimersRef = useRef<number[]>([]);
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
      bidTimersRef.current.forEach((id) => window.clearTimeout(id));
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const setRoleMode = useCallback(
    (mode: UserRoleMode) => {
      updateAccountStore((prev) => ({ ...prev, roleMode: mode }));
      showToast(
        mode === "provider"
          ? {
              en: "Switched to Provider Mode — accept live jobs or list your skills!",
              ur: "اب آپ فراہم کنندہ موڈ میں ہیں — لائیو کام قبول کریں اور کمائیں!",
            }
          : {
              en: "Switched to Taker Mode — hire urgent local pros or digital talent.",
              ur: "اب آپ کسٹمر موڈ میں ہیں — فوری کاریگر یا ماہر تلاش کریں۔",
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
            en: "You are now Online — nearby & remote clients can send you offers.",
            ur: "آپ اب آن لائن ہیں — گاہک آپ کو کام کی آفر بھیج سکتے ہیں۔",
          }
        : {
            en: "Paused availability — you won't receive urgent alerts.",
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
      en: "CNIC & Liveness Verified — trust badge active on both Taker & Provider profiles.",
      ur: "شناختی کارڈ کی تصدیق مکمل — ٹرسٹ بیج فعال ہو گیا ہے۔",
    });
  }, [showToast]);

  const openOfferModal = useCallback((listing: ServiceProviderListing) => {
    setSelectedListing(listing);
  }, []);

  const closeOfferModal = useCallback(() => {
    setSelectedListing(null);
  }, []);

  const bookListingWithOffer = useCallback(
    (
      listing: ServiceProviderListing,
      offerPkr: number,
      note: string,
      paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa",
    ) => {
      const pin = String(Math.floor(1000 + Math.random() * 9000));
      const order: ActiveOrder = {
        id: `ORD-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        roleWhenBooked: "taker",
        counterpartName: listing.providerName,
        counterpartNameUr: listing.providerNameUr,
        counterpartInitials: listing.initials,
        avatarBg: listing.avatarBg,
        avatarText: listing.avatarText,
        title: listing.title,
        category: listing.category,
        agreedPkr: offerPkr,
        paymentMethod,
        etaOrSpeed: listing.etaOrSpeed,
        stage: "matched",
        pinCode: pin,
        messages: [
          {
            id: crypto.randomUUID(),
            sender: "system",
            text: `Offer locked at PKR ${offerPkr.toLocaleString("en-PK")} (${paymentMethod}). Safety PIN: ${pin}`,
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
                ? `Salam! Accepted your PKR ${offerPkr.toLocaleString("en-PK")} offer. Packing my toolkit and heading your way now.`
                : `Salam! Accepted your PKR ${offerPkr.toLocaleString("en-PK")} offer. Starting work right away — share any files here.`,
            time: nowClock(),
          },
        ],
      };
      setSelectedListing(null);
      setActiveOrder(order);
      setOrderDrawerOpen(true);
      showToast({
        en: `Offer accepted by ${listing.providerName}! Live tracker opened.`,
        ur: `${listing.providerNameUr} نے آپ کی آفر قبول کر لی! لائیو ٹریکر کھل گیا۔`,
      });
    },
    [showToast],
  );

  const clearBroadcast = useCallback(() => {
    bidTimersRef.current.forEach((id) => window.clearTimeout(id));
    bidTimersRef.current = [];
    setBroadcast(null);
  }, []);

  const launchBroadcast = useCallback(
    (input: {
      category: Exclude<CategoryId, "all">;
      urgent: boolean;
      title: string;
      city: string;
      offerPkr: number;
      paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa";
    }) => {
      bidTimersRef.current.forEach((id) => window.clearTimeout(id));
      bidTimersRef.current = [];

      const id = `REQ-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
      setBroadcast({
        id,
        ...input,
        createdAt: nowClock(),
        bids: [],
      });

      const sameCat = listings.filter((l) => l.category === input.category);
      const others = listings.filter((l) => l.category !== input.category);
      const pool = [...sameCat, ...others].slice(0, 3);

      pool.forEach((candidate, idx) => {
        const timer = window.setTimeout(() => {
          const multiplier = idx === 0 ? 1 : idx === 1 ? 1.15 : 0.95;
          const roundedOffer =
            idx === 0
              ? input.offerPkr
              : Math.max(500, Math.round((input.offerPkr * multiplier) / 50) * 50);

          const bid: IncomingBid = {
            id: `${id}-bid-${idx}`,
            listingId: candidate.id,
            providerName: candidate.providerName,
            providerNameUr: candidate.providerNameUr,
            initials: candidate.initials,
            avatarBg: candidate.avatarBg,
            avatarText: candidate.avatarText,
            rating: candidate.rating,
            completedJobs: candidate.completedJobs,
            offerPkr: roundedOffer,
            isExactMatch: roundedOffer <= input.offerPkr,
            etaText:
              candidate.deliveryKind === "onsite"
                ? {
                    en: `${11 + idx * 5} min away · ${(1.4 + idx * 0.9).toFixed(1)} km`,
                    ur: `${11 + idx * 5} منٹ کی دوری پر`,
                  }
                : {
                    en: idx === 0 ? "Online · Can start now" : "Online · Fast delivery",
                    ur: "آن لائن · ابھی شروع کرنے کو تیار",
                  },
            note:
              roundedOffer <= input.offerPkr
                ? {
                    en: "Accepted your exact price! Ready to start immediately.",
                    ur: "آپ کے دیے گئے ریٹ پر تیار! ابھی کام شروع کر سکتے ہیں۔",
                  }
                : {
                    en: "Includes spare consumables & priority arrival.",
                    ur: "فوری آمد اور مکمل سامان کے ساتھ کاؤنٹر آفر۔",
                  },
          };

          setBroadcast((prev) => {
            if (!prev || prev.id !== id) return prev;
            return { ...prev, bids: [...prev.bids, bid] };
          });
        }, 700 + idx * 950);

        bidTimersRef.current.push(timer);
      });
    },
    [listings],
  );

  const updateBroadcastPrice = useCallback((delta: number) => {
    setBroadcast((prev) => {
      if (!prev) return null;
      const nextOffer = Math.max(400, prev.offerPkr + delta);
      return {
        ...prev,
        offerPkr: nextOffer,
        bids: prev.bids.map((b, i) =>
          i === 0
            ? { ...b, offerPkr: nextOffer, isExactMatch: true }
            : { ...b, isExactMatch: b.offerPkr <= nextOffer },
        ),
      };
    });
  }, []);

  const acceptIncomingBid = useCallback(
    (bid: IncomingBid) => {
      if (!broadcast) return;
      const pin = String(Math.floor(1000 + Math.random() * 9000));
      const catMeta = categories.find((c) => c.id === broadcast.category);
      const order: ActiveOrder = {
        id: `ORD-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        roleWhenBooked: "taker",
        counterpartName: bid.providerName,
        counterpartNameUr: bid.providerNameUr,
        counterpartInitials: bid.initials,
        avatarBg: bid.avatarBg,
        avatarText: bid.avatarText,
        title: {
          en: broadcast.title || `${catMeta?.label.en ?? "Service"} Request`,
          ur: broadcast.title || `${catMeta?.label.ur ?? "خدمت"} کی درخواست`,
        },
        category: broadcast.category,
        agreedPkr: bid.offerPkr,
        paymentMethod: broadcast.paymentMethod,
        etaOrSpeed: bid.etaText,
        stage: "matched",
        pinCode: pin,
        messages: [
          {
            id: crypto.randomUUID(),
            sender: "system",
            text: `Matched at PKR ${bid.offerPkr.toLocaleString("en-PK")} · Safety PIN ${pin}`,
            time: nowClock(),
          },
          {
            id: crypto.randomUUID(),
            sender: "counterpart",
            text: `Salam! Thank you for accepting. I'm on it right now!`,
            time: nowClock(),
          },
        ],
      };
      clearBroadcast();
      setActiveOrder(order);
      setOrderDrawerOpen(true);
      showToast({
        en: `Booked ${bid.providerName} for PKR ${bid.offerPkr.toLocaleString("en-PK")}!`,
        ur: `${bid.providerNameUr} کو بک کر لیا گیا!`,
      });
    },
    [broadcast, clearBroadcast, showToast],
  );

  const respondToCustomerRequest = useCallback(
    (req: OpenCustomerRequest, yourOfferPkr: number) => {
      const pin = String(Math.floor(1000 + Math.random() * 9000));
      const order: ActiveOrder = {
        id: `JOB-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
        roleWhenBooked: "provider",
        counterpartName: req.customerName,
        counterpartNameUr: req.customerName,
        counterpartInitials: req.customerInitials,
        avatarBg: "#16424a",
        avatarText: "#ffffff",
        title: req.title,
        category: req.category,
        agreedPkr: yourOfferPkr,
        paymentMethod: req.paymentMethod,
        etaOrSpeed: {
          en: "Client accepted your offer!",
          ur: "گاہک نے آپ کی آفر منظور کر لی!",
        },
        stage: "matched",
        pinCode: pin,
        messages: [
          {
            id: crypto.randomUUID(),
            sender: "system",
            text: `${req.customerName} locked your PKR ${yourOfferPkr.toLocaleString("en-PK")} offer (${req.paymentMethod}). Job PIN: ${pin}`,
            time: nowClock(),
          },
          {
            id: crypto.randomUUID(),
            sender: "counterpart",
            text: `Salam! Accepted your PKR ${yourOfferPkr.toLocaleString("en-PK")} offer. Location: ${req.location.en}`,
            time: nowClock(),
          },
        ],
      };
      setOpenRequests((prev) => prev.filter((r) => r.id !== req.id));
      setActiveOrder(order);
      setOrderDrawerOpen(true);
      showToast({
        en: `${req.customerName} accepted your PKR ${yourOfferPkr.toLocaleString("en-PK")} offer!`,
        ur: `${req.customerName} نے آپ کی آفر قبول کر لی! کام شروع کریں۔`,
      });
    },
    [showToast],
  );

  const publishMyService = useCallback(
    (input: {
      category: Exclude<CategoryId, "all">;
      deliveryKind: DeliveryKind;
      urgentReady: boolean;
      city: string;
      title: string;
      summary: string;
      startingPrice: number;
    }) => {
      const curProfile = readAccountStore().profile;
      const created: ServiceProviderListing = {
        id: `my-srv-${Date.now()}`,
        providerName: `${curProfile.name} (You)`,
        providerNameUr: `${curProfile.nameUr} (آپ)`,
        initials: curProfile.initials,
        avatarBg: "#c8f169",
        avatarText: "#112e28",
        personaTag: { en: "Dual-Role Member · Verified", ur: "تصدیق شدہ ممبر" },
        category: input.category,
        deliveryKind: input.deliveryKind,
        urgentReady: input.urgentReady,
        online: true,
        cnicVerified: curProfile.cnicVerified,
        city: input.city,
        cityUr: input.city === "Remote" ? "آن لائن" : input.city,
        area: {
          en: input.city === "Remote" ? "Online Delivery" : `${input.city} Metro`,
          ur: input.city === "Remote" ? "آن لائن ڈلیوری" : input.city,
        },
        etaOrSpeed: input.urgentReady
          ? { en: "Ready in ~15 min", ur: "15 منٹ میں دستیاب" }
          : { en: "Same-day response", ur: "آج ہی دستیاب" },
        distanceKm: input.deliveryKind === "onsite" ? 1.2 : undefined,
        title: { en: input.title, ur: input.title },
        summary: { en: input.summary, ur: input.summary },
        startingPrice: input.startingPrice,
        priceUnit: { en: "starting offer", ur: "ابتدائی ریٹ" },
        rating: 5.0,
        reviewsCount: 12,
        completedJobs: curProfile.completedAsProvider + 1,
        skills: [
          { en: "Fair Negotiation", ur: "مناسب ریٹ" },
          { en: "Fast Response", ur: "فوری رابطہ" },
        ],
        sampleReview: {
          author: "Verified FlexiWork Client",
          text: {
            en: "Super responsive and delivered exactly as promised.",
            ur: "بہترین اور بروقت کام، مکمل اطمینان!",
          },
        },
      };
      updateAccountStore((prev) => ({
        ...prev,
        customListings: [created, ...prev.customListings],
      }));
      showToast({
        en: "Your service is now LIVE in the FlexiWork marketplace!",
        ur: "آپ کی سروس اب فلیکسی ورک مارکیٹ میں لائیو ہے!",
      });
      return created;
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
        matched: "Order matched.",
        enroute: "Status updated: On the way / Setup in progress.",
        working: "PIN verified — active work underway.",
        completed: `Job marked complete! PKR ${prev.agreedPkr.toLocaleString("en-PK")} settled via ${prev.paymentMethod}.`,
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
              text: "Got it! Noted — keeping you updated right here.",
              time: nowClock(),
            },
          ],
        };
      });
    }, 850);
  }, []);

  const completeAndRateOrder = useCallback(
    (stars: number) => {
      if (!activeOrder) return;
      const amount = activeOrder.agreedPkr;
      const wasProvider = activeOrder.roleWhenBooked === "provider";
      updateAccountStore((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          earnedPkr: wasProvider
            ? prev.profile.earnedPkr + amount
            : prev.profile.earnedPkr,
          spentPkr: !wasProvider
            ? prev.profile.spentPkr + amount
            : prev.profile.spentPkr,
          completedAsProvider: wasProvider
            ? prev.profile.completedAsProvider + 1
            : prev.profile.completedAsProvider,
          bookedAsTaker: !wasProvider
            ? prev.profile.bookedAsTaker + 1
            : prev.profile.bookedAsTaker,
        },
      }));
      setActiveOrder(null);
      setOrderDrawerOpen(false);
      showToast(
        wasProvider
          ? {
              en: `PKR ${amount.toLocaleString("en-PK")} added to your FlexiWork wallet! (${stars}★ rating)`,
              ur: `روپے ${amount.toLocaleString("en-PK")} آپ کے والٹ میں شامل ہو گئے!`,
            }
          : {
              en: `Thank you for your ${stars}★ review! Order completed cleanly.`,
              ur: `${stars} اسٹار ریویو کا شکریہ! آرڈر کامیابی سے مکمل ہوا۔`,
            },
      );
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
      listings,
      openRequests,
      selectedListing,
      openOfferModal,
      closeOfferModal,
      bookListingWithOffer,
      broadcast,
      launchBroadcast,
      updateBroadcastPrice,
      clearBroadcast,
      acceptIncomingBid,
      respondToCustomerRequest,
      publishMyService,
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
      listings,
      openRequests,
      selectedListing,
      openOfferModal,
      closeOfferModal,
      bookListingWithOffer,
      broadcast,
      launchBroadcast,
      updateBroadcastPrice,
      clearBroadcast,
      acceptIncomingBid,
      respondToCustomerRequest,
      publishMyService,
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
