import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, Sparkles, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';

const DEMO_SCRIPT = [
  {
    route: '/',
    title: '1. Campus Home',
    caption: 'Students at Boys Hostel 3 discover live campus pools & trending hostel eats.',
    durationMs: 4200,
  },
  {
    route: '/pools',
    title: '2. Live Pool Board',
    caption: 'Hostel mates join live pools — watch the delivery fee drop to FREE with confetti!',
    durationMs: 5200,
    action: 'simulateJoin',
  },
  {
    route: '/budget-bhai',
    title: '3. Budget Bhai (Swiggy MCP)',
    caption: 'AI agent builds an optimal ₹150 veg cart using Swiggy MCP tools.',
    durationMs: 5200,
  },
  {
    route: '/pool/pool-1',
    title: '4. Auto Bill Split & UPI',
    caption: 'Split equally or itemized, then pay via 1-tap UPI with live Paid status.',
    durationMs: 5000,
  },
  {
    route: '/track',
    title: '5. Batched Gate 2 Delivery',
    caption: 'One rider drops 5 orders at Campus Gate 2 — saving 4 trips!',
    durationMs: 4800,
  },
  {
    route: '/rewards',
    title: '6. Streaks & Hostel Leaderboard',
    caption: 'Weekly pool streaks & Boys Hostel 3 leading the campus CO2 leaderboard.',
    durationMs: 4500,
  },
];

export const DemoModeController: React.FC = () => {
  const navigate = useNavigate();
  const demoMode = useAppStore((s) => s.demoMode);
  const demoStep = useAppStore((s) => s.demoStep);
  const setDemoMode = useAppStore((s) => s.setDemoMode);
  const setDemoStep = useAppStore((s) => s.setDemoStep);
  const simulateRandomJoin = useAppStore((s) => s.simulateRandomJoin);
  const [paused, setPaused] = useState(false);

  // Press 'D' anywhere (outside inputs) to toggle Demo Mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'd' || e.key === 'D') {
        setDemoMode(!demoMode);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [demoMode, setDemoMode]);

  useEffect(() => {
    if (!demoMode || paused) return;
    const current = DEMO_SCRIPT[demoStep];
    if (!current) {
      setDemoMode(false);
      return;
    }

    navigate(current.route);
    if (current.action === 'simulateJoin') {
      const tJoin = setTimeout(() => simulateRandomJoin(), 1400);
      const tNext = setTimeout(() => {
        if (demoStep + 1 < DEMO_SCRIPT.length) setDemoStep(demoStep + 1);
        else setDemoMode(false);
      }, current.durationMs);
      return () => {
        clearTimeout(tJoin);
        clearTimeout(tNext);
      };
    }

    const timer = setTimeout(() => {
      if (demoStep + 1 < DEMO_SCRIPT.length) setDemoStep(demoStep + 1);
      else setDemoMode(false);
    }, current.durationMs);

    return () => clearTimeout(timer);
  }, [demoMode, demoStep, paused, navigate, setDemoStep, setDemoMode, simulateRandomJoin]);

  const current = DEMO_SCRIPT[demoStep];

  return (
    <AnimatePresence>
      {demoMode && current && (
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 w-[92vw] max-w-xl"
        >
          <div className="glass-panel-strong rounded-2xl px-4 py-3 shadow-2xl border border-[#FC8019]/40 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl swiggy-gradient text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FC8019]">
                    Demo Mode • Step {demoStep + 1}/{DEMO_SCRIPT.length}
                  </span>
                  <span className="text-xs font-bold text-[#282C3F] dark:text-white truncate">
                    {current.title}
                  </span>
                </div>
                <p className="text-xs text-[#686B78] dark:text-slate-300 truncate">
                  {current.caption}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Resume demo' : 'Pause demo'}
                className="rounded-lg p-1.5 bg-black/5 dark:bg-white/10 text-[#282C3F] dark:text-white hover:bg-[#FC8019]/20"
              >
                {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setDemoMode(false)}
                aria-label="Exit demo mode"
                className="rounded-lg p-1.5 bg-black/5 dark:bg-white/10 text-[#282C3F] dark:text-white hover:bg-red-500/20"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
