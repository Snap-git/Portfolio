import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { lazy, Suspense } from 'react';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';

const SirajProject = lazy(() => import('./pages/SirajProject'));
const KuromiProject = lazy(() => import('./pages/KuromiProject'));
const DiscoProject = lazy(() => import('./pages/DiscoProject'));
const CompetitionProject = lazy(() => import('./pages/CompetitionProject'));
const OlfaProject = lazy(() => import('./pages/OlfaProject'));
const Football = lazy(() => import('./pages/Football'));
const Guitar = lazy(() => import('./pages/Guitar'));

function AnimatedRoutes() {
  const location = useLocation();
  const fallback = <div className="h-screen w-screen bg-[#030303]" />;
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/football" element={<Suspense fallback={fallback}><Football /></Suspense>} />
        <Route path="/guitar" element={<Suspense fallback={fallback}><Guitar /></Suspense>} />
        <Route path="/project/siraj" element={<Suspense fallback={fallback}><SirajProject /></Suspense>} />
        <Route path="/project/kuromi" element={<Suspense fallback={fallback}><KuromiProject /></Suspense>} />
        <Route path="/project/disco" element={<Suspense fallback={fallback}><DiscoProject /></Suspense>} />
        <Route path="/project/competition" element={<Suspense fallback={fallback}><CompetitionProject /></Suspense>} />
        <Route path="/project/olfa" element={<Suspense fallback={fallback}><OlfaProject /></Suspense>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <>
      <div className="noise-overlay" />
      <BrowserRouter>
        <ScrollToTop />
        <AnimatedRoutes />
      </BrowserRouter>
    </>
  );
}
