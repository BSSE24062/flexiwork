"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  CheckCircle2,
  KeyRound,
  Send,
  ShieldCheck,
  Star,
  X,
} from "lucide-react";
import { FormEvent, useState } from "react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import { formatPkrAmount } from "@/lib/marketplace-data";
import { useMarketplace, type OrderStage } from "@/lib/marketplace-store";

const stageOrder: OrderStage[] = ["matched", "enroute", "working", "completed"];

export function ActiveOrderDrawer() {
  const {
    activeOrder,
    orderDrawerOpen,
    setOrderDrawerOpen,
    advanceOrderStage,
    sendOrderMessage,
    completeAndRateOrder,
  } = useMarketplace();
  const { lang, t, pick } = useI18n();
  const [msg, setMsg] = useState("");
  const [stars, setStars] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  if (!activeOrder) return null;

  const currentIdx = stageOrder.indexOf(activeOrder.stage);

  const stageLabels: { id: OrderStage; label: string }[] = [
    { id: "matched", label: t("Confirmed", "کنفرم") },
    { id: "enroute", label: t("On the Way", "راستے میں") },
    { id: "working", label: t("In Progress", "کام جاری") },
    { id: "completed", label: t("Done!", "مکمل!") },
  ];

  const quickReplies = [
    t("Sharing exact location pin", "لوکیشن بھیج رہا ہوں"),
    t("Please call at the gate", "گیٹ پر پہنچ کر کال کر لیں"),
    t("Thank you, ready!", "شکریہ، میں تیار ہوں!"),
  ];

  function handleSend(e: FormEvent) {
    e.preventDefault();
    if (!msg.trim()) return;
    sendOrderMessage(msg);
    setMsg("");
  }

  return (
    <AnimatePresence>
      {orderDrawerOpen ? (
        <div
          className="fixed inset-0 z-[75] flex justify-end bg-ink/35 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={t("Active Booking Tracker", "جاری بکنگ ٹریکر")}
        >
          <motion.aside
            initial={{ x: lang === "ur" ? "-100%" : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: lang === "ur" ? "-100%" : "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            className="flex h-full w-full max-w-lg flex-col border-l border-[var(--line)] bg-white shadow-[var(--shadow-lg)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--line)] bg-[#fff9f2] px-5 py-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-2.5 py-0.5 text-[11px] font-extrabold text-emerald">
                    <span className="size-1.5 rounded-full bg-emerald" />
                    {activeOrder.id}
                  </span>
                  <span className="text-xs font-bold text-muted">
                    {activeOrder.scheduleSlot}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-lg font-extrabold text-ink">
                  {lang === "ur"
                    ? activeOrder.counterpartNameUr
                    : activeOrder.counterpartName}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setOrderDrawerOpen(false)}
                className="grid size-10 place-items-center rounded-full border border-[var(--line-strong)] bg-white text-ink hover:bg-coral-soft hover:text-coral cursor-pointer"
                aria-label="Close tracker"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5">
              {/* Summary & Safety PIN */}
              <div className="rounded-3xl border-2 border-[var(--line)] bg-[#fffdf9] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-extrabold text-ink">
                      {pick(activeOrder.title)}
                    </p>
                    <p className="mt-1 text-xs font-medium text-muted">
                      {pick(activeOrder.etaOrSpeed)} · {activeOrder.paymentMethod}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-lg font-extrabold text-teal">
                      {formatPkrAmount(activeOrder.agreedPkr, lang)}
                    </p>
                    <span className="inline-flex items-center gap-1 rounded-full bg-butter px-2.5 py-0.5 text-[11px] font-extrabold text-[#7c4200]">
                      <KeyRound className="size-3" /> PIN {activeOrder.pinCode}
                    </span>
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {stageLabels.map((s, idx) => {
                    const done = idx <= currentIdx;
                    return (
                      <div key={s.id} className="text-center">
                        <div
                          className={`mx-auto h-2.5 rounded-full transition-colors ${
                            done ? "bg-coral" : "bg-[var(--line)]"
                          }`}
                        />
                        <p
                          className={`mt-1.5 text-[11px] font-extrabold ${
                            done ? "text-ink" : "text-muted"
                          }`}
                        >
                          {s.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {activeOrder.stage !== "completed" ? (
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                      <ShieldCheck className="size-4 text-emerald" />
                      {t("Booking status", "بکنگ اسٹیٹس")}
                    </span>
                    <MagneticButton
                      variant="soft"
                      className="min-h-9 px-3.5 text-xs"
                      onClick={advanceOrderStage}
                    >
                      {activeOrder.stage === "matched"
                        ? t("Mark On the Way →", "روانگی مارک کریں ←")
                        : activeOrder.stage === "enroute"
                          ? t("Verify PIN & Start →", "پن تصدیق اور شروع ←")
                          : t("Mark Service Done →", "کام مکمل کریں ←")}
                    </MagneticButton>
                  </div>
                ) : null}
              </div>

              {/* Leave a Review & Star Rating Card */}
              {activeOrder.stage === "completed" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-4 rounded-3xl border-2 border-amber/35 bg-butter/70 p-5"
                >
                  <div className="flex items-center gap-2 text-emerald">
                    <CheckCircle2 className="size-5" />
                    <span className="text-xs font-extrabold uppercase tracking-wider">
                      {t("Service Completed!", "خدمت مکمل ہو گئی!")}
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-lg font-extrabold text-ink">
                    {t(
                      "Leave a ★ rating & review to help others choose!",
                      "دوسروں کی رہنمائی کے لیے ★ ریٹنگ اور ریویو دیں!",
                    )}
                  </p>
                  <div className="mt-3 flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setStars(n)}
                        className="p-1 transition-transform hover:scale-115 cursor-pointer"
                        aria-label={`Rate ${n} stars`}
                      >
                        <Star
                          className={`size-8 ${
                            n <= stars
                              ? "fill-amber text-amber"
                              : "text-ink/20"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder={t(
                      "Write a quick review (appears live on their card!)…",
                      "اپنا مختصر ریویو لکھیں (جو ان کے کارڈ پر نظر آئے گا)…",
                    )}
                    className="mt-3 min-h-11 w-full rounded-2xl border border-amber/30 bg-white px-3.5 text-xs font-medium text-ink outline-none focus:border-teal"
                  />
                  <MagneticButton
                    variant="coral"
                    className="mt-3 w-full"
                    onClick={() => {
                      completeAndRateOrder(stars, reviewComment);
                      setReviewComment("");
                    }}
                  >
                    {t("Submit Review & Finish", "ریویو جمع کریں اور مکمل کریں")}
                  </MagneticButton>
                </motion.div>
              ) : null}

              {/* Live Chat Thread */}
              <div className="mt-5">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-muted">
                  {t("Direct Chat", "براہِ راست بات چیت")}
                </h4>
                <div className="mt-2.5 grid gap-2.5">
                  {activeOrder.messages.map((m) => (
                    <div
                      key={m.id}
                      className={`rounded-2xl px-3.5 py-2.5 text-sm ${
                        m.sender === "me"
                          ? "ml-auto max-w-[85%] bg-teal text-white"
                          : m.sender === "system"
                            ? "border border-dashed border-[var(--line-strong)] bg-paper text-xs font-semibold text-muted"
                            : "mr-auto max-w-[85%] border border-[var(--line)] bg-[#fffdf9] text-ink"
                      }`}
                    >
                      <p className="leading-snug">{m.text}</p>
                      <span
                        className={`mt-1 block text-[10px] ${
                          m.sender === "me" ? "text-white/70" : "text-muted"
                        }`}
                      >
                        {m.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chat Input Footer */}
            <div className="border-t border-[var(--line)] bg-paper p-3.5">
              <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1">
                {quickReplies.map((qr) => (
                  <button
                    key={qr}
                    type="button"
                    onClick={() => sendOrderMessage(qr)}
                    className="shrink-0 rounded-full border border-[var(--line-strong)] bg-white px-3 py-1 text-xs font-bold text-ink hover:border-teal cursor-pointer"
                  >
                    {qr}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSend} className="flex gap-2">
                <input
                  type="text"
                  value={msg}
                  onChange={(e) => setMsg(e.target.value)}
                  placeholder={t(
                    "Type a message…",
                    "یہاں پیغام لکھیں…",
                  )}
                  className="min-h-11 flex-1 rounded-full border border-[var(--line-strong)] bg-white px-4 text-sm text-ink outline-none focus:border-teal"
                />
                <button
                  type="submit"
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-coral text-white hover:brightness-95 cursor-pointer"
                  aria-label="Send message"
                >
                  <Send className="size-4" />
                </button>
              </form>
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
