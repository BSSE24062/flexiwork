"use client";

import { ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site";

export function SiteFooter() {
  const { lang, setLang, t } = useI18n();

  return (
    <footer className="border-t border-[var(--line)] bg-[#f9f5ec]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <BrandMark
            size={42}
            withWordmark
            subtitle={t(
              "Search · Compare Reviews · Earn",
              "تلاش · ریویوز · کمائی",
            )}
          />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            {t(
              "Search verified electricians, plumbers, cleaners, programmers, video editors, and tutors — pick the best pro by real ★ reviews & ratings, or post your own service in seconds.",
              "تصدیق شدہ الیکٹریشن، پلمبر، صفائی اسٹاف، پروگرامر اور ویڈیو ایڈیٹر تلاش کریں — اصلی ریویوز کی بنیاد پر بہترین ماہر چنیں یا اپنی سروس خود پوسٹ کریں۔",
            )}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-bold text-emerald">
              <ShieldCheck className="size-3.5" />
              {t("CNIC Verified Pros", "شناختی کارڈ سے تصدیق شدہ")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-butter px-3 py-1.5 text-xs font-bold text-[#7c4200]">
              <Sparkles className="size-3.5" />
              {t("Real ★ Reviews & Ratings", "اصلی ریویوز اور اسٹار ریٹنگز")}
            </span>
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-sm font-extrabold text-ink">
            {t("Top Categories", "مشہور خدمات")}
          </h2>
          <ul className="mt-3 grid gap-2.5 text-sm font-medium text-muted">
            <li>
              <Link href="/#marketplace" className="hover:text-coral">
                ⚡ {t("Electrician & UPS Repair", "الیکٹریشن اور یو پی ایس")}
              </Link>
            </li>
            <li>
              <Link href="/#marketplace" className="hover:text-coral">
                🔧 {t("Plumber & AC Technicians", "پلمبر اور اے سی مرمت")}
              </Link>
            </li>
            <li>
              <Link href="/#marketplace" className="hover:text-coral">
                🫧 {t("Home Cleaning & Family Help", "گھر کی صفائی اور مددگار")}
              </Link>
            </li>
            <li>
              <Link href="/#marketplace" className="hover:text-coral">
                💻 {t("Programmers & Video Editors", "پروگرامرز اور ویڈیو ایڈیٹرز")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-display text-sm font-extrabold text-ink">
            {t("Quick Links", "فوری لنکس")}
          </h2>
          <ul className="mt-3 grid gap-2.5 text-sm font-medium text-muted">
            <li>
              <Link href="/#marketplace" className="hover:text-coral">
                {t("Search Services", "سروس تلاش کریں")}
              </Link>
            </li>
            <li>
              <Link href="/#post-service" className="hover:text-coral">
                {t("Post Your Service", "اپنی سروس پوسٹ کریں")}
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-coral">
                {t("My Workspace", "میرا اکاؤنٹ")}
              </Link>
            </li>
            <li>
              <Link href="/explore" className="hover:text-coral">
                {t("All Pros Directory", "مکمل ڈائریکٹری")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-display text-sm font-extrabold text-ink">
            {t("Support & Language", "رابطہ اور زبان")}
          </h2>
          <ul className="mt-3 grid gap-2.5 text-sm font-medium text-muted">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-coral">
                {site.email}
              </a>
            </li>
            <li>{t("Lahore · Karachi · Islamabad", "لاہور · کراچی · اسلام آباد")}</li>
            <li>{t("Rawalpindi · Online", "راولپنڈی · آن لائن")}</li>
            <li className="pt-1">
              <button
                type="button"
                onClick={() => setLang(lang === "en" ? "ur" : "en")}
                className="rounded-full border border-[var(--line-strong)] bg-butter px-3.5 py-1 text-xs font-extrabold text-[#7c4200] hover:brightness-97 cursor-pointer"
              >
                {lang === "en" ? "اردو میں دیکھیں" : "Switch to English"}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--line)] bg-[#f1eadc]/60 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs font-medium text-muted sm:px-6">
          <p>
            © {new Date().getFullYear()} FlexiWork.{" "}
            {t("All rights reserved.", "جملہ حقوق محفوظ ہیں۔")}
          </p>
          <p>
            {t(
              "Made for students, Gen-Z, seniors, families & skilled ustads.",
              "طلبہ، نوجوانوں، بزرگوں، فیملیز اور ہنرمندوں سب کے لیے۔",
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
