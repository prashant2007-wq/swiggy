import { motion } from 'framer-motion';
import { BarChart3, Calendar, Leaf, TrendingUp, Truck, Users } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const WEEKLY_DATA = [
  { week: 'Wk 1', soloCost: 49, poolCost: 18, ordersPerPool: 3.1 },
  { week: 'Wk 2', soloCost: 49, poolCost: 12, ordersPerPool: 3.8 },
  { week: 'Wk 3', soloCost: 49, poolCost: 6, ordersPerPool: 4.3 },
  { week: 'Wk 4', soloCost: 49, poolCost: 0, ordersPerPool: 4.7 },
];

const HOURLY_POOLS = [
  { slot: '7 PM', pools: 18 },
  { slot: '8 PM', pools: 34 },
  { slot: '9 PM', pools: 49 },
  { slot: '10 PM', pools: 72 },
  { slot: '11 PM', pools: 86 },
  { slot: '12 AM', pools: 61 },
];

function useCountUp(target: number, durationMs = 1100) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / durationMs));
      setVal(Math.round(target * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);
  return val;
}

export const ImpactPage: React.FC = () => {
  const aovUplift = useCountUp(38);
  const tripsSaved = useCountUp(1574);
  const repeatRate = useCountUp(74);
  const co2Saved = useCountUp(314);

  const kpis = [
    {
      label: 'AOV Uplift per Delivery',
      value: `+${aovUplift}%`,
      sub: '₹540 pooled vs ₹165 solo',
      icon: TrendingUp,
      color: 'text-[#FC8019]',
    },
    {
      label: 'Orders per Pool',
      value: '4.7x',
      sub: 'Drops delivery cost/order by 78%',
      icon: Users,
      color: 'text-[#60B246]',
    },
    {
      label: 'Weekly Repeat Rate',
      value: `${repeatRate}%`,
      sub: 'Driven by 3-pool streak rewards',
      icon: BarChart3,
      color: 'text-[#3B82F6]',
    },
    {
      label: 'Campus Trips & CO₂ Saved',
      value: `${tripsSaved}`,
      sub: `${co2Saved} kg CO₂ avoided this month`,
      icon: Leaf,
      color: 'text-[#48C479]',
    },
  ];

  return (
    <div className="py-6 space-y-8">
      <div className="glass-panel-strong rounded-[26px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] dark:bg-[#FC8019]/20 px-3 py-1 text-xs font-extrabold text-[#FC8019]">
            FOR JUDGES • UNIT ECONOMICS &amp; SUSTAINABILITY
          </span>
          <h1 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-[#282C3F] dark:text-white">
            Swiggy Pool Impact Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#686B78] dark:text-slate-300">
            Turning low-margin ₹120 solo student orders into high-margin ₹540+ batched campus drops.
          </p>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel-strong rounded-2xl p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#686B78] dark:text-slate-400">
                  {kpi.label}
                </span>
                <Icon className={`h-5 w-5 ${kpi.color}`} />
              </div>
              <div className="mt-2 text-3xl font-extrabold text-[#282C3F] dark:text-white tabular-nums">
                {kpi.value}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#60B246] dark:text-[#48C479]">
                {kpi.sub}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel-strong rounded-[24px] p-6">
          <h2 className="text-base font-extrabold text-[#282C3F] dark:text-white mb-4">
            Delivery Cost per Student (Solo ₹49 vs Pooled ₹0–₹18)
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WEEKLY_DATA}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="soloCost"
                  name="Solo Fee (₹)"
                  stroke="#93959F"
                  fill="#93959F"
                  fillOpacity={0.18}
                />
                <Area
                  type="monotone"
                  dataKey="poolCost"
                  name="Pooled Fee (₹)"
                  stroke="#FC8019"
                  fill="#FC8019"
                  fillOpacity={0.35}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel-strong rounded-[24px] p-6">
          <h2 className="text-base font-extrabold text-[#282C3F] dark:text-white mb-4">
            Peak Late-Night Pooling Slots
          </h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={HOURLY_POOLS}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="slot" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="pools" name="Active Pools" fill="#FC8019" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 4-Week Pilot Plan */}
      <div className="glass-panel-strong rounded-[24px] p-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-5 w-5 text-[#FC8019]" />
          <h2 className="text-lg font-extrabold text-[#282C3F] dark:text-white">
            4-Week Campus Pilot Plan
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: '1 Campus', desc: 'Single flagship residential university (4,000+ hostelers)' },
            { title: '1 Drop Gate', desc: 'Campus Gate 2 security booth with tagged batch racks' },
            { title: 'Evening Slots', desc: '8 PM – 1 AM late-night windows when pooling peaks' },
            { title: '4 Weeks', desc: 'Measure rider trips/hr, AOV uplift & 70%+ repeat rate' },
          ].map((p, idx) => (
            <div key={p.title} className="glass-panel rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#FC8019]">
                <Truck className="h-4 w-4" />
                <span>PILLAR 0{idx + 1}</span>
              </div>
              <h3 className="mt-2 text-base font-bold text-[#282C3F] dark:text-white">
                {p.title}
              </h3>
              <p className="mt-1 text-xs text-[#686B78] dark:text-slate-400">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
