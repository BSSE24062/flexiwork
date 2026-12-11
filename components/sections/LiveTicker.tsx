"use client";

import {
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Star,
  Wallet,
  Zap,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";

const sliderHighlights = [
  {
    icon: Zap,
    pillBg: "#ffede8",
    pillColor: "#e04f2e",
    en: "Urgent Electrician, Plumber & AC Repair at your doorstep in 15 mins",
    ur: "فوری الیکٹریشن، پلمبر اور اے سی مرمت — صرف 15 منٹ میں آپ کے دروازے پر",
  },
  {
    icon: Star,
    pillBg: "#fff3c4",
    pillColor: "#b45309",
    en: "Pick with confidence — real verified reviews & ★ star ratings on every service",
    ur: "مکمل اعتماد سے انتخاب کریں — ہر سروس پر اصلی ریویوز اور اسٹار ریٹنگز",
  },
  {
    icon: Sparkles,
    pillBg: "#efeafe",
    pillColor: "#5b21b6",
    en: "From Home Cleaning & Tutors to Programmers & Video Editors — all in one place",
    ur: "گھر کی صفائی اور ٹیوٹر سے لے کر پروگرامر اور ویڈیو ایڈیٹر تک — سب ایک جگہ",
  },
  {
    icon: HeartHandshake,
    pillBg: "#dff8ee",
    pillColor: "#0d7a53",
    en: "Made for Everyone — Students, Gen-Z, Seniors & Skilled Pros · English + اردو",
    ur: "طلبہ، نوجوانوں، بزرگوں اور ہنرمندوں سب کے لیے آسان · انگلش + اردو",
  },
  {
    icon: Wallet,
    pillBg: "#effbd0",
    pillColor: "#2d5a18",
    en: "Got a skill? Post your service in 30 seconds & start earning right away!",
    ur: "کوئی ہنر جانتے ہیں؟ 30 سیکنڈ میں اپنی سروس پوسٹ کریں اور کمانا شروع کریں!",
  },
  {
    icon: ShieldCheck,
    pillBg: "#e3f2ff",
    pillColor: "#1d4ed8",
    en: "100% CNIC Verified Profiles · Zero Hidden Fees · Raast, JazzCash, EasyPaisa & Cash",
    ur: "شناختی کارڈ سے تصدیق شدہ پروفائلز · بغیر اضافی فیس · راست، جاز کیش اور نقد",
  },
];

export function LiveTicker() {
  const { lang, pick, t } = useI18n();

  return (
    <div
      dir="ltr"
      className="overflow-hidden border-b border-[var(--line)] bg-gradient-to-r from-[#fff6ec] via-[#f4fbe1] to-[#edf6ff] py-2.5"
      aria-label={t("Why everyone loves FlexiWork", "فلیکسی ورک کی خصوصیات")}
    >
      <div className="animate-marquee flex items-center gap-4 px-2">
        {[...sliderHighlights, ...sliderHighlights].map((item, idx) => {
          const Icon = item.icon;
          return (
            <span
              key={idx}
              dir={lang === "ur" ? "rtl" : "ltr"}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--line)] bg-white/95 px-3.5 py-1 text-xs font-bold text-ink shadow-2xs"
            >
              <span
                className="grid size-5 place-items-center rounded-full"
                style={{ backgroundColor: item.pillBg, color: item.pillColor }}
              >
                <Icon className="size-3" />
              </span>
              <span>{pick(item)}</span>
            </span>
          );
        })}
      </div>
    </div>
  );
}
