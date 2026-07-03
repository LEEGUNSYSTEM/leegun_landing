'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Stagger order — each step adds 90ms */
  order?: number;
  className?: string;
}

/* Framer Motion entrance for hero blocks: fade-up with a blur-to-sharp
   settle. Replaces the old CSS fadeUp stagger for the hero only. */
export function HeroReveal({ children, order = 0, className }: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{
        duration: 0.85,
        delay: 0.12 + order * 0.09,
        ease: [0.2, 0.6, 0.2, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
