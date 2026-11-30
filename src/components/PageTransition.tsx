import { motion } from 'motion/react';
import { ReactNode } from 'react';

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Incoming curtain (reveals the new page) */}
      <motion.div
        initial={{ height: "100vh" }}
        animate={{ height: "0vh", top: 0 }}
        exit={{ height: "0vh", top: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-x-0 top-0 z-[9998] bg-[#030303] pointer-events-none"
      />
      
      {/* Outgoing curtain (covers the old page) */}
      <motion.div
        initial={{ height: "0vh", top: "100vh" }}
        animate={{ height: "0vh", top: "100vh" }}
        exit={{ height: "100vh", top: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="fixed inset-x-0 bottom-0 z-[9999] bg-[#030303] pointer-events-none"
      />
      {children}
    </>
  );
}
