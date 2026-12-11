"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Flame,
  Globe2,
  MapPin,
  MessageSquareHeart,
  PlusCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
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
  type SortOption,
} from "@/lib/marketplace-data";
import { useMarketplace } from "@/lib/marketplace-store";
import { springPop } from "@/lib/motion";

export function MarketplaceHub({ standalone = false }: { standalone?: boolean }) {
  const { lang, t, pick } = useI18n();
  const {
    roleMode,
    setRoleMode,
    listings,
    myPostedListings,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    cityFilter,
    setCityFilter,
    sortBy,
    setSortBy,
    openOfferModal,
    publishMyService,
    removeMyService,
  } = useMarketplace();
  const reduce = useReducedMotion();

  const [deliveryFilter, setDeliveryFilter] = useState<"all" | "onsite" | "remote">("all");
  const [urgentOnly, setUrgentOnly] = useState(false);

  // Provider Direct Service Posting State
  const [newName, setNewName] = useState("");
  const [newCat, setNewCat] = useState<Exclude<CategoryId, "all">>("electrician");
  const [newDelivery, setNewDelivery] = useState<DeliveryKind>("onsite");
  const [newUrgent, setNewUrgent] = useState(true);
  const [newCity, setNewCity] = useState("Lahore");
  const [newTitle, setNewTitle] = useState("");
  const [newSummary, setNewSummary] = useState("");
  const [newSkills, setNewSkills] = useState("");
  const [newPrice, setNewPrice] = useState(1500);
  const [justPublished, setJustPublished] = useState(false);

  const sortedAndFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = listings.filter((item) => {
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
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

    return [...filtered].sort((a, b) => {
      if (sortBy === "top-rated") {
        return b.rating - a.rating || b.reviewsCount - a.reviewsCount;
      }
      if (sortBy === "most-reviewed") {
        return b.reviewsCount - a.reviewsCount || b.rating - a.rating;
      }
      if (sortBy === "lowest-price") {
        return a.startingPrice - b.startingPrice;
      }
      return a.etaMinutes - b.etaMinutes;
    });
  }, [
    listings,
    selectedCategory,
    cityFilter,
    deliveryFilter,
    urgentOnly,
    searchQuery,
    sortBy,
  ]);

  function handlePublishService(e: FormEvent) {
    e.preventDefault();
    if (newTitle.trim().length < 3) return;
    publishMyService({
      providerDisplayName: newName,
      category: newCat,
      deliveryKind: newDelivery,
      urgentReady: newUrgent,
      city: newDelivery === "remote" ? "Remote" : newCity,
      title: newTitle.trim(),
      summary:
        newSummary.trim() ||
        t(
          "Verified FlexiWork professional delivering reliable, top-quality service.",
          "تصدیق شدہ فلیکسی ورک ماہر — معیاری اور بروقت سروس۔",
        ),
      startingPrice: Math.max(300, Number(newPrice) || 1000),
      skillsCsv: newSkills,
    });
    setNewName("");
    setNewTitle("");
    setNewSummary("");
    setNewSkills("");
    setJustPublished(true);
  }

  const sortOptions: { id: SortOption; label: string; emoji: string }[] = [
    {
      id: "top-rated",
      emoji: "⭐",
      label: t("Highest Rated", "سب سے بہترین ریٹنگ"),
    },
    {
      id: "most-reviewed",
      emoji: "💬",
      label: t("Most Reviews", "سب سے زیادہ ریویوز"),
    },
    {
      id: "fastest",
      emoji: "⚡",
      label: t("Fastest Available", "سب سے تیز دستیاب"),
    },
    {
      id: "lowest-price",
      emoji: "🏷️",
      label: t("Lowest Price", "کم ترین ریٹ"),
    },
  ];

  return (
    <section
      id="marketplace"
      className={`mx-auto max-w-7xl px-4 sm:px-6 ${
        standalone ? "py-10" : "py-16 sm:py-22"
      }`}
    >
      {/* Header + Cute Dual-Role Switcher */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-butter px-3.5 py-1 text-xs font-extrabold text-[#8a4b00]">
              <Sparkles className="size-3.5" />
              {roleMode === "taker"
                ? t("Any Job · Any Service", "ہر قسم کی جاب · ہر قسم کی سروس")
                : t("Get Any Kind of Job · Post Your Skill", "کوئی بھی جاب حاصل کریں · سروس لگائیں")}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-3 py-1 text-xs font-extrabold text-emerald">
              <ShieldCheck className="size-3.5" />
              {t("All Users Verified", "تمام صارفین تصدیق شدہ")}
            </span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {roleMode === "taker"
              ? t(
                  "From Electricians, Baristas & Cashiers to Freelance Pros",
                  "الیکٹریشن، بارسٹا اور کیشیئر سے لے کر فری لانس ماہرین تک",
                )
              : t(
                  "Post the service you offer — get any kind of job!",
                  "اپنی سروس پوسٹ کریں — ہر قسم کا کام اور جاب حاصل کریں!",
                )}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {roleMode === "taker"
              ? t(
                  "Every user on FlexiWork is verified. Search any on-site job/service or freelance skill, compare ★ reviews & ratings, and tap Continue.",
                  "فلیکسی ورک پر ہر صارف تصدیق شدہ ہے۔ مقامی خدمات، کیفے/اسٹور اسٹاف یا فری لانس ماہرین تلاش کریں، ریویوز دیکھیں اور آگے بڑھیں۔",
                )
              : t(
                  "Whether you're an electrician, barista, cashier, video editor, or programmer — post your service directly and appear in search immediately.",
                  "خواہ آپ الیکٹریشن ہوں، بارسٹا، کیشیئر، ویڈیو ایڈیٹر یا پروگرامر — اپنی سروس سیدھا پوسٹ کریں۔",
                )}
          </p>
        </Reveal>

        {/* Adorable Dual-Role Pill Switcher */}
        <Reveal delay={0.06}>
          <LayoutGroup id="hub-cute-switch">
            <div className="inline-grid grid-cols-2 rounded-full border-2 border-[var(--line-strong)] bg-white p-1.5 shadow-2xs sm:min-w-[400px]">
              <button
                type="button"
                onClick={() => setRoleMode("taker")}
                className={`relative flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-xs font-extrabold transition-colors sm:text-sm cursor-pointer ${
                  roleMode === "taker" ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {roleMode === "taker" ? (
                  <motion.span
                    layoutId={reduce ? undefined : "hub-cute-pill"}
                    className="absolute inset-0 rounded-full bg-teal"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ) : null}
                <Search className="relative z-10 size-4" />
                <span className="relative z-10">
                  {t("Get Any Service", "کوئی بھی سروس لیں")}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRoleMode("provider")}
                className={`relative flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-xs font-extrabold transition-colors sm:text-sm cursor-pointer ${
                  roleMode === "provider" ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {roleMode === "provider" ? (
                  <motion.span
                    layoutId={reduce ? undefined : "hub-cute-pill"}
                    className="absolute inset-0 rounded-full bg-coral"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ) : null}
                <PlusCircle className="relative z-10 size-4" />
                <span className="relative z-10">
                  {t("Post Service / Get Job", "سروس لگائیں / جاب لیں")}
                </span>
              </button>
            </div>
          </LayoutGroup>
        </Reveal>
      </div>

      <AnimatePresence mode="wait">
        {roleMode === "taker" ? (
          /* ================= TAKER: SEARCH, REVIEWS & CONTINUE ================= */
          <motion.div
            key="taker-directory"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-8"
          >
            {/* Cute Pastel Category Pills Dock with Scroll Pop */}
            <div
              className="flex gap-2.5 overflow-x-auto pb-3"
              role="tablist"
              aria-label={t("Service categories", "خدمات کی اقسام")}
            >
              {categories.map((c, idx) => {
                const active = selectedCategory === c.id;
                const count =
                  c.id === "all"
                    ? listings.length
                    : listings.filter((l) => l.category === c.id).length;

                return (
                  <motion.button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    initial={reduce ? false : { opacity: 0, scale: 0.84, y: 18 }}
                    whileInView={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.15 }}
                    transition={{ ...springPop, delay: Math.min(idx * 0.03, 0.24) }}
                    whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
                    whileTap={reduce ? undefined : { scale: 0.96 }}
                    onClick={() => setSelectedCategory(c.id)}
                    style={{
                      backgroundColor: active ? "#16424a" : c.bgTint,
                      color: active ? "#ffffff" : c.accent,
                    }}
                    className="flex shrink-0 items-center gap-2.5 rounded-2xl border border-black/6 px-4 py-3 text-left shadow-2xs transition-colors cursor-pointer"
                  >
                    <span className="text-lg leading-none">{c.emoji}</span>
                    <span>
                      <span className="block text-xs font-extrabold sm:text-sm">
                        {pick(c.label)}
                      </span>
                      <span
                        className={`block text-[11px] font-semibold ${
                          active ? "text-white/80" : "opacity-75"
                        }`}
                      >
                        {count} {t("verified", "تصدیق شدہ")}
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Search + Filters + Sort by Reviews Bar */}
            <Reveal className="mt-4 rounded-[1.75rem] border-2 border-[var(--line)] bg-white p-4 shadow-2xs">
              <div className="grid gap-3 lg:grid-cols-12 lg:items-center">
                <div className="relative lg:col-span-5">
                  <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-teal" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t(
                      "Search Electrician, Barista, Cashier, Editing, Programming…",
                      "تلاش کریں: الیکٹریشن، بارسٹا، کیشیئر، ایڈیٹنگ، پروگرامنگ…",
                    )}
                    className="min-h-11 w-full rounded-full border border-[var(--line-strong)] bg-[#fffdf9] pr-4 pl-11 text-sm font-medium text-ink outline-none focus:border-teal"
                  />
                </div>

                {/* On-Site Jobs & Services vs Freelance Segment */}
                <div className="flex rounded-full bg-paper p-1 lg:col-span-4">
                  {(
                    [
                      { id: "all", label: t("All", "سب") },
                      { id: "onsite", label: t("🏠 On-Site & Shifts", "🏠 مقامی و شفٹ") },
                      { id: "remote", label: t("💻 Freelance", "💻 فری لانس") },
                    ] as const
                  ).map((seg) => (
                    <button
                      key={seg.id}
                      type="button"
                      onClick={() => setDeliveryFilter(seg.id)}
                      className={`min-h-9 flex-1 rounded-full px-2.5 text-xs font-extrabold transition-colors cursor-pointer ${
                        deliveryFilter === seg.id
                          ? "bg-white text-teal shadow-2xs"
                          : "text-muted hover:text-ink"
                      }`}
                    >
                      {seg.label}
                    </button>
                  ))}
                </div>

                {/* City + Urgent */}
                <div className="flex items-center gap-2 lg:col-span-3">
                  <select
                    value={cityFilter}
                    onChange={(e) => setCityFilter(e.target.value)}
                    aria-label={t("Filter by city", "شہر منتخب کریں")}
                    className="min-h-11 flex-1 rounded-full border border-[var(--line-strong)] bg-[#fffdf9] px-3.5 text-xs font-bold text-ink outline-none focus:border-teal"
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
                    className={`inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full border px-3.5 text-xs font-extrabold transition-colors cursor-pointer ${
                      urgentOnly
                        ? "border-coral bg-coral text-white"
                        : "border-[var(--line-strong)] bg-[#fffdf9] text-ink hover:border-coral"
                    }`}
                  >
                    <Flame className="size-3.5" />
                    {t("Urgent", "فوری")}
                  </button>
                </div>
              </div>

              {/* Sort by Reviews & Ratings Strip */}
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-xs font-bold text-muted">
                    {t("Rank selection by:", "ترتیب دیں:")}
                  </span>
                  {sortOptions.map((opt) => {
                    const active = sortBy === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSortBy(opt.id)}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
                          active
                            ? "bg-butter text-[#7c4200] ring-1 ring-amber/40"
                            : "bg-paper/70 text-muted hover:text-ink"
                        }`}
                      >
                        <span>{opt.emoji}</span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald">
                  <BadgeCheck className="size-3.5" />
                  {sortedAndFiltered.length}{" "}
                  {t("verified pros ready", "تصدیق شدہ ماہرین دستیاب")}
                </span>
              </div>
            </Reveal>

            {/* Service Cards Grid with Scroll Pop Animations */}
            {sortedAndFiltered.length === 0 ? (
              <Reveal className="mt-8 rounded-[2rem] border-2 border-dashed border-[var(--line-strong)] bg-white p-12 text-center">
                <p className="text-3xl">🔍</p>
                <p className="mt-2 font-display text-lg font-extrabold text-ink">
                  {t(
                    "No services matched that search",
                    "اس تلاش کے مطابق کوئی سروس نہیں ملی",
                  )}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {t(
                    "Clear filters to browse all verified professionals.",
                    "تمام تصدیق شدہ ماہرین دیکھنے کے لیے فلٹر صاف کریں۔",
                  )}
                </p>
                <MagneticButton
                  variant="soft"
                  className="mt-4"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                    setCityFilter("All");
                    setDeliveryFilter("all");
                    setUrgentOnly(false);
                  }}
                >
                  {t("Reset Search & Filters", "تمام خدمات دکھائیں")}
                </MagneticButton>
              </Reveal>
            ) : (
              <div className="mt-7 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {sortedAndFiltered.map((item, idx) => {
                  const catMeta = categories.find((c) => c.id === item.category);
                  const topReview = item.reviews[0];

                  return (
                    <motion.article
                      key={item.id}
                      initial={
                        reduce
                          ? false
                          : { opacity: 0, scale: 0.86, y: 32 }
                      }
                      whileInView={
                        reduce
                          ? undefined
                          : { opacity: 1, scale: 1, y: 0 }
                      }
                      whileHover={
                        reduce
                          ? undefined
                          : { y: -5, scale: 1.014 }
                      }
                      viewport={{
                        once: false,
                        amount: 0.12,
                        margin: "0px 0px -24px 0px",
                      }}
                      transition={{
                        ...springPop,
                        delay: (idx % 3) * 0.06,
                      }}
                      className="card-cute group flex flex-col justify-between rounded-[2rem] p-5"
                    >
                      <div>
                        {/* Cute Top Ribbon */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
                            style={{
                              backgroundColor: catMeta?.bgTint ?? "#e3f3f5",
                              color: catMeta?.accent ?? "#16424a",
                            }}
                          >
                            <span>{catMeta?.emoji}</span>
                            {catMeta ? pick(catMeta.short) : item.category}
                          </span>

                          <div className="flex items-center gap-1.5">
                            {item.isMine ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-volt px-2.5 py-1 text-[11px] font-extrabold text-volt-ink">
                                ✨ {t("Posted by You", "آپ کی سروس")}
                              </span>
                            ) : idx === 0 && sortBy === "top-rated" ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-butter px-2.5 py-1 text-[11px] font-extrabold text-[#8a4b00]">
                                🏆 {t("Top Pick", "بہترین انتخاب")}
                              </span>
                            ) : null}

                            {item.urgentReady ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-coral-soft px-2.5 py-1 text-[11px] font-extrabold text-coral">
                                ⚡ {t("Urgent", "فوری")}
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-full bg-lavender px-2.5 py-1 text-[11px] font-extrabold text-[#4c1d95]">
                                💻 {t("Freelance", "فری لانس")}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Verified Provider Profile Row */}
                        <div className="mt-4 flex items-center gap-3">
                          <div className="relative">
                            <div
                              className="grid size-13 place-items-center rounded-2xl font-display text-base font-extrabold"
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
                                title="Online"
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
                              <span
                                className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-emerald-soft px-2 py-0.5 text-[10px] font-extrabold text-emerald"
                                title="Verified User"
                              >
                                <BadgeCheck className="size-3" />
                                {t("Verified", "تصدیق شدہ")}
                              </span>
                            </div>
                            <p className="truncate text-xs font-semibold text-muted">
                              {pick(item.personaTag)}
                            </p>
                          </div>

                          {item.isMine ? (
                            <button
                              type="button"
                              onClick={() => removeMyService(item.id)}
                              title={t("Remove my listing", "سروس ہٹائیں")}
                              className="grid size-8 place-items-center rounded-full bg-paper text-muted hover:bg-coral-soft hover:text-coral cursor-pointer"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          ) : null}
                        </div>

                        {/* Star Rating & Reviews Highlight Strip */}
                        <div className="mt-3.5 flex items-center justify-between rounded-2xl border border-amber/25 bg-[#fffbeb] px-3.5 py-2">
                          <div className="flex items-center gap-1.5">
                            <div className="flex items-center text-amber">
                              <Star className="size-4 fill-amber" />
                            </div>
                            <span className="font-display text-sm font-extrabold text-ink">
                              {item.rating}
                            </span>
                            <span className="text-xs font-bold text-[#8a4b00]">
                              ({item.reviewsCount} {t("reviews", "ریویوز")})
                            </span>
                          </div>
                          <span className="text-[11px] font-extrabold text-emerald">
                            {item.fiveStarPct}% 5★
                          </span>
                        </div>

                        {/* Service Title & Summary */}
                        <h4 className="mt-3.5 font-display text-[1.05rem] leading-snug font-extrabold text-ink group-hover:text-teal">
                          {pick(item.title)}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          {pick(item.summary)}
                        </p>

                        {/* Location & Speed */}
                        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-bold text-teal">
                          <span className="inline-flex items-center gap-1 rounded-full bg-teal-soft px-2.5 py-0.5">
                            <Clock className="size-3" />
                            {pick(item.etaOrSpeed)}
                          </span>
                          <span className="inline-flex items-center gap-1 text-muted">
                            {item.deliveryKind === "remote" ? (
                              <Globe2 className="size-3.5 text-teal" />
                            ) : (
                              <MapPin className="size-3.5 text-teal" />
                            )}
                            {pick(item.area)}
                          </span>
                        </div>

                        {/* Skills */}
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.skills.map((sk) => (
                            <span
                              key={sk.en}
                              className="rounded-full border border-[var(--line)] bg-[#fffdf9] px-2.5 py-0.5 text-[11px] font-bold text-ink"
                            >
                              {pick(sk)}
                            </span>
                          ))}
                        </div>

                        {/* Highlighted Verified Review Bubble */}
                        {topReview ? (
                          <div className="mt-4 rounded-2xl border border-[var(--line)] bg-paper/75 p-3">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="inline-flex items-center gap-1 font-extrabold text-ink">
                                <MessageSquareHeart className="size-3.5 text-coral" />
                                {topReview.author}
                                <span className="font-medium text-muted">
                                  · {pick(topReview.roleTag)}
                                </span>
                              </span>
                              <span className="font-bold text-amber">★★★★★</span>
                            </div>
                            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                              “{pick(topReview.comment)}”
                            </p>
                          </div>
                        ) : null}
                      </div>

                      {/* Price + Continue CTA */}
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4">
                        <div>
                          <span className="block text-[10px] font-bold uppercase tracking-wider text-muted">
                            {pick(item.priceUnit)}
                          </span>
                          <span className="font-display text-xl font-extrabold text-teal">
                            {formatPkrAmount(item.startingPrice, lang)}
                          </span>
                        </div>

                        <MagneticButton
                          variant="primary"
                          className="min-h-11 px-4 text-xs hover:bg-coral"
                          onClick={() => openOfferModal(item)}
                        >
                          {t("Reviews & Continue", "ریویوز اور آگے بڑھیں")}
                          <ArrowRight className="size-3.5" />
                        </MagneticButton>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </motion.div>
        ) : (
          /* ================= PROVIDER: DIRECTLY POST YOUR SERVICE ================= */
          <motion.div
            key="provider-post-studio"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mt-8 grid gap-6 lg:grid-cols-12"
          >
            {/* Left 7 Cols: Cute Direct Service Posting Form */}
            <motion.form
              onSubmit={handlePublishService}
              initial={reduce ? false : { opacity: 0, scale: 0.88, y: 26 }}
              whileInView={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.12 }}
              transition={springPop}
              className="card-cute rounded-[2.1rem] p-6 sm:p-8 lg:col-span-7"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-coral-soft text-2xl">
                  ✨
                </span>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-ink">
                    {t(
                      "Post What Service You Offer — Get Any Job!",
                      "بتائیں آپ کون سی سروس پیش کر رہے ہیں — ہر قسم کا کام پائیں!",
                    )}
                  </h3>
                  <p className="text-xs text-muted">
                    {t(
                      "Electrician, Barista, Cashier, Plumber, Cleaner, or Freelance Editor & Programmer — post directly as a verified user!",
                      "الیکٹریشن، بارسٹا، کیشیئر، پلمبر یا فری لانس ایڈیٹر و پروگرامر — تصدیق شدہ صارف کے طور پر فوراً شامل کریں!",
                    )}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4">
                <div>
                  <span className="block text-xs font-extrabold text-ink">
                    {t("1. Pick your service or job category", "1. اپنی سروس یا جاب کا شعبہ چنیں")}
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-5">
                    {categories
                      .filter(
                        (
                          c,
                        ): c is (typeof categories)[number] & {
                          id: Exclude<CategoryId, "all">;
                        } => c.id !== "all",
                      )
                      .map((c) => {
                        const active = newCat === c.id;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => {
                              setNewCat(c.id);
                              setNewPrice(c.suggestedPrice);
                              setNewDelivery(
                                c.kind === "digital" ? "remote" : "onsite",
                              );
                            }}
                            style={{
                              backgroundColor: active ? "#16424a" : c.bgTint,
                              color: active ? "#ffffff" : c.accent,
                            }}
                            className="flex items-center gap-1.5 rounded-2xl px-3 py-2.5 text-left text-xs font-extrabold transition-transform active:scale-97 cursor-pointer"
                          >
                            <span className="text-base">{c.emoji}</span>
                            <span className="truncate">{pick(c.short)}</span>
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-extrabold text-ink">
                    {t("2. Your Verified Name", "2. آپ کا تصدیق شدہ نام")}
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder={t("Enter your name", "اپنا نام درج کریں")}
                      className="mt-1.5 min-h-11 w-full rounded-2xl border border-[var(--line-strong)] bg-[#fffdf9] px-3.5 text-sm font-semibold text-ink placeholder:font-normal placeholder:text-muted outline-none focus:border-teal"
                    />
                  </label>

                  <label className="text-xs font-extrabold text-ink">
                    {t("3. Your Rate (PKR)", "3. آپ کا ریٹ (روپے)")}
                    <input
                      type="number"
                      min={300}
                      step={100}
                      required
                      value={newPrice}
                      onChange={(e) => setNewPrice(Number(e.target.value))}
                      className="mt-1.5 min-h-11 w-full rounded-2xl border border-[var(--line-strong)] bg-[#fffdf9] px-3.5 text-sm font-extrabold text-teal outline-none focus:border-teal"
                    />
                  </label>
                </div>

                <label className="text-xs font-extrabold text-ink">
                  {t(
                    "4. Service Headline (what people search for)",
                    "4. سروس کا عنوان (جو لوگ تلاش کریں گے)",
                  )}
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder={t(
                      "e.g. Urgent Electrician / Specialty Café Barista / POS Cashier / Freelance Video Editor",
                      "مثلاً ماہر الیکٹریشن / کیفے بارسٹا / کیشیئر / فری لانس ویڈیو ایڈیٹر",
                    )}
                    className="mt-1.5 min-h-12 w-full rounded-2xl border border-[var(--line-strong)] bg-[#fffdf9] px-4 text-sm font-normal text-ink outline-none focus:border-teal"
                  />
                </label>

                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-extrabold text-ink">
                    {t("Work Mode", "کام کا طریقہ")}
                    <select
                      value={newDelivery}
                      onChange={(e) =>
                        setNewDelivery(e.target.value as DeliveryKind)
                      }
                      className="mt-1.5 min-h-11 w-full rounded-2xl border border-[var(--line-strong)] bg-[#fffdf9] px-3.5 text-xs font-bold text-ink"
                    >
                      <option value="onsite">
                        {t("🏠 On-Site / Shift / Home Visit", "🏠 مقامی / شفٹ / گھر پر")}
                      </option>
                      <option value="remote">
                        {t("💻 Freelance / Online", "💻 فری لانس / آن لائن")}
                      </option>
                      <option value="hybrid">
                        {t("✨ Both On-Site & Freelance", "✨ دونوں سہولیات")}
                      </option>
                    </select>
                  </label>

                  <label className="text-xs font-extrabold text-ink">
                    {t("City", "شہر")}
                    <select
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="mt-1.5 min-h-11 w-full rounded-2xl border border-[var(--line-strong)] bg-[#fffdf9] px-3.5 text-xs font-bold text-ink"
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
                </div>

                <label className="text-xs font-extrabold text-ink">
                  {t(
                    "5. Skills / Highlights (comma separated)",
                    "5. خاص مہارتیں (کوما لگا کر لکھیں)",
                  )}
                  <input
                    type="text"
                    value={newSkills}
                    onChange={(e) => setNewSkills(e.target.value)}
                    placeholder={t(
                      "e.g. Latte Art, POS Billing, UPS Repair, Premiere Pro",
                      "مثلاً لاٹے آرٹ، پی او ایس بلنگ، یو پی ایس مرمت، ویڈیو ایڈیٹنگ",
                    )}
                    className="mt-1.5 min-h-11 w-full rounded-2xl border border-[var(--line-strong)] bg-[#fffdf9] px-4 text-xs font-normal text-ink outline-none focus:border-teal"
                  />
                </label>

                <label className="text-xs font-extrabold text-ink">
                  {t("6. Details about your service", "6. اپنی سروس کی مختصر تفصیل")}
                  <textarea
                    rows={2}
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    placeholder={t(
                      "Tell customers or employers why they'll love hiring you…",
                      "گاہکوں کو اپنے کام کے معیار اور تجربے کے بارے میں بتائیں…",
                    )}
                    className="mt-1.5 w-full rounded-2xl border border-[var(--line-strong)] bg-[#fffdf9] px-4 py-2.5 text-xs font-normal text-ink outline-none focus:border-teal"
                  />
                </label>

                <label className="inline-flex items-center gap-2.5 rounded-2xl bg-coral-soft/60 px-4 py-3 text-xs font-extrabold text-ink cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newUrgent}
                    onChange={(e) => setNewUrgent(e.target.checked)}
                    className="size-4 accent-coral"
                  />
                  {t(
                    "⚡ Available for urgent same-hour shifts or bookings",
                    "⚡ فوری شفٹ یا بکنگ کے لیے دستیاب دکھائیں",
                  )}
                </label>

                <MagneticButton
                  type="submit"
                  variant="coral"
                  className="min-h-12 w-full text-sm"
                >
                  <PlusCircle className="size-4" />
                  {t(
                    "Add My Verified Service Now",
                    "میری تصدیق شدہ سروس ابھی شامل کریں",
                  )}
                </MagneticButton>

                {justPublished ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={springPop}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-emerald-soft px-4 py-3 text-xs font-extrabold text-emerald"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="size-4" />
                      {t(
                        "Awesome! Your service is now live in the directory.",
                        "بہترین! آپ کی سروس اب ڈائریکٹری میں لائیو ہے۔",
                      )}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setJustPublished(false);
                        setRoleMode("taker");
                      }}
                      className="rounded-full bg-emerald px-3.5 py-1 text-white cursor-pointer"
                    >
                      {t("View in Search List →", "تلاش کی فہرست میں دیکھیں ←")}
                    </button>
                  </motion.div>
                ) : null}
              </div>
            </motion.form>

            {/* Right 5 Cols: Your Live Posted Services Preview */}
            <div className="grid content-start gap-4 lg:col-span-5">
              <Reveal delay={0.05} className="card-cute rounded-[2rem] p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-extrabold text-ink">
                    {t("Your Posted Services", "آپ کی پوسٹ کردہ خدمات")}
                  </h3>
                  <span className="rounded-full bg-volt px-3 py-0.5 text-xs font-extrabold text-volt-ink">
                    {myPostedListings.length} {t("Live", "لائیو")}
                  </span>
                </div>

                {myPostedListings.length === 0 ? (
                  <div className="mt-4 rounded-2xl border-2 border-dashed border-[var(--line)] bg-[#fffdf9] p-6 text-center">
                    <p className="text-3xl">🌱</p>
                    <p className="mt-2 font-display text-sm font-extrabold text-ink">
                      {t(
                        "Post your first service on the left!",
                        "بائیں جانب اپنی پہلی سروس پوسٹ کریں!",
                      )}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {t(
                        "Once posted, your verified service card appears right alongside top pros so anyone searching can hire you.",
                        "پوسٹ کرتے ہی آپ کا تصدیق شدہ کارڈ مین فہرست میں آ جائے گا۔",
                      )}
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 grid gap-3">
                    {myPostedListings.map((srv) => {
                      const catMeta = categories.find(
                        (c) => c.id === srv.category,
                      );
                      return (
                        <motion.div
                          key={srv.id}
                          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={springPop}
                          className="rounded-2xl border border-[var(--line-strong)] bg-[#fffdf9] p-4"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                              style={{
                                backgroundColor: catMeta?.bgTint ?? "#effbd0",
                                color: catMeta?.accent ?? "#16424a",
                              }}
                            >
                              <CategoryIcon
                                category={srv.category}
                                className="size-3"
                              />
                              {catMeta ? pick(catMeta.short) : srv.category}
                            </span>

                            <button
                              type="button"
                              onClick={() => removeMyService(srv.id)}
                              className="text-xs font-bold text-muted hover:text-coral cursor-pointer"
                            >
                              {t("Remove", "ہٹائیں")}
                            </button>
                          </div>

                          <p className="mt-2 font-display text-sm font-extrabold text-ink">
                            {pick(srv.title)}
                          </p>
                          <div className="mt-2 flex items-center justify-between text-xs">
                            <span className="font-extrabold text-teal">
                              {formatPkrAmount(srv.startingPrice, lang)}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedCategory(srv.category);
                                setRoleMode("taker");
                              }}
                              className="font-extrabold text-coral hover:underline cursor-pointer"
                            >
                              {t("See in Directory →", "فہرست میں دیکھیں ←")}
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </Reveal>

              <Reveal delay={0.12} className="rounded-[2rem] border border-amber/25 bg-butter/65 p-6">
                <p className="font-display text-base font-extrabold text-[#7c4200]">
                  🛡️ {t("100% Verified Community", "100% تصدیق شدہ کمیونٹی")}
                </p>
                <ul className="mt-2.5 grid gap-2 text-xs font-medium text-[#7c4200]/90">
                  <li>
                    •{" "}
                    {t(
                      "All users on FlexiWork — both service takers and providers — are verified.",
                      "فلیکسی ورک کے تمام صارفین (گاہک اور فراہم کنندہ) مکمل تصدیق شدہ ہیں۔",
                    )}
                  </li>
                  <li>
                    •{" "}
                    {t(
                      "Get any kind of job: from café Barista & store Cashier shifts to Electrician visits & Freelance gigs.",
                      "ہر قسم کی جاب پائیں: بارسٹا اور کیشیئر سے لے کر الیکٹریشن اور فری لانسنگ تک۔",
                    )}
                  </li>
                  <li>
                    •{" "}
                    {t(
                      "5★ reviews push your service card to the top of search!",
                      "5 اسٹار ریویوز آپ کی سروس کو سب سے اوپر لاتے ہیں!",
                    )}
                  </li>
                </ul>
              </Reveal>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
