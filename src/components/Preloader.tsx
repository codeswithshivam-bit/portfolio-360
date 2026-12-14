import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props { progress: number; isLoaded: boolean; }

export const Preloader: React.FC<Props> = ({ progress, isLoaded }) => (
  <AnimatePresence>
    {!isLoaded && (
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070708] px-6"
      >
        <div className="w-full max-w-xs space-y-4">
          <div className="flex items-center justify-between text-xs tracking-[0.25em] uppercase text-white/70 font-mono-code">
            <span className="text-white font-semibold">SHIVAM</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-[1px] w-full bg-white/15 overflow-hidden">
            <motion.div className="h-full bg-white" animate={{ width: `${progress}%` }} transition={{ ease: 'easeOut', duration: 0.15 }} />
          </div>
          <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 text-center">Loading experience...</p>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
