"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  BriefcaseBusiness,
  Languages,
  Menu,
  Search,
  Type,
  Wallet,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { useI18n } from "@/lib/i18n";
import { formatPkrAmount } from "@/lib/marketplace-data";
import { useMarketplace } from "@/lib/marketplace-store";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, easyMode, toggleEasyMode, t } = useI18n();
  const {
    roleMode,
    setRoleMode,
    profile,
    activeOrder,
    setOrderDrawerOpen,
  } = useMarketplace();
  const reduce = useReducedMotion();

  const navItems = [
    {
      href: "/#marketplace",
      label: t("Explore Services", "خدمات تلاش کریں"),
    },
    {
      href: "/#instant-request",
      label: t("Name Your Price", "اپنا ریٹ دیں"),
    },
    {
      href: "/#for-everyone",
      label: t("How It Works", "طریقہ کار"),
    },
    {
      href: "/dashboard",
      label: t("My Workspace", "میرا ڈیش بورڈ"),
    },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[#faf8f3]/88 backdrop-blur-xl">
      <nav
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6"
        aria-label="Primary"
      >
        {/* Transparent Brand Logo — zero background box */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 focus:outline-none"
          aria-label="FlexiWork Home"
        >
          <BrandMark
            size={36}
            withWordmark
            subtitle={t("Hire & Earn", "خدمت لیں · کمائیں")}
          />
        </Link>

        {/* Primary Links */}
        <ul className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm font-semibold text-muted transition-colors hover:text-teal"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Center/Right Controls: Dual-Role Switcher + Language + Easy Mode + Active Order */}
        <div className="hidden items-center gap-2.5 md:flex">
          {/* Dual-Role Switcher (Taker vs Provider) */}
          <LayoutGroup id="header-role-switch">
            <div
              className="inline-flex items-center rounded-full border border-[var(--line-strong)] bg-white p-1 shadow-2xs"
              role="group"
              aria-label={t("Switch account role", "اکاؤنٹ موڈ تبدیل کریں")}
            >
              <button
                type="button"
                onClick={() => setRoleMode("taker")}
                className={`relative inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors cursor-pointer ${
                  roleMode === "taker" ? "text-white" : "text-muted hover:text-ink"
                }`}
              >
                {roleMode === "taker" ? (
                  <motion.span
                    layoutId={reduce ? undefined : "hdr-role-bg"}
                    className="absolute inset-0 rounded-full bg-teal"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ) : null}
                <Search className="relative z-10 size-3.5" />
                <span className="relative z-10">
                  {t("Find Service", "خدمت لیں")}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRoleMode("provider")}
                className={`relative inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold transition-colors cursor-pointer ${
                  roleMode === "provider"
                    ? "text-volt-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                {roleMode === "provider" ? (
                  <motion.span
                    layoutId={reduce ? undefined : "hdr-role-bg"}
                    className="absolute inset-0 rounded-full bg-volt"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  />
                ) : null}
                <BriefcaseBusiness className="relative z-10 size-3.5" />
                <span className="relative z-10">
                  {t("Provider Mode", "کمائیں")}
                </span>
                <span
                  className={`relative z-10 size-2 rounded-full ${
                    profile.providerOnline ? "bg-emerald" : "bg-muted/40"
                  }`}
                />
              </button>
            </div>
          </LayoutGroup>

          {/* Bilingual EN / اردو Pill */}
          <div
            className="inline-flex items-center rounded-full border border-[var(--line-strong)] bg-white p-1"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`min-h-8 rounded-full px-2.5 text-xs font-bold transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-teal-soft text-teal"
                  : "text-muted hover:text-ink"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("ur")}
              className={`min-h-8 rounded-full px-2.5 text-xs font-bold transition-colors cursor-pointer ${
                lang === "ur"
                  ? "bg-teal-soft text-teal"
                  : "text-muted hover:text-ink"
              }`}
            >
              اردو
            </button>
          </div>

          {/* Senior / Non-Tech Friendly Big Text Toggle */}
          <button
            type="button"
            onClick={toggleEasyMode}
            title={t(
              "Easy Reading Mode (larger text for comfort)",
              "آسان مطالعہ موڈ (بڑے حروف)",
            )}
            className={`inline-flex min-h-10 items-center gap-1 rounded-full border px-3 text-xs font-bold transition-all cursor-pointer ${
              easyMode
                ? "border-teal bg-teal text-white"
                : "border-[var(--line-strong)] bg-white text-ink hover:border-teal"
            }`}
          >
            <Type className="size-3.5" />
            <span>{easyMode ? t("A+ On", "بڑا خط") : "A+"}</span>
          </button>

          {/* Live Order Pill OR Wallet Shortcut */}
          {activeOrder ? (
            <button
              type="button"
              onClick={() => setOrderDrawerOpen(true)}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-coral px-3.5 text-xs font-bold text-white shadow-sm transition-transform hover:scale-[1.02] cursor-pointer"
            >
              <span className="relative flex size-2">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-white" />
                <span className="relative inline-flex size-2 rounded-full bg-white" />
              </span>
              <Activity className="size-3.5" />
              <span>{t("Live Order", "جاری آرڈر")}</span>
            </button>
          ) : (
            <Link
              href="/dashboard"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[var(--line-strong)] bg-white px-3.5 text-xs font-bold text-ink transition-colors hover:border-teal hover:bg-teal-soft/40"
            >
              <Wallet className="size-3.5 text-teal" />
              <span>{formatPkrAmount(profile.earnedPkr, lang)}</span>
            </Link>
          )}
        </div>

        {/* Mobile quick controls */}
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "ur" : "en")}
            className="inline-flex min-h-10 items-center gap-1 rounded-full border border-[var(--line-strong)] bg-white px-3 text-xs font-bold text-teal"
            aria-label="Toggle English or Urdu"
          >
            <Languages className="size-3.5" />
            {lang === "en" ? "اردو" : "EN"}
          </button>

          {activeOrder ? (
            <button
              type="button"
              onClick={() => setOrderDrawerOpen(true)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-coral px-3 text-xs font-bold text-white"
            >
              <Activity className="size-3.5" />
              {t("Order", "آرڈر")}
            </button>
          ) : null}

          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-[var(--line-strong)] bg-white text-ink"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[var(--line)] bg-white px-4 py-4 md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setRoleMode("taker");
                  setOpen(false);
                }}
                className={`min-h-11 rounded-2xl px-3 text-xs font-bold ${
                  roleMode === "taker"
                    ? "bg-teal text-white"
                    : "border border-[var(--line)] text-ink"
                }`}
              >
                {t("Find Service (Taker)", "خدمت لیں (کسٹمر)")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRoleMode("provider");
                  setOpen(false);
                }}
                className={`min-h-11 rounded-2xl px-3 text-xs font-bold ${
                  roleMode === "provider"
                    ? "bg-volt text-volt-ink"
                    : "border border-[var(--line)] text-ink"
                }`}
              >
                {t("Earn Money (Provider)", "کمائیں (فراہم کنندہ)")}
              </button>
            </div>

            <ul className="mt-3 grid gap-1">
              {navItems.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold text-ink hover:bg-paper"
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3">
              <button
                type="button"
                onClick={toggleEasyMode}
                className={`min-h-10 rounded-full border px-3.5 text-xs font-bold ${
                  easyMode
                    ? "border-teal bg-teal text-white"
                    : "border-[var(--line-strong)] text-ink"
                }`}
              >
                {t("A+ Large Text Mode", "بڑے حروف والا موڈ")}
              </button>
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-teal-soft px-3.5 text-xs font-bold text-teal"
              >
                <Wallet className="size-3.5" />
                {formatPkrAmount(profile.earnedPkr, lang)}
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
