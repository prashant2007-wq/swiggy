import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, MapPin, Users } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { calculatePoolFee } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import type { Pool } from '../types';
import { Countdown } from './Countdown';
import { FeeTicker } from './FeeTicker';
import { FoodImage } from './FoodImage';

interface PoolCardProps {
  pool: Pool;
  compact?: boolean;
}

export const PoolCard: React.FC<PoolCardProps> = ({ pool, compact = false }) => {
  const navigate = useNavigate();
  const joinPool = useAppStore((s) => s.joinPool);
  const addToast = useAppStore((s) => s.addToast);

  const memberCount = pool.members.length;
  const currentFee = calculatePoolFee(memberCount, pool.originalDeliveryFee);
  const targetForFree = 4;
  const progressPct = Math.min(100, Math.round((memberCount / targetForFree) * 100));
  const spotsLeftForFree = Math.max(0, targetForFree - memberCount);
  const alreadyJoined = pool.members.some((m) => m.user.id === 'u1');

  const handleJoin = () => {
    if (!alreadyJoined) {
      joinPool(pool.id, 'u1');
      addToast({
        message: `You joined ${pool.restaurantName} Pool!`,
        subtext:
          spotsLeftForFree <= 1
            ? 'Delivery fee dropped to FREE! 🎉'
            : `Delivery fee is now ₹${calculatePoolFee(memberCount + 1, pool.originalDeliveryFee)}`,
        type: 'success',
      });
    }
    navigate(`/pool/${pool.id}`);
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -5, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="glass-panel rounded-[22px] p-4 flex flex-col justify-between gap-3.5 relative overflow-hidden group"
    >
      {/* Top row: Image + Restaurant + Countdown */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl shadow-sm">
            <FoodImage src={pool.restaurantImage} alt={pool.restaurantName} className="h-full w-full" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-base font-bold text-[#282C3F] dark:text-white">
                {pool.restaurantName}
              </h3>
              {pool.isPureVeg && (
                <span className="h-3.5 w-3.5 shrink-0 rounded-sm border border-[#60B246] flex items-center justify-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#60B246]" />
                </span>
              )}
            </div>
            <p className="truncate text-xs font-medium text-[#686B78] dark:text-slate-400">
              {pool.cuisine}
            </p>
            <div className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#FFF3E8] dark:bg-[#FC8019]/15 px-2 py-0.5 text-[11px] font-semibold text-[#FC8019]">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate max-w-[155px]">{pool.dropPoint}</span>
            </div>
          </div>
        </div>

        <Countdown initialSeconds={pool.closesInSeconds} compact={compact} />
      </div>

      {/* Middle: Avatar stack + Fee ticker */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            <AnimatePresence initial={false}>
              {pool.members.slice(0, 5).map((m) => (
                <motion.div
                  key={m.user.id}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                  title={`${m.user.name} (${m.user.hostel})`}
                  className="h-7 w-7 rounded-full border-2 border-white dark:border-[#222533] flex items-center justify-center text-[10px] font-bold text-white shadow-sm overflow-hidden"
                  style={{ backgroundColor: m.user.avatarColor }}
                >
                  {m.user.initials}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#686B78] dark:text-slate-300">
            <Users className="h-3.5 w-3.5 text-[#FC8019]" />
            {memberCount} of {pool.maxMembers}
          </span>
        </div>

        <div className="text-right">
          <div className="text-[10px] font-semibold uppercase tracking-wide text-[#686B78] dark:text-slate-400">
            Delivery Fee
          </div>
          <FeeTicker currentFee={currentFee} originalFee={pool.originalDeliveryFee} />
        </div>
      </div>

      {/* Progress bar to FREE delivery */}
      <div>
        <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
          <span className="text-[#686B78] dark:text-slate-400">
            {currentFee === 0
              ? '🎉 Free delivery unlocked!'
              : `${spotsLeftForFree} more ${spotsLeftForFree === 1 ? 'mate' : 'mates'} for FREE delivery`}
          </span>
          <span className={currentFee === 0 ? 'text-[#60B246]' : 'text-[#FC8019]'}>
            {progressPct}%
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/70">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPct}%` }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className={`h-full rounded-full ${
              currentFee === 0
                ? 'bg-gradient-to-r from-[#60B246] to-[#48C479]'
                : 'swiggy-gradient'
            }`}
          />
        </div>
      </div>

      {/* CTA */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={handleJoin}
        className={`w-full rounded-xl py-2.5 px-4 text-sm font-bold flex items-center justify-center gap-2 transition-all ${
          alreadyJoined
            ? 'bg-[#60B246]/15 text-[#60B246] dark:text-[#48C479] border border-[#60B246]/30 hover:bg-[#60B246]/25'
            : 'swiggy-gradient text-white shadow-md shadow-orange-500/20 hover:shadow-lg hover:shadow-orange-500/30'
        }`}
      >
        <span>{alreadyJoined ? 'Open Pool Cart' : 'Join Pool'}</span>
        <ArrowRight className="h-4 w-4" />
      </motion.button>
    </motion.div>
  );
};
