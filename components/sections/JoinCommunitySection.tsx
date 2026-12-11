"use client";

import { ArrowRight, Languages, PlusCircle, Search } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useI18n } from "@/lib/i18n";
import { useMarketplace } from "@/lib/marketplace-store";

export function JoinCommunitySection() {
  const { lang, setLang, t } = useI18n();
  const { setRoleMode } = useMarketplace();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
      <Reveal className="card-cute relative overflow-hidden rounded-[2.4rem] bg-gradient-to-br from-[#fff5eb] via-[#fffdf6] to-[#eafaf1] px-6 py-12 sm:px-12 sm:py-16">
        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full bg-butter px-3.5 py-1 text-xs font-extrabold text-[#7c4200]">
              <Languages className="size-3.5" />
              {t(
                "Made with love for everyone · English + اردو",
                "ہر ایک کے لیے محبت سے تیار کردہ · انگلش + اردو",
              )}
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              {t(
                "Find a 5-star pro in seconds — or add your own service today!",
                "چند سیکنڈ میں 5 اسٹار ماہر تلاش کریں — یا آج ہی اپنی سروس شامل کریں!",
              )}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {t(
                "One friendly account gives you both superpowers: search & hire based on genuine reviews, or directly post your skill and start earning.",
                "ایک ہی آسان اکاؤنٹ میں دونوں سہولیات: اصلی ریویوز دیکھ کر بہترین ماہر چنیں، یا اپنی سروس پوسٹ کر کے کمائیں۔",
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
              {t("Search Top-Rated Services", "بہترین خدمات تلاش کریں")}
              <ArrowRight className="size-4" />
            </MagneticButton>

            <MagneticButton
              href="/#marketplace"
              variant="coral"
              className="w-full"
              onClick={() => setRoleMode("provider")}
            >
              <PlusCircle className="size-4" />
              {t("Post a Service You Offer", "اپنی سروس پوسٹ کریں")}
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
      </Reveal>
    </section>
  );
}
