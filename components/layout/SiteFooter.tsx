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
              "Any Job · Any Service · All Verified",
              "ہر جاب · ہر سروس · مکمل تصدیق شدہ",
            )}
          />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            {t(
              "The platform to get any kind of job and get any service — from Electricians, Baristas, Cashiers, Plumbers, and Cleaners to Freelance Video Editing, Programming, and Design. All users are verified.",
              "ہر قسم کی جاب حاصل کرنے اور ہر قسم کی سروس لینے کا پلیٹ فارم — الیکٹریشن، بارسٹا، کیشیئر اور پلمبر سے لے کر فری لانس ویڈیو ایڈیٹنگ اور پروگرامنگ تک۔ تمام صارفین تصدیق شدہ ہیں۔",
            )}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-bold text-emerald">
              <ShieldCheck className="size-3.5" />
              {t("All Users 100% Verified", "تمام صارفین تصدیق شدہ")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-teal-soft px-3 py-1.5 text-xs font-bold text-teal">
              <Sparkles className="size-3.5" />
              {t("Real ★ Reviews & Ratings", "اصلی ریویوز اور اسٹار ریٹنگز")}
            </span>
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-sm font-extrabold text-ink">
            {t("Jobs & Services", "جابز اور خدمات")}
          </h2>
          <ul className="mt-3 grid gap-2.5 text-sm font-medium text-muted">
            <li>
              <Link href="/#marketplace" className="hover:text-teal">
                ⚡ {t("Electrician, Plumber & AC", "الیکٹریشن، پلمبر اور اے سی")}
              </Link>
            </li>
            <li>
              <Link href="/#marketplace" className="hover:text-teal">
                ☕ {t("Barista, Cashier & Store Jobs", "بارسٹا، کیشیئر اور اسٹور جابز")}
              </Link>
            </li>
            <li>
              <Link href="/#marketplace" className="hover:text-teal">
                🫧 {t("Home Cleaning & Family Help", "گھر کی صفائی اور مددگار")}
              </Link>
            </li>
            <li>
              <Link href="/#marketplace" className="hover:text-teal">
                🎬 {t("Freelance Editing & Programming", "فری لانس ایڈیٹنگ اور پروگرامنگ")}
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
              <Link href="/#marketplace" className="hover:text-teal">
                {t("Get Any Service", "سروس تلاش کریں")}
              </Link>
            </li>
            <li>
              <Link href="/#post-service" className="hover:text-teal">
                {t("Post Skill / Get Job", "سروس پوسٹ کریں")}
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-teal">
                {t("My Workspace", "میرا اکاؤنٹ")}
              </Link>
            </li>
            <li>
              <Link href="/explore" className="hover:text-teal">
                {t("Verified Directory", "تصدیق شدہ ڈائریکٹری")}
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
              <a href={`mailto:${site.email}`} className="hover:text-teal">
                {site.email}
              </a>
            </li>
            <li>{t("Lahore · Karachi · Islamabad", "لاہور · کراچی · اسلام آباد")}</li>
            <li>{t("Rawalpindi · Freelance Online", "راولپنڈی · فری لانس آن لائن")}</li>
            <li className="pt-1">
              <button
                type="button"
                onClick={() => setLang(lang === "en" ? "ur" : "en")}
                className="rounded-full border border-[var(--line-strong)] bg-teal-soft px-3.5 py-1 text-xs font-extrabold text-teal hover:bg-teal hover:text-white transition-colors cursor-pointer"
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
              "Get any kind of job & get any service — 100% verified community.",
              "ہر قسم کی جاب اور ہر قسم کی سروس — 100% تصدیق شدہ کمیونٹی۔",
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
