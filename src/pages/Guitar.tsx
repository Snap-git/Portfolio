import Viewer from '../components/Viewer';
import ProjectNav from '../components/ProjectNav';
import { motion, useScroll, useSpring } from 'motion/react';
import { useState } from 'react';
import { ZoomIn, Play } from 'lucide-react';
import CustomCursor from '../components/CustomCursor';
import PageTransition from '../components/PageTransition';
import { imageDimensionsFor } from '../utils/imageDimensions';

export default function Guitar() {
    const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems = [
    { type: 'video', src: '/images/guitar/gallery/1000066730-optimized.mp4' },
    { type: 'image', src: '/images/guitar/gallery/IMG-20250319-WA0004-optimized.webp' },
    { type: 'image', src: '/images/guitar/gallery/20250318_174445-optimized.webp' },
    { type: 'image', src: '/images/guitar/gallery/20250320_131944.jpg-optimized.webp' },
    { type: 'image', src: '/images/guitar/gallery/guitar-performance.webp' }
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
        <ProjectNav title="Guitar" />

        {/* Header content */}
        <main className="case-main guitar pt-40 md:pt-48 px-6 md:px-16 container mx-auto max-w-[1600px] pb-40">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="mb-20 max-w-4xl"
          >
             <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 text-white">
                Strings <br/><span className="text-white/65">Attached</span>
             </h1>
             <p className="text-xl md:text-2xl text-white/70 font-mono italic max-w-2xl leading-relaxed">
               A symphony of chords, strumming patterns, and resonance.
             </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[clamp(16rem,36vw,26rem)]">
             {galleryItems.map((item, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  role={item.type === 'image' ? 'button' : undefined}
                  tabIndex={item.type === 'image' ? 0 : undefined}
                  aria-label={item.type === 'image' ? `Open guitar image ${idx + 1}` : undefined}
                  className={`relative group rounded-lg overflow-hidden bg-[#1A1A1A] border border-white/5 ${item.type === 'image' ? 'cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white' : ''} ${idx === 0 || idx === 2 ? 'md:col-span-2 lg:col-span-2' : ''}`}
                  onClick={() => { if(item.type === 'image') setLightboxIndex(idx); }}
                  onKeyDown={(event) => {
                    if (item.type === 'image' && (event.key === 'Enter' || event.key === ' ')) {
                      event.preventDefault();
                      setLightboxIndex(idx);
                    }
                  }}
                >
                   {item.type === 'video' ? (
                       <video controls playsInline preload="none" className="block w-full h-full object-contain" aria-label="Guitar performance video"><source src={item.src} type="video/mp4"/>Your browser does not support this video.</video>
                   ) : (
                       <>
                           <img loading="lazy" decoding="async" src={item.src} alt={`Guitar ${idx}`} className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 hover:opacity-80 ${(idx === 1 || idx === 4) ? 'object-center' : ''}`}  {...imageDimensionsFor(item.src)}/>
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
        {lightboxIndex !== null && <Viewer label="Guitar image viewer" src={galleryItems[lightboxIndex].src} alt={"Guitar " + (lightboxIndex + 1)} close={() => setLightboxIndex(null)} />}

        <footer className="w-full border-t border-white/5 bg-[#050505] py-20 px-8 flex flex-col items-center justify-center gap-8">
           <a href="mailto:designby.pratham@gmail.com" className="text-white/70 hover:text-white font-mono text-xs uppercase tracking-widest transition-colors mb-4">
              designby.pratham@gmail.com
           </a>
           <div className="flex gap-8 text-white/65 text-[11px] sm:text-xs uppercase tracking-[0.2em] font-mono">
              <a href="https://www.instagram.com/prrathaamm/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
              <a href="https://www.behance.net/prathamchopra1" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Behance</a>
           </div>
           <span className="text-white/20 text-[11px] uppercase font-mono tracking-widest mt-4">© {new Date().getFullYear()} Pratham Chopra</span>
        </footer>

      </div>
    </PageTransition>
  );
}
