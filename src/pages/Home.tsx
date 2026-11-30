import { useEffect, useState, Suspense, useRef } from 'react';
import { motion, useSpring } from 'motion/react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Box, ArrowUpRight, DraftingCompass, Activity } from 'lucide-react';
import CustomCursor from '../components/CustomCursor';
import { Avatar3D } from '../components/Avatar3D';

import PageTransition from '../components/PageTransition';

const PROJECTS = [
  {
    id: 'siraj',
    title: 'SIRAJ',
    category: 'Industrial Design / Lighting',
    image: 'https://i.ibb.co/7xKBfGfd/light-onn.png',
    link: '/project/siraj'
  },
  {
    id: 'kuromi',
    title: '8BITDO X KUROMI',
    category: 'Product Communication',
    image: 'https://i.postimg.cc/Xq79CDGJ/edit-15.jpg',
    link: '/project/kuromi'
  },
  {
    id: 'disco',
    title: 'G-400',
    category: 'UI/UX & Hardware Redesign',
    image: 'https://i.ibb.co/k6xY3Xrd/Group-117.png',
    link: '/project/disco'
  },
  {
    id: 'olfa',
    title: 'OLFA LABS',
    category: 'Design For Business',
    image: 'https://i.postimg.cc/4xykDQYM/IMG-20260405-WA0026-jpg.jpg',
    link: '/project/olfa'
  }
];

const TOOLS = [ 'Figma', 'Framer', 'Autocad', 'Rhino8', 'Fusion360', 'Keyshot', 'Google Stitch', 'AI Studio' ];

