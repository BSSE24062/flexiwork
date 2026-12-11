"use client";

import { BadgeCheck, Zap } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const tickerEvents = [
  {
    en: "Ustad Tariq accepted urgent UPS repair in Johar Town · PKR 1,200 · 11m ETA",
    ur: "استاد طارق نے جوہر ٹاؤن میں فوری یو پی ایس مرمت قبول کی · روپے 1,200 · 11 منٹ آمد",
  },
  {
    en: "Zoya Siddiqui delivered Next.js checkout fix · PKR 4,500 settled via Raast",
    ur: "زویا صدیقی نے ویب سائٹ بَگ فکس مکمل کیا · روپے 4,500 راست کے ذریعے ادا",
  },
  {
    en: "Kamran Bashir booked for water motor & tap leak in Clifton · PKR 1,100",
    ur: "کامران بشیر کلفٹن میں پانی کی موٹر مرمت کے لیے بک · روپے 1,100",
  },
  {
    en: "Ayan Raza delivered 3 bilingual Reels for D2C brand · PKR 3,200",
    ur: "عیان رضا نے اردو کیپشنز کے ساتھ 3 ریلز ڈلیور کیں · روپے 3,200",
  },
  {
    en: "Shazia Bibi & Team completed 3-hour home deep clean in F-7 · 5.0★",
    ur: "شازیہ بی بی اور ٹیم نے ایف-7 میں گھر کی مکمل صفائی کی · 5.0★ ریٹنگ",
  },
  {
    en: "Naveed Iqbal completed Inverter AC Jet Wash in DHA · PKR 1,800",
    ur: "نوید اقبال نے ڈی ایچ اے میں انورٹر اے سی جیٹ سروس مکمل کی · روپے 1,800",
  },
];

export function LiveTicker() {
  const { lang, pick, t } = useI18n();

  return (
    <div
      dir="ltr"
      className="overflow-hidden border-b border-[var(--line)] bg-teal py-2.5 text-white"
      aria-label={t("Live marketplace activity", "مارکیٹ کی تازہ سرگرمیاں")}
    >
      <div className="animate-marquee flex items-center gap-8">
        {[...tickerEvents, ...tickerEvents].map((ev, idx) => (
          <span
            key={idx}
            dir={lang === "ur" ? "rtl" : "ltr"}
            className="inline-flex shrink-0 items-center gap-2 text-xs font-medium text-white/90"
          >
            <span className="inline-flex items-center justify-center rounded-full bg-volt p-0.5 text-volt-ink">
              <Zap className="size-3" />
            </span>
            <span>{pick(ev)}</span>
            <BadgeCheck className="size-3.5 text-volt" />
          </span>
        ))}
      </div>
    </div>
  );
}
