import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Bot,
  ChevronDown,
  MapPin,
  Moon,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  Users,
  UtensilsCrossed,
} from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CAMPUS_LOCATIONS } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';
import { SwiggyLogo } from './SwiggyLogo';

export const Navbar: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [locOpen, setLocOpen] = useState(false);

  const theme = useAppStore((s) => s.theme);
  const toggleTheme = useAppStore((s) => s.toggleTheme);
  const location = useAppStore((s) => s.location);
  const setLocation = useAppStore((s) => s.setLocation);
  const pools = useAppStore((s) => s.pools);
  const activePoolId = useAppStore((s) => s.activePoolId);
  const cartBounceKey = useAppStore((s) => s.cartBounceKey);
  const setDemoMode = useAppStore((s) => s.setDemoMode);

  const activePool = pools.find((p) => p.id === activePoolId) ?? pools[0];
  const cartCount = activePool?.items.reduce((sum, i) => sum + i.quantity, 0) ?? 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { to: '/pools', label: 'Pool Board', icon: Users, badge: `${pools.length}` },
    { to: '/budget-bhai', label: 'Budget Bhai', icon: Bot, isNew: true },
    { to: '/dineout', label: 'Dineout', icon: UtensilsCrossed },
    { to: '/rewards', label: 'Rewards', icon: Award },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'glass-panel-strong py-2 shadow-lg'
            : 'glass-panel py-3'
        } border-x-0 border-t-0 rounded-none`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          {/* Left: Logo + Location Picker */}
          <div className="flex items-center gap-3 min-w-0 shrink-0">
            <Link to="/" className="shrink-0 focus:outline-none">
              <SwiggyLogo />
            </Link>

            <div className="relative hidden md:block">
              <button
                type="button"
                onClick={() => setLocOpen((o) => !o)}
                aria-expanded={locOpen}
                className="flex items-center gap-1.5 rounded-full bg-white/60 dark:bg-white/5 px-2.5 py-1.5 text-left text-xs border border-black/5 dark:border-white/10 hover:border-[#FC8019]/50 transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-[#FC8019] shrink-0" />
                <span className="max-w-[120px] xl:max-w-[175px] truncate font-bold text-[#282C3F] dark:text-white">
                  {location}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-[#686B78] shrink-0" />
              </button>

              <AnimatePresence>
                {locOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    className="glass-panel-strong absolute left-0 mt-2 w-72 rounded-2xl p-2 shadow-2xl z-50"
                  >
                    <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#686B78] dark:text-slate-400">
                      Campus Drop Points
                    </div>
                    {CAMPUS_LOCATIONS.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => {
                          setLocation(loc);
                          setLocOpen(false);
                        }}
                        className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold transition-colors ${
                          loc === location
                            ? 'bg-[#FC8019]/15 text-[#FC8019]'
                            : 'text-[#282C3F] dark:text-slate-200 hover:bg-black/5 dark:hover:bg-white/5'
                        }`}
                      >
                        <MapPin className="h-3.5 w-3.5 shrink-0" />
                        <span className="truncate">{loc}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Center/Right Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5 whitespace-nowrap" aria-label="Main navigation">
            <Link
              to="/#offers"
              className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[13px] font-semibold text-[#282C3F] dark:text-slate-200 hover:text-[#FC8019] transition-colors whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#FC8019] shrink-0" />
              <span>Offers</span>
              <span className="rounded-md bg-[#FC8019] px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                NEW
              </span>
            </Link>

            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[13px] font-semibold transition-all whitespace-nowrap ${
                    active
                      ? 'bg-[#FC8019]/15 text-[#FC8019]'
                      : 'text-[#282C3F] dark:text-slate-200 hover:text-[#FC8019]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{item.label}</span>
                  {item.isNew && (
                    <span className="rounded-md bg-gradient-to-r from-[#FC8019] to-[#FF9A3D] px-1.5 py-0.5 text-[9px] font-extrabold text-white">
                      AI
                    </span>
                  )}
                  {item.badge && (
                    <span className="rounded-full bg-[#60B246]/15 px-1.5 py-0.5 text-[10px] font-bold text-[#60B246] dark:text-[#48C479]">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDemoMode(true)}
              title="Launch 2-min Demo Mode (or press D)"
              className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#FC8019]/30 bg-[#FFF3E8] dark:bg-[#FC8019]/15 px-2.5 py-1 text-[11px] font-bold text-[#FC8019] hover:bg-[#FC8019] hover:text-white transition-colors whitespace-nowrap"
            >
              <span>▶ Demo</span>
            </button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 dark:bg-white/10 border border-black/5 dark:border-white/10 text-[#282C3F] dark:text-amber-300 hover:border-[#FC8019]/50 transition-colors"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </motion.button>

            <motion.button
              key={cartBounceKey}
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.15, 0.95, 1] }}
              transition={{ duration: 0.35 }}
              type="button"
              onClick={() => navigate(`/pool/${activePool.id}`)}
              className="relative flex items-center gap-2 rounded-full swiggy-gradient px-3.5 py-2 text-xs font-bold text-white shadow-md shadow-orange-500/20 hover:shadow-lg transition-shadow"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden xl:inline">Pool Cart</span>
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-extrabold text-[#FC8019]">
                {cartCount}
              </span>
            </motion.button>

            <Link
              to="/rewards"
              title="Prashant • Boys Hostel 3"
              className="hidden sm:flex h-9 w-9 items-center justify-center rounded-full bg-[#282C3F] text-xs font-extrabold text-white ring-2 ring-[#FC8019]/40"
            >
              PR
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-3 left-3 right-3 z-40 flex lg:hidden items-center justify-around rounded-2xl glass-panel-strong px-2 py-2 shadow-2xl"
      >
        {[
          { to: '/', label: 'Home', icon: Search },
          { to: '/pools', label: 'Pools', icon: Users },
          { to: '/budget-bhai', label: 'Budget AI', icon: Bot },
          { to: '/dineout', label: 'Dineout', icon: UtensilsCrossed },
          { to: '/rewards', label: 'Rewards', icon: Award },
        ].map((item) => {
          const Icon = item.icon;
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 text-[10px] font-bold transition-colors ${
                active
                  ? 'text-[#FC8019]'
                  : 'text-[#686B78] dark:text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
};
