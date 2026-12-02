import { motion } from 'framer-motion';
import { Copy, Flame, Plus, Sparkles, Users, X } from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PoolCard } from '../components/PoolCard';
import { CAMPUS_LOCATIONS, RESTAURANTS } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export const PoolBoardPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const pools = useAppStore((s) => s.pools);
  const simulateRandomJoin = useAppStore((s) => s.simulateRandomJoin);
  const createPool = useAppStore((s) => s.createPool);
  const addToast = useAppStore((s) => s.addToast);

  const [hostelFilter, setHostelFilter] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [closingSoon, setClosingSoon] = useState(false);
  const [cuisineFilter, setCuisineFilter] = useState('All');

  // Start Pool Modal via native <dialog>
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [newRestId, setNewRestId] = useState(
    searchParams.get('restaurant') || RESTAURANTS[0].id
  );
  const [newDropPoint, setNewDropPoint] = useState(CAMPUS_LOCATIONS[0]);
  const [newCloseMins, setNewCloseMins] = useState(15);

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
    if (searchParams.has('new') || searchParams.has('restaurant')) {
      setSearchParams({});
    }
  };

  useEffect(() => {
    if (searchParams.get('new') === '1' || searchParams.get('restaurant')) {
      dialogRef.current?.showModal();
    }
  }, [searchParams]);

  // Simulate live campus activity every 7.5s
  useEffect(() => {
    const interval = setInterval(() => {
      simulateRandomJoin();
    }, 7500);
    return () => clearInterval(interval);
  }, [simulateRandomJoin]);

  const hostels = ['All', 'Boys Hostel 3', 'Boys Hostel 1', 'Boys Hostel 2', 'Girls Hostel A', 'Girls Hostel B', 'PG Block 2'];
  const cuisines = ['All', 'Pizzas', 'Biryani', 'Momos', 'South Indian', 'Chai', 'Thalis', 'Desserts'];

  const filteredPools = useMemo(() => {
    return pools.filter((p) => {
      if (hostelFilter !== 'All' && !p.hostel.includes(hostelFilter) && !p.dropPoint.includes(hostelFilter)) {
        return false;
      }
      if (vegOnly && !p.isPureVeg) return false;
      if (closingSoon && p.closesInSeconds > 400) return false;
      if (cuisineFilter !== 'All' && !p.cuisine.toLowerCase().includes(cuisineFilter.toLowerCase())) {
        return false;
      }
      return true;
    });
  }, [pools, hostelFilter, vegOnly, closingSoon, cuisineFilter]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPoolId = createPool({
      restaurantId: newRestId,
      dropPoint: newDropPoint,
      closesInMinutes: newCloseMins,
    });
    closeModal();
    navigate(`/pool/${newPoolId}`);
  };

  return (
    <div className="space-y-8 py-6">
      {/* Header */}
      <div className="glass-panel-strong rounded-[26px] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] dark:bg-[#FC8019]/20 px-3 py-1 text-xs font-bold text-[#FC8019]">
            <Flame className="h-3.5 w-3.5" />
            <span>LIVE CAMPUS POOL BOARD</span>
          </div>
          <h1 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#282C3F] dark:text-white">
            Join a Hostel Pool
          </h1>
          <p className="mt-1.5 text-sm text-[#686B78] dark:text-slate-300 max-w-xl">
            Every mate who joins drops the delivery fee. Hit 4+ students and delivery becomes{' '}
            <span className="font-bold text-[#60B246] dark:text-[#48C479]">FREE</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={simulateRandomJoin}
            className="glass-panel rounded-2xl px-4 py-3 text-xs font-bold text-[#282C3F] dark:text-white hover:border-[#FC8019]/50 inline-flex items-center gap-2"
          >
            <Sparkles className="h-4 w-4 text-[#FC8019]" />
            <span>Simulate Mate Join</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={openModal}
            className="swiggy-gradient rounded-2xl px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/25 inline-flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            <span>Start a Pool</span>
          </motion.button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {hostels.map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setHostelFilter(h)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all ${
                hostelFilter === h
                  ? 'bg-[#282C3F] text-white border-[#282C3F] dark:bg-[#FC8019] dark:border-[#FC8019]'
                  : 'glass-panel text-[#282C3F] dark:text-slate-200 hover:border-[#FC8019]/50'
              }`}
            >
              {h}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setVegOnly((v) => !v)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all ${
              vegOnly
                ? 'bg-[#60B246] text-white border-[#60B246]'
                : 'glass-panel text-[#282C3F] dark:text-slate-200'
            }`}
          >
            Pure Veg Only
          </button>

          <button
            type="button"
            onClick={() => setClosingSoon((c) => !c)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all ${
              closingSoon
                ? 'bg-[#E23744] text-white border-[#E23744]'
                : 'glass-panel text-[#282C3F] dark:text-slate-200'
            }`}
          >
            Closing Soon (&lt; 7m)
          </button>

          <select
            aria-label="Filter by cuisine"
            value={cuisineFilter}
            onChange={(e) => setCuisineFilter(e.target.value)}
            className="glass-panel rounded-full px-3.5 py-1.5 text-xs font-bold text-[#282C3F] dark:text-white focus:outline-none"
          >
            {cuisines.map((c) => (
              <option key={c} value={c}>
                Cuisine: {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Pool Grid */}
      {filteredPools.length === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center">
          <Users className="h-10 w-10 text-[#FC8019] mx-auto mb-3" />
          <p className="text-base font-bold text-[#282C3F] dark:text-white">
            No live pools match these filters yet!
          </p>
          <button
            type="button"
            onClick={openModal}
            className="mt-4 swiggy-gradient rounded-xl px-5 py-2.5 text-xs font-bold text-white"
          >
            Start the first one
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredPools.map((pool) => (
            <PoolCard key={pool.id} pool={pool} />
          ))}
        </div>
      )}

      {/* Native <dialog> Modal for Starting a Pool */}
      <dialog
        ref={dialogRef}
        aria-labelledby="start-pool-title"
        onClick={(e) => {
          const rect = dialogRef.current?.getBoundingClientRect();
          if (
            rect &&
            (e.clientX < rect.left ||
              e.clientX > rect.right ||
              e.clientY < rect.top ||
              e.clientY > rect.bottom)
          ) {
            closeModal();
          }
        }}
      >
        <div className="glass-panel-strong rounded-[26px] p-6 sm:p-7 shadow-2xl border border-white/40 dark:border-white/15">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 id="start-pool-title" className="text-xl font-extrabold text-[#282C3F] dark:text-white">
                Start a Hostel Pool
              </h1>
              <p className="text-xs text-[#686B78] dark:text-slate-400">
                Invite hostel mates &amp; unlock ₹0 delivery
              </p>
            </div>
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close modal"
              className="rounded-full p-2 hover:bg-black/5 dark:hover:bg-white/10 text-[#686B78]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleCreateSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#282C3F] dark:text-slate-200 mb-1.5">
                Choose Restaurant
              </label>
              <select
                value={newRestId}
                onChange={(e) => setNewRestId(e.target.value)}
                className="w-full rounded-xl bg-white/80 dark:bg-[#1A1C26] border border-black/10 dark:border-white/15 px-3.5 py-2.5 text-sm font-semibold text-[#282C3F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FC8019]"
              >
                {RESTAURANTS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.deliveryTime}m • {r.offerText})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#282C3F] dark:text-slate-200 mb-1.5">
                Campus Drop Point
              </label>
              <select
                value={newDropPoint}
                onChange={(e) => setNewDropPoint(e.target.value)}
                className="w-full rounded-xl bg-white/80 dark:bg-[#1A1C26] border border-black/10 dark:border-white/15 px-3.5 py-2.5 text-sm font-semibold text-[#282C3F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FC8019]"
              >
                {CAMPUS_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#282C3F] dark:text-slate-200 mb-1.5">
                Pool Closing Window
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[10, 15, 25].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setNewCloseMins(mins)}
                    className={`rounded-xl py-2 text-xs font-bold border transition-all ${
                      newCloseMins === mins
                        ? 'swiggy-gradient text-white border-transparent shadow-md'
                        : 'bg-white/60 dark:bg-white/5 border-black/10 dark:border-white/10 text-[#282C3F] dark:text-slate-200'
                    }`}
                  >
                    {mins} mins
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#FFF3E8] dark:bg-[#FC8019]/15 p-3 flex items-center justify-between gap-2">
              <div className="text-xs font-semibold text-[#282C3F] dark:text-slate-200 truncate">
                swiggypool.app/join/bh3-gate2
              </div>
              <button
                type="button"
                onClick={() =>
                  addToast({
                    message: 'Pool invite link copied!',
                    subtext: 'Paste in your Hostel WhatsApp group',
                    type: 'info',
                  })
                }
                className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-[#222533] px-2.5 py-1 text-[11px] font-bold text-[#FC8019] shadow-sm"
              >
                <Copy className="h-3 w-3" />
                <span>Copy</span>
              </button>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={closeModal}
                className="rounded-xl px-4 py-2.5 text-xs font-bold text-[#686B78] hover:bg-black/5 dark:hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="submit"
                autoFocus
                className="swiggy-gradient rounded-xl px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25"
              >
                Launch Pool →
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};
