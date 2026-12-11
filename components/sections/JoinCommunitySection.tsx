"use client";

import { ArrowRight, Languages, PlusCircle, Search, ShieldCheck } from "lucide-react";
import { PopBox } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import { useMarketplace } from "@/lib/marketplace-store";

export function JoinCommunitySection() {
  const { lang, setLang, t } = useI18n();
  const { setRoleMode } = useMarketplace();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
      <PopBox className="card-cute relative overflow-hidden rounded-[2.4rem] bg-gradient-to-br from-[#fff5eb] via-[#fffdf6] to-[#eafaf1] px-6 py-12 sm:px-12 sm:py-16">
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-3.5 py-1 text-xs font-extrabold text-emerald">
                <ShieldCheck className="size-3.5" />
                {t("All Users Are Verified", "تمام صارفین تصدیق شدہ ہیں")}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-butter px-3.5 py-1 text-xs font-extrabold text-[#7c4200]">
                <Languages className="size-3.5" />
                {t("English + اردو", "انگلش + اردو")}
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              {t(
                "Get any kind of job. Get any service. All in one verified place!",
                "ہر قسم کی جاب پائیں۔ ہر قسم کی سروس لیں۔ سب ایک ہی تصدیق شدہ پلیٹ فارم پر!",
              )}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t(
                "Need an Electrician, Barista, Cashier, Plumber, Cleaner, or Freelance Video Editor & Programmer? Search & pick by ★ reviews — or post your own service today.",
                "الیکٹریشن، بارسٹا، کیشیئر، پلمبر، صفائی یا فری لانس ویڈیو ایڈیٹنگ اور پروگرامنگ — ریویوز دیکھ کر بہترین چنیں یا آج ہی اپنی سروس لگائیں۔",
              )}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <MagneticButton
              href="/#marketplace"
              variant="primary"
              className="w-full"
              onClick={() => setRoleMode("taker")}
            >
              <Search className="size-4" />
              {t("Get Any Service", "کوئی بھی سروس تلاش کریں")}
              <ArrowRight className="size-4" />
            </MagneticButton>

            <MagneticButton
              href="/#marketplace"
              variant="coral"
              className="w-full"
              onClick={() => setRoleMode("provider")}
            >
              <PlusCircle className="size-4" />
              {t("Post Skill & Get Jobs", "اپنی سروس پوسٹ کریں")}
            </MagneticButton>

            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "ur" : "en")}
              className="text-center text-xs font-extrabold text-teal underline-offset-4 hover:underline cursor-pointer"
            >
              {lang === "en"
                ? "اردو زبان میں تبدیل کریں"
                : "Switch interface to English"}
            </button>
          </div>
        </div>
      </PopBox>
    </section>
  );
}
