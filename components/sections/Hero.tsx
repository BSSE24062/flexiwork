"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  PlusCircle,
  Search,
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
import { fadeUp, stagger } from "@/lib/motion";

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
    profile,
    listings,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    openOfferModal,
    publishMyService,
  } = useMarketplace();

  // Direct Provider Post Form State
  const [provName, setProvName] = useState(profile.name);
  const [provCat, setProvCat] = useState<Exclude<CategoryId, "all">>("electrician");
  const [provDelivery, setProvDelivery] = useState<DeliveryKind>("onsite");
  const [provCity, setProvCity] = useState("Lahore");
  const [provTitle, setProvTitle] = useState("");
  const [provSummary, setProvSummary] = useState("");
  const [provPrice, setProvPrice] = useState(1200);
  const [provUrgent, setProvUrgent] = useState(true);
  const [justPostedId, setJustPostedId] = useState<string | null>(null);

  // Live top-rated matches preview for Taker mode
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
          "Friendly, verified professional delivering quality work on time.",
          "تصدیق شدہ ماہر — معیاری اور بروقت سروس کی ضمانت۔",
        ),
      startingPrice: Math.max(300, Number(provPrice) || 1000),
    });
    setProvTitle("");
    setProvSummary("");
    setJustPostedId(created.id);
  }

  return (
    <section className="cute-hero-canvas relative overflow-hidden border-b border-[var(--line)]">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-18">
        {/* Left Column: Search-First Flow & Cute Story */}
        <motion.div
          className="lg:col-span-7"
          variants={reduce ? undefined : stagger}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          {/* Cute 3-Step Flow Pill Strip */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line-strong)] bg-white px-3.5 py-1.5 text-xs font-extrabold text-teal shadow-2xs">
              <span>🔍</span>
              {t("1. Search Service", "1. سروس تلاش کریں")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber/30 bg-butter px-3.5 py-1.5 text-xs font-extrabold text-[#8a4b00]">
              <span>⭐</span>
              {t("2. Compare Reviews", "2. ریویوز اور ریٹنگ دیکھیں")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald-soft px-3.5 py-1.5 text-xs font-extrabold text-emerald">
              <span>✨</span>
              {t("3. Pick & Continue", "3. منتخب کریں اور آگے بڑھیں")}
            </span>
          </motion.div>

          {/* Joyful Headline */}
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl xl:text-[3.55rem] xl:leading-[1.1]"
          >
            {t("Find the ", "اپنے ہر کام کے لیے ")}
            <span className="relative inline-block rounded-2xl bg-butter px-3 py-0.5 text-teal">
              {t("best-rated pro", "بہترین ریٹنگ والے ماہر")}
            </span>
            {t(
              " for anything — or post your own skill!",
              " تلاش کریں — یا اپنی سروس خود پوسٹ کریں!",
            )}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {t(
              "Need an urgent electrician, plumber, home cleaner, programmer, or video editor? Search in seconds, read real verified reviews & ★ ratings, and continue with confidence. Want to earn? Directly post your service!",
              "فوری الیکٹریشن، پلمبر، صفائی، پروگرامر یا ویڈیو ایڈیٹر چاہیے؟ تلاش کریں، اصلی ریویوز اور اسٹار ریٹنگز کی بنیاد پر بہترین ماہر چنیں اور آگے بڑھیں۔ کمانا چاہتے ہیں تو سیدھا اپنی سروس پوسٹ کریں!",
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
                  "Search 'Electrician', 'Plumber', 'Video Editor', 'React'…",
                  "تلاش کریں: الیکٹریشن، پلمبر، صفائی، پروگرامر، ویڈیو ایڈیٹر…",
                )}
                className="min-h-11 w-full bg-transparent text-sm font-semibold text-ink placeholder:font-normal placeholder:text-muted outline-none sm:text-base"
              />
            </div>

            <MagneticButton
              type="submit"
              variant="coral"
              className="min-h-12 shrink-0 px-6 text-sm"
            >
              {t("Search Top Pros", "بہترین ماہر تلاش کریں")}
              <ArrowRight className="size-4" />
            </MagneticButton>
          </motion.form>

          {/* Cute Pastel Category Pills */}
          <motion.div variants={fadeUp} className="mt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-muted">
                {t("Popular right now:", "مشہور خدمات:")}
              </span>
              {popularSearches.map((chip) => {
                const active = selectedCategory === chip.category;
                return (
                  <motion.button
                    key={chip.category}
                    type="button"
                    whileHover={reduce ? undefined : { y: -2, scale: 1.02 }}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    onClick={() => {
                      setRoleMode("taker");
                      setSelectedCategory(
                        active ? "all" : chip.category,
                      );
                    }}
                    style={{
                      backgroundColor: active ? "#16424a" : chip.bg,
                      color: active ? "#ffffff" : chip.color,
                    }}
                    className="rounded-full border border-black/6 px-3.5 py-1.5 text-xs font-extrabold shadow-2xs transition-all cursor-pointer"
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
            className="mt-7 inline-flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--line)] bg-white/90 px-4 py-3 shadow-2xs"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
              <Sparkles className="size-4 text-coral" />
              {t(
                "Every user gets 2 superpowers: Hire help OR offer a service!",
                "ہر صارف کو دو سہولیات: خدمت حاصل کریں یا اپنی سروس پوسٹ کر کے کمائیں!",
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
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="card-cute relative overflow-hidden rounded-[2.1rem] p-5 sm:p-6">
            {/* Cute Mode Toggle Pill Header */}
            <div className="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-4">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-xl bg-butter text-base">
                  {roleMode === "taker" ? "⭐" : "🚀"}
                </span>
                <div>
                  <p className="font-display text-sm font-extrabold text-ink">
                    {roleMode === "taker"
                      ? t("Top-Rated Selection", "بہترین ریٹنگ والے ماہرین")
                      : t("Post Your Service", "اپنی سروس پوسٹ کریں")}
                  </p>
                  <p className="text-[11px] font-medium text-muted">
                    {roleMode === "taker"
                      ? t(
                          "Ranked by verified reviews & ratings",
                          "تصدیق شدہ ریویوز اور ریٹنگ کی بنیاد پر",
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
                /* TAKER: TOP-RATED SELECTION PREVIEW */
                <motion.div
                  key="hero-top-rated"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                  className="mt-4 grid gap-3"
                >
                  {topRatedMatches.map((item) => (
                    <motion.article
                      key={item.id}
                      layout
                      whileHover={reduce ? undefined : { scale: 1.01 }}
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
                              {item.cnicVerified ? (
                                <BadgeCheck className="size-3.5 text-emerald" />
                              ) : null}
                            </div>
                            <p className="line-clamp-1 text-xs font-semibold text-muted">
                              {pick(item.title)}
                            </p>
                          </div>
                        </div>

                        {/* Cute Golden Rating Badge */}
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-butter px-2.5 py-1 text-xs font-extrabold text-[#8a4b00]">
                          <Star className="size-3.5 fill-amber text-amber" />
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
                          className="inline-flex items-center gap-1 rounded-full bg-teal px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-coral cursor-pointer"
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
                      `See all ${listings.length} verified services & reviews ↓`,
                      `تمام ${listings.length} تصدیق شدہ خدمات اور ریویوز دیکھیں ↓`,
                    )}
                  </a>
                </motion.div>
              ) : (
                /* PROVIDER: DIRECTLY POST WHAT SERVICE YOU ARE OFFERING */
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
                      {t("Your Name", "آپ کا نام")}
                      <input
                        type="text"
                        required
                        value={provName}
                        onChange={(e) => setProvName(e.target.value)}
                        className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#fffdf9] px-3 text-xs font-semibold text-ink outline-none focus:border-teal"
                      />
                    </label>

                    <label className="text-xs font-bold text-ink">
                      {t("Service Category", "شعبہ منتخب کریں")}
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
                      "What service are you offering?",
                      "آپ کون سی سروس پیش کر رہے ہیں؟",
                    )}
                    <input
                      type="text"
                      required
                      value={provTitle}
                      onChange={(e) => setProvTitle(e.target.value)}
                      placeholder={t(
                        "e.g. Fast Home Electrician / Video & Reels Editing",
                        "مثلاً ماہر الیکٹریشن / پروفیشنل ویڈیو ایڈیٹنگ",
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
                          {t("Doorstep", "گھر پر")}
                        </option>
                        <option value="remote">
                          {t("Online", "آن لائن")}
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
                        "Experience, tools, or delivery speed…",
                        "اپنے تجربے یا تیز سروس کے بارے میں لکھیں…",
                      )}
                      className="mt-1 min-h-10 w-full rounded-xl border border-[var(--line-strong)] bg-[#fffdf9] px-3 text-xs font-normal text-ink outline-none focus:border-teal"
                    />
                  </label>

                  <label className="inline-flex items-center gap-2 text-xs font-bold text-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={provUrgent}
                      onChange={(e) => setProvUrgent(e.target.checked)}
                      className="size-4 accent-coral"
                    />
                    {t(
                      "⚡ Available for urgent bookings right now",
                      "⚡ فوری بکنگ کے لیے ابھی دستیاب",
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
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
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
