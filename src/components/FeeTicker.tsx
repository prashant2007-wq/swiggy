import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import React, { useEffect, useRef } from 'react';

interface FeeTickerProps {
  currentFee: number;
  originalFee: number;
  celebrateOnFree?: boolean;
}

export const FeeTicker: React.FC<FeeTickerProps> = ({
  currentFee,
  originalFee,
  celebrateOnFree = true,
}) => {
  const prevFee = useRef(currentFee);

  useEffect(() => {
    if (celebrateOnFree && prevFee.current > 0 && currentFee === 0) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!prefersReduced) {
        confetti({
          particleCount: 38,
          spread: 58,
          origin: { y: 0.65 },
          colors: ['#FC8019', '#FF9A3D', '#60B246', '#48C479'],
        });
      }
    }
    prevFee.current = currentFee;
  }, [currentFee, celebrateOnFree]);

  return (
    <div className="flex items-baseline gap-2">
      <span className="text-xs font-medium text-[#686B78] line-through dark:text-slate-400">
        ₹{originalFee}
      </span>
      <div className="relative h-6 overflow-hidden flex items-center">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={currentFee}
            initial={{ y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -18, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className={`inline-flex items-center gap-1 text-base font-extrabold tabular-nums ${
              currentFee === 0
                ? 'text-[#60B246] dark:text-[#48C479]'
                : 'text-[#FC8019]'
            }`}
          >
            {currentFee === 0 ? 'FREE' : `₹${currentFee}`}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
};
