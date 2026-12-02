import { motion } from 'framer-motion';
import { Bike, CheckCircle2, Clock, MapPin, PackageCheck, Phone, Star } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { trackOrder } from '../services/swiggyMcp';
import { useAppStore } from '../store/useAppStore';
import type { OrderTracking } from '../types';

export const TrackPage: React.FC = () => {
  const mcpMode = useAppStore((s) => s.mcpMode);
  const [tracking, setTracking] = useState<OrderTracking | null>(null);
  const [step, setStep] = useState(2);

  useEffect(() => {
    trackOrder('POOL-482', mcpMode).then((data) => {
      setTracking(data);
      setStep(data.currentStep);
    });
  }, [mcpMode]);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((s) => (s < 4 ? s + 1 : 2));
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  if (!tracking) {
    return (
      <div className="py-12">
        <div className="skeleton-shimmer h-72 rounded-3xl" />
      </div>
    );
  }

  const scooterProgress = Math.max(12, Math.min(88, 16 + step * 18));

  return (
    <div className="py-6 space-y-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="glass-panel-strong rounded-[26px] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#60B246]/15 px-3 py-1 text-xs font-extrabold text-[#60B246] dark:text-[#48C479]">
            <PackageCheck className="h-3.5 w-3.5" />
            Delivering {tracking.batchCount} orders in one trip • Saved {tracking.tripsSaved} trips
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#282C3F] dark:text-white">
            {tracking.restaurantName}
          </h1>
          <p className="text-xs text-[#686B78] dark:text-slate-400">
            Drop Point: <span className="font-bold text-[#FC8019]">{tracking.dropPoint}</span>
          </p>
        </div>

        <div className="rounded-2xl swiggy-gradient px-5 py-3 text-white text-center shadow-lg shadow-orange-500/20">
          <div className="text-[10px] font-bold uppercase tracking-wider opacity-90">
            Arriving in
          </div>
          <div className="text-2xl font-extrabold flex items-center justify-center gap-1">
            <Clock className="h-5 w-5" />
            <span>{Math.max(2, tracking.etaMinutes - step * 2)} mins</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Stylized Campus Map */}
        <div className="lg:col-span-7 glass-panel-strong rounded-[26px] p-5 relative overflow-hidden min-h-[320px] flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-bold text-[#686B78] dark:text-slate-300 z-10">
            <span>Live Campus Route</span>
            <span className="text-[#FC8019]">Gate 2 Corridor</span>
          </div>

          {/* Stylized SVG Map */}
          <div className="relative my-4 h-56 w-full rounded-2xl bg-[#FFF3E8]/70 dark:bg-[#1A1C26] border border-black/5 dark:border-white/10 overflow-hidden">
            {/* Campus blocks */}
            <div className="absolute top-6 left-8 rounded-xl bg-white/80 dark:bg-white/10 px-3 py-1.5 text-[10px] font-bold text-[#282C3F] dark:text-slate-200 shadow-sm">
              🍕 Campus Market
            </div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-white/80 dark:bg-white/10 px-3 py-1.5 text-[10px] font-bold text-[#282C3F] dark:text-slate-200 shadow-sm">
              📚 Library Lawns
            </div>
            <div className="absolute top-8 right-8 rounded-xl bg-[#60B246] px-3 py-1.5 text-[10px] font-extrabold text-white shadow-md flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              Gate 2 • Hostel 3
            </div>

            <svg
              viewBox="0 0 400 160"
              className="absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M 45 50 Q 150 135 230 95 T 355 55"
                stroke="#FC8019"
                strokeWidth="4"
                strokeDasharray="8 6"
                strokeLinecap="round"
                opacity="0.45"
              />
              <motion.path
                d="M 45 50 Q 150 135 230 95 T 355 55"
                stroke="#FC8019"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0.2 }}
                animate={{ pathLength: scooterProgress / 100 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
            </svg>

            {/* Moving Scooter Icon */}
            <motion.div
              animate={{ left: `${scooterProgress}%` }}
              transition={{ duration: 1.2, ease: 'easeInOut' }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-11 w-11 rounded-full swiggy-gradient text-white shadow-lg flex items-center justify-center border-2 border-white"
            >
              <Bike className="h-5 w-5" />
            </motion.div>
          </div>

          {/* Delivery Partner Bar */}
          <div className="flex items-center justify-between rounded-2xl bg-white/70 dark:bg-white/5 p-3.5">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#282C3F] text-white flex items-center justify-center text-xs font-extrabold">
                RK
              </div>
              <div>
                <div className="text-sm font-bold text-[#282C3F] dark:text-white flex items-center gap-1.5">
                  {tracking.partnerName}
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#48C479]">
                    <Star className="h-3 w-3 fill-[#48C479]" />
                    {tracking.partnerRating}
                  </span>
                </div>
                <div className="text-[11px] text-[#686B78] dark:text-slate-400">
                  Campus Batch Captain • 5 tagged bags
                </div>
              </div>
            </div>
            <button
              type="button"
              className="rounded-xl bg-[#FC8019]/15 p-2.5 text-[#FC8019] hover:bg-[#FC8019] hover:text-white transition-colors"
              aria-label="Call delivery partner"
            >
              <Phone className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Status Stepper */}
        <div className="lg:col-span-5 glass-panel-strong rounded-[26px] p-6 space-y-5">
          <h2 className="text-lg font-extrabold text-[#282C3F] dark:text-white">
            Live Batch Timeline
          </h2>
          <div className="space-y-4">
            {tracking.steps.map((s, idx) => {
              const done = idx <= step;
              const current = idx === step;
              return (
                <div key={s.label} className="flex gap-3.5">
                  <div className="flex flex-col items-center">
                    <div
                      className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold ${
                        done
                          ? 'bg-[#60B246] text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-[#686B78]'
                      } ${current ? 'ring-4 ring-[#60B246]/25' : ''}`}
                    >
                      {done ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                    </div>
                    {idx < tracking.steps.length - 1 && (
                      <div
                        className={`w-0.5 h-8 my-1 ${
                          idx < step ? 'bg-[#60B246]' : 'bg-slate-200 dark:bg-slate-700'
                        }`}
                      />
                    )}
                  </div>
                  <div className="pb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-bold ${
                          done
                            ? 'text-[#282C3F] dark:text-white'
                            : 'text-[#686B78] dark:text-slate-400'
                        }`}
                      >
                        {s.label}
                      </span>
                      <span className="text-[10px] font-semibold text-[#93959F]">
                        {s.time}
                      </span>
                    </div>
                    <p className="text-xs text-[#686B78] dark:text-slate-400 mt-0.5">
                      {s.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
