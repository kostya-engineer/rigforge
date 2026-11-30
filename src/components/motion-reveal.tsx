"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

const enter = { y: [12, 0] };

export function MotionReveal({ children, className, immediate = false }: { children: ReactNode; className?: string; immediate?: boolean }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        initial={false}
        whileInView={immediate ? undefined : enter}
        animate={immediate ? enter : undefined}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.38, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
