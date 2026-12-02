import { AnimatePresence, motion } from 'framer-motion';
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AmbientBackground } from './components/AmbientBackground';
import { DemoModeController } from './components/DemoModeController';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ToastContainer } from './components/ToastContainer';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const PoolBoardPage = lazy(() =>
  import('./pages/PoolBoardPage').then((m) => ({ default: m.PoolBoardPage }))
);
const PoolDetailPage = lazy(() =>
  import('./pages/PoolDetailPage').then((m) => ({ default: m.PoolDetailPage }))
);
const BudgetBhaiPage = lazy(() =>
  import('./pages/BudgetBhaiPage').then((m) => ({ default: m.BudgetBhaiPage }))
);
const DineoutPage = lazy(() =>
  import('./pages/DineoutPage').then((m) => ({ default: m.DineoutPage }))
);
const RewardsPage = lazy(() =>
  import('./pages/RewardsPage').then((m) => ({ default: m.RewardsPage }))
);
const CheckoutPage = lazy(() =>
  import('./pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const TrackPage = lazy(() =>
  import('./pages/TrackPage').then((m) => ({ default: m.TrackPage }))
);
const ImpactPage = lazy(() =>
  import('./pages/ImpactPage').then((m) => ({ default: m.ImpactPage }))
);

const PageLoader: React.FC = () => (
  <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-4">
    <div className="skeleton-shimmer h-44 rounded-3xl" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="skeleton-shimmer h-56 rounded-2xl" />
      <div className="skeleton-shimmer h-56 rounded-2xl" />
      <div className="skeleton-shimmer h-56 rounded-2xl" />
    </div>
  </div>
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.22 }}
        className="mx-auto max-w-7xl px-4 sm:px-6 min-h-[75vh] pb-24 lg:pb-8"
      >
        <Suspense fallback={<PageLoader />}>
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/pools" element={<PoolBoardPage />} />
            <Route path="/pool/:id" element={<PoolDetailPage />} />
            <Route path="/budget-bhai" element={<BudgetBhaiPage />} />
            <Route path="/dineout" element={<DineoutPage />} />
            <Route path="/rewards" element={<RewardsPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/track" element={<TrackPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </motion.main>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen flex flex-col">
        <AmbientBackground />
        <Navbar />
        <DemoModeController />
        <div className="flex-1">
          <AnimatedRoutes />
        </div>
        <Footer />
        <ToastContainer />
      </div>
    </BrowserRouter>
  );
}

export default App;
