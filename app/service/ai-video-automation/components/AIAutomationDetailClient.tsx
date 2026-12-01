"use client";

import { motion, useReducedMotion } from "framer-motion";

type AIAutomationDetailClientProps = {
  children: React.ReactNode;
};

export default function AIAutomationDetailClient({
  children,
}: AIAutomationDetailClientProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
