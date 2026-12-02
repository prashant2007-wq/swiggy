import { motion } from 'framer-motion';
import React from 'react';

interface BudgetMeterProps {
  spent: number;
  budget: number;
}

export const BudgetMeter: React.FC<BudgetMeterProps> = ({ spent, budget }) => {
  const safeBudget = Math.max(1, budget);
  const pct = Math.min(100, Math.round((spent / safeBudget) * 100));
  const underBudget = spent <= budget;
  const remaining = budget - spent;

  return (
    <div className="glass-panel rounded-2xl p-4 space-y-2">
      <div className="flex items-center justify-between text-xs font-bold">
        <span className="text-[#282C3F] dark:text-white">
          Budget Meter (₹{spent} / ₹{budget})
        </span>
        <span
          className={
            underBudget
              ? 'text-[#60B246] dark:text-[#48C479]'
              : 'text-[#E23744]'
          }
        >
          {underBudget
            ? `You have ₹${remaining} left!`
            : `₹${Math.abs(remaining)} over budget`}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 140, damping: 20 }}
          className={`h-full rounded-full ${
            underBudget
              ? 'bg-gradient-to-r from-[#60B246] to-[#48C479]'
              : 'bg-gradient-to-r from-[#FC8019] to-[#E23744]'
          }`}
        />
      </div>
    </div>
  );
};
