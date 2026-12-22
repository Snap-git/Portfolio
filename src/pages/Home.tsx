import './home.css';
import { lazy, useEffect, useState, Suspense, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, useSpring } from 'motion/react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import CustomCursor from '../components/CustomCursor';

import PageTransition from '../components/PageTransition';
import { imageDimensionsFor } from '../utils/imageDimensions';
import { senzaHero } from './senza/hero';

const Avatar3D = lazy(() => import('../components/Avatar3D').then(({ Avatar3D: Avatar }) => ({ default: Avatar })));

type PortfolioProject = {
  id: string;
  title: string;
  category: string;
  disciplines: string[];
  image?: string;
  link?: string;
  summary?: string;
  featured?: boolean;
};

const PROJECTS: PortfolioProject[] = [
  {
    id: 'senza',
    title: 'SENZA',
    category: 'Speculative Design',
    disciplines: ['Product Design', 'Spatial & Interaction', 'Creative Technology'],
    summary: 'Wearable product design · sensory monitoring · spatial reconstruction · hand-tracked interaction · TouchDesigner implementation · consultant analysis workflows',
    image: senzaHero,
    link: '/project/senza',
    featured: true
  },
  {
    id: 'disco',
    title: 'G-400',
    category: 'UI/UX & Hardware Redesign',
    disciplines: ['Product Design', 'Digital Experiences', 'Interaction Design'],
    image: '/images/g400/renders/render_1.webp',
    link: '/project/disco'
  },
  {
    id: 'olfa',
    title: 'OLFA LABS',
    category: 'Design For Business',
    disciplines: ['Business Design', 'Pitch Deck'],
    // This is the original OLFA hero used before the local deck was added.
    image: 'https://i.postimg.cc/4xykDQYM/IMG-20260405-WA0026-jpg.jpg',
    link: '/project/olfa'
  },
  {
    id: 'siraj',
    title: 'SIRAJ',
    category: 'Industrial Design / Lighting',
    disciplines: ['Product Design', '3D Visualization'],
    image: '/images/siraj/lights_on.webp',
    link: '/project/siraj'
  },
  {
    id: 'kuromi',
    title: '8BITDO X KUROMI',
    category: 'Product Communication',
    disciplines: ['Product Communication'],
    image: 'https://i.postimg.cc/Xq79CDGJ/edit-15.jpg',
    link: '/project/kuromi'
  }
];

const TOOLS = [ 'Figma', 'Framer', 'Autocad', 'Rhino8', 'Fusion360', 'Keyshot', 'Google Stitch', 'AI Studio', 'Codex', 'TouchDesigner', 'Claude Code' ];

