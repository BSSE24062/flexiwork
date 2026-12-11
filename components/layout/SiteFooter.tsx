"use client";

import { ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site";

export function SiteFooter() {
  const { lang, setLang, t } = useI18n();

  return (
    <footer className="border-t border-[var(--line)] bg-paper">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <BrandMark
            size={42}
            withWordmark
            subtitle={t(
              "Local Pros & Digital Services",
              "فوری مقامی کاریگر اور آن لائن ماہرین",
            )}
          />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
            {t(
              "One unified account to hire verified electricians, plumbers, cleaners, programmers, video editors, and tutors — or switch to Provider Mode and earn on your own schedule.",
              "ایک ہی اکاؤنٹ سے تصدیق شدہ الیکٹریشن، پلمبر، صفائی اسٹاف، پروگرامر اور ویڈیو ایڈیٹر بلائیں — یا فراہم کنندہ موڈ آن کر کے اپنی مہارت سے کمائیں۔",
            )}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-semibold text-teal">
              <ShieldCheck className="size-3.5 text-emerald" />
              {t("CNIC Verified Community", "شناختی کارڈ سے تصدیق شدہ")}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-semibold text-ink">
              <Sparkles className="size-3.5 text-amber" />
              {t("Raast · JazzCash · EasyPaisa · Cash", "راست · جاز کیش · ایزی پیسہ · نقد")}
            </span>
          </div>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-display text-sm font-bold text-ink">
            {t("Popular Services", "مشہور خدمات")}
          </h2>
          <ul className="mt-3 grid gap-2.5 text-sm text-muted">
            <li>
              <Link href="/#marketplace" className="hover:text-teal">
                {t("Urgent Electrician & UPS", "فوری الیکٹریشن اور یو پی ایس")}
              </Link>
            </li>
            <li>
              <Link href="/#marketplace" className="hover:text-teal">
                {t("Plumber & AC Technicians", "پلمبر اور اے سی مرمت")}
              </Link>
            </li>
            <li>
              <Link href="/#marketplace" className="hover:text-teal">
                {t("Home Cleaning & Family Help", "گھر کی صفائی اور مددگار")}
              </Link>
            </li>
            <li>
              <Link href="/#marketplace" className="hover:text-teal">
                {t("Programmers & Video Editors", "پروگرامرز اور ویڈیو ایڈیٹرز")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-display text-sm font-bold text-ink">
            {t("Your Account", "آپ کا اکاؤنٹ")}
          </h2>
          <ul className="mt-3 grid gap-2.5 text-sm text-muted">
            <li>
              <Link href="/#instant-request" className="hover:text-teal">
                {t("Post a Need", "کام پوسٹ کریں")}
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-teal">
                {t("Provider Studio", "فراہم کنندہ اسٹوڈیو")}
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-teal">
                {t("Earnings & Wallet", "والٹ اور کمائی")}
              </Link>
            </li>
            <li>
              <Link href="/explore" className="hover:text-teal">
                {t("Full Directory", "مکمل ڈائریکٹری")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="font-display text-sm font-bold text-ink">
            {t("Support & Cities", "رابطہ اور شہر")}
          </h2>
          <ul className="mt-3 grid gap-2.5 text-sm text-muted">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-teal">
                {site.email}
              </a>
            </li>
            <li>{t("Lahore · Karachi · Islamabad", "لاہور · کراچی · اسلام آباد")}</li>
            <li>{t("Rawalpindi · Faisalabad · Remote", "راولپنڈی · فیصل آباد · آن لائن")}</li>
            <li className="pt-1">
              <button
                type="button"
                onClick={() => setLang(lang === "en" ? "ur" : "en")}
                className="rounded-full border border-[var(--line-strong)] bg-white px-3 py-1 text-xs font-bold text-teal hover:bg-teal-soft cursor-pointer"
              >
                {lang === "en" ? "اردو میں دیکھیں" : "Switch to English"}
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--line)] bg-[#ece7dc]/60 py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 text-xs text-muted sm:px-6">
          <p>
            © {new Date().getFullYear()} FlexiWork Pakistan.{" "}
            {t("All rights reserved.", "جملہ حقوق محفوظ ہیں۔")}
          </p>
          <p>
            {t(
              "Built for everyone — students, creators, families, seniors & skilled ustads.",
              "طلبہ، فیملیز، بزرگوں اور ہنرمند کاریگروں سب کے لیے۔",
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
