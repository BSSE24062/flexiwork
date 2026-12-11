"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  MapPin,
  MessageSquareHeart,
  ShieldCheck,
  X,
} from "lucide-react";
import { useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import {
  formatPkrAmount,
  type ServiceProviderListing,
} from "@/lib/marketplace-data";
import { useMarketplace } from "@/lib/marketplace-store";

const paymentOptions = ["Cash", "Raast", "JazzCash", "EasyPaisa"] as const;

export function OfferBookingModal() {
  const { selectedListing, closeOfferModal, confirmServiceBooking } =
    useMarketplace();
  const { t } = useI18n();

  return (
    <AnimatePresence>
      {selectedListing ? (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/40 p-3 backdrop-blur-xs sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t("Service Reviews & Continue", "ریویوز دیکھیں اور آگے بڑھیں")}
        >
          <ServiceSelectionCard
            key={selectedListing.id}
            listing={selectedListing}
            onClose={closeOfferModal}
            onConfirm={confirmServiceBooking}
          />
        </div>
      ) : null}
    </AnimatePresence>
  );
}

function ServiceSelectionCard({
  listing,
  onClose,
  onConfirm,
}: {
  listing: ServiceProviderListing;
  onClose: () => void;
  onConfirm: (
    listing: ServiceProviderListing,
    scheduleSlot: string,
    note: string,
    paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa",
  ) => void;
}) {
  const { lang, t, pick } = useI18n();

  const slotChoices = [
    {
      id: "urgent",
      label: t("⚡ Urgent Now (15–20m)", "⚡ ابھی فوری (15–20 منٹ)"),
    },
    { id: "today", label: t("🌤️ Today", "🌤️ آج") },
    { id: "tomorrow", label: t("📅 Tomorrow", "📅 کل") },
  ];

  const [slot, setSlot] = useState(slotChoices[0].label);
  const [note, setNote] = useState("");
  const [payment, setPayment] = useState<(typeof paymentOptions)[number]>(
    listing.deliveryKind === "onsite" ? "Cash" : "Raast",
  );

  const quickNotes =
    listing.deliveryKind === "onsite"
      ? [
          t("Please ring bell at main gate", "گیٹ پر پہنچ کر گھنٹی بجائیں"),
          t("Bring required tools along", "ضروری اوزار ساتھ لائیں"),
        ]
      : [
          t("Files & details ready to share", "فائلز اور تفصیل بالکل تیار ہیں"),
          t("Need priority turnaround", "جلد ڈلیوری درکار ہے"),
        ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-[2.2rem] border-2 border-[var(--line-strong)] bg-white p-5 shadow-[var(--shadow-lg)] sm:p-7"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-[var(--line)] bg-paper text-ink hover:bg-coral-soft hover:text-coral cursor-pointer"
        aria-label="Close modal"
      >
        <X className="size-4" />
      </button>

      {/* Provider Identity */}
      <div className="flex items-start gap-3.5 pr-10">
        <div
          className="grid size-14 shrink-0 place-items-center rounded-2xl font-display text-lg font-extrabold"
          style={{
            backgroundColor: listing.avatarBg,
            color: listing.avatarText,
          }}
        >
          {listing.initials}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="font-display text-lg font-extrabold text-ink">
              {lang === "ur" ? listing.providerNameUr : listing.providerName}
            </h3>
            {listing.cnicVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-0.5 text-[11px] font-extrabold text-emerald">
                <BadgeCheck className="size-3.5" />
                {t("CNIC Verified", "تصدیق شدہ")}
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 text-xs font-semibold text-muted">
            {pick(listing.personaTag)}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs font-semibold text-muted">
            <span className="inline-flex items-center gap-1 text-teal">
              <Clock className="size-3.5" />
              {pick(listing.etaOrSpeed)}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5 text-teal" />
              {pick(listing.area)}
            </span>
          </div>
        </div>
      </div>

      {/* Service Title */}
      <div className="mt-4 rounded-2xl bg-paper/80 p-3.5">
        <p className="font-display text-sm font-extrabold text-ink">
          {pick(listing.title)}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          {pick(listing.summary)}
        </p>
      </div>

      {/* Verified Reviews & Star Rating Breakdown */}
      <div className="mt-4 rounded-3xl border border-teal/20 bg-teal-soft/45 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-teal px-3.5 py-2 text-center text-white">
              <p className="font-display text-2xl font-extrabold">
                {listing.rating}
              </p>
              <p className="text-[11px] font-bold text-emerald-soft">★★★★★</p>
            </div>
            <div>
              <p className="text-xs font-extrabold text-ink">
                {listing.reviewsCount}{" "}
                {t("Verified Customer Reviews", "تصدیق شدہ گاہکوں کے ریویوز")}
              </p>
              <p className="mt-0.5 text-[11px] font-semibold text-muted">
                {listing.fiveStarPct}% {t("rated 5 stars", "نے 5 اسٹار دیے")} ·{" "}
                {listing.completedJobs} {t("jobs completed", "مکمل کام")}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-3 grid gap-2">
          {listing.reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-teal/15 bg-white px-3.5 py-2.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 font-extrabold text-ink">
                  <MessageSquareHeart className="size-3.5 text-emerald" />
                  {rev.author}
                  <span className="font-medium text-muted">
                    · {pick(rev.roleTag)}
                  </span>
                </span>
                <span className="font-bold text-emerald">
                  {"★".repeat(rev.stars)} ·{" "}
                  <span className="font-normal text-muted">
                    {pick(rev.dateLabel)}
                  </span>
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                “{pick(rev.comment)}”
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Details to Continue */}
      <div className="mt-4 grid gap-3.5">
        <div>
          <span className="block text-xs font-extrabold text-ink">
            {t("When do you need this service?", "آپ کو سروس کب چاہیے؟")}
          </span>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {slotChoices.map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSlot(sc.label)}
                className={`min-h-10 rounded-xl border px-2 text-xs font-extrabold transition-all cursor-pointer ${
                  slot === sc.label
                    ? "border-teal bg-teal text-white"
                    : "border-[var(--line-strong)] bg-[#fffdf9] text-ink hover:border-teal"
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-extrabold text-ink">
            {t(
              "Short note or address (optional)",
              "مختصر نوٹ یا پتہ (اختیاری)",
            )}
          </label>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {quickNotes.map((qn) => (
              <button
                key={qn}
                type="button"
                onClick={() => setNote(qn)}
                className="rounded-full border border-[var(--line)] bg-paper px-3 py-1 text-xs font-semibold text-ink hover:border-teal cursor-pointer"
              >
                + {qn}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={t(
              "Add your street/house or project link…",
              "گھر کا پتہ یا کام کی تفصیل لکھیں…",
            )}
            className="mt-2 min-h-11 w-full rounded-2xl border border-[var(--line-strong)] bg-[#fffdf9] px-4 text-sm text-ink outline-none focus:border-teal"
          />
        </div>

        <div>
          <span className="block text-xs font-extrabold text-ink">
            {t("Payment Method", "ادائیگی کا طریقہ")}
          </span>
          <div className="mt-1.5 grid grid-cols-4 gap-2">
            {paymentOptions.map((pm) => (
              <button
                key={pm}
                type="button"
                onClick={() => setPayment(pm)}
                className={`min-h-10 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                  payment === pm
                    ? "border-teal bg-teal text-white"
                    : "border-[var(--line)] bg-[#fffdf9] text-muted hover:text-ink"
                }`}
              >
                {pm === "Cash" ? t("Cash", "نقد") : pm}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Continue Footer */}
      <div className="mt-6 flex flex-col gap-3 border-t border-[var(--line)] pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] font-bold text-muted">
            {pick(listing.priceUnit)}
          </p>
          <p className="font-display text-2xl font-extrabold text-teal">
            {formatPkrAmount(listing.startingPrice, lang)}
          </p>
          <p className="inline-flex items-center gap-1 text-[11px] text-emerald font-semibold">
            <ShieldCheck className="size-3.5" />
            {t("Protected by 4-digit Safety PIN", "حفاظتی پن کوڈ سے محفوظ")}
          </p>
        </div>

        <MagneticButton
          variant="coral"
          className="min-h-12 w-full px-6 sm:w-auto"
          onClick={() => onConfirm(listing, slot, note, payment)}
        >
          {t("Continue & Book Service", "آگے بڑھیں اور بک کریں")}
          <ArrowRight className="size-4" />
        </MagneticButton>
      </div>
    </motion.div>
  );
}
