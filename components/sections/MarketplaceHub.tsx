"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  Flame,
  Globe2,
  MapPin,
  PlusCircle,
  Quote,
  Search,
  Sparkles,
  Star,
  Wallet,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { CategoryIcon } from "@/components/ui/CategoryIcon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import {
  categories,
  citiesList,
  formatPkrAmount,
  type CategoryId,
  type DeliveryKind,
} from "@/lib/marketplace-data";
import { useMarketplace } from "@/lib/marketplace-store";

export function MarketplaceHub({ standalone = false }: { standalone?: boolean }) {
  const { lang, t, pick } = useI18n();
  const {
    roleMode,
    setRoleMode,
    profile,
    toggleProviderOnline,
    listings,
    openRequests,
    openOfferModal,
    respondToCustomerRequest,
    publishMyService,
    withdrawEarnings,
  } = useMarketplace();
  const reduce = useReducedMotion();

  // Taker Filter State
  const [selectedCat, setSelectedCat] = useState<CategoryId>("all");
  const [query, setQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("All");
  const [deliveryFilter, setDeliveryFilter] = useState<"all" | "onsite" | "remote">("all");
  const [urgentOnly, setUrgentOnly] = useState(false);

  // Provider Publish Gig Form State
  const [newCat, setNewCat] = useState<Exclude<CategoryId, "all">>("electrician");
  const [newDelivery, setNewDelivery] = useState<DeliveryKind>("onsite");
  const [newUrgent, setNewUrgent] = useState(true);
  const [newCity, setNewCity] = useState("Lahore");
  const [newTitle, setNewTitle] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newPrice, setNewPrice] = useState(1500);
  const [justPublished, setJustPublished] = useState(false);

  const filteredListings = useMemo(() => {
    const q = query.trim().toLowerCase();
    return listings.filter((item) => {
      if (selectedCat !== "all" && item.category !== selectedCat) return false;
      if (cityFilter !== "All" && item.city !== cityFilter) return false;
      if (
        deliveryFilter === "onsite" &&
        item.deliveryKind !== "onsite" &&
        item.deliveryKind !== "hybrid"
      ) {
        return false;
      }
      if (
        deliveryFilter === "remote" &&
        item.deliveryKind !== "remote" &&
        item.deliveryKind !== "hybrid"
      ) {
        return false;
      }
      if (urgentOnly && !item.urgentReady) return false;
      if (!q) return true;

      const haystack = [
        item.providerName,
        item.providerNameUr,
        item.title.en,
        item.title.ur,
        item.summary.en,
        item.summary.ur,
        item.city,
        item.area.en,
        item.area.ur,
        ...item.skills.flatMap((s) => [s.en, s.ur]),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [listings, selectedCat, cityFilter, deliveryFilter, urgentOnly, query]);

  function handlePublishService(e: FormEvent) {
    e.preventDefault();
    if (newTitle.trim().length < 4) return;
    publishMyService({
      category: newCat,
      deliveryKind: newDelivery,
      urgentReady: newUrgent,
      city: newDelivery === "remote" ? "Remote" : newCity,
      title: newTitle.trim(),
      summary:
        newSummary.trim() ||
        t(
          "Verified FlexiWork professional offering fair rates and prompt delivery.",
          "تصدیق شدہ فلیکسی ورک ماہر — مناسب ریٹ اور فوری سروس۔",
        ),
      startingPrice: Math.max(400, Number(newPrice) || 1000),
    });
    setNewTitle("");
    setNewSummary("");
    setJustPublished(true);
  }

  return (
    <section
      id="marketplace"
      className={`mx-auto max-w-7xl px-4 sm:px-6 ${
        standalone ? "py-10" : "py-16 sm:py-24"
      }`}
    >
      {/* Section Header + Giant Dual-Role Banner */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-soft px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-teal">
            <Sparkles className="size-3.5" />
            {t("Dual-Mode Marketplace", "دوہری سہولت والی مارکیٹ")}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {roleMode === "taker"
              ? t(
                  "Hire trusted local pros & digital experts",
                  "قابلِ اعتماد مقامی کاریگر اور آن لائن ماہرین بک کریں",
                )
              : t(
                  "Accept live jobs & sell your skills",
                  "لائیو آرڈرز قبول کریں اور اپنے ہنر سے کمائیں",
                )}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {roleMode === "taker"
              ? t(
                  "Every profile is CNIC-verified with transparent starting rates. Book directly or propose your own price.",
                  "ہر پروفائل شناختی کارڈ سے تصدیق شدہ ہے۔ براہِ راست بک کریں یا اپنی مرضی کی آفر بھیجیں۔",
                )
              : t(
                  "Your single FlexiWork account lets you accept nearby urgent tasks or remote projects and withdraw straight to Raast, JazzCash, or EasyPaisa.",
                  "اسی ایک اکاؤنٹ سے قریبی یا آن لائن کام قبول کریں اور راست، جاز کیش یا ایزی پیسہ میں رقم نکلوائیں۔",
                )}
          </p>
        </Reveal>

        {/* Big Accessible Role Switcher */}
        <LayoutGroup id="hub-mode-switch">
          <div className="inline-grid grid-cols-2 rounded-2xl border border-[var(--line-strong)] bg-paper p-1.5 shadow-2xs sm:min-w-[390px]">
            <button
              type="button"
              onClick={() => setRoleMode("taker")}
              className={`relative flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-xs font-extrabold transition-colors sm:text-sm cursor-pointer ${
                roleMode === "taker" ? "text-white" : "text-muted hover:text-ink"
              }`}
            >
              {roleMode === "taker" ? (
                <motion.span
                  layoutId={reduce ? undefined : "hub-role-pill"}
                  className="absolute inset-0 rounded-xl bg-teal shadow-xs"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              ) : null}
              <Search className="relative z-10 size-4" />
              <span className="relative z-10">
                {t("I Need a Service", "مجھے خدمت چاہیے")}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setRoleMode("provider")}
              className={`relative flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-xs font-extrabold transition-colors sm:text-sm cursor-pointer ${
                roleMode === "provider"
                  ? "text-volt-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              {roleMode === "provider" ? (
                <motion.span
                  layoutId={reduce ? undefined : "hub-role-pill"}
                  className="absolute inset-0 rounded-xl bg-volt shadow-xs"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              ) : null}
              <BriefcaseBusiness className="relative z-10 size-4" />
              <span className="relative z-10">
                {t("I Offer Services", "میں خدمات دیتا ہوں")}
              </span>
            </button>
          </div>
        </LayoutGroup>
      </div>

      <AnimatePresence mode="wait">
        {roleMode === "taker" ? (
          /* ================= TAKER VIEW: HYBRID MARKETPLACE ================= */
          <motion.div
            key="taker-marketplace"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28 }}
            className="mt-8"
          >
            {/* Visual Category Dock */}
            <div
              className="flex gap-2.5 overflow-x-auto pb-3"
              role="tablist"
              aria-label={t("Service categories", "خدمات کی اقسام")}
            >
              {categories.map((c) => {
                const active = selectedCat === c.id;
                const count =
                  c.id === "all"
                    ? listings.length
                    : listings.filter((l) => l.category === c.id).length;

                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCat(c.id)}
                    className={`group flex shrink-0 items-center gap-2.5 rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                      active
                        ? "border-teal bg-teal text-white shadow-sm"
                        : "border-[var(--line-strong)] bg-white text-ink hover:border-teal hover:bg-teal-soft/30"
                    }`}
                  >
                    <span
                      className="grid size-9 place-items-center rounded-xl transition-transform group-hover:scale-105"
                      style={{
                        backgroundColor: active ? "rgba(255,255,255,0.16)" : c.bgTint,
                        color: active ? "#ffffff" : c.accent,
                      }}
                    >
                      <CategoryIcon category={c.id} className="size-4" />
                    </span>
                    <span>
                      <span className="block text-xs font-extrabold sm:text-sm">
                        {pick(c.label)}
                      </span>
                      <span
                        className={`block text-[11px] font-medium ${
                          active ? "text-white/75" : "text-muted"
                        }`}
                      >
                        {count} {t("verified", "ماہرین")}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search & Smart Filters Bar */}
            <div className="mt-4 grid gap-3 rounded-3xl border border-[var(--line)] bg-white p-3.5 shadow-2xs lg:grid-cols-12 lg:items-center">
              <div className="relative lg:col-span-5">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t(
                    "Search electrician, plumber, React, video edit, cleaning…",
                    "تلاش کریں: الیکٹریشن، پلمبر، صفائی، پروگرامر، ویڈیو…",
                  )}
                  className="min-h-11 w-full rounded-2xl border border-[var(--line)] bg-[#faf8f3] pr-4 pl-10 text-sm text-ink outline-none focus:border-teal focus:bg-white"
                />
              </div>

              {/* Doorstep vs Remote Segment */}
              <div className="flex rounded-2xl bg-paper p-1 lg:col-span-4">
                {(
                  [
                    { id: "all", label: t("All", "سب") },
                    { id: "onsite", label: t("Doorstep Pros", "گھر پر آمد") },
                    { id: "remote", label: t("Online / Digital", "آن لائن") },
                  ] as const
                ).map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => setDeliveryFilter(seg.id)}
                    className={`min-h-9 flex-1 rounded-xl px-2.5 text-xs font-bold transition-colors cursor-pointer ${
                      deliveryFilter === seg.id
                        ? "bg-white text-teal shadow-2xs"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {seg.label}
                  </button>
                ))}
              </div>

              {/* City + Urgent Toggle */}
              <div className="flex items-center gap-2 lg:col-span-3">
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  aria-label={t("Filter by city", "شہر منتخب کریں")}
                  className="min-h-11 flex-1 rounded-2xl border border-[var(--line)] bg-[#faf8f3] px-3 text-xs font-bold text-ink outline-none focus:border-teal"
                >
                  {citiesList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === "ur" ? c.ur : c.en}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => setUrgentOnly((v) => !v)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-1 rounded-2xl border px-3 text-xs font-bold transition-colors cursor-pointer ${
                    urgentOnly
                      ? "border-coral bg-coral text-white"
                      : "border-[var(--line)] bg-[#faf8f3] text-ink hover:border-coral"
                  }`}
                >
                  <Flame className="size-3.5" />
                  {t("Urgent", "فوری")}
                </button>
              </div>
            </div>

            {/* Cards Grid */}
            {filteredListings.length === 0 ? (
              <div className="mt-8 rounded-3xl border border-dashed border-[var(--line-strong)] bg-white p-12 text-center">
                <p className="font-display text-lg font-bold text-ink">
                  {t(
                    "No matching services for this filter",
                    "اس فلٹر میں کوئی سروس نہیں ملی",
                  )}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {t(
                    "Reset filters or post your custom request above so nearby pros can bid.",
                    "فلٹر ری سیٹ کریں یا اوپر اپنی ضرورت پوسٹ کریں۔",
                  )}
                </p>
                <MagneticButton
                  variant="soft"
                  className="mt-4"
                  onClick={() => {
                    setSelectedCat("all");
                    setQuery("");
                    setCityFilter("All");
                    setDeliveryFilter("all");
                    setUrgentOnly(false);
                  }}
                >
                  {t("Show All Verified Pros", "تمام ماہرین دکھائیں")}
                </MagneticButton>
              </div>
            ) : (
              <div className="mt-7 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredListings.map((item, idx) => {
                  const catMeta = categories.find((c) => c.id === item.category);
                  return (
                    <motion.article
                      layout
                      key={item.id}
                      initial={reduce ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                      className="card-elevated group flex flex-col justify-between rounded-[1.75rem] p-5"
                    >
                      <div>
                        {/* Top Badges: Category + Urgent / Remote */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold"
                            style={{
                              backgroundColor: catMeta?.bgTint ?? "#e3eff1",
                              color: catMeta?.accent ?? "#16424a",
                            }}
                          >
                            <CategoryIcon category={item.category} className="size-3.5" />
                            {catMeta ? pick(catMeta.short) : item.category}
                          </span>

                          <div className="flex items-center gap-1.5">
                            {item.urgentReady ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-coral-soft px-2.5 py-1 text-[11px] font-extrabold text-coral">
                                <Flame className="size-3" />
                                {t("Urgent Ready", "فوری دستیاب")}
                              </span>
                            ) : null}
                            <span className="inline-flex items-center gap-1 rounded-full bg-paper px-2.5 py-1 text-[11px] font-bold text-ink">
                              {item.deliveryKind === "remote" ? (
                                <Globe2 className="size-3 text-teal" />
                              ) : (
                                <MapPin className="size-3 text-teal" />
                              )}
                              {lang === "ur" ? item.cityUr : item.city}
                            </span>
                          </div>
                        </div>

                        {/* Provider Identity */}
                        <div className="mt-4 flex items-center gap-3">
                          <div className="relative">
                            <div
                              className="grid size-13 place-items-center rounded-2xl font-display text-base font-extrabold shadow-2xs"
                              style={{
                                backgroundColor: item.avatarBg,
                                color: item.avatarText,
                              }}
                            >
                              {item.initials}
                            </div>
                            {item.online ? (
                              <span
                                className="absolute -right-0.5 -bottom-0.5 size-3.5 rounded-full border-2 border-white bg-emerald"
                                title="Online now"
                              />
                            ) : null}
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <h3 className="truncate font-display text-base font-extrabold text-ink">
                                {lang === "ur"
                                  ? item.providerNameUr
                                  : item.providerName}
                              </h3>
                              {item.cnicVerified ? (
                                <BadgeCheck
                                  className="size-4 shrink-0 text-emerald"
                                  aria-label="CNIC Verified"
                                />
                              ) : null}
                            </div>
                            <p className="truncate text-xs font-medium text-muted">
                              {pick(item.personaTag)}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="inline-flex items-center gap-1 text-xs font-extrabold text-ink">
                              <Star className="size-3.5 fill-amber text-amber" />
                              {item.rating}
                            </p>
                            <p className="text-[11px] text-muted">
                              {item.completedJobs} {t("jobs", "کام")}
                            </p>
                          </div>
                        </div>

                        {/* Service Title & Summary */}
                        <h4 className="mt-4 font-display text-[1.05rem] leading-snug font-bold text-ink group-hover:text-teal">
                          {pick(item.title)}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          {pick(item.summary)}
                        </p>

                        {/* ETA & Distance Bar */}
                        <div className="mt-3 flex flex-wrap items-center gap-3 text-xs font-semibold text-teal">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="size-3.5" />
                            {pick(item.etaOrSpeed)}
                          </span>
                          {item.distanceKm ? (
                            <span className="text-muted">
                              · {item.distanceKm} km · {pick(item.area)}
                            </span>
                          ) : (
                            <span className="text-muted">· {pick(item.area)}</span>
                          )}
                        </div>

                        {/* Skill Tags */}
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.skills.map((sk) => (
                            <span
                              key={sk.en}
                              className="rounded-lg border border-[var(--line)] bg-[#faf8f3] px-2.5 py-1 text-[11px] font-semibold text-ink"
                            >
                              {pick(sk)}
                            </span>
                          ))}
                        </div>

                        {/* Mini Review Quote */}
                        <blockquote className="mt-4 rounded-2xl bg-paper/80 px-3.5 py-2.5 text-xs text-muted">
                          <p className="line-clamp-2 flex items-start gap-1.5">
                            <Quote className="mt-0.5 size-3.5 shrink-0 text-teal/60" />
                            <span>{pick(item.sampleReview.text)}</span>
                          </p>
                          <footer className="mt-1 text-[11px] font-bold text-ink">
                            — {item.sampleReview.author}
                          </footer>
                        </blockquote>
                      </div>

                      {/* Price & Offer CTA Footer */}
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted">
                            {pick(item.priceUnit)}
                          </span>
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-display text-xl font-extrabold text-teal">
                              {formatPkrAmount(item.startingPrice, lang)}
                            </span>
                            <span className="rounded-md bg-volt-soft px-1.5 py-0.5 text-[10px] font-bold text-volt-ink">
                              {t("Negotiable", "قابلِ گفت و شنید")}
                            </span>
                          </div>
                        </div>

                        <MagneticButton
                          variant="primary"
                          className="min-h-11 px-4 text-xs"
                          onClick={() => openOfferModal(item)}
                        >
                          {t("Hire / Offer", "بک / آفر دیں")}
                          <ArrowUpRight className="size-3.5" />
                        </MagneticButton>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </motion.div>
        ) : (
          /* ================= PROVIDER VIEW: LIVE RADAR & GIG STUDIO ================= */
          <motion.div
            key="provider-studio"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.28 }}
            className="mt-8 grid gap-6 lg:grid-cols-12"
          >
            {/* Left 7 Cols: Live Incoming Customer Requests (inDrive Provider Feed) */}
            <div className="grid content-start gap-4 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[var(--line-strong)] bg-white p-5 shadow-2xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`size-2.5 rounded-full ${
                        profile.providerOnline ? "bg-emerald" : "bg-muted"
                      }`}
                    />
                    <h3 className="font-display text-lg font-extrabold text-ink">
                      {t(
                        "Live Customer Requests Near You & Online",
                        "آپ کے قریب اور آن لائن لائیو گاہکوں کی درخواستیں",
                      )}
                    </h3>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    {t(
                      "Accept a customer's offered PKR price immediately, or tap a counter-offer pill.",
                      "گاہک کا دیا ہوا ریٹ قبول کریں یا ایک کلک میں اپنی کاؤنٹر آفر بھیجیں۔",
                    )}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={toggleProviderOnline}
                  className={`min-h-10 rounded-full px-4 text-xs font-extrabold transition-colors cursor-pointer ${
                    profile.providerOnline
                      ? "bg-emerald text-white"
                      : "border border-[var(--line-strong)] bg-paper text-ink"
                  }`}
                >
                  {profile.providerOnline
                    ? t("● Accepting Jobs", "● کام کے لیے آن لائن")
                    : t("Go Online", "آن لائن ہوں")}
                </button>
              </div>

              {openRequests.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-[var(--line-strong)] bg-white p-10 text-center">
                  <p className="font-display text-lg font-bold text-ink">
                    {t(
                      "You accepted all current requests!",
                      "آپ نے تمام موجودہ آرڈرز قبول کر لیے ہیں!",
                    )}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {t(
                      "Check your Live Order drawer at the top right, or publish a new service card.",
                      "اوپر دائیں جانب اپنا جاری آرڈر دیکھیں یا نئی سروس شامل کریں۔",
                    )}
                  </p>
                </div>
              ) : (
                openRequests.map((req) => {
                  const catMeta = categories.find((c) => c.id === req.category);
                  return (
                    <motion.article
                      layout
                      key={req.id}
                      className="card-elevated rounded-3xl p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="grid size-11 place-items-center rounded-2xl bg-teal font-display text-sm font-bold text-volt">
                            {req.customerInitials}
                          </div>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="font-display text-sm font-extrabold text-ink">
                                {req.customerName}
                              </p>
                              <span className="rounded-full bg-paper px-2.5 py-0.5 text-[10px] font-bold text-muted">
                                {pick(req.customerBadge)}
                              </span>
                              {req.urgent ? (
                                <span className="inline-flex items-center gap-1 rounded-full bg-coral-soft px-2.5 py-0.5 text-[10px] font-extrabold text-coral">
                                  <Flame className="size-3" />
                                  {t("Urgent", "فوری")}
                                </span>
                              ) : null}
                            </div>
                            <p className="mt-0.5 text-xs text-muted">
                              {pick(req.postedAgo)} · {pick(req.location)}
                              {req.distanceKm ? ` (${req.distanceKm} km)` : ""}
                            </p>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted">
                            {t("Client Offer", "گاہک کی آفر")} · {req.paymentMethod}
                          </span>
                          <p className="font-display text-2xl font-extrabold text-teal">
                            {formatPkrAmount(req.budgetPkr, lang)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3.5 rounded-2xl bg-[#faf8f3] p-3.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-teal">
                          <CategoryIcon category={req.category} className="size-3.5" />
                          <span>{catMeta ? pick(catMeta.label) : req.category}</span>
                        </div>
                        <h4 className="mt-1 font-display text-base font-bold text-ink">
                          {pick(req.title)}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          {pick(req.detail)}
                        </p>
                      </div>

                      {/* 1-Tap Accept or Counter-Offer Buttons */}
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <MagneticButton
                          variant="primary"
                          className="min-h-11 flex-1 text-xs"
                          onClick={() =>
                            respondToCustomerRequest(req, req.budgetPkr)
                          }
                        >
                          {t("Accept", "قبول کریں")}{" "}
                          {formatPkrAmount(req.budgetPkr, lang)}
                        </MagneticButton>

                        {[200, 500].map((bump) => (
                          <button
                            key={bump}
                            type="button"
                            onClick={() =>
                              respondToCustomerRequest(req, req.budgetPkr + bump)
                            }
                            className="min-h-11 rounded-full border border-[var(--line-strong)] bg-white px-4 text-xs font-extrabold text-ink transition-colors hover:border-teal hover:bg-teal-soft/40 cursor-pointer"
                          >
                            {t("Counter", "کاؤنٹر")}{" "}
                            {formatPkrAmount(req.budgetPkr + bump, lang)}
                          </button>
                        ))}
                      </div>
                    </motion.article>
                  );
                })
              )}
            </div>

            {/* Right 5 Cols: Publish Service Studio + Instant Raast Wallet */}
            <div className="grid content-start gap-5 lg:col-span-5">
              {/* Unified Wallet Card */}
              <article className="rounded-3xl bg-teal p-6 text-white shadow-[var(--shadow)]">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-volt">
                    <Wallet className="size-4" />
                    {t("Unified FlexiWork Wallet", "آپ کا فلیکسی ورک والٹ")}
                  </span>
                  <span className="rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-bold">
                    {t("0% Withdrawal Fee", "بغیر کٹوتی منتقلی")}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/10 p-3.5">
                    <p className="text-[11px] text-white/75">
                      {t("Earned as Provider", "بطور فراہم کنندہ کمائی")}
                    </p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-volt">
                      {formatPkrAmount(profile.earnedPkr, lang)}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-3.5">
                    <p className="text-[11px] text-white/75">
                      {t("Spent as Taker", "بطور کسٹمر خرچ")}
                    </p>
                    <p className="mt-1 font-display text-xl font-bold text-white">
                      {formatPkrAmount(profile.spentPkr, lang)}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs text-white/75">
                    {t(
                      "Instant cashout to your account:",
                      "فوری رقم نکلوائیں:",
                    )}
                  </p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(["Raast", "JazzCash", "EasyPaisa"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        disabled={profile.earnedPkr <= 0}
                        onClick={() => withdrawEarnings(m)}
                        className="min-h-10 rounded-xl bg-volt px-3 text-xs font-extrabold text-volt-ink transition-opacity hover:brightness-97 disabled:opacity-40 cursor-pointer"
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </article>

              {/* Publish Your Own Service Card */}
              <form
                onSubmit={handlePublishService}
                className="rounded-3xl border border-[var(--line-strong)] bg-white p-6 shadow-2xs"
              >
                <div className="flex items-center gap-2">
                  <PlusCircle className="size-5 text-teal" />
                  <h3 className="font-display text-lg font-extrabold text-ink">
                    {t(
                      "List Your Skill in the Marketplace",
                      "اپنا ہنر / سروس مارکیٹ میں شامل کریں",
                    )}
                  </h3>
                </div>
                <p className="mt-1 text-xs text-muted">
                  {t(
                    "Whether you fix wiring, edit videos, teach Maths, or write code — publish once and start getting offers.",
                    "خواہ آپ الیکٹریشن ہوں، ویڈیو ایڈیٹر، ٹیوٹر یا پروگرامر — اپنی سروس پبلش کریں۔",
                  )}
                </p>

                <div className="mt-4 grid gap-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="text-xs font-bold text-ink">
                      {t("Category", "شعبہ")}
                      <select
                        value={newCat}
                        onChange={(e) =>
                          setNewCat(
                            e.target.value as Exclude<CategoryId, "all">,
                          )
                        }
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#faf8f3] px-3 text-xs font-semibold text-ink"
                      >
                        {categories
                          .filter((c) => c.id !== "all")
                          .map((c) => (
                            <option key={c.id} value={c.id}>
                              {pick(c.label)}
                            </option>
                          ))}
                      </select>
                    </label>

                    <label className="text-xs font-bold text-ink">
                      {t("Mode", "سروس کا طریقہ")}
                      <select
                        value={newDelivery}
                        onChange={(e) =>
                          setNewDelivery(e.target.value as DeliveryKind)
                        }
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#faf8f3] px-3 text-xs font-semibold text-ink"
                      >
                        <option value="onsite">
                          {t("Doorstep / On-Site", "گاہک کے مقام پر")}
                        </option>
                        <option value="remote">
                          {t("Online / Remote", "آن لائن / ریموٹ")}
                        </option>
                        <option value="hybrid">
                          {t("Both (Hybrid)", "دونوں")}
                        </option>
                      </select>
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="text-xs font-bold text-ink">
                      {t("City", "شہر")}
                      <select
                        value={newCity}
                        onChange={(e) => setNewCity(e.target.value)}
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#faf8f3] px-3 text-xs font-semibold text-ink"
                      >
                        {citiesList
                          .filter((c) => c.id !== "All")
                          .map((c) => (
                            <option key={c.id} value={c.id}>
                              {lang === "ur" ? c.ur : c.en}
                            </option>
                          ))}
                      </select>
                    </label>

                    <label className="text-xs font-bold text-ink">
                      {t("Starting Price (PKR)", "ابتدائی ریٹ (روپے)")}
                      <input
                        type="number"
                        min={400}
                        step={100}
                        value={newPrice}
                        onChange={(e) => setNewPrice(Number(e.target.value))}
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#faf8f3] px-3 text-xs font-bold text-ink"
                      />
                    </label>
                  </div>

                  <label className="text-xs font-bold text-ink">
                    {t("Service Title", "سروس کا عنوان")}
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder={t(
                        "e.g. Fast Inverter AC Repair & Gas Refill / Python & Next.js Dev",
                        "مثلاً فوری الیکٹریشن سروس / پروفیشنل ویڈیو ایڈیٹنگ",
                      )}
                      className="mt-1 min-h-11 w-full rounded-xl border border-[var(--line-strong)] bg-[#faf8f3] px-3.5 text-sm font-normal text-ink outline-none focus:border-teal focus:bg-white"
                    />
                  </label>

                  <label className="text-xs font-bold text-ink">
                    {t("What's included?", "مختصر تفصیل")}
                    <textarea
                      rows={2}
                      value={newSummary}
                      onChange={(e) => setNewSummary(e.target.value)}
                      placeholder={t(
                        "Tools, turnaround speed, or warranty details…",
                        "اپنے تجربے یا کام کی رفتار کے بارے میں لکھیں…",
                      )}
                      className="mt-1 w-full rounded-xl border border-[var(--line-strong)] bg-[#faf8f3] px-3.5 py-2 text-xs font-normal text-ink outline-none focus:border-teal focus:bg-white"
                    />
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newUrgent}
                      onChange={(e) => setNewUrgent(e.target.checked)}
                      className="size-4 accent-teal"
                    />
                    {t(
                      "Available for urgent 15–30 min requests",
                      "فوری (15 تا 30 منٹ) آرڈرز کے لیے دستیاب",
                    )}
                  </label>

                  <MagneticButton type="submit" variant="primary" className="w-full">
                    {t("Publish My Service Live", "میری سروس لائیو پبلش کریں")}
                  </MagneticButton>

                  {justPublished ? (
                    <div className="flex items-center justify-between rounded-2xl bg-emerald-soft px-3.5 py-2.5 text-xs font-bold text-emerald">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="size-4" />
                        {t("Published to marketplace!", "مارکیٹ میں شامل ہو گئی!")}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setJustPublished(false);
                          setRoleMode("taker");
                        }}
                        className="underline cursor-pointer"
                      >
                        {t("View card →", "کارڈ دیکھیں ←")}
                      </button>
                    </div>
                  ) : null}
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
