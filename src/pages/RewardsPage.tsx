import { motion } from 'framer-motion';
import { Award, Flame, Trophy, Wallet } from 'lucide-react';
import React, { useState } from 'react';
import { HOSTEL_LEADERBOARD } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export const RewardsPage: React.FC = () => {
  const streakCount = useAppStore((s) => s.streakCount);
  const walletBalance = useAppStore((s) => s.walletBalance);
  const badges = useAppStore((s) => s.badges);
  const incrementStreak = useAppStore((s) => s.incrementStreak);

  const [leaderboard, setLeaderboard] = useState(HOSTEL_LEADERBOARD);

  const boostMyHostel = () => {
    incrementStreak();
    setLeaderboard((prev) =>
      [...prev]
        .map((row) =>
          row.hostel === 'Boys Hostel 3'
            ? { ...row, pools: row.pools + 3, savedTrips: row.savedTrips + 9 }
            : row
        )
        .sort((a, b) => b.pools - a.pools)
    );
  };

  const streakPct = Math.round((streakCount / 3) * 100);

  return (
    <div className="py-6 space-y-8">
      {/* Top Streak & Wallet Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel-strong rounded-[26px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] dark:bg-[#FC8019]/20 px-3 py-1 text-xs font-bold text-[#FC8019]">
              <motion.span
                animate={{ scale: [1, 1.2, 1], rotate: [-4, 4, -4] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              >
                <Flame className="h-4 w-4 text-[#FC8019]" />
              </motion.span>
              <span>WEEKLY POOL STREAK</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#282C3F] dark:text-white">
              {streakCount >= 3
                ? 'Free Delivery Unlocked All Week! 🎉'
                : `Pool ${3 - streakCount} more time to unlock Free Delivery`}
            </h1>
            <p className="text-xs sm:text-sm text-[#686B78] dark:text-slate-300">
              You have completed {streakCount} of 3 pools this week. Keep the Boys Hostel 3 streak alive!
            </p>
            <button
              type="button"
              onClick={boostMyHostel}
              className="mt-2 inline-flex items-center gap-2 rounded-xl swiggy-gradient px-4 py-2 text-xs font-bold text-white shadow-md"
            >
              Simulate +1 Pool (+₹35 Cashback)
            </button>
          </div>

          {/* Progress Ring */}
          <div className="relative h-28 w-28 shrink-0 flex items-center justify-center">
            <svg width="112" height="112" className="-rotate-90">
              <circle
                cx="56"
                cy="56"
                r="46"
                fill="none"
                stroke="currentColor"
                strokeWidth="9"
                className="text-slate-200 dark:text-slate-700"
              />
              <motion.circle
                cx="56"
                cy="56"
                r="46"
                fill="none"
                stroke="#FC8019"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 46}
                animate={{
                  strokeDashoffset: 2 * Math.PI * 46 * (1 - streakPct / 100),
                }}
                transition={{ type: 'spring', stiffness: 100, damping: 18 }}
              />
            </svg>
            <div className="absolute text-center">
              <div className="text-xl font-extrabold text-[#282C3F] dark:text-white">
                {streakCount}/3
              </div>
              <div className="text-[10px] font-bold text-[#686B78] dark:text-slate-400">
                POOLS
              </div>
            </div>
          </div>
        </div>

        {/* Wallet Card */}
        <div className="glass-panel-strong rounded-[26px] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#686B78] dark:text-slate-400">
                Pool Cashback Wallet
              </span>
              <Wallet className="h-5 w-5 text-[#FC8019]" />
            </div>
            <div className="mt-3 text-4xl font-extrabold text-[#282C3F] dark:text-white">
              ₹{walletBalance}
            </div>
            <p className="mt-1 text-xs font-semibold text-[#60B246] dark:text-[#48C479]">
              Auto-applies on your next campus pool
            </p>
          </div>

          <div className="mt-5 space-y-1.5 border-t border-black/5 dark:border-white/10 pt-3 text-xs">
            <div className="flex justify-between">
              <span className="text-[#686B78] dark:text-slate-400">Domino&apos;s Pool Bonus</span>
              <span className="font-bold text-[#60B246]">+₹40</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#686B78] dark:text-slate-400">Night Owl Streak</span>
              <span className="font-bold text-[#60B246]">+₹55</span>
            </div>
          </div>
        </div>
      </div>

      {/* Badge Collection */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Award className="h-5 w-5 text-[#FC8019]" />
          <h2 className="text-xl font-extrabold text-[#282C3F] dark:text-white">
            Campus Badges
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((badge) => (
            <motion.div
              key={badge.id}
              whileHover={{ y: -4 }}
              className={`relative overflow-hidden glass-panel rounded-2xl p-5 ${
                !badge.unlocked ? 'opacity-70' : ''
              }`}
            >
              {badge.unlocked && (
                <div
                  aria-hidden="true"
                  className="shine-sweep pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
              )}
              <div className="text-3xl">{badge.icon}</div>
              <h3 className="mt-3 text-base font-bold text-[#282C3F] dark:text-white">
                {badge.name}
              </h3>
              <p className="mt-1 text-xs text-[#686B78] dark:text-slate-400">
                {badge.description}
              </p>
              <div className="mt-3 flex items-center justify-between text-[11px] font-bold">
                <span className={badge.unlocked ? 'text-[#60B246]' : 'text-[#FC8019]'}>
                  {badge.unlocked ? 'UNLOCKED' : 'IN PROGRESS'}
                </span>
                <span className="text-[#686B78] dark:text-slate-400">{badge.progress}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hostel vs Hostel Leaderboard */}
      <section className="glass-panel-strong rounded-[26px] p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-[#FC8019]" />
            <h2 className="text-xl font-extrabold text-[#282C3F] dark:text-white">
              Hostel vs Hostel Leaderboard
            </h2>
          </div>
          <span className="text-xs font-bold text-[#686B78] dark:text-slate-400">
            This Semester
          </span>
        </div>

        <div className="space-y-3">
          {leaderboard.map((row, idx) => {
            const maxPools = leaderboard[0].pools;
            const widthPct = Math.round((row.pools / maxPools) * 100);
            const isMine = row.hostel === 'Boys Hostel 3';
            return (
              <motion.div
                key={row.hostel}
                layout
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                className={`rounded-2xl p-3.5 ${
                  isMine
                    ? 'bg-[#FFF3E8] dark:bg-[#FC8019]/15 border border-[#FC8019]/30'
                    : 'bg-white/60 dark:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{row.badge}</span>
                    <span className="text-[#282C3F] dark:text-white">
                      #{idx + 1} {row.hostel}
                    </span>
                    {isMine && (
                      <span className="rounded-md bg-[#FC8019] px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                        YOUR HOSTEL
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-[#686B78] dark:text-slate-300">
                    <span>{row.pools} pools</span>
                    <span className="text-[#60B246] dark:text-[#48C479]">
                      {row.savedTrips} trips saved
                    </span>
                  </div>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${widthPct}%` }}
                    transition={{ duration: 0.6 }}
                    className="h-full rounded-full swiggy-gradient"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
