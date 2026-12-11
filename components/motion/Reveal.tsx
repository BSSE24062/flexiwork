"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { springPop } from "@/lib/motion";

export function Reveal({
  children,
  className,
  delay = 0,
  once = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  as?: "div" | "section" | "article" | "header" | "li";
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, scale: 0.89, y: 26 }}
      whileInView={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
      viewport={{ once, amount: 0.14, margin: "0px 0px -32px 0px" }}
      transition={{ ...springPop, delay }}
    >
      {children}
    </motion.div>
  );
}

export function PopBox({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, scale: 0.86, y: 28 }}
      whileInView={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
      whileHover={reduce ? undefined : { y: -4, scale: 1.012 }}
      viewport={{ once: false, amount: 0.12, margin: "0px 0px -24px 0px" }}
      transition={{ ...springPop, delay }}
    >
      {children}
    </motion.div>
  );
}
