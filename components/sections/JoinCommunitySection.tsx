"use client";

import { ArrowRight, BriefcaseBusiness, Languages, Search } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import { useMarketplace } from "@/lib/marketplace-store";

export function JoinCommunitySection() {
  const { lang, setLang, t } = useI18n();
  const { setRoleMode } = useMarketplace();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal className="relative overflow-hidden rounded-[2.25rem] bg-teal px-6 py-12 text-white shadow-[var(--shadow-lg)] sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-volt/15 blur-2xl"
        />
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1 text-xs font-bold text-volt">
              <Languages className="size-3.5" />
              {t(
                "Available across Pakistan in English & اردو",
                "پورے پاکستان میں انگلش اور اردو میں دستیاب",
              )}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t(
                "Ready to get a task done — or earn from what you do best?",
                "اپنا کام کروانے کے لیے تیار ہیں — یا اپنے ہنر سے کمانا چاہتے ہیں؟",
              )}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              {t(
                "Switch between Service Taker and Service Provider anytime from your workspace. Transparent pricing, verified CNIC profiles, and direct payments.",
                "اپنے ورک اسپیس سے کسی بھی وقت کسٹمر اور فراہم کنندہ موڈ کے درمیان سوئچ کریں۔ شفاف ریٹس اور فوری ادائیگی۔",
              )}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <MagneticButton
              href="/#instant-request"
              variant="volt"
              className="w-full"
              onClick={() => setRoleMode("taker")}
            >
              <Search className="size-4" />
              {t("Post a Need Now", "فوری ضرورت پوسٹ کریں")}
              <ArrowRight className="size-4" />
            </MagneticButton>

            <MagneticButton
              href="/dashboard"
              variant="ghost"
              className="w-full border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              onClick={() => setRoleMode("provider")}
            >
              <BriefcaseBusiness className="size-4" />
              {t("Open My Dual Workspace", "میرا ڈیش بورڈ کھولیں")}
            </MagneticButton>

            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "ur" : "en")}
              className="text-center text-xs font-bold text-volt underline-offset-4 hover:underline cursor-pointer"
            >
              {lang === "en"
                ? "اردو زبان میں تبدیل کریں"
                : "Switch interface to English"}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
