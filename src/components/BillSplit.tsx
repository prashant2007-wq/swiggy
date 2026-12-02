import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Smartphone, X } from 'lucide-react';
import React, { useRef, useState } from 'react';
import { calculatePoolFee } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import type { Pool } from '../types';

interface BillSplitProps {
  pool: Pool;
}

export const BillSplit: React.FC<BillSplitProps> = ({ pool }) => {
  const splitMode = useAppStore((s) => s.splitMode);
  const setSplitMode = useAppStore((s) => s.setSplitMode);
  const markMemberPaid = useAppStore((s) => s.markMemberPaid);
  const addToast = useAppStore((s) => s.addToast);

  const upiDialogRef = useRef<HTMLDialogElement>(null);
  const [payingUserId, setPayingUserId] = useState<string>('u1');

  const itemsTotal = pool.items.reduce(
    (sum, i) => sum + i.menuItem.price * i.quantity,
    0
  );
  const deliveryFee = calculatePoolFee(pool.members.length, pool.originalDeliveryFee);
  const taxes = Math.round(itemsTotal * 0.05);
  const grandTotal = itemsTotal + deliveryFee + taxes;
  const memberCount = Math.max(1, pool.members.length);

  const getMemberShare = (userId: string) => {
    const sharedFees = Math.round((deliveryFee + taxes) / memberCount);
    if (splitMode === 'equal') {
      return Math.round(grandTotal / memberCount);
    }
    const personalItems = pool.items
      .filter((i) => i.addedByUserId === userId)
      .reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0);
    return personalItems + sharedFees;
  };

  const openUpiFor = (userId: string) => {
    setPayingUserId(userId);
    upiDialogRef.current?.showModal();
  };

  const confirmUpiPay = () => {
    markMemberPaid(pool.id, payingUserId);
    upiDialogRef.current?.close();
    const member = pool.members.find((m) => m.user.id === payingUserId);
    addToast({
      message: `${member?.user.name ?? 'Member'} paid via UPI!`,
      subtext: 'Instant split settled',
      type: 'success',
    });
  };

  return (
    <div className="space-y-3 pt-3 border-t border-black/5 dark:border-white/10">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F] dark:text-white">
          Auto Bill Split
        </span>
        <div className="flex rounded-xl bg-black/5 dark:bg-white/10 p-0.5 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setSplitMode('itemized')}
            className={`rounded-lg px-2.5 py-1 transition-all ${
              splitMode === 'itemized'
                ? 'bg-white dark:bg-[#222533] text-[#FC8019] shadow-sm'
                : 'text-[#686B78] dark:text-slate-400'
            }`}
          >
            Itemized
          </button>
          <button
            type="button"
            onClick={() => setSplitMode('equal')}
            className={`rounded-lg px-2.5 py-1 transition-all ${
              splitMode === 'equal'
                ? 'bg-white dark:bg-[#222533] text-[#FC8019] shadow-sm'
                : 'text-[#686B78] dark:text-slate-400'
            }`}
          >
            Equal
          </button>
        </div>
      </div>

      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
        {pool.members.map((m) => {
          const share = getMemberShare(m.user.id);
          return (
            <div
              key={m.user.id}
              className="flex items-center justify-between gap-2 rounded-xl bg-white/60 dark:bg-white/5 px-3 py-2"
            >
              <div className="flex items-center gap-2 min-w-0">
                <div
                  className="h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                  style={{ backgroundColor: m.user.avatarColor }}
                >
                  {m.user.initials}
                </div>
                <span className="text-xs font-bold text-[#282C3F] dark:text-white truncate">
                  {m.user.name}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs font-extrabold text-[#282C3F] dark:text-white tabular-nums">
                  ₹{share}
                </span>
                {m.paid ? (
                  <motion.span
                    initial={{ scale: 0.7 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                    className="inline-flex items-center gap-1 rounded-full bg-[#60B246]/15 px-2 py-0.5 text-[10px] font-bold text-[#60B246] dark:text-[#48C479]"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    Paid
                  </motion.span>
                ) : (
                  <button
                    type="button"
                    onClick={() => openUpiFor(m.user.id)}
                    className="inline-flex items-center gap-1 rounded-full bg-[#FC8019]/15 px-2 py-0.5 text-[10px] font-bold text-[#FC8019] hover:bg-[#FC8019] hover:text-white transition-colors"
                  >
                    <Clock className="h-3 w-3" />
                    Pay UPI
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mock UPI Sheet Dialog */}
      <dialog ref={upiDialogRef} aria-labelledby="upi-sheet-title">
        <div className="glass-panel-strong rounded-[26px] p-6 shadow-2xl max-w-sm mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h1 id="upi-sheet-title" className="text-lg font-extrabold text-[#282C3F] dark:text-white">
              Pay Share via UPI
            </h1>
            <button
              type="button"
              onClick={() => upiDialogRef.current?.close()}
              aria-label="Close UPI sheet"
              className="rounded-full p-1.5 hover:bg-black/5 dark:hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="rounded-2xl bg-[#FFF3E8] dark:bg-[#FC8019]/15 p-4 text-center mb-4">
            <div className="text-xs font-semibold text-[#686B78] dark:text-slate-300">
              Amount to settle
            </div>
            <div className="text-3xl font-extrabold text-[#FC8019] mt-1">
              ₹{getMemberShare(payingUserId)}
            </div>
            <div className="text-[11px] font-semibold text-[#60B246] mt-1">
              Zero convenience fee • Instant hostel split
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-5">
            {['GPay', 'PhonePe', 'Paytm'].map((app) => (
              <button
                key={app}
                type="button"
                onClick={confirmUpiPay}
                className="flex flex-col items-center gap-1 rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 py-3 text-xs font-bold text-[#282C3F] dark:text-white hover:border-[#FC8019]"
              >
                <Smartphone className="h-5 w-5 text-[#FC8019]" />
                <span>{app}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={confirmUpiPay}
            autoFocus
            className="w-full swiggy-gradient rounded-xl py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25"
          >
            Confirm ₹{getMemberShare(payingUserId)} UPI Payment
          </button>
        </div>
      </dialog>
    </div>
  );
};
