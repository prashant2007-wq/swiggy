import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Sparkles, Users, X } from 'lucide-react';
import React from 'react';
import { useAppStore } from '../store/useAppStore';

export const ToastContainer: React.FC = () => {
  const toasts = useAppStore((s) => s.toasts);
  const dismissToast = useAppStore((s) => s.dismissToast);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 right-4 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="pointer-events-auto glass-panel-strong rounded-2xl p-3.5 shadow-xl flex items-start gap-3"
          >
            <div
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                toast.type === 'success'
                  ? 'bg-[#60B246]/15 text-[#60B246]'
                  : toast.type === 'pool'
                  ? 'bg-[#FC8019]/15 text-[#FC8019]'
                  : 'bg-slate-500/15 text-[#282C3F] dark:text-white'
              }`}
            >
              {toast.type === 'success' ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : toast.type === 'pool' ? (
                <Users className="h-5 w-5" />
              ) : (
                <Sparkles className="h-5 w-5" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-[#282C3F] dark:text-white leading-snug">
                {toast.message}
              </p>
              {toast.subtext && (
                <p className="mt-0.5 text-[11px] font-semibold text-[#60B246] dark:text-[#48C479]">
                  {toast.subtext}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-[#686B78] hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
