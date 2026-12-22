import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { lazy, Suspense } from 'react';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';

const SenzaProject = lazy(() => import('./pages/senza/SenzaProject'));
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
        <Route path="/project/senza" element={<Suspense fallback={fallback}><SenzaProject /></Suspense>} />
        <Route path="/football" element={<Suspense fallback={fallback}><Football /></Suspense>} />
        <Route path="/guitar" element={<Suspense fallback={fallback}><Guitar /></Suspense>} />
        <Route path="/project/siraj" element={<Suspense fallback={fallback}><SirajProject /></Suspense>} />
        <Route path="/project/kuromi" element={<Suspense fallback={fallback}><KuromiProject /></Suspense>} />
        <Route path="/project/disco" element={<Suspense fallback={fallback}><DiscoProject /></Suspense>} />
        <Route path="/project/competition" element={<Suspense fallback={fallback}><CompetitionProject /></Suspense>} />
        <Route path="/project/olfa" element={<Suspense fallback={fallback}><OlfaProject /></Suspense>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
}

function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-[#030303] px-6 text-center text-white">
      <ScrollToTop />
      <p className="mb-5 font-mono text-xs uppercase tracking-[0.22em] text-white/45">Page not found</p>
      <h1 className="text-[clamp(4rem,18vw,10rem)] font-bold uppercase leading-[0.8] tracking-[-0.06em]">404</h1>
      <p className="mt-8 max-w-md text-sm leading-relaxed text-white/60">This address does not lead to a portfolio page.</p>
      <Link to="/" className="mt-10 inline-flex min-h-12 items-center border-b border-white/50 px-1 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Return to the portfolio
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="noise-overlay" />
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  );
}