export default function Home() {
  // Cursor floating image state
  const cursorX = useSpring(0, { damping: 25, stiffness: 120 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 120 });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  // Custom mouse parallax state
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 175); // Center the 350px wide image
      cursorY.set(e.clientY - 250); // Center the 500px tall image
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    
    // Throttle for performance isn't strictly necessary for useSpring, but good practice
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, [cursorX, cursorY]);

  // Calculate subtle hero parallax
  const isBrowser = typeof window !== 'undefined';
  const xTransform = isBrowser ? (mousePos.x - window.innerWidth / 2) * 0.03 : 0;
  const yTransform = isBrowser ? (mousePos.y - window.innerHeight / 2) * 0.03 : 0;

  return (
    <PageTransition>
      <div className="bg-[#030303] min-h-screen text-[#EAEAEA] font-sans selection:bg-white selection:text-black overflow-x-hidden relative">
      <CustomCursor color="white" />
      <Avatar3D />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.05] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 400 400%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')] mix-blend-screen" />

      {/* Floating Hover Image Reveal (Lando Norris Style) */}
      <motion.div
        className="fixed top-0 left-0 w-[350px] h-[450px] pointer-events-none z-[40] overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] hidden md:block"
        style={{ x: cursorX, y: cursorY }}
      >
         {PROJECTS.map((p, i) => (
            <img
              key={p.id}
              src={p.image}
              alt={p.title}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] grayscale contrast-125 blur-sm
                ${hoveredProject === i ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}
              `}
            />
         ))}
      </motion.div>

      {/* Navigation */}
      <nav className="fixed w-full top-0 p-5 md:p-8 flex justify-between items-center z-50 text-white mix-blend-difference">
        <span className="font-bold tracking-[0.3em] text-xs uppercase flex items-center gap-3">
           <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
           P. CHOPRA
        </span>
        <div className="hidden md:flex gap-10 text-xs font-mono tracking-widest uppercase">
          <button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white/50 transition-colors uppercase">About</button>
          <button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white/50 transition-colors uppercase">Work</button>
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white/50 transition-colors uppercase">Contact</button>
        </div>
      </nav>

      {/* Main Hero */}
      <section className="h-screen w-full flex flex-col justify-center px-8 md:px-16 lg:px-24 relative overflow-hidden">
        
        <motion.div
          style={{ x: xTransform, y: yTransform }}
          className="z-20 relative flex flex-col items-start w-full pointer-events-none"
        >
          <div className="w-full relative overflow-visible">
            <h1 className="text-[22vw] md:text-[14vw] leading-[0.8] font-bold tracking-[-0.04em] uppercase text-white mix-blend-difference z-20 relative select-none" style={{ fontFamily: 'Helvetica, Arial, sans-serif' }}>
              PRATHAM
            </h1>
            <h1 
              className="text-[22vw] md:text-[14vw] leading-[0.8] font-bold tracking-[-0.04em] uppercase text-transparent select-none"
              style={{ WebkitTextStroke: '2px rgba(255,255,255,0.7)', fontFamily: 'Helvetica, Arial, sans-serif' }}
            >
              CHOPRA
            </h1>
          </div>

          <div className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between w-full md:w-2/3 lg:w-1/2 gap-8 pointer-events-auto">
            <div className="flex flex-wrap items-center gap-6 text-xs md:text-sm font-mono tracking-widest text-white/50">
               <span className="px-4 py-2 rounded-full border border-white/20 text-white bg-black/50 backdrop-blur-md">21 Y/O</span>
               <span className="hidden md:block w-12 h-[1px] bg-white/20"></span>
               <span className="uppercase text-white/80">Industrial Designer</span>
            </div>
            
            <p className="max-w-xs text-sm text-white/60 leading-relaxed font-mono mix-blend-difference">
              Not just pretty screens ;)
            </p>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/20 z-20 pointer-events-none">
           <span className="text-[10px] font-mono tracking-widest uppercase rotate-90 origin-center mb-6">Scroll</span>
           <div className="w-[1px] h-12 bg-linear-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* About Bento Grid */}
      <section id="about" className="py-40 px-6 md:px-16 container mx-auto max-w-[1600px] relative z-20">
         <div className="mb-20">
            <h2 className="text-xs font-mono text-white/40 tracking-widest uppercase flex items-center gap-4">
              <span className="w-8 h-[1px] bg-white/40" />
              Synopsis [Bio]
            </h2>
         </div>

         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Bio Card */}
            <div className="lg:col-span-8 bg-[#0D0D0D] p-10 md:p-16 rounded-[2rem] flex flex-col justify-between items-start min-h-[450px] border border-white/5 hover:border-white/10 transition-colors group relative overflow-hidden">
               <div className="relative z-10 w-full md:w-3/4">
                 <DraftingCompass className="w-10 h-10 text-white/20 mb-12 group-hover:text-white/80 transition-colors duration-500" />
                 <h3 className="text-3xl md:text-5xl lg:text-5xl font-medium leading-[1.1] tracking-tight text-white/90">
                    A 3rd-year B.Des student at GLS Institute of Design, exploring the friction between physical mass and digital fluidity.
                 </h3>
                 <div className="mt-16 flex flex-wrap gap-4">
                    <span className="px-5 py-3 bg-[#1A1A1A] text-xs font-mono rounded-full border border-white/10 flex items-center gap-3 text-white/70">
                      <MapPin className="w-4 h-4 text-white/40"/> Ahmedabad, IN
                    </span>
                 </div>
               </div>
            </div>

            {/* Hobbies / Offscreen */}
            <div className="lg:col-span-4 bg-[#0D0D0D] p-10 md:p-16 rounded-[2rem] flex flex-col justify-start h-full relative overflow-hidden group border border-white/5 hover:border-white/10 transition-colors">
               <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.1)_0,transparent_70%)] blur-[40px]" />
               
               <Activity className="absolute top-12 right-12 w-8 h-8 text-white/10 group-hover:text-white/30 transition-colors" />
               
               <div className="relative z-10 w-full">
                 <h4 className="text-2xl font-bold text-white mb-6 tracking-tight">Focus Off-Screen</h4>
                 <div className="space-y-4">
                    <Link to="/football" className="bg-[#1A1A1A] border border-white/5 p-4 rounded-xl flex flex-col group/item hover:border-white/20 transition-colors">
                     <div className="flex items-center justify-between w-full mb-4">
                       <span className="font-mono text-sm uppercase text-white/70">Football</span>
                       <ArrowRight className="w-4 h-4 text-white/30 group-hover/item:text-white group-hover/item:-rotate-45 transition-all" />
                     </div>
                     <div className="mt-2 w-full">
                         <div className="overflow-hidden rounded-md border border-white/5 block aspect-video">
                           <img loading="lazy" decoding="async" src="https://i.postimg.cc/d0GjrT05/foot2.jpg" alt="Football" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 object-[center_35%]" />
                        </div>
                     </div>
                   </Link>
                   <Link to="/guitar" className="bg-[#1A1A1A] border border-white/5 p-4 rounded-xl flex flex-col group/item hover:border-white/20 transition-colors">
                     <div className="flex items-center justify-between w-full mb-4">
                       <span className="font-mono text-sm uppercase text-white/70">Guitar</span>
                       <ArrowRight className="w-4 h-4 text-white/30 group-hover/item:text-white group-hover/item:-rotate-45 transition-all" />
                     </div>
                     <div className="mt-2 w-full">
                         <div className="overflow-hidden rounded-md border border-white/5 block aspect-video">
                           <img loading="lazy" decoding="async" src="https://i.postimg.cc/Wbg5vKG4/20250320-131944-jpg.jpg" alt="Guitar" className="w-full h-full object-cover scale-[1.5] hover:scale-[1.6] transition-transform duration-500 object-[center_70%]" />
                        </div>
                     </div>
                   </Link>
                 </div>
               </div>
            </div>
         </div>
      </section>

      {/* Marquee Separator */}
      <div className="relative flex overflow-x-hidden border-y border-white/20 bg-[#121212] py-6 z-20">
         <motion.div
           className="flex whitespace-nowrap gap-12 text-2xl md:text-4xl font-bold uppercase tracking-tight text-white/50 selection:bg-transparent"
           animate={{ x: [0, -2000] }}
           transition={{ repeat: Infinity, ease: 'linear', duration: 30 }}
         >
            {[...TOOLS, ...TOOLS, ...TOOLS, ...TOOLS].map((tool, i) => (
               <span key={i} className="flex items-center gap-12 select-none hover:text-white/80 transition-colors">
                 {tool}
                 <span className="w-2 h-2 bg-white/50 rounded-full" />
               </span>
            ))}
         </motion.div>
      </div>

      {/* Projects Showcase (Interactive Hover) */}
      <section id="projects" className="py-40 px-6 md:px-16 container mx-auto max-w-[1600px] border-t border-white/5 relative z-20">
         <div className="mb-24 flex justify-between items-end">
            <h2 className="text-xs font-mono text-white/40 tracking-widest uppercase flex items-center gap-4">
              <span className="w-8 h-[1px] bg-white/40" />
              Selected Works [04]
            </h2>
            <p className="hidden md:block text-[10px] font-mono text-white/20 uppercase tracking-[0.2em] text-right">Hover to preview <br /> Click to explore</p>
         </div>

         <div className="flex flex-col w-full relative">
            {PROJECTS.map((proj, i) => (
               <Link
                 key={proj.id}
                 to={proj.link}
                 onMouseEnter={() => {
                   setHoveredProject(i);
                   window.dispatchEvent(new CustomEvent('project-hover', { detail: { isHovering: true } }));
                 }}
                 onMouseLeave={() => {
                   setHoveredProject(null);
                   window.dispatchEvent(new CustomEvent('project-hover', { detail: { isHovering: false } }));
                 }}
                 className={`group relative flex flex-col md:flex-row items-baseline justify-between py-12 md:py-20 border-b border-white/10 hover:border-white transition-colors duration-500
                   ${hoveredProject !== null && hoveredProject !== i ? 'opacity-30' : 'opacity-100'}
                 `}
               >
                  <div className="flex items-baseline gap-6 md:gap-12 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-8">
                    <span className="text-sm md:text-xl font-mono text-white/30 font-light">0{i+1}</span>
                    <h3 className="text-5xl md:text-[8rem] font-bold uppercase tracking-[-0.04em] text-white/70 group-hover:text-white transition-colors">
                      {proj.title}
                    </h3>
                  </div>
                  <div className="mt-6 md:mt-0 flex items-center gap-6 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-8">
                    <span className="text-xs md:text-sm font-mono uppercase tracking-[0.2em] text-white/40 group-hover:text-white transition-colors">
                      {proj.category}
                    </span>
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white transition-all duration-500 hidden md:flex">
                       <ArrowUpRight className="w-5 h-5 text-black" />
                    </div>
                  </div>
               </Link>
            ))}
         </div>
      </section>

      {/* Competitions & Archive */}
      <section className="pb-40 px-6 md:px-16 container mx-auto max-w-[1600px] relative z-20">
         <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-12 bg-[#0A0A0A] p-10 md:p-16 rounded-[2rem] border border-white/5 hover:border-white/10 transition-colors group">
            <div className="flex flex-col gap-6">
               <h2 className="text-xs font-mono text-white/40 tracking-widest uppercase flex items-center gap-4 mb-4">
                 <span className="w-8 h-[1px] bg-white/40" />
                 Design Challenges [01]
               </h2>
               <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tight text-white/90 group-hover:text-white transition-colors">Competition Works</h3>
               <p className="text-white/40 font-mono text-sm max-w-lg leading-relaxed">A rapid concept and design challenge exploration.</p>
            </div>
            <Link to="/project/competition" className="w-full md:w-auto px-8 py-4 border border-white/20 text-white text-center rounded-full font-mono text-xs uppercase tracking-widest hover:bg-white hover:text-black transition-all flex justify-center items-center gap-4 group/btn shrink-0">
              Explore Project <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 transition-transform" />
            </Link>
         </div>
      </section>

      {/* Footer CTA */}
      <footer id="contact" className="py-40 flex flex-col items-center justify-center text-center px-8 relative z-20 border-t border-white/5 bg-[#050505]">
          <h2 className="text-[13vw] md:text-7xl lg:text-[10rem] font-bold uppercase tracking-tighter text-white mb-12 leading-[1.1]">
            LET'S <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.7)' }}>CREATE</span>
          </h2>
          <a href="mailto:designby.pratham@gmail.com" className="px-10 py-5 bg-white text-black text-xs font-mono uppercase tracking-widest font-bold rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-500">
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
    </div>
    </PageTransition>
  );
}
