import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Smartphone } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { calculatePoolFee } from '../data/mockData';
import { useAppStore } from '../store/useAppStore';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const pools = useAppStore((s) => s.pools);
  const activePoolId = useAppStore((s) => s.activePoolId);
  const markMemberPaid = useAppStore((s) => s.markMemberPaid);
  const [placed, setPlaced] = useState(false);

  const pool = pools.find((p) => p.id === activePoolId) ?? pools[0];
  const deliveryFee = calculatePoolFee(pool.members.length, pool.originalDeliveryFee);
  const itemsTotal = pool.items.reduce(
    (sum, i) => sum + i.menuItem.price * i.quantity,
    0
  );
  const myItemsTotal = pool.items
    .filter((i) => i.addedByUserId === 'u1')
    .reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0);
  const myShare =
    (myItemsTotal > 0 ? myItemsTotal : Math.round(itemsTotal / Math.max(1, pool.members.length))) +
    Math.round(deliveryFee / Math.max(1, pool.members.length));

  const handlePlaceOrder = () => {
    markMemberPaid(pool.id, 'u1');
    setPlaced(true);
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FC8019', '#FF9A3D', '#60B246', '#48C479'],
    });
  };

  if (placed) {
    return (
      <div className="py-12 max-w-lg mx-auto">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-panel-strong rounded-[28px] p-8 text-center space-y-5"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            className="mx-auto h-20 w-20 rounded-full bg-[#60B246]/15 flex items-center justify-center text-[#60B246]"
          >
            <CheckCircle2 className="h-12 w-12" />
          </motion.div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#282C3F] dark:text-white">
            Pool Order Confirmed!
          </h1>
          <p className="text-sm text-[#686B78] dark:text-slate-300">
            Your ₹{myShare} UPI split is settled. {pool.members.length} hostel mates&apos; orders are batched into one delivery to{' '}
            <span className="font-bold text-[#FC8019]">{pool.dropPoint}</span>.
          </p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate('/track')}
            className="w-full swiggy-gradient rounded-2xl py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 inline-flex items-center justify-center gap-2"
          >
            <span>Track Live Gate 2 Delivery</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="py-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl sm:text-3xl font-extrabold text-[#282C3F] dark:text-white">
        Pool Checkout
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="glass-panel rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FC8019]">
              <MapPin className="h-4 w-4" />
              <span>Campus Drop Point</span>
            </div>
            <p className="text-base font-bold text-[#282C3F] dark:text-white">
              {pool.dropPoint}
            </p>
            <p className="text-xs text-[#686B78] dark:text-slate-400">
              Rider will call &amp; drop tagged bags at security booth
            </p>
          </div>

          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#282C3F] dark:text-white">
              <Smartphone className="h-4 w-4 text-[#FC8019]" />
              <span>Instant UPI Split</span>
            </div>
            {['GPay • prashant@okicici', 'PhonePe • Campus UPI', 'Swiggy Pool Wallet (₹145)'].map(
              (method, idx) => (
                <label
                  key={method}
                  className="flex items-center justify-between rounded-xl bg-white/70 dark:bg-white/5 px-3.5 py-2.5 text-xs font-bold cursor-pointer"
                >
                  <span className="text-[#282C3F] dark:text-white">{method}</span>
                  <input
                    type="radio"
                    name="pay-method"
                    defaultChecked={idx === 0}
                    className="accent-[#FC8019]"
                  />
                </label>
              )
            )}
          </div>
        </div>

        <div className="glass-panel-strong rounded-2xl p-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <h2 className="text-lg font-extrabold text-[#282C3F] dark:text-white">
              Order Summary ({pool.restaurantName})
            </h2>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#686B78] dark:text-slate-400">
                <span>Total Pool Cart ({pool.members.length} mates)</span>
                <span className="font-bold text-[#282C3F] dark:text-white">₹{itemsTotal}</span>
              </div>
              <div className="flex justify-between text-[#686B78] dark:text-slate-400">
                <span>Pooled Delivery Fee</span>
                <span className="font-bold text-[#60B246]">
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-[#282C3F] dark:text-white pt-2 border-t border-black/5 dark:border-white/10">
                <span>Your Share</span>
                <span className="text-[#FC8019]">₹{myShare}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[#60B246]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>You saved ₹{pool.originalDeliveryFee - deliveryFee} on delivery!</span>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handlePlaceOrder}
              className="w-full swiggy-gradient rounded-2xl py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25"
            >
              Pay ₹{myShare} &amp; Lock Pool Order
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
};
