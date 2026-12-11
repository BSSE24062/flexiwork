"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BadgeCheck,
  Clock,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Star,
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

const paymentOptions = ["Raast", "Cash", "JazzCash", "EasyPaisa"] as const;

export function OfferBookingModal() {
  const { selectedListing, closeOfferModal, bookListingWithOffer } = useMarketplace();
  const { t } = useI18n();

  return (
    <AnimatePresence>
      {selectedListing ? (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/40 p-3 backdrop-blur-xs sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={t("Book or Make an Offer", "بکنگ یا آفر بھیجیں")}
        >
          <OfferBookingCard
            key={selectedListing.id}
            listing={selectedListing}
            onClose={closeOfferModal}
            onConfirm={bookListingWithOffer}
          />
        </div>
      ) : null}
    </AnimatePresence>
  );
}

function OfferBookingCard({
  listing,
  onClose,
  onConfirm,
}: {
  listing: ServiceProviderListing;
  onClose: () => void;
  onConfirm: (
    listing: ServiceProviderListing,
    offerPkr: number,
    note: string,
    paymentMethod: "Cash" | "Raast" | "JazzCash" | "EasyPaisa",
  ) => void;
}) {
  const { lang, t, pick } = useI18n();
  const [offerPkr, setOfferPkr] = useState(listing.startingPrice);
  const [note, setNote] = useState("");
  const [payment, setPayment] = useState<(typeof paymentOptions)[number]>(
    listing.deliveryKind === "onsite" ? "Cash" : "Raast",
  );

  const quickNotes =
    listing.deliveryKind === "onsite"
      ? [
          t("Urgent — please come right now", "فوری ضرورت ہے، ابھی آ جائیں"),
          t("Call on arrival at main gate", "گیٹ پر پہنچ کر کال کریں"),
          t("Bring toolkit & spare parts", "ضروری اوزار ساتھ لائیں"),
        ]
      : [
          t("Need fast delivery today", "آج ہی فوری ڈلیوری چاہیے"),
          t("Files are ready to share", "فائلز بالکل تیار ہیں"),
          t("Let's discuss scope in chat", "چیٹ میں تفصیل بات کرتے ہیں"),
        ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.97 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[var(--line-strong)] bg-white p-5 shadow-[var(--shadow-lg)] sm:p-7"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-[var(--line)] bg-paper text-ink hover:bg-teal-soft cursor-pointer"
        aria-label="Close modal"
      >
        <X className="size-4" />
      </button>

      {/* Provider Header */}
      <div className="flex items-start gap-3.5 pr-10">
        <div
          className="grid size-14 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold shadow-xs"
          style={{
            backgroundColor: listing.avatarBg,
            color: listing.avatarText,
          }}
        >
          {listing.initials}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-1.5">
            <h3 className="font-display text-lg font-bold text-ink">
              {lang === "ur" ? listing.providerNameUr : listing.providerName}
            </h3>
            {listing.cnicVerified ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2 py-0.5 text-[11px] font-bold text-emerald">
                <BadgeCheck className="size-3.5" />
                {t("CNIC Verified", "تصدیق شدہ")}
              </span>
            ) : null}
          </div>
          <p className="mt-0.5 text-xs font-medium text-muted">
            {pick(listing.personaTag)}
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="inline-flex items-center gap-1 font-semibold text-ink">
              <Star className="size-3.5 fill-amber text-amber" />
              {listing.rating} ({listing.reviewsCount})
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5 text-teal" />
              {pick(listing.etaOrSpeed)}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3.5 text-teal" />
              {pick(listing.area)}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-paper p-3.5">
        <p className="text-sm font-bold text-ink">{pick(listing.title)}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          {pick(listing.summary)}
        </p>
      </div>

      {/* Name Your Price Box */}
      <div className="mt-5 rounded-2xl border border-[var(--line-strong)] bg-[#faf8f3] p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-teal">
            {t("Your Fair Offer Price", "آپ کی پیشکش (مناسب ریٹ)")}
          </span>
          <span className="text-xs text-muted">
            {t("Listed from", "ابتدائی ریٹ")}:{" "}
            <strong>{formatPkrAmount(listing.startingPrice, lang)}</strong>
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() =>
              setOfferPkr((p) => Math.max(400, p - (p >= 2500 ? 250 : 100)))
            }
            className="grid size-12 place-items-center rounded-2xl border border-[var(--line-strong)] bg-white text-ink transition-transform active:scale-95 hover:border-teal cursor-pointer"
            aria-label="Decrease offer"
          >
            <Minus className="size-5" />
          </button>

          <div className="flex-1 text-center">
            <motion.p
              key={offerPkr}
              initial={{ scale: 0.94, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              className="font-display text-3xl font-extrabold text-teal"
            >
              {formatPkrAmount(offerPkr, lang)}
            </motion.p>
            <p className="mt-0.5 text-[11px] font-medium text-muted">
              {offerPkr >= listing.startingPrice
                ? t(
                    "High acceptance chance — instant lock",
                    "فوری منظوری کا قوی امکان",
                  )
                : t(
                    "Custom counter-offer — provider may negotiate",
                    "کم ریٹ آفر — فراہم کنندہ بات چیت کر سکتا ہے",
                  )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setOfferPkr((p) => p + (p >= 2500 ? 250 : 100))}
            className="grid size-12 place-items-center rounded-2xl border border-[var(--line-strong)] bg-white text-ink transition-transform active:scale-95 hover:border-teal cursor-pointer"
            aria-label="Increase offer"
          >
            <Plus className="size-5" />
          </button>
        </div>

        <div className="mt-3 flex flex-wrap justify-center gap-1.5">
          {[-200, 0, 200, 500].map((delta) => {
            const target = Math.max(500, listing.startingPrice + delta);
            const active = offerPkr === target;
            return (
              <button
                key={delta}
                type="button"
                onClick={() => setOfferPkr(target)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                  active
                    ? "bg-teal text-white"
                    : "border border-[var(--line)] bg-white text-muted hover:text-ink"
                }`}
              >
                {delta === 0
                  ? t("Asking Price", "اصل ریٹ")
                  : delta > 0
                    ? `+${delta} (${t("Priority", "ترجیحی")})`
                    : `${delta}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Task Note + Quick Taps */}
      <div className="mt-4">
        <label className="block text-xs font-bold text-ink">
          {t(
            "Task details or address landmark (optional)",
            "کام کی تفصیل یا قریبی نشانی (اختیاری)",
          )}
        </label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {quickNotes.map((qn) => (
            <button
              key={qn}
              type="button"
              onClick={() => setNote(qn)}
              className="rounded-full border border-[var(--line)] bg-paper px-3 py-1 text-xs font-medium text-ink hover:border-teal cursor-pointer"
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
            "e.g. House 14-B near park, or share Google Drive link…",
            "مثلاً مکان نمبر 14 پارک کے قریب، یا کام کی تفصیل لکھیں…",
          )}
          className="mt-2 min-h-11 w-full rounded-2xl border border-[var(--line-strong)] bg-white px-4 text-sm text-ink outline-none focus:border-teal"
        />
      </div>

      {/* Payment Method */}
      <div className="mt-4">
        <span className="block text-xs font-bold text-ink">
          {t("Payment Method", "ادائیگی کا طریقہ")}
        </span>
        <div className="mt-2 grid grid-cols-4 gap-2">
          {paymentOptions.map((pm) => (
            <button
              key={pm}
              type="button"
              onClick={() => setPayment(pm)}
              className={`min-h-10 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                payment === pm
                  ? "border-teal bg-teal text-white"
                  : "border-[var(--line)] bg-white text-muted hover:text-ink"
              }`}
            >
              {pm === "Cash" ? t("Cash", "نقد") : pm}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="inline-flex items-center gap-1.5 text-xs text-muted">
          <ShieldCheck className="size-4 shrink-0 text-emerald" />
          {t(
            "Pay only when work starts with your 4-digit Safety PIN.",
            "حفاظتی پن کوڈ کی تصدیق کے بعد ادائیگی۔",
          )}
        </p>
        <MagneticButton
          variant="primary"
          className="w-full sm:w-auto"
          onClick={() => onConfirm(listing, offerPkr, note, payment)}
        >
          {t("Send Offer & Book", "آفر بھیجیں اور بک کریں")} ·{" "}
          {formatPkrAmount(offerPkr, lang)}
        </MagneticButton>
      </div>
    </motion.div>
  );
}
