import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';
import { ArrowLeft, ZoomIn, X, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import CustomCursor from '../components/CustomCursor';
import PageTransition from '../components/PageTransition';

export default function Guitar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const galleryItems = [
    { type: 'iframe', src: 'https://jumpshare.com/embed/58qBSBcDnWAX7KHsJ8gi' },
    { type: 'image', src: '/images/guitar/gallery/IMG-20250319-WA0004.webp' },
    { type: 'image', src: '/images/guitar/gallery/20250318_174445.webp' },
    { type: 'image', src: '/images/guitar/gallery/20250320_131944.jpg.webp' },
    { type: 'image', src: '/images/guitar/gallery/20240629_170246-ezgif.com-video-to-gif-converter (1).gif' }
  ];

  return (
    <PageTransition>
      <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-white/30 relative">
        <CustomCursor />
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-white origin-left z-50 mix-blend-screen"
          style={{ scaleX }}
        />

        {/* Nav */}
        <nav
          className={`fixed top-6 left-0 right-0 z-[90] transition-all duration-700 px-6 md:px-16 pointer-events-none ${scrolled ? "translate-y-0 opacity-100" : "translate-y-0"}`}
        >
          <div className="max-w-[1600px] mx-auto flex justify-between items-start md:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col md:flex-row md:items-center gap-4 pointer-events-auto"
            >
              <Link
                to="/#about"
                className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 group relative overflow-hidden"
              >
                 <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                 <ArrowLeft className="w-5 h-5 text-white group-hover:text-black relative z-10 transition-colors duration-500" />
              </Link>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-full flex items-center h-12">
                 <span className="font-serif text-sm tracking-[0.3em] font-bold text-white uppercase">
                   GUITAR
                 </span>
              </div>
            </motion.div>
          </div>
        </nav>

        {/* Header content */}
        <main className="pt-40 md:pt-48 px-6 md:px-16 container mx-auto max-w-[1600px] pb-40">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="mb-20 max-w-4xl"
          >
             <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-white">
                Strings <br/><span className="text-white/40">Attached</span>
             </h1>
             <p className="text-xl md:text-2xl text-white/50 font-mono italic max-w-2xl leading-relaxed">
               A symphony of chords, strumming patterns, and resonance.
             </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
             {galleryItems.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  className={`relative group rounded-[2rem] overflow-hidden bg-[#1A1A1A] border border-white/5 ${item.type === 'iframe' ? '' : 'cursor-pointer'} ${idx === 0 || idx === 2 ? 'md:col-span-2 lg:col-span-2' : ''}`}
                  onClick={() => {
                      if(item.type !== 'iframe') setLightboxIndex(idx);
                  }}
                >
                   {item.type === 'iframe' ? (
                       <iframe src={item.src} frameBorder="0" allowFullScreen className="w-full h-full object-cover"></iframe>
                   ) : (
                       <>
                           <img loading="lazy" decoding="async" src={item.src} alt={`Guitar ${idx}`} className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 hover:opacity-80 ${(idx === 1 || idx === 4) ? 'object-center' : ''}`} />
                           <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                              {item.type === 'video' ? <Play className="w-12 h-12 text-white" /> : <ZoomIn className="w-12 h-12 text-white" />}
                           </div>
                       </>
                   )}
                </motion.div>
             ))}
          </div>
        </main>

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxIndex !== null && galleryItems[lightboxIndex].type !== 'iframe' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
              onClick={() => setLightboxIndex(null)}
            >
              <button
                className="absolute top-8 right-8 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors z-[110]"
                onClick={() => setLightboxIndex(null)}
              >
                <X className="w-6 h-6" />
              </button>
              
              <div 
                className="relative w-full max-w-6xl max-h-[90vh] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                {galleryItems[lightboxIndex].type === 'video' ? (
                    <img loading="lazy" decoding="async" 
                      src={galleryItems[lightboxIndex].src} 
                      alt="Gallery Enlarged" 
                      className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                    />
                ) : (
                    <img loading="lazy" decoding="async" 
                      src={galleryItems[lightboxIndex].src} 
                      alt="Gallery Enlarged" 
                      className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
                    />
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <footer className="w-full border-t border-white/5 bg-[#050505] py-20 px-8 flex flex-col items-center justify-center gap-8">
           <a href="mailto:designby.pratham@gmail.com" className="text-white/50 hover:text-white font-mono text-xs uppercase tracking-widest transition-colors mb-4">
              designby.pratham@gmail.com
           </a>
           <div className="flex gap-8 text-white/30 text-[10px] sm:text-xs uppercase tracking-[0.2em] font-mono">
              <a href="https://www.instagram.com/prrathaamm/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
              <a href="https://www.behance.net/prathamchopra1" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Behance</a>
           </div>
           <span className="text-white/20 text-[10px] uppercase font-mono tracking-widest mt-4">© {new Date().getFullYear()} Pratham Chopra</span>
        </footer>

      </div>
    </PageTransition>
  );
}
