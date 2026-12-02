import React from 'react';
import { Link } from 'react-router-dom';
import { SwiggyLogo } from './SwiggyLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-black/5 dark:border-white/10 bg-[#F1F1F6]/80 dark:bg-[#12141D] pb-24 lg:pb-12 pt-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <SwiggyLogo />
            <p className="mt-4 text-xs leading-relaxed text-[#686B78] dark:text-slate-400">
              Built for Swiggy Food for Thought 2.0 Campus Hackathon. Pool hostel orders, slash delivery fees to zero, and let Budget Bhai sort your late-night cravings.
            </p>
            <p className="mt-3 text-[11px] font-semibold text-[#93959F]">
              © 2026 Swiggy Pool Campus Prototype
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#282C3F] dark:text-white">Campus Features</h4>
            <ul className="mt-3 space-y-2 text-xs font-medium text-[#686B78] dark:text-slate-400">
              <li><Link to="/pools" className="hover:text-[#FC8019]">Live Hostel Pools</Link></li>
              <li><Link to="/budget-bhai" className="hover:text-[#FC8019]">Budget Bhai AI Agent</Link></li>
              <li><Link to="/dineout" className="hover:text-[#FC8019]">Campus Dineout</Link></li>
              <li><Link to="/rewards" className="hover:text-[#FC8019]">Streak & Hostel Leaderboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#282C3F] dark:text-white">Operations & Judges</h4>
            <ul className="mt-3 space-y-2 text-xs font-medium text-[#686B78] dark:text-slate-400">
              <li><Link to="/impact" className="hover:text-[#FC8019] font-bold text-[#FC8019]">Impact & Unit Economics →</Link></li>
              <li><Link to="/track" className="hover:text-[#FC8019]">Live Gate 2 Tracking</Link></li>
              <li><Link to="/checkout" className="hover:text-[#FC8019]">UPI Split Checkout</Link></li>
              <li><span className="opacity-70">Press &quot;D&quot; anytime for Demo Mode</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#282C3F] dark:text-white">Get the Campus App</h4>
            <div className="mt-3 flex flex-col gap-2.5">
              <div className="rounded-xl bg-[#282C3F] px-4 py-2.5 text-white flex items-center justify-between">
                <div>
                  <div className="text-[9px] uppercase tracking-wider opacity-75">Download on the</div>
                  <div className="text-xs font-bold">App Store</div>
                </div>
                <span className="text-lg">🍎</span>
              </div>
              <div className="rounded-xl bg-[#282C3F] px-4 py-2.5 text-white flex items-center justify-between">
                <div>
                  <div className="text-[9px] uppercase tracking-wider opacity-75">Get it on</div>
                  <div className="text-xs font-bold">Google Play</div>
                </div>
                <span className="text-lg">▶</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
