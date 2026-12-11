"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { springSoft } from "@/lib/motion";

type Props = {
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "volt" | "ghost" | "soft" | "coral";
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
  disabled?: boolean;
};

const styles = {
  primary:
    "bg-teal text-white shadow-[var(--shadow-sm)] hover:bg-teal-2 hover:shadow-[var(--shadow)]",
  volt:
    "bg-teal-soft text-teal shadow-[var(--shadow-sm)] hover:bg-teal hover:text-white",
  ghost:
    "border border-[var(--line-strong)] bg-white/85 text-teal hover:border-teal hover:bg-teal-soft/60",
  soft:
    "bg-teal-soft text-teal hover:bg-teal hover:text-white",
  coral:
    "bg-emerald text-white shadow-[var(--shadow-sm)] hover:bg-teal hover:shadow-[var(--shadow)]",
};

export function MagneticButton({
  href,
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  ariaLabel,
  disabled = false,
}: Props) {
  const reduce = useReducedMotion();
  const cls = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold tracking-tight transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:pointer-events-none ${styles[variant]} ${className}`;

  const inner = (
    <motion.span
      className="inline-flex items-center justify-center gap-2"
      whileHover={reduce || disabled ? undefined : { y: -1.5 }}
      whileTap={reduce || disabled ? undefined : { scale: 0.97 }}
      transition={springSoft}
    >
      {children}
    </motion.span>
  );

  if (href) {
    return (
      <Link href={href} className={cls} aria-label={ariaLabel} onClick={onClick}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={cls}
      onClick={onClick}
      aria-label={ariaLabel}
      disabled={disabled}
    >
      {inner}
    </button>
  );
}