export default function Home() {
  // Cursor floating image state
  const cursorX = useSpring(0, { damping: 25, stiffness: 120 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 120 });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const previewPointerArmed = useRef(true);
  const lastPointerPosition = useRef<{ x: number; y: number } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Motion values keep pointer-driven parallax off React's render cycle.
  const heroX = useSpring(0, { damping: 30, stiffness: 120 });
  const heroY = useSpring(0, { damping: 30, stiffness: 120 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(Math.min(innerWidth - 350, Math.max(0, e.clientX - 175))); // Center the 350px wide image
      cursorY.set(Math.min(innerHeight - 450, Math.max(0, e.clientY - 225))); // Center the 500px tall image
      heroX.set(prefersReducedMotion ? 0 : (e.clientX - window.innerWidth / 2) * 0.03);
      heroY.set(prefersReducedMotion ? 0 : (e.clientY - window.innerHeight / 2) * 0.03);
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY, heroX, heroY, prefersReducedMotion]);

  useEffect(() => {
    // A stationary pointer can pass over project rows during scrolling and
    // leave the avatar stuck in its small hover-preview position. Require a
    // fresh hover event after scrolling by clearing the previous preview.
    const handleScroll = () => {
      previewPointerArmed.current = false;
      setHoveredProject(null);
      window.dispatchEvent(new CustomEvent('project-hover', { detail: { isHovering: false } }));
    };
    const handleMouseMove = (event: MouseEvent) => {
      if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const moved = lastPointerPosition.current !== null
        && (event.clientX !== lastPointerPosition.current.x || event.clientY !== lastPointerPosition.current.y);
      lastPointerPosition.current = { x: event.clientX, y: event.clientY };
      if (!previewPointerArmed.current) {
        if (!moved) return;
        previewPointerArmed.current = true;
      }
      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>('[data-project-preview-index]')
        : null;
      const index = target?.dataset.projectPreviewIndex;
      setHoveredProject(index === undefined ? null : Number(index));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const firstLink = document.querySelector<HTMLAnchorElement>('[data-mobile-menu-link]');
    firstLink?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key === 'Tab') {
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#mobile-navigation a'));
        const focusable = [menuButtonRef.current, ...links].filter((item): item is HTMLButtonElement | HTMLAnchorElement => item !== null);
        const currentIndex = focusable.indexOf(document.activeElement as HTMLButtonElement | HTMLAnchorElement);

        if (event.shiftKey && currentIndex === 0) {
          event.preventDefault();
          focusable[focusable.length - 1]?.focus();
        } else if (!event.shiftKey && currentIndex === focusable.length - 1) {
          event.preventDefault();
          focusable[0]?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <PageTransition>
      <div className="home bg-[#030303] min-h-screen text-[#EAEAEA] font-sans selection:bg-white selection:text-black relative">
      <CustomCursor color="white" />
      <Suspense fallback={null}>
        <Avatar3D />
      </Suspense>

      {/* Cursor-following project preview, matching the original portfolio interaction. */}
      <motion.div
        aria-hidden="true"
        data-testid="project-hover-preview"
        className="preview fixed top-0 left-0 w-[350px] h-[450px] pointer-events-none z-[40] overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] hidden md:block"
        style={{ x: cursorX, y: cursorY }}
      >
        <AnimatePresence initial={false} mode="wait">
          {hoveredProject !== null && PROJECTS[hoveredProject]?.image && (
            <motion.img
              key={PROJECTS[hoveredProject].id}
              onError={event => { event.currentTarget.style.opacity = "0"; }}
              data-testid="project-hover-preview-image"
              data-project-preview={PROJECTS[hoveredProject].id}
              src={PROJECTS[hoveredProject].image}
              alt=""
              width={350}
              height={450}
              loading="eager"
              decoding="async"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
              className={`absolute inset-0 w-full h-full ${PROJECTS[hoveredProject].id === 'olfa' ? 'object-contain' : 'object-cover'} grayscale contrast-125 blur-sm`}
            />
          )}
        </AnimatePresence>
      </motion.div>

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-xs focus:font-mono focus:uppercase focus:tracking-widest focus:text-black focus:outline focus:outline-2 focus:outline-offset-4 focus:outline-white"
      >
        Skip to content
      </a>

      {/* Navigation */}
      <nav aria-label="Primary navigation" className="fixed w-full top-0 p-5 md:p-8 flex justify-between items-center z-50 text-white mix-blend-difference">
        <span className="font-bold tracking-[0.3em] text-xs uppercase flex items-center gap-3">
           <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
           P. CHOPRA
        </span>
        <div className="hidden md:flex gap-10 text-xs font-mono tracking-widest uppercase">
          <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })} className="hover:text-white/50 transition-colors uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">About</button>
          <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })} className="hover:text-white/50 transition-colors uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Work</button>
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' })} className="hover:text-white/50 transition-colors uppercase focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Contact</button>
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          className="md:hidden inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="fixed inset-0 z-40 flex flex-col justify-center overscroll-contain bg-[#030303] px-8 pb-12 pt-28 text-white md:hidden"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -12 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="mb-8 text-[10px] font-mono uppercase tracking-[0.24em] text-white/65">Navigate</p>
            <div className="flex flex-col">
              {[
                ['About', 'about'],
                ['Work', 'projects'],
                ['Contact', 'contact'],
              ].map(([label, id], index) => (
                <a
                  key={id}
                  data-mobile-menu-link
                  href={`#${id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="border-t border-white/15 py-5 text-4xl font-bold uppercase tracking-[-0.04em] text-white/80 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="mr-4 align-middle text-xs font-mono font-normal tracking-widest text-white/35">0{index + 1}</span>
                  {label}
                </a>
              ))}
              <div className="border-t border-white/15" />
            </div>
            <p className="mt-8 text-xs font-mono text-white/65">P. CHOPRA · MULTIDISCIPLINARY DESIGNER</p>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content" tabIndex={-1}>
      {/* Main Hero */}
      <section className="identity min-h-screen min-h-[100svh] w-full flex flex-col justify-center px-6 py-28 md:px-16 md:py-0 lg:px-24 relative overflow-hidden">

        <motion.div
        style={{ x: heroX, y: heroY }}
          className="z-20 relative flex flex-col items-start w-full pointer-events-none"
        >
          <div className="w-full relative overflow-visible">
            <h1 className="font-bold uppercase text-white mix-blend-difference z-20 relative select-none" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
              PRATHAM
            </h1>
            <h1
              className="font-bold uppercase text-transparent select-none"
              style={{ WebkitTextStroke: '2px rgba(255,255,255,0.7)', fontFamily: 'Helvetica, Arial, sans-serif' }}
            >
              CHOPRA
            </h1>
          </div>

          <div className="identity-copy">
            <div>21 Y/O <span /> Product Design Student</div>
            <p>Designing beyond the screen.</p>
            <p>I explore the intersection of product design, digital experiences, interaction and emerging technologies—turning complex ideas into intuitive, tangible experiences.</p>
          </div>
        </motion.div>

        <a className="work-jump" href="#projects" aria-label="Scroll to selected works">Scroll <ArrowRight size={16} aria-hidden /></a>
      </section>

      {/* Projects Showcase (Interactive Hover) */}
      <section id="projects" className="py-40 px-6 md:px-16 container mx-auto max-w-[1600px] border-t border-white/5 relative z-20">
         <div className="mb-24 flex justify-between items-end">
            <h2 className="text-xs font-mono text-white/65 tracking-widest uppercase flex items-center gap-4">
              <span className="w-8 h-[1px] bg-white/40" />
              Selected Works [05]
            </h2>
            <p className="hidden md:block text-[11px] font-mono text-white/60 uppercase tracking-[0.2em] text-right">Hover to preview <br /> Click to explore</p>
         </div>

         <div className="flex flex-col w-full relative">
            {PROJECTS.map((proj, i) => {
              const image = proj.id === 'olfa' ? '/images/olfa/deck/pitch deck-01.webp' : proj.image;
              const row = (
                <article className="work-entry" data-featured={proj.featured}>
                  <div className="work-caption">
                    <span>0{i + 1}</span>
                    {proj.featured && <p>Flagship project · Multidisciplinary</p>}
                    <ArrowUpRight aria-hidden />
                  </div>
                  <h3>{proj.title}</h3>
                  <div className="work-notes">
                    <span>{proj.category}</span>
                    <ul aria-label={proj.title + ' disciplines'}>
                      {proj.disciplines.map(item => <li key={item}>{item}</li>)}
                    </ul>
                    {proj.summary && <p>{proj.summary}</p>}
                  </div>
                  {image && <img className="work-image" src={image} loading="lazy" decoding="async" alt=""
                    {...imageDimensionsFor(image)} onError={e => e.currentTarget.hidden = true} />}
                </article>
              );
              const hoverHandlers = {
                onMouseEnter: () => {
                  window.dispatchEvent(new CustomEvent('project-hover', { detail: { isHovering: true } }));
                },
                onMouseLeave: () => {
                  setHoveredProject(null);
                  window.dispatchEvent(new CustomEvent('project-hover', { detail: { isHovering: false } }));
                },
              };

              return proj.link ? (
                <Link key={proj.id} data-project-preview-index={i} aria-label={proj.title + " · " + proj.category} to={proj.link} {...hoverHandlers} className="block rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                  {row}
                </Link>
              ) : (
                <div key={proj.id} data-project-preview-index={i} {...hoverHandlers} role="group" aria-label={`${proj.title}, ${proj.category}`}>
                  {row}
                </div>
              );
            })}
         </div>
      </section>

      {/* Competitions & Archive */}
      <section className="challenges pb-40 px-6 md:px-16 container mx-auto max-w-[1600px] relative z-20">
         <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-12 bg-[#0A0A0A] p-10 md:p-16 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors group">
            <div className="flex flex-col gap-6">
               <h2 className="text-xs font-mono text-white/65 tracking-widest uppercase flex items-center gap-4 mb-4">
                 <span className="w-8 h-[1px] bg-white/40" />
                 Design Challenges [01]
               </h2>
               <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white/90 group-hover:text-white transition-colors">Competition Works</h3>
               <p className="text-white/65 font-mono text-sm max-w-lg leading-relaxed">A rapid concept and design challenge exploration.</p>
            </div>
            <Link to="/project/competition" className="w-full md:w-auto px-8 py-4 border border-white/20 text-white text-center rounded-full font-mono text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all flex justify-center items-center gap-4 group/btn shrink-0">
              Explore Project <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
            </Link>
         </div>
      </section>

      {/* Biography */}
      <section id="about" className="py-40 px-6 md:px-16 container mx-auto max-w-[1600px] relative z-20">
         <div className="mb-20">
            <h2 className="text-xs font-mono text-white/65 tracking-widest uppercase flex items-center gap-4">
              <span className="w-8 h-[1px] bg-white/40" />
              Synopsis [Bio]
            </h2>
         </div>

         <div className="bio">
           <div>
             <p>A 3rd-year B.Des student at GLS Institute of Design. I use human-centred thinking to connect physical products, digital interfaces and experimental prototypes—making complex ideas intuitive and tangible.</p>
             <span><MapPin size={16} /> Ahmedabad, IN</span>
           </div>
           <div>
             <h3>Focus Off-Screen</h3>
             <Link to="/football">Football <ArrowUpRight />
               <img src="https://i.postimg.cc/d0GjrT05/foot2.jpg" loading="lazy" alt="" onError={e => e.currentTarget.hidden = true} />
             </Link>
             <Link to="/guitar">Guitar <ArrowUpRight />
               <img src="/images/guitar/gallery/20250320_131944.jpg.webp" loading="lazy" alt="" />
             </Link>
           </div>
         </div>
      </section>

      <div className="tools">
        <motion.div animate={prefersReducedMotion ? undefined : { x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 38 }}>
          {[0, 1].map(copy => <div key={copy} aria-hidden={copy === 1}>
            {TOOLS.map(tool => <span key={tool}>{tool}</span>)}
          </div>)}
        </motion.div>
      </div>

      {/* Footer CTA */}
      <footer id="contact" className="py-40 flex flex-col items-center justify-center text-center px-8 relative z-20 border-t border-white/5 bg-[#050505]">
          <h2 className="text-[13vw] md:text-7xl lg:text-[10rem] font-bold uppercase tracking-tighter text-white mb-12 leading-[1.1]">
            LET'S <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.7)' }}>CREATE</span>
          </h2>
          <a href="mailto:designby.pratham@gmail.com" className="px-10 py-5 bg-white text-black text-xs font-mono uppercase tracking-widest font-bold rounded-full hover:scale-105  transition-all duration-500">
             designby.pratham@gmail.com
          </a>

          <div className="mt-40 w-full container max-w-[1600px] flex flex-col md:flex-row justify-between items-center text-white/30 text-[10px] font-mono tracking-widest uppercase gap-8">
             <span>© {new Date().getFullYear()} Pratham Chopra</span>
             <div className="flex gap-8">
               <a href="https://www.instagram.com/prrathaamm/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
               <a href="https://www.behance.net/prathamchopra1" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Behance</a>
             </div>
          </div>
      </footer>
      </main>
    </div>
    </PageTransition>
  );
}
