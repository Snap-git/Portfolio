import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import ScrollToTop from './ScrollToTop';

export default function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <>
      <ScrollToTop />
      {!reduced && <motion.div aria-hidden
        className="fixed inset-0 z-[9998] bg-[#030303] pointer-events-none"
        initial={{ y: '0%' }} animate={{ y: '-100%' }} exit={{ y: ['100%', '0%'] }}
        transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
      />}
      {children}
    </>
  );
}
