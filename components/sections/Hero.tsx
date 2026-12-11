"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  PlusCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import {
  categories,
  citiesList,
  formatPkrAmount,
  popularSearches,
  type CategoryId,
  type DeliveryKind,
} from "@/lib/marketplace-data";
import { useMarketplace } from "@/lib/marketplace-store";
import { fadeUp, springPop, stagger } from "@/lib/motion";

const postableCategories = categories.filter(
  (c): c is (typeof categories)[number] & { id: Exclude<CategoryId, "all"> } =>
    c.id !== "all",
);

export function Hero() {
  const reduce = useReducedMotion();
  const { lang, t, pick } = useI18n();
  const {
    roleMode,
    setRoleMode,
    listings,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    openOfferModal,
    publishMyService,
  } = useMarketplace();

  const [provName, setProvName] = useState("");
  const [provCat, setProvCat] = useState<Exclude<CategoryId, "all">>("electrician");
  const [provDelivery, setProvDelivery] = useState<DeliveryKind>("onsite");
  const [provCity, setProvCity] = useState("Lahore");
  const [provTitle, setProvTitle] = useState("");
  const [provSummary, setProvSummary] = useState("");
  const [provPrice, setProvPrice] = useState(1200);
  const [provUrgent, setProvUrgent] = useState(true);
  const [justPostedId, setJustPostedId] = useState<string | null>(null);

  const topRatedMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...listings]
      .filter((item) => {
        if (selectedCategory !== "all" && item.category !== selectedCategory) {
          return false;
        }
        if (!q) return true;
        const text = [
          item.providerName,
          item.providerNameUr,
          item.title.en,
          item.title.ur,
          item.city,
          ...item.skills.flatMap((s) => [s.en, s.ur]),
        ]
          .join(" ")
          .toLowerCase();
        return text.includes(q);
      })
      .sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount)
      .slice(0, 3);
  }, [listings, searchQuery, selectedCategory]);

  function handleHeroSearchSubmit(e: FormEvent) {
    e.preventDefault();
    const el = document.getElementById("marketplace");
    el?.scrollIntoView({ behavior: "smooth" });
  }

  function handleQuickPost(e: FormEvent) {
    e.preventDefault();
    if (provTitle.trim().length < 3) return;
    const created = publishMyService({
      providerDisplayName: provName,
      category: provCat,
      deliveryKind: provDelivery,
      urgentReady: provUrgent,
      city: provDelivery === "remote" ? "Remote" : provCity,
      title: provTitle.trim(),
      summary:
        provSummary.trim() ||
        t(
          "Verified FlexiWork member delivering quality work on time.",
          "تصدیق شدہ ممبر — معیاری اور بروقت سروس کی ضمانت۔",
        ),
      startingPrice: Math.max(300, Number(provPrice) || 1000),
    });
    setProvName("");
    setProvTitle("");
    setProvSummary("");
    setJustPostedId(created.id);
  }

  return (
    <section className="cute-hero-canvas relative overflow-hidden border-b border-[var(--line)]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-18">
        {/* Left Column */}
        <motion.div
          className="lg:col-span-7"
          variants={reduce ? undefined : stagger}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          {/* All Users Verified + 3-Step Flow Pill Strip */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/30 bg-emerald-soft px-3.5 py-1.5 text-xs font-extrabold text-emerald shadow-2xs">
              <ShieldCheck className="size-3.5" />
              {t("All Users Are 100% Verified", "تمام صارفین 100% تصدیق شدہ ہیں")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-white px-3 py-1.5 text-xs font-extrabold text-teal shadow-2xs">
              <span>🔍</span>
              {t("1. Search", "1. تلاش کریں")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal/20 bg-teal-soft px-3 py-1.5 text-xs font-extrabold text-teal">
              <span>⭐</span>
              {t("2. Reviews & Ratings", "2. ریویوز اور ریٹنگ")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald-soft px-3 py-1.5 text-xs font-extrabold text-emerald">
              <span>✨</span>
              {t("3. Continue", "3. آگے بڑھیں")}
            </span>
          </motion.div>

          {/* Headline: Get Any Kind of Job & Get Any Service */}
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl xl:text-[3.45rem] xl:leading-[1.1]"
          >
            {t("The platform to get ", "وہ پلیٹ فارم جہاں ملے ")}
            <span className="relative inline-block rounded-2xl bg-teal-soft px-3 py-0.5 text-teal">
              {t("any kind of job", "ہر قسم کی جاب")}
            </span>
            {t(" & get ", " اور ")}
            <span className="relative inline-block rounded-2xl bg-emerald-soft px-3 py-0.5 text-emerald">
              {t("any service.", "ہر قسم کی سروس۔")}
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {t(
              "From urgent Electricians, Baristas, Cashiers, Plumbers, and Cleaners to Freelance Video Editing, Programming, and Design — every user is verified. Search what you need, pick the best by ★ reviews and ratings, or directly post your own service!",
              "فوری الیکٹریشن، بارسٹا، کیشیئر، پلمبر اور صفائی سے لے کر فری لانس ویڈیو ایڈیٹنگ، پروگرامنگ اور ڈیزائننگ تک — ہر صارف تصدیق شدہ ہے۔ سروس تلاش کریں، ★ ریویوز دیکھ کر بہترین چنیں یا اپنی سروس خود پوسٹ کریں!",
            )}
          </motion.p>

          {/* Big Cute Search Bar */}
          <motion.form
            variants={fadeUp}
            onSubmit={handleHeroSearchSubmit}
            className="mt-7 flex flex-col gap-2.5 rounded-[1.75rem] border-2 border-teal/20 bg-white p-2.5 shadow-[var(--shadow-cute)] sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3 px-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-teal-soft text-teal">
                <Search className="size-5" />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setRoleMode("taker");
                  setSearchQuery(e.target.value);
                }}
                placeholder={t(
                  "Search Electrician, Barista, Cashier, Video Editing, Programming…",
                  "تلاش کریں: الیکٹریشن، بارسٹا، کیشیئر، ویڈیو ایڈیٹنگ، پروگرامنگ…",
                )}
                className="min-h-11 w-full bg-transparent text-sm font-semibold text-ink placeholder:font-normal placeholder:text-muted outline-none sm:text-base"
              />
            </div>

            <MagneticButton
              type="submit"
              variant="coral"
              className="min-h-12 shrink-0 px-6 text-sm"
            >
              {t("Search Verified Pros", "تصدیق شدہ ماہر تلاش کریں")}
              <ArrowRight className="size-4" />
            </MagneticButton>
          </motion.form>

          {/* Cute Pastel Category Pills: Electrician, Barista, Cashier -> Freelance Editing & Programming */}
          <motion.div variants={fadeUp} className="mt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-muted">
                {t("On-site & Freelance:", "مقامی اور فری لانس:")}
              </span>
              {popularSearches.map((chip, i) => {
                const active = selectedCategory === chip.category;
                return (
                  <motion.button
                    key={chip.category}
                    type="button"
                    initial={reduce ? false : { opacity: 0, scale: 0.82 }}
                    whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ ...springPop, delay: i * 0.03 }}
                    whileHover={reduce ? undefined : { y: -2, scale: 1.04 }}
                    whileTap={reduce ? undefined : { scale: 0.96 }}
                    onClick={() => {
                      setRoleMode("taker");
                      setSelectedCategory(active ? "all" : chip.category);
                    }}
                    style={{
                      backgroundColor: active ? "#16424a" : chip.bg,
                      color: active ? "#ffffff" : chip.color,
                    }}
                    className="rounded-full border border-black/6 px-3.5 py-1.5 text-xs font-extrabold shadow-2xs transition-colors cursor-pointer"
                  >
                    {pick(chip.label)}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Dual-Role Invite Strip */}
          <motion.div
            variants={fadeUp}
            whileInView={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
            initial={reduce ? false : { opacity: 0, scale: 0.9, y: 18 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={springPop}
            className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--line)] bg-white/90 px-4 py-3 shadow-2xs"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
              <Sparkles className="size-4 text-coral" />
              {t(
                "All users are verified — hire any service OR get any job in one account!",
                "تمام صارفین تصدیق شدہ ہیں — ایک ہی اکاؤنٹ سے سروس لیں یا جاب حاصل کریں!",
              )}
            </span>
            <button
              type="button"
              onClick={() =>
                setRoleMode(roleMode === "taker" ? "provider" : "taker")
              }
              className="rounded-full bg-volt px-3.5 py-1 text-xs font-extrabold text-volt-ink transition-transform hover:scale-103 cursor-pointer"
            >
              {roleMode === "taker"
                ? t("+ Post a Service You Offer", "+ اپنی سروس پوسٹ کریں")
                : t("← Back to Search Services", "← خدمات تلاش کریں")}
            </button>
          </motion.div>
        </motion.div>

        {/* Right Column: Cute Top-Rated Selection Card (Taker) OR Direct Post Service Studio (Provider) */}
        <motion.div
          id="post-service"
          className="lg:col-span-5"
          initial={reduce ? false : { opacity: 0, scale: 0.88, y: 28 }}
          whileInView={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={springPop}
        >
          <div className="card-cute relative overflow-hidden rounded-[2.1rem] p-5 sm:p-6">
            {/* Cute Mode Toggle Pill Header */}
            <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-4">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-teal-soft text-base">
                  {roleMode === "taker" ? "⭐" : "🚀"}
                </span>
                <div>
                  <p className="font-display text-sm font-extrabold text-ink">
                    {roleMode === "taker"
                      ? t("Top-Rated Verified Pros", "بہترین ریٹنگ والے تصدیق شدہ ماہرین")
                      : t("Post Your Service / Job Skill", "اپنی سروس یا ہنر پوسٹ کریں")}
                  </p>
                  <p className="text-[11px] font-medium text-muted">
                    {roleMode === "taker"
                      ? t(
                          "All users verified · Ranked by ★ reviews",
                          "تمام صارفین تصدیق شدہ · ریویوز کے مطابق",
                        )
                      : t(
                          "Instantly added to the live directory",
                          "فوراً تلاش کی فہرست میں شامل ہو جائے گی",
                        )}
                  </p>
                </div>
              </div>

              <div className="inline-flex rounded-full border border-[var(--line)] bg-paper p-1 text-[11px] font-extrabold">
                <button
                  type="button"
                  onClick={() => setRoleMode("taker")}
                  className={`rounded-full px-3 py-1 transition-all cursor-pointer ${
                    roleMode === "taker"
                      ? "bg-teal text-white shadow-2xs"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {t("Find", "تلاش")}
                </button>
                <button
                  type="button"
                  onClick={() => setRoleMode("provider")}
                  className={`rounded-full px-3 py-1 transition-all cursor-pointer ${
                    roleMode === "provider"
                      ? "bg-coral text-white shadow-2xs"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {t("Post Skill", "سروس لگائیں")}
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {roleMode === "taker" ? (
                <motion.div
                  key="hero-top-rated"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="mt-4 grid gap-3"
                >
                  {topRatedMatches.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      layout
                      initial={reduce ? false : { opacity: 0, scale: 0.9, y: 16 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ ...springPop, delay: idx * 0.05 }}
                      whileHover={reduce ? undefined : { scale: 1.015, y: -2 }}
                      className="rounded-2xl border border-[var(--line)] bg-[#fffdf9] p-3.5 transition-colors hover:border-teal/40"
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-center gap-3">
                          <div
                            className="grid size-11 shrink-0 place-items-center rounded-2xl font-display text-sm font-extrabold"
                            style={{
                              backgroundColor: item.avatarBg,
                              color: item.avatarText,
                            }}
                          >
                            {item.initials}
                          </div>
                          <div>
                            <div className="flex items-center gap-1">
                              <h3 className="font-display text-sm font-extrabold text-ink">
                                {lang === "ur"
                                  ? item.providerNameUr
                                  : item.providerName}
                              </h3>
                              <BadgeCheck className="size-3.5 text-emerald" />
                            </div>
                            <p className="line-clamp-1 text-xs font-semibold text-muted">
                              {pick(item.title)}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-teal-soft px-2.5 py-1 text-xs font-extrabold text-teal">
                          <Star className="size-3.5 fill-emerald text-emerald" />
                          {item.rating}
                          <span className="font-semibold opacity-75">
                            ({item.reviewsCount})
                          </span>
                        </span>
                      </div>

                      {item.reviews[0] ? (
                        <p className="mt-2 line-clamp-1 rounded-xl bg-paper/80 px-2.5 py-1.5 text-[11px] text-muted">
                          “{pick(item.reviews[0].comment)}” —{" "}
                          <strong className="text-ink">
                            {item.reviews[0].author}
                          </strong>
                        </p>
                      ) : null}

                      <div className="mt-2.5 flex items-center justify-between">
                        <span className="font-display text-sm font-extrabold text-teal">
                          {formatPkrAmount(item.startingPrice, lang)}
                          <span className="ml-1 font-sans text-[11px] font-medium text-muted">
                            · {pick(item.etaOrSpeed)}
                          </span>
                        </span>

                        <button
                          type="button"
                          onClick={() => openOfferModal(item)}
                          className="inline-flex items-center gap-1 rounded-full bg-teal px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-emerald cursor-pointer"
                        >
                          {t("Continue", "آگے بڑھیں")}
                          <ArrowRight className="size-3" />
                        </button>
                      </div>
                    </motion.article>
                  ))}

                  <a
                    href="#marketplace"
                    className="mt-1 flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-paper text-xs font-extrabold text-teal transition-colors hover:bg-teal-soft"
                  >
                    {t(
                      `See all ${listings.length} verified jobs & services ↓`,
                      `تمام ${listings.length} تصدیق شدہ جابز اور خدمات دیکھیں ↓`,
                    )}
                  </a>
                </motion.div>
              ) : (
                <motion.form
                  key="hero-post-service"
                  onSubmit={handleQuickPost}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="mt-4 grid gap-3"
                >
                  <div className="grid grid-cols-2 gap-2.5">
                    <label className="text-xs font-bold text-ink">
                      {t("Your Verified Name", "آپ کا تصدیق شدہ نام")}
                      <input
                        type="text"
                        required
                        value={provName}
                        onChange={(e) => setProvName(e.target.value)}
                        placeholder={t("Enter your name", "اپنا نام درج کریں")}
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#fffdf9] px-3 text-xs font-semibold text-ink placeholder:font-normal placeholder:text-muted outline-none focus:border-teal"
                      />
                    </label>

                    <label className="text-xs font-bold text-ink">
                      {t("Service / Job Category", "شعبہ منتخب کریں")}
                      <select
                        value={provCat}
                        onChange={(e) =>
                          setProvCat(
                            e.target.value as Exclude<CategoryId, "all">,
                          )
                        }
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#fffdf9] px-2.5 text-xs font-semibold text-ink outline-none focus:border-teal"
                      >
                        {postableCategories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.emoji} {pick(c.label)}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <label className="text-xs font-bold text-ink">
                    {t(
                      "What service or job skill are you offering?",
                      "آپ کون سی سروس یا مہارت پیش کر رہے ہیں؟",
                    )}
                    <input
                      type="text"
                      required
                      value={provTitle}
                      onChange={(e) => setProvTitle(e.target.value)}
                      placeholder={t(
                        "e.g. Electrician, Café Barista, POS Cashier, Video Editor…",
                        "مثلاً الیکٹریشن، بارسٹا، کیشیئر، ویڈیو ایڈیٹر یا پروگرامر…",
                      )}
                      className="mt-1 min-h-11 w-full rounded-xl border border-[var(--line-strong)] bg-[#fffdf9] px-3.5 text-sm font-normal text-ink outline-none focus:border-teal"
                    />
                  </label>

                  <div className="grid grid-cols-3 gap-2">
                    <label className="text-xs font-bold text-ink">
                      {t("Where?", "کہاں؟")}
                      <select
                        value={provDelivery}
                        onChange={(e) =>
                          setProvDelivery(e.target.value as DeliveryKind)
                        }
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#fffdf9] px-2 text-xs font-semibold text-ink"
                      >
                        <option value="onsite">
                          {t("On-Site", "مقامی")}
                        </option>
                        <option value="remote">
                          {t("Freelance", "فری لانس")}
                        </option>
                        <option value="hybrid">{t("Both", "دونوں")}</option>
                      </select>
                    </label>

                    <label className="text-xs font-bold text-ink">
                      {t("City", "شہر")}
                      <select
                        value={provCity}
                        onChange={(e) => setProvCity(e.target.value)}
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#fffdf9] px-2 text-xs font-semibold text-ink"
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
                      {t("Rate (PKR)", "ریٹ (روپے)")}
                      <input
                        type="number"
                        min={300}
                        step={100}
                        value={provPrice}
                        onChange={(e) => setProvPrice(Number(e.target.value))}
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#fffdf9] px-2.5 text-xs font-bold text-teal"
                      />
                    </label>
                  </div>

                  <label className="text-xs font-bold text-ink">
                    {t("Short description (optional)", "مختصر تفصیل (اختیاری)")}
                    <input
                      type="text"
                      value={provSummary}
                      onChange={(e) => setProvSummary(e.target.value)}
                      placeholder={t(
                        "Experience, machines/tools, or freelance turnaround…",
                        "اپنے تجربے یا کام کی رفتار کے بارے میں لکھیں…",
                      )}
                      className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#fffdf9] px-3 text-xs font-normal text-ink outline-none focus:border-teal"
                    />
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs font-bold text-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={provUrgent}
                      onChange={(e) => setProvUrgent(e.target.checked)}
                      className="size-4 accent-teal"
                    />
                    {t(
                      "⚡ Available for urgent shifts or bookings right now",
                      "⚡ فوری شفٹ یا بکنگ کے لیے ابھی دستیاب",
                    )}
                  </label>

                  <MagneticButton
                    type="submit"
                    variant="coral"
                    className="w-full"
                  >
                    <PlusCircle className="size-4" />
                    {t("Post My Service Live", "میری سروس فہرست میں شامل کریں")}
                  </MagneticButton>

                  {justPostedId ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={springPop}
                      className="flex items-center justify-between rounded-2xl bg-emerald-soft px-3.5 py-2.5 text-xs font-extrabold text-emerald"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="size-4" />
                        {t("Added to services!", "فہرست میں شامل ہو گئی!")}
                      </span>
                      <a
                        href="#marketplace"
                        onClick={() => {
                          setJustPostedId(null);
                          setRoleMode("taker");
                        }}
                        className="rounded-full bg-emerald px-3 py-1 text-white"
                      >
                        {t("See it live →", "ابھی دیکھیں ←")}
                      </a>
                    </motion.div>
                  ) : null}
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
