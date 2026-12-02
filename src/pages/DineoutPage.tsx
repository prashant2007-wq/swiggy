import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Sparkles, Users, UtensilsCrossed } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { FoodImage } from '../components/FoodImage';
import { RESTAURANTS } from '../data/mockData';
import { getDineoutSlots } from '../services/swiggyMcp';
import { useAppStore } from '../store/useAppStore';
import type { DineoutSlot } from '../types';

export const DineoutPage: React.FC = () => {
  const mcpMode = useAppStore((s) => s.mcpMode);
  const addToast = useAppStore((s) => s.addToast);

  const dineoutVenues = RESTAURANTS.slice(0, 6);
  const [selectedVenueId, setSelectedVenueId] = useState(dineoutVenues[0].id);
  const [date, setDate] = useState('2026-12-03');
  const [partySize, setPartySize] = useState(6);
  const [selectedSlot, setSelectedSlot] = useState('8:30 PM');
  const [splitBill, setSplitBill] = useState(true);
  const [slots, setSlots] = useState<DineoutSlot[]>([]);
  const [booked, setBooked] = useState(false);

  const selectedVenue =
    dineoutVenues.find((v) => v.id === selectedVenueId) ?? dineoutVenues[0];

  useEffect(() => {
    getDineoutSlots(selectedVenueId, date, mcpMode).then(setSlots);
  }, [selectedVenueId, date, mcpMode]);

  const handleBook = () => {
    setBooked(true);
    confetti({
      particleCount: 55,
      spread: 65,
      origin: { y: 0.6 },
      colors: ['#FC8019', '#60B246', '#FF9A3D'],
    });
    addToast({
      message: `Table booked at ${selectedVenue.name}!`,
      subtext: `${partySize} seats • ${selectedSlot} • 20% Student ID discount`,
      type: 'success',
    });
  };

  return (
    <div className="py-6 space-y-8">
      <div className="glass-panel-strong rounded-[26px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] dark:bg-[#FC8019]/20 px-3 py-1 text-xs font-bold text-[#FC8019]">
            <UtensilsCrossed className="h-3.5 w-3.5" />
            <span>GROUP DINEOUT • BIRTHDAYS &amp; FAREWELLS</span>
          </div>
          <h1 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#282C3F] dark:text-white">
            Book a Squad Table
          </h1>
          <p className="mt-1 text-sm text-[#686B78] dark:text-slate-300">
            Flat 20%–25% off with verified Student ID + automatic group bill split.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Venue Picker */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {dineoutVenues.map((venue) => {
            const active = venue.id === selectedVenueId;
            return (
              <motion.button
                key={venue.id}
                type="button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSelectedVenueId(venue.id);
                  setBooked(false);
                }}
                className={`text-left glass-panel rounded-2xl p-3 transition-all ${
                  active ? 'ring-2 ring-[#FC8019] shadow-lg' : ''
                }`}
              >
                <div className="relative h-32 w-full overflow-hidden rounded-xl">
                  <FoodImage src={venue.image} alt={venue.name} className="h-full w-full" />
                  <span className="absolute top-2 left-2 rounded-full bg-[#60B246] px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                    20% OFF + STUDENT ID
                  </span>
                </div>
                <h3 className="mt-2.5 font-bold text-base text-[#282C3F] dark:text-white">
                  {venue.name}
                </h3>
                <p className="text-xs text-[#686B78] dark:text-slate-400">
                  {venue.cuisines.slice(0, 2).join(', ')} • {venue.area}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Booking Panel + Interactive Table Seat Picker */}
        <div className="lg:col-span-5 glass-panel-strong rounded-[26px] p-6 space-y-5">
          {booked ? (
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center space-y-4 py-4"
            >
              <div className="mx-auto h-16 w-16 rounded-full bg-[#60B246]/15 flex items-center justify-center text-[#60B246]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FC8019]">
                  SWIGGY DINEOUT TICKET #DN-842
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[#282C3F] dark:text-white">
                  {selectedVenue.name}
                </h2>
                <p className="mt-1 text-xs text-[#686B78] dark:text-slate-300">
                  {date} at {selectedSlot} • {partySize} Students
                </p>
              </div>
              <div className="rounded-2xl border border-dashed border-[#FC8019]/50 bg-[#FFF3E8]/70 dark:bg-[#FC8019]/10 p-4 text-xs font-semibold text-[#282C3F] dark:text-slate-200">
                20% Student ID discount locked!{' '}
                {splitBill ? 'Group bill split enabled.' : 'Single host bill.'}
              </div>
              <button
                type="button"
                onClick={() => setBooked(false)}
                className="text-xs font-bold text-[#FC8019] hover:underline"
              >
                Modify booking
              </button>
            </motion.div>
          ) : (
            <>
              <h2 className="text-lg font-extrabold text-[#282C3F] dark:text-white">
                Reserve at {selectedVenue.name}
              </h2>

              {/* Animated Table Seat Illustration */}
              <div className="rounded-2xl bg-[#FFF3E8]/70 dark:bg-white/5 p-5 flex flex-col items-center">
                <div className="text-[11px] font-bold text-[#686B78] dark:text-slate-400 mb-3">
                  Interactive Squad Table ({partySize} seats)
                </div>
                <div className="relative flex items-center justify-center py-4">
                  <div className="h-14 w-36 rounded-2xl swiggy-gradient flex items-center justify-center text-xs font-extrabold text-white shadow-md">
                    TABLE FOR {partySize}
                  </div>
                  <div className="absolute -top-1 flex gap-3">
                    {Array.from({ length: Math.ceil(partySize / 2) }).map((_, idx) => (
                      <motion.span
                        key={`top-${idx}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="h-4 w-4 rounded-full bg-[#282C3F] dark:bg-amber-300 shadow"
                      />
                    ))}
                  </div>
                  <div className="absolute -bottom-1 flex gap-3">
                    {Array.from({ length: Math.floor(partySize / 2) }).map((_, idx) => (
                      <motion.span
                        key={`bot-${idx}`}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="h-4 w-4 rounded-full bg-[#282C3F] dark:bg-amber-300 shadow"
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#282C3F] dark:text-slate-200 mb-1">
                    <Calendar className="h-3.5 w-3.5 text-[#FC8019]" />
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl bg-white/80 dark:bg-[#1A1C26] border border-black/10 dark:border-white/15 px-3 py-2 text-xs font-bold text-[#282C3F] dark:text-white"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#282C3F] dark:text-slate-200 mb-1">
                    <Users className="h-3.5 w-3.5 text-[#FC8019]" />
                    Party Size
                  </label>
                  <select
                    value={partySize}
                    onChange={(e) => setPartySize(Number(e.target.value))}
                    className="w-full rounded-xl bg-white/80 dark:bg-[#1A1C26] border border-black/10 dark:border-white/15 px-3 py-2 text-xs font-bold text-[#282C3F] dark:text-white"
                  >
                    {[2, 4, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} Students
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#282C3F] dark:text-slate-200 mb-2">
                  <Clock className="h-3.5 w-3.5 text-[#FC8019]" />
                  <span>Select Time Slot</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {slots.map((s) => (
                    <button
                      key={s.time}
                      type="button"
                      onClick={() => setSelectedSlot(s.time)}
                      className={`rounded-xl p-2.5 text-left border transition-all ${
                        selectedSlot === s.time
                          ? 'swiggy-gradient text-white border-transparent shadow-md'
                          : 'bg-white/70 dark:bg-white/5 border-black/10 dark:border-white/10 text-[#282C3F] dark:text-white'
                      }`}
                    >
                      <div className="text-xs font-extrabold">{s.time}</div>
                      <div
                        className={`text-[10px] font-semibold ${
                          selectedSlot === s.time ? 'text-white/90' : 'text-[#60B246]'
                        }`}
                      >
                        {s.discount}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center justify-between rounded-xl bg-white/60 dark:bg-white/5 px-3.5 py-2.5 cursor-pointer">
                <span className="text-xs font-bold text-[#282C3F] dark:text-white">
                  Auto-split table bill via Swiggy Pool UPI
                </span>
                <input
                  type="checkbox"
                  checked={splitBill}
                  onChange={(e) => setSplitBill(e.target.checked)}
                  className="h-4 w-4 accent-[#FC8019]"
                />
              </label>

              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={handleBook}
                className="w-full swiggy-gradient rounded-2xl py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2"
              >
                <Sparkles className="h-4 w-4" />
                <span>Confirm Group Table</span>
              </motion.button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
