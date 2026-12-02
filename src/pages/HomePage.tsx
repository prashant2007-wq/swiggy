import { motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  ChevronRight,
  Flame,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CuisineChip } from '../components/CuisineChip';
import { FoodImage } from '../components/FoodImage';
import { PoolCard } from '../components/PoolCard';
import { RestaurantCard } from '../components/RestaurantCard';
import { CUISINES, FOOD_IMAGES, RESTAURANTS, STUDENT_OFFERS } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

type SortOption = 'relevance' | 'deliveryTime' | 'rating' | 'costLow';

const HERO_FLOATS = [
  { label: 'Biryani', src: FOOD_IMAGES.biryani, pos: 'top-2 right-4', delay: 0, size: 'h-24 w-24' },
  { label: 'Pizza', src: FOOD_IMAGES.pizza, pos: 'top-14 left-6', delay: 0.4, size: 'h-28 w-28' },
  { label: 'Momos', src: FOOD_IMAGES.momos, pos: 'bottom-6 right-8', delay: 0.8, size: 'h-24 w-24' },
  { label: 'Chai', src: FOOD_IMAGES.chai, pos: 'bottom-2 left-10', delay: 1.1, size: 'h-20 w-20' },
  { label: 'Dosa', src: FOOD_IMAGES.dosa, pos: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2', delay: 0.6, size: 'h-24 w-24' },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const pools = useAppStore((s) => s.pools);
  const location = useAppStore((s) => s.location);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string | null>(null);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');

  // Subtle mouse parallax for hero floating food
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 24);
    mouseY.set(ny * 24);
  };

  const toggleFilter = (filterKey: string) => {
    setActiveFilters((prev) =>
      prev.includes(filterKey) ? prev.filter((f) => f !== filterKey) : [...prev, filterKey]
    );
  };

  const filteredRestaurants = useMemo(() => {
    let list = [...RESTAURANTS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisines.some((c) => c.toLowerCase().includes(q)) ||
          r.menu.some((m) => m.name.toLowerCase().includes(q))
      );
    }

    if (selectedCuisine) {
      const c = selectedCuisine.toLowerCase();
      list = list.filter((r) =>
        r.cuisines.some((rc) => rc.toLowerCase().includes(c) || c.includes(rc.toLowerCase()))
      );
    }

    if (activeFilters.includes('rating4')) {
      list = list.filter((r) => r.rating >= 4.2);
    }
    if (activeFilters.includes('pureVeg')) {
      list = list.filter((r) => r.isPureVeg);
    }
    if (activeFilters.includes('fast')) {
      list = list.filter((r) => r.deliveryTime <= 21);
    }
    if (activeFilters.includes('under150')) {
      list = list.filter((r) => r.costForTwo <= 250);
    }
    if (activeFilters.includes('offers')) {
      list = list.filter((r) => r.offerText.length > 0);
    }

    if (sortBy === 'deliveryTime') list.sort((a, b) => a.deliveryTime - b.deliveryTime);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'costLow') list.sort((a, b) => a.costForTwo - b.costForTwo);

    return list;
  }, [searchQuery, selectedCuisine, activeFilters, sortBy]);

  const topChains = useMemo(() => RESTAURANTS.filter((r) => r.isChain), []);
  const headlineWords = ['Order', 'together.', 'Pay', 'less.'];

  return (
    <div className="space-y-14 pb-10">
      {/* HERO SECTION */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative overflow-hidden rounded-[28px] glass-panel-strong px-6 py-10 sm:px-10 sm:py-12 mt-4"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative z-10">
          {/* Live stat pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#FFF3E8] dark:bg-[#FC8019]/20 border border-[#FC8019]/30 px-3.5 py-1.5 text-xs font-bold text-[#FC8019]"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#60B246] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#60B246]" />
            </span>
            <span>128 students pooling right now near {location.split(',')[0]}</span>
          </motion.div>

          {/* Word-by-word Hero Headline */}
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#282C3F] dark:text-white leading-[1.06]">
            {headlineWords.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * idx, duration: 0.45 }}
                className={`inline-block mr-3 ${
                  idx >= 2 ? 'swiggy-text-gradient' : ''
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-4 text-sm sm:text-base font-medium text-[#686B78] dark:text-slate-300 max-w-xl leading-relaxed"
          >
            Pool late-night cravings with hostel mates, watch delivery fees drop to{' '}
            <span className="font-bold text-[#60B246] dark:text-[#48C479]">FREE</span>, auto-split bills via UPI, or let{' '}
            <span className="font-bold text-[#FC8019]">Budget Bhai</span> build a meal under ₹150.
          </motion.p>

          {/* Glass Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-6 flex items-center gap-2 rounded-2xl bg-white/85 dark:bg-[#1E202C]/90 border border-black/10 dark:border-white/15 px-4 py-3 shadow-lg focus-within:ring-2 focus-within:ring-[#FC8019]"
          >
            <Search className="h-5 w-5 text-[#FC8019] shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for biryani, momos, chai, pizza..."
              aria-label="Search restaurants or dishes"
              className="w-full bg-transparent text-sm font-medium text-[#282C3F] dark:text-white placeholder:text-[#93959F] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-[#FC8019] hover:underline"
              >
                Clear
              </button>
            )}
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/pools?new=1')}
              className="swiggy-gradient inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 hover:shadow-xl transition-shadow"
            >
              <Users className="h-4 w-4" />
              <span>Start a Pool</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/budget-bhai')}
              className="glass-panel inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-[#282C3F] dark:text-white hover:border-[#FC8019]/50 transition-colors"
            >
              <Bot className="h-4 w-4 text-[#FC8019]" />
              <span>Ask Budget Bhai</span>
              <span className="rounded-md bg-[#FC8019]/15 px-1.5 py-0.5 text-[10px] font-extrabold text-[#FC8019]">
                MCP AI
              </span>
            </motion.button>
          </motion.div>
        </div>

        {/* Dedicated Right Visual Collage (no text overlap) */}
        <div className="hidden lg:block lg:col-span-5 relative h-72 pointer-events-none">
          {HERO_FLOATS.map((item) => (
            <motion.div
              key={item.label}
              style={{ x: smoothX, y: smoothY }}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4.5 + item.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`absolute ${item.pos}`}
            >
              <div className={`${item.size} rounded-full p-1.5 glass-panel shadow-xl`}>
                <FoodImage
                  src={item.src}
                  alt={item.label}
                  eager
                  className="h-full w-full rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
        </div>
      </section>

      {/* WHAT'S ON YOUR MIND? */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#282C3F] dark:text-white">
            What&apos;s on your mind?
          </h2>
          {selectedCuisine && (
            <button
              type="button"
              onClick={() => setSelectedCuisine(null)}
              className="text-xs font-bold text-[#FC8019] hover:underline"
            >
              Reset cuisine ({selectedCuisine})
            </button>
          )}
        </div>
        <div className="flex gap-5 overflow-x-auto pb-3 pt-1 no-scrollbar cursor-grab active:cursor-grabbing">
          {CUISINES.map((c) => (
            <CuisineChip
              key={c.id}
              name={c.name}
              image={c.image}
              active={selectedCuisine === c.name}
              onClick={() =>
                setSelectedCuisine((prev) => (prev === c.name ? null : c.name))
              }
            />
          ))}
        </div>
      </motion.section>

      {/* LIVE POOLS NEAR YOU */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FC8019] uppercase tracking-wider">
              <Flame className="h-3.5 w-3.5" />
              <span>Join &amp; Save Delivery Fee</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#282C3F] dark:text-white">
              Live Pools near you
            </h2>
          </div>
          <Link
            to="/pools"
            className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E8] dark:bg-[#FC8019]/15 px-4 py-2 text-xs font-bold text-[#FC8019] hover:bg-[#FC8019] hover:text-white transition-colors"
          >
            <span>View all {pools.length} pools</span>
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pools.slice(0, 3).map((pool) => (
            <PoolCard key={pool.id} pool={pool} compact />
          ))}
        </div>
      </motion.section>

      {/* STUDENT OFFERS BANNER CAROUSEL */}
      <motion.section
        id="offers"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#282C3F] dark:text-white mb-5">
          Student-Verified Offers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {STUDENT_OFFERS.map((offer) => (
            <motion.div
              key={offer.id}
              whileHover={{ y: -4, scale: 1.015 }}
              onClick={() => navigate('/pools')}
              className={`cursor-pointer relative overflow-hidden rounded-[22px] bg-gradient-to-br ${offer.gradient} p-5 text-white shadow-lg flex items-center justify-between gap-4`}
            >
              <div className="relative z-10 min-w-0">
                <span className="inline-block rounded-full bg-white/20 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider">
                  {offer.badge}
                </span>
                <h3 className="mt-2.5 text-lg font-extrabold leading-snug">
                  {offer.title}
                </h3>
                <p className="mt-1 text-xs text-white/85 line-clamp-2">
                  {offer.subtitle}
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-black/25 px-2.5 py-1 text-[11px] font-bold">
                  <Sparkles className="h-3 w-3" />
                  <span>Code: {offer.code}</span>
                </div>
              </div>
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white/30 shadow-md">
                <FoodImage src={offer.image} alt={offer.title} className="h-full w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* TOP RESTAURANT CHAINS CAROUSEL */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
      >
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#282C3F] dark:text-white mb-5">
          Top restaurant chains around campus
        </h2>
        <div className="flex gap-5 overflow-x-auto pb-4 no-scrollbar">
          {topChains.map((rest) => {
            const matchingPool = pools.find((p) => p.restaurantId === rest.id);
            return (
              <div key={rest.id} className="w-[260px] shrink-0">
                <RestaurantCard restaurant={rest} poolId={matchingPool?.id} />
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* ALL RESTAURANTS GRID WITH FILTERS & SORT */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#282C3F] dark:text-white">
            Restaurants with online food delivery near you
          </h2>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#686B78]" />
            <select
              aria-label="Sort restaurants"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="glass-panel rounded-xl px-3 py-1.5 text-xs font-bold text-[#282C3F] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FC8019]"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="deliveryTime">Delivery Time</option>
              <option value="rating">Rating: High to Low</option>
              <option value="costLow">Cost: Low to High</option>
            </select>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {[
            { key: 'rating4', label: 'Ratings 4.2+' },
            { key: 'pureVeg', label: 'Pure Veg' },
            { key: 'fast', label: 'Fast Delivery (≤21m)' },
            { key: 'under150', label: 'Less than ₹150/person' },
            { key: 'offers', label: 'Great Offers' },
          ].map((chip) => {
            const active = activeFilters.includes(chip.key);
            return (
              <motion.button
                key={chip.key}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => toggleFilter(chip.key)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold border transition-all ${
                  active
                    ? 'bg-[#282C3F] text-white border-[#282C3F] dark:bg-[#FC8019] dark:border-[#FC8019]'
                    : 'glass-panel text-[#282C3F] dark:text-slate-200 hover:border-[#FC8019]/50'
                }`}
              >
                {chip.label}
              </motion.button>
            );
          })}
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="glass-panel rounded-3xl p-10 text-center">
            <p className="text-base font-bold text-[#282C3F] dark:text-white">
              No restaurants match those filters right now.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCuisine(null);
                setActiveFilters([]);
              }}
              className="mt-3 rounded-xl swiggy-gradient px-4 py-2 text-xs font-bold text-white"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredRestaurants.map((rest) => {
              const matchingPool = pools.find((p) => p.restaurantId === rest.id);
              return (
                <RestaurantCard
                  key={rest.id}
                  restaurant={rest}
                  poolId={matchingPool?.id}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* HOW IT WORKS */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="glass-panel-strong rounded-[28px] p-6 sm:p-10"
      >
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#FC8019]">
            Chalo Pool Karte Hain
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#282C3F] dark:text-white">
            How Swiggy Pool works
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Users,
              step: '01',
              title: 'Join or Start a Hostel Pool',
              desc: 'Pick a restaurant & campus drop gate. Share the 1-tap link in your hostel WhatsApp group.',
            },
            {
              icon: Wallet,
              step: '02',
              title: 'Fee Drops as Mates Join',
              desc: 'Delivery fee drops from ₹49 → ₹32 → ₹19 → FREE at 4+ students. Auto-split via UPI.',
            },
            {
              icon: MapPin,
              step: '03',
              title: 'One Drop at Campus Gate',
              desc: 'One rider drops all tagged bags at Gate 2 or Hostel Lobby—saving 4x campus trips.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                whileHover={{ y: -4 }}
                className="glass-panel rounded-2xl p-6 relative"
              >
                <span className="absolute top-4 right-5 text-2xl font-extrabold text-[#FC8019]/20">
                  {item.step}
                </span>
                <div className="h-12 w-12 rounded-2xl swiggy-gradient flex items-center justify-center text-white shadow-md shadow-orange-500/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#282C3F] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#686B78] dark:text-slate-400">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
};
