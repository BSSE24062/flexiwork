"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";
import { springSoft } from "@/lib/motion";

type Props = {
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "soft";
  className?: string;
  type?: "button" | "submit";
  ariaLabel?: string;
};

const styles = {
  primary:
    "bg-teal text-white shadow-[var(--shadow)] hover:bg-teal-2",
  ghost:
    "border border-[var(--line)] bg-transparent text-ink hover:bg-teal-soft",
  soft: "bg-teal-soft text-teal hover:bg-teal hover:text-white",
};

export function MagneticButton({
  href,
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  ariaLabel,
}: Props) {
  const reduce = useReducedMotion();
  const cls = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold tracking-tight transition-colors ${styles[variant]} ${className}`;

  const inner = (
    <motion.span
      className="inline-flex items-center gap-2"
      whileHover={reduce ? undefined : { y: -1 }}
      whileTap={reduce ? undefined : { scale: 0.98 }}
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
    <button type={type} className={cls} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}
