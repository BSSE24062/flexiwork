import type { Transition, Variants } from "framer-motion";

export const easeOutExpo: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const springSoft: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
  mass: 0.7,
};

export const springPop: Transition = {
  type: "spring",
  stiffness: 410,
  damping: 21,
  mass: 0.72,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: springPop,
  },
};

export const popInVariants: Variants = {
  hidden: { opacity: 0, scale: 0.86, y: 28 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: springPop,
  },
};

export const stagger: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.03 },
  },
};
