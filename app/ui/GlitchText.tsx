"use client";

import { motion, Variants } from "framer-motion";

const glitchVariants: Variants = {
  idle: { x: 0, y: 0, opacity: 1 },
  glitch: {
    opacity: [1, 0.7, 1, 0.55, 1],
    x: [0, -2, 3, -1, 0],
    y: [0, 1, -2, 2, 0],
    transition: { duration: 0.35 },
  },
};

export function GlitchText({
  children,
  className,
  delay = 1.8,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={glitchVariants}
      initial="idle"
      animate="glitch"
      transition={{ repeat: Infinity, repeatDelay: delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
