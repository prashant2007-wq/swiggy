import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { BillSplit } from '../components/BillSplit';
import { Countdown } from '../components/Countdown';
import { FeeTicker } from '../components/FeeTicker';
import { FoodImage } from '../components/FoodImage';
import { RESTAURANTS, STUDENTS, calculatePoolFee } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export const PoolDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const pools = useAppStore((s) => s.pools);
  const addItemToPool = useAppStore((s) => s.addItemToPool);
  const updatePoolItemQty = useAppStore((s) => s.updatePoolItemQty);
  const joinPool = useAppStore((s) => s.joinPool);
  const addToast = useAppStore((s) => s.addToast);

  const pool = pools.find((p) => p.id === id) ?? pools[0];
  const restaurant =
    RESTAURANTS.find((r) => r.id === pool.restaurantId) ?? RESTAURANTS[0];

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(restaurant.menu.map((m) => m.category)))],
    [restaurant.menu]
  );
  const [activeCategory, setActiveCategory] = useState('All');
  const [vegOnly, setVegOnly] = useState(false);

  const filteredMenu = useMemo(() => {
    return restaurant.menu.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (vegOnly && !item.isVeg) return false;
      return true;
    });
  }, [restaurant.menu, activeCategory, vegOnly]);

  const currentFee = calculatePoolFee(pool.members.length, pool.originalDeliveryFee);
  const itemsTotal = pool.items.reduce(
    (sum, i) => sum + i.menuItem.price * i.quantity,
    0
  );
  const savings = Math.max(0, pool.originalDeliveryFee - currentFee);

  const getMyItemQty = (menuItemId: string) => {
    const found = pool.items.find(
      (i) => i.menuItem.id === menuItemId && i.addedByUserId === 'u1'
    );
    return found ? found.quantity : 0;
  };

  return (
    <div className="py-6 space-y-6">
      <Link
        to="/pools"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#686B78] dark:text-slate-300 hover:text-[#FC8019]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Pool Board</span>
      </Link>

      {/* Restaurant & Pool Header */}
      <div className="glass-panel-strong rounded-[26px] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="h-24 w-24 sm:h-28 sm:w-28 shrink-0 overflow-hidden rounded-2xl shadow-md">
            <FoodImage src={restaurant.image} alt={restaurant.name} eager className="h-full w-full" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#282C3F] dark:text-white">
                {restaurant.name}
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#48C479] px-2 py-0.5 text-xs font-bold text-white">
                <Star className="h-3 w-3 fill-white" />
                {restaurant.rating}
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#686B78] dark:text-slate-400">
              {restaurant.cuisines.join(', ')} • {restaurant.area}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF3E8] dark:bg-[#FC8019]/15 px-3 py-1 text-xs font-bold text-[#FC8019]">
                <MapPin className="h-3.5 w-3.5" />
                {pool.dropPoint}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-black/5 dark:bg-white/10 px-3 py-1 text-xs font-bold text-[#282C3F] dark:text-slate-200">
                <Clock className="h-3.5 w-3.5 text-[#FC8019]" />
                {restaurant.deliveryTime} mins
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between lg:justify-end gap-6 border-t lg:border-t-0 pt-4 lg:pt-0 border-black/5 dark:border-white/10">
          <Countdown initialSeconds={pool.closesInSeconds} />
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#686B78] dark:text-slate-400">
              Pool Delivery Fee
            </div>
            <FeeTicker currentFee={currentFee} originalFee={pool.originalDeliveryFee} />
          </div>
          {!pool.members.some((m) => m.user.id === 'u1') && (
            <button
              type="button"
              onClick={() => {
                joinPool(pool.id, 'u1');
                addToast({
                  message: `Joined ${pool.restaurantName} Pool!`,
                  type: 'success',
                });
              }}
              className="swiggy-gradient rounded-xl px-4 py-2 text-xs font-bold text-white shadow-md"
            >
              Join Pool
            </button>
          )}
        </div>
      </div>

      {/* Main Split Layout: Menu Left + Sticky Pool Cart Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Menu Section */}
        <div className="lg:col-span-7 xl:col-span-8 space-y-5">
          {/* Category & Veg Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold whitespace-nowrap border transition-all ${
                    activeCategory === cat
                      ? 'bg-[#282C3F] text-white border-[#282C3F] dark:bg-[#FC8019] dark:border-[#FC8019]'
                      : 'glass-panel text-[#282C3F] dark:text-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold border transition-all ${
                vegOnly
                  ? 'bg-[#60B246] text-white border-[#60B246]'
                  : 'glass-panel text-[#282C3F] dark:text-slate-200'
              }`}
            >
              Veg Only
            </button>
          </div>

          {/* Menu Items */}
          <div className="space-y-3.5">
            {filteredMenu.map((item) => {
              const myQty = getMyItemQty(item.id);
              return (
                <motion.div
                  key={item.id}
                  layout
                  className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-3.5 w-3.5 rounded-sm border flex items-center justify-center ${
                          item.isVeg ? 'border-[#60B246]' : 'border-[#E23744]'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            item.isVeg ? 'bg-[#60B246]' : 'bg-[#E23744]'
                          }`}
                        />
                      </span>
                      {item.bestseller && (
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FC8019]">
                          ★ Bestseller
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[#282C3F] dark:text-white">
                      {item.name}
                    </h3>
                    <div className="mt-0.5 text-sm font-extrabold text-[#282C3F] dark:text-slate-200">
                      ₹{item.price}
                    </div>
                    <p className="mt-1 text-xs text-[#686B78] dark:text-slate-400 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="relative shrink-0 flex flex-col items-center">
                    <div className="h-24 w-28 overflow-hidden rounded-2xl shadow-sm">
                      <FoodImage src={item.image} alt={item.name} className="h-full w-full" />
                    </div>
                    <div className="-mt-4 z-10">
                      {myQty === 0 ? (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.94 }}
                          onClick={() => addItemToPool(pool.id, item, 'u1')}
                          className="rounded-xl bg-white dark:bg-[#222533] border border-black/10 dark:border-white/15 px-5 py-1.5 text-xs font-extrabold text-[#60B246] dark:text-[#48C479] shadow-md hover:bg-[#60B246] hover:text-white transition-colors"
                        >
                          ADD
                        </motion.button>
                      ) : (
                        <motion.div
                          initial={{ scale: 0.9 }}
                          animate={{ scale: 1 }}
                          className="flex items-center gap-2.5 rounded-xl swiggy-gradient px-2.5 py-1 text-xs font-extrabold text-white shadow-md"
                        >
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updatePoolItemQty(pool.id, item.id, -1, 'u1')}
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums">{myQty}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updatePoolItemQty(pool.id, item.id, 1, 'u1')}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Sticky Pool Cart + Bill Split */}
        <aside className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
          <div className="glass-panel-strong rounded-[24px] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-[#FC8019]" />
                <h2 className="text-lg font-extrabold text-[#282C3F] dark:text-white">
                  Pool Cart
                </h2>
              </div>
              <span className="rounded-full bg-[#60B246]/15 px-2.5 py-1 text-[11px] font-bold text-[#60B246] dark:text-[#48C479]">
                Saved ₹{savings} by pooling
              </span>
            </div>

            {/* Items grouped by member */}
            <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
              {pool.items.length === 0 ? (
                <p className="text-xs text-[#686B78] dark:text-slate-400 py-4 text-center">
                  Add items from the menu to start filling this pool!
                </p>
              ) : (
                pool.items.map((cartItem, idx) => {
                  const owner = STUDENTS.find((s) => s.id === cartItem.addedByUserId);
                  return (
                    <div
                      key={`${cartItem.menuItem.id}-${cartItem.addedByUserId}-${idx}`}
                      className="flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="h-5 w-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                          style={{ backgroundColor: owner?.avatarColor ?? '#FC8019' }}
                          title={owner?.name}
                        >
                          {owner?.initials ?? 'U'}
                        </span>
                        <span className="truncate font-semibold text-[#282C3F] dark:text-slate-200">
                          {cartItem.menuItem.name} × {cartItem.quantity}
                        </span>
                      </div>
                      <span className="font-bold text-[#282C3F] dark:text-white tabular-nums shrink-0">
                        ₹{cartItem.menuItem.price * cartItem.quantity}
                      </span>
                    </div>
                  );
                })
              )}
            </div>

            {/* Totals */}
            <div className="space-y-1.5 pt-3 border-t border-black/5 dark:border-white/10 text-xs">
              <div className="flex justify-between text-[#686B78] dark:text-slate-400">
                <span>Items Total</span>
                <span className="font-bold text-[#282C3F] dark:text-white">₹{itemsTotal}</span>
              </div>
              <div className="flex justify-between text-[#686B78] dark:text-slate-400">
                <span>Pooled Delivery Fee</span>
                <span className="font-bold text-[#60B246] dark:text-[#48C479]">
                  {currentFee === 0 ? 'FREE' : `₹${currentFee}`}
                </span>
              </div>
              <div className="flex justify-between text-[#686B78] dark:text-slate-400">
                <span>Taxes &amp; Packaging (5%)</span>
                <span className="font-bold text-[#282C3F] dark:text-white">
                  ₹{Math.round(itemsTotal * 0.05)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-[#282C3F] dark:text-white pt-1">
                <span>Pool Grand Total</span>
                <span>₹{itemsTotal + currentFee + Math.round(itemsTotal * 0.05)}</span>
              </div>
            </div>

            <BillSplit pool={pool} />

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => navigate('/checkout')}
              className="w-full swiggy-gradient rounded-2xl py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
            >
              <Sparkles className="h-4 w-4" />
              <span>Proceed to Pool Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </aside>
      </div>
    </div>
  );
};
