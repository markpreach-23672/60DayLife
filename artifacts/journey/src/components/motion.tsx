import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const settle = { type: "spring" as const, bounce: 0, duration: 0.4 };

/**
 * A short, critically damped entrance. Starts from the current presentation
 * value, never locks input, and becomes a static container when the user
 * prefers reduced motion (or before that preference is known).
 */
export function PageEnter({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce !== false) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...settle, delay }}
    >
      {children}
    </motion.div>
  );
}
