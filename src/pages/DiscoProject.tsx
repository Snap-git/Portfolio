import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, Instagram, Linkedin, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import CustomCursor from "../components/CustomCursor";
import PageTransition from "../components/PageTransition";
import NextProjectReveal from "../components/NextProjectReveal";

const IMAGES = {
  HERO: "/images/g400/renders/render_1.webp",
  THEME_BOARD: "/images/g400/moodboard.webp",
  PHYSICAL_1: "/images/g400/sketch_1.png",
  PHYSICAL_2: "/images/g400/sketch_2.png",
  PHYSICAL_3: "/images/g400/sketch_3.png",
  PHYSICAL_4: "/images/g400/sketch_4.png",
  DIGITAL_1: "/images/g400/display_to_control_ratio.png",
  DIGITAL_2: "/images/g400/display_integration.png",
  DIGITAL_3: "/images/g400/form_variation.png",
  DIGITAL_4: "/images/g400/control_variation.png",
  CURRENT_UI: "/images/g400/current.png",
  RESEARCH_1: "/images/g400/info_arc.png",
  FINAL_1: "/images/g400/analysis/final_1.webp",
  FINAL_2: "/images/g400/analysis/final_2.webp",
  UI_1: "/images/g400/ui1.png",
  UI_2: "/images/g400/ui2.png",
  UI_3: "/images/g400/ui3.png",
  UI_4: "/images/g400/ui4.png",
  UI_5: "/images/g400/ui5.png",
  UI_6: "/images/g400/ui6.png",
  RENDER_1: "/images/g400/renders/render_1.webp",
  RENDER_2: "/images/g400/renders/render_2.webp",
  RENDER_3: "/images/g400/renders/render_3.webp",
};

const fadeInUp: any = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const Hotspot = ({ x, y, title, desc, delay = 0, alignX }: any) => {
  const xClass = alignX === 'right' ? 'left-3 md:left-4' : (alignX === 'left' ? 'right-3 md:right-4' : (x > 50 ? 'right-3 md:right-4' : 'left-3 md:left-4'));
  const yClass = y > 50 ? 'bottom-3 md:bottom-4' : 'top-3 md:top-4';

  return (
    <motion.div 
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      transition={{ delay, duration: 0.5, type: "spring" }}
      viewport={{ once: true }}
      className="absolute group z-20 flex flex-col items-center" 
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <div className="relative flex items-center justify-center cursor-crosshair -translate-x-1/2 -translate-y-1/2">
        <div className="absolute w-6 h-6 md:w-8 md:h-8 bg-[#D49A1D]/50 rounded-full animate-ping" />
        <div className="relative w-2 h-2 md:w-3 md:h-3 bg-[#D49A1D] rounded-full border border-[#1A1A1A]" />
      </div>
      <div className={`absolute w-28 md:w-36 bg-[#1A1A1A]/95 backdrop-blur-none p-2 rounded border border-[#D49A1D]/30 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none shadow-xl z-30 ${xClass} ${yClass}`}>
        <h5 className="text-[#D49A1D] font-mono text-[8px] md:text-[9px] uppercase font-bold tracking-wider mb-0.5">{title}</h5>
        <p className="text-[#888888] font-sans text-[9px] md:text-[10px] leading-tight hidden md:block">{desc}</p>
      </div>
    </motion.div>
  );
};

const HOTSPOT_DATA = [
  { id: 1, x: 55, y: 35, title: "Cluttered Display", desc: "Information overload with poor hierarchy.", delay: 0.2, alignX: 'right' },
  { id: 2, x: 40, y: 35, title: "Too Many Indicators", desc: "Excessive visual noise hindering quick reads.", delay: 0.4, alignX: 'left' },
  { id: 3, x: 50, y: 50, title: "Buttons Spacing", desc: "Ergonomically cramped, prone to misclicks.", delay: 0.6 },
  { id: 4, x: 50, y: 20, title: "High Cognitive Load", desc: "Unintuitive controls requiring steep learning curve.", delay: 0.8 }
];

export default function DiscoProject() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <PageTransition>
    <div className="bg-[#030303] overflow-x-hidden relative">
    <div
      ref={containerRef}
      className="bg-[#1A1A1A] min-h-screen text-[#EAEAEA] font-sans selection:bg-[#D49A1D] selection:text-black relative z-10"
    >
      <CustomCursor color="#D49A1D" />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#D49A1D] origin-left z-50 mix-blend-screen shadow-[0_0_10px_#D49A1D]"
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
              to="/#projects"
              className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 group relative overflow-hidden"
            >
               <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
               <ArrowLeft className="w-5 h-5 text-white group-hover:text-black relative z-10 transition-colors duration-500" />
            </Link>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 px-6 py-3 rounded-full flex items-center h-12">
               <span className="font-serif text-sm tracking-[0.3em] font-bold text-white uppercase">
                 G-400
               </span>
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 h-12 pointer-events-auto">
            {["Brief", "Understanding", "Ideations", "Interface", "Renders"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="px-4 py-2 rounded-full text-[10px] uppercase tracking-[0.2em] font-mono text-white/50 hover:text-black hover:bg-white transition-all duration-500"
              >
                {item}
              </motion.a>
            ))}
          </div>

          <div className="pointer-events-auto flex items-center h-12">
             <motion.button
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               className="flex items-center justify-center px-8 h-full rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] uppercase tracking-widest font-mono text-white hover:bg-[#D49A1D] hover:border-[#D49A1D] hover:text-black transition-all duration-500"
               onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
             >
               Contact
             </motion.button>
          </div>
        </div>
      </nav>

      <main className="px-6 md:px-16 container mx-auto max-w-[1600px] pt-40 pb-40 relative">
        
        {/* Integrated Hero Section */}
        <section id="hero" className="min-h-screen relative flex items-start pt-40 md:pt-48 pb-20 -mx-6 md:-mx-16 px-6 md:px-16 overflow-hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0 bg-[#1A1A1A]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#1A1A1A] via-transparent to-transparent z-10 opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A] via-transparent to-transparent z-10 opacity-70" />
            
            <motion.div 
               className="w-full h-full p-4 md:p-12 lg:p-24 flex justify-end"
               initial={{ scale: 1.05 }}
               animate={{ scale: 1 }}
               transition={{ duration: 2, ease: "easeOut" }}
            >
               <img
                 src={IMAGES.HERO}
                 className="w-full h-full object-contain object-center md:object-right opacity-90 pb-10 transform translate-x-10 lg:translate-x-20"
                 alt="G-400 Hero UI"
               />
            </motion.div>
          </motion.div>

          <div className="relative z-20 w-full max-w-[1600px] mx-auto pointer-events-none">
            <motion.div
              initial="hidden"
              animate="show"
              variants={staggerContainer}
              className="w-full grid md:grid-cols-12 gap-10"
            >
               <div className="md:col-span-8 lg:col-span-6 flex flex-col justify-start">
                  <motion.div variants={fadeInUp} className="mb-6 flex items-center gap-4">
                    <div className="w-12 h-1 bg-[#D49A1D]"></div>
                    <span className="text-[#D49A1D] text-[10px] font-mono tracking-[0.3em] uppercase font-bold text-shadow-sm">
                      Hardware / Interface
                    </span>
                  </motion.div>
                  
                  <motion.h1
                    variants={fadeInUp}
                    className="text-[25vw] md:text-[10rem] lg:text-[12rem] font-sans font-black tracking-tighter leading-[0.85] text-[#F5F5F5] uppercase drop-shadow-2xl mb-8 whitespace-nowrap"
                  >
                    G<span className="text-[#D49A1D]">-</span>400
                  </motion.h1>

                  <motion.div variants={fadeInUp} className="mb-10 relative z-20">
                     <span className="px-5 py-2.5 rounded-full border border-[#D49A1D]/30 bg-[#D49A1D]/10 text-[#D49A1D] text-sm font-mono backdrop-blur-sm tracking-wide shadow-lg">
                        Duo, 4 weeks, 2025
                     </span>
                  </motion.div>

                  <motion.div variants={fadeInUp} className="text-base md:text-lg text-[#F5F5F5] font-mono leading-relaxed uppercase tracking-tight drop-shadow-lg max-w-lg p-6 border-l-2 border-[#D49A1D]">
                    Garrett Ace 400 <span className="text-[#D49A1D]">Re-engineered</span>. Redefining the form language and interface of a classic utility tool.
                  </motion.div>
               </div>
            </motion.div>
          </div>
          
          <div className="absolute bottom-10 right-6 md:right-16 z-20 px-4 py-2 bg-[#D49A1D] text-[#1A1A1A] text-[10px] font-mono tracking-widest font-bold uppercase">
            Fig. 01 / Hero
          </div>
        </section>

        {/* Brief */}
        <section id="brief" className="pt-40 relative z-10">
           <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-16"
          >
             <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
               <span className="text-[#D49A1D] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 01 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 context.
               </h2>
             </motion.div>

            <div className="grid grid-cols-1 mt-16 max-w-3xl">
              <motion.div variants={fadeInUp} className="space-y-6">
                <h3 className="text-xl font-mono text-[#D49A1D] font-bold uppercase tracking-widest">Why the Garrett Ace 400?</h3>
                <p className="text-[#888888] font-sans text-lg md:text-xl leading-relaxed mix-blend-lighten">
                  An iconic, robust tool hindered by an outdated 90s aesthetic—membrane buttons, cluttered displays, and bulky housing that obscure its sophisticated tech.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Understanding */}
        <section id="understanding" className="pt-40 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-16"
          >
             <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
               <span className="text-[#D49A1D] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 02 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 analysis.
               </h2>
             </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-16 max-w-6xl">
              <motion.div variants={fadeInUp} className="space-y-6">
                <h3 className="text-xl font-mono text-[#D49A1D] font-bold uppercase tracking-widest">The Problem</h3>
                <p className="text-[#888888] font-sans text-lg leading-relaxed mix-blend-lighten">
                  During our research and user surveys, we found that the controls, look, and feel of the product are old-fashioned, cluttered, and overwhelming to new users.
                </p>
              </motion.div>
              <motion.div variants={fadeInUp} className="space-y-6">
                <h3 className="text-xl font-mono text-[#D49A1D] font-bold uppercase tracking-widest">The Objective</h3>
                <p className="text-[#888888] font-sans text-lg leading-relaxed mix-blend-lighten">
                  To redesign the control panel of the Garrett Ace 400 into a more user-friendly, minimal yet aesthetic form, preserving its robust utility while elevating functional clarity for modern operators.
                </p>
              </motion.div>
            </div>

            {/* Interactive Current UI Analysis */}
            <motion.div variants={fadeInUp} className="w-full relative rounded-2xl overflow-hidden border border-white/5 bg-[#1A1A1A] group">
              <div className="absolute top-6 left-6 z-10 px-3 py-1 bg-[#1A1A1A]/80 backdrop-blur-md text-[#D49A1D] text-[10px] font-mono tracking-widest font-bold border border-[#D49A1D]/20 shadow-lg uppercase">Current UI Analysis</div>
              <div className="w-full max-w-4xl mx-auto aspect-[4/3] flex items-center justify-center relative">
                <img loading="lazy" decoding="async" src={IMAGES.CURRENT_UI} alt="Current UI" className="max-w-[280px] md:max-w-[450px] w-full h-auto object-contain opacity-70 group-hover:opacity-100 transition-all duration-700 relative z-0" />
                {HOTSPOT_DATA.map((hp) => (
                  <Hotspot key={hp.id} x={hp.x} y={hp.y} title={hp.title} desc={hp.desc} delay={hp.delay} alignX={hp.alignX} />
                ))}
              </div>
            </motion.div>



            <motion.div variants={fadeInUp} className="w-full bg-[#2b2b2b]/50 backdrop-blur-sm rounded-2xl overflow-hidden relative border border-white/5 p-8 md:p-12 flex flex-col items-center justify-center min-h-[400px]">
               <div className="absolute top-6 left-6 z-10 px-3 py-1 bg-[#1A1A1A]/80 backdrop-blur-md text-[#D49A1D] text-[10px] font-mono tracking-widest font-bold border border-[#D49A1D]/20 shadow-lg uppercase">Information Architecture</div>
               <img loading="lazy" decoding="async" src={IMAGES.RESEARCH_1} alt="Information Architecture" className="w-full h-full object-contain mix-blend-luminosity opacity-80 hover:mix-blend-normal hover:opacity-100 transition-all duration-700" />
            </motion.div>

          </motion.div>
        </section>

        {/* Ideations */}
        <section id="ideations" className="pt-40 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-24"
          >
             <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
               <span className="text-[#D49A1D] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 03 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 ideation.
               </h2>
             </motion.div>

             {/* Theme Board */}
             <motion.div variants={fadeInUp} className="space-y-6">
                <h3 className="text-xl font-mono text-[#D49A1D] font-bold uppercase tracking-widest">Theme Board</h3>
                <div className="w-full bg-[#2b2b2b] rounded-2xl overflow-hidden relative group p-2 md:p-6 border border-white/5">
                  <img loading="lazy" decoding="async" src={IMAGES.THEME_BOARD} alt="Theme Board" className="w-full h-auto object-cover mix-blend-luminosity opacity-80 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700 rounded-xl" />
                </div>
                <p className="text-[#888888] font-sans text-sm max-w-2xl leading-relaxed">
                  Visual direction inspired by industrial audio equipment. The mood is strict, heavy, and highly legible.
                </p>
             </motion.div>

             {/* Physical / Form Ideations */}
             <motion.div variants={fadeInUp} className="space-y-6">
                <h3 className="text-xl font-mono text-[#D49A1D] font-bold uppercase tracking-widest">Hand Sketches</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div className="bg-[#2b2b2b]/50 backdrop-blur-sm aspect-[4/3] relative group rounded-2xl overflow-hidden cursor-crosshair border border-white/5 flex items-center justify-center p-8">
                     <img loading="lazy" decoding="async" src={IMAGES.PHYSICAL_1} alt="Hand Sketch 1" className="w-full h-full object-contain mix-blend-luminosity opacity-80 group-hover:scale-105 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700" />
                  </div>
                  <div className="bg-[#2b2b2b]/50 backdrop-blur-sm aspect-[4/3] relative group rounded-2xl overflow-hidden cursor-crosshair border border-white/5 flex items-center justify-center p-8">
                     <img loading="lazy" decoding="async" src={IMAGES.PHYSICAL_2} alt="Hand Sketch 2" className="w-full h-full object-contain mix-blend-luminosity opacity-80 group-hover:scale-105 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700" />
                  </div>
                  <div className="bg-[#2b2b2b]/50 backdrop-blur-sm aspect-[4/3] relative group rounded-2xl overflow-hidden cursor-crosshair border border-white/5 flex items-center justify-center p-8">
                     <img loading="lazy" decoding="async" src={IMAGES.PHYSICAL_3} alt="Hand Sketch 3" className="w-full h-full object-contain mix-blend-luminosity opacity-80 group-hover:scale-105 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700" />
                  </div>
                  <div className="bg-[#2b2b2b]/50 backdrop-blur-sm aspect-[4/3] relative group rounded-2xl overflow-hidden cursor-crosshair border border-white/5 flex items-center justify-center p-8">
                     <img loading="lazy" decoding="async" src={IMAGES.PHYSICAL_4} alt="Hand Sketch 4" className="w-full h-full object-contain mix-blend-luminosity opacity-80 group-hover:scale-105 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700" />
                  </div>
                </div>
                <p className="text-[#888888] font-sans text-sm max-w-2xl leading-relaxed mt-4">
                  Prioritizing ergonomic control access without obstructing the display.
                </p>
             </motion.div>

             {/* Digital Ideations */}
             <motion.div variants={fadeInUp} className="space-y-6 pt-10">
                <h3 className="text-xl font-mono text-[#D49A1D] font-bold uppercase tracking-widest">Interface Iterations</h3>
                <div className="grid grid-cols-1 gap-6 md:gap-8">
                  <div className="bg-[#2b2b2b]/50 backdrop-blur-sm aspect-video md:aspect-auto md:h-[600px] relative group rounded-2xl overflow-hidden cursor-crosshair border border-white/5 flex items-center justify-center p-8">
                     <div className="absolute top-6 left-6 z-10 px-3 py-1 bg-[#1A1A1A]/80 backdrop-blur-md text-[#D49A1D] text-[10px] font-mono tracking-widest font-bold border border-[#D49A1D]/20 shadow-lg uppercase">Form Variations</div>
                     <img loading="lazy" decoding="async" src={IMAGES.DIGITAL_3} alt="Digital Ideation 3" className="w-full h-full object-contain mix-blend-luminosity opacity-80 group-hover:scale-105 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700" />
                  </div>
                  <div className="bg-[#2b2b2b]/50 backdrop-blur-sm aspect-video md:aspect-auto md:h-[600px] relative group rounded-2xl overflow-hidden cursor-crosshair border border-white/5 flex items-center justify-center p-8">
                     <div className="absolute top-6 left-6 z-10 px-3 py-1 bg-[#1A1A1A]/80 backdrop-blur-md text-[#D49A1D] text-[10px] font-mono tracking-widest font-bold border border-[#D49A1D]/20 shadow-lg uppercase">Display Integration</div>
                     <img loading="lazy" decoding="async" src={IMAGES.DIGITAL_2} alt="Digital Ideation 2" className="w-full h-full object-contain mix-blend-luminosity opacity-80 group-hover:scale-105 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700" />
                  </div>
                  <div className="bg-[#2b2b2b]/50 backdrop-blur-sm aspect-video md:aspect-auto md:h-[600px] relative group rounded-2xl overflow-hidden cursor-crosshair border border-white/5 flex items-center justify-center p-8">
                    <div className="absolute top-6 left-6 z-10 px-3 py-1 bg-[#1A1A1A]/80 backdrop-blur-md text-[#D49A1D] text-[10px] font-mono tracking-widest font-bold border border-[#D49A1D]/20 shadow-lg uppercase">Display to control ratio</div>
                    <img loading="lazy" decoding="async" src={IMAGES.DIGITAL_1} alt="Digital Ideation 1" className="w-full h-full object-contain mix-blend-luminosity opacity-80 group-hover:scale-105 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700" />
                  </div>
                  <div className="bg-[#2b2b2b]/50 backdrop-blur-sm aspect-video md:aspect-auto md:h-[600px] relative group rounded-2xl overflow-hidden cursor-crosshair border border-white/5 flex items-center justify-center p-8">
                    <div className="absolute top-6 left-6 z-10 px-3 py-1 bg-[#1A1A1A]/80 backdrop-blur-md text-[#D49A1D] text-[10px] font-mono tracking-widest font-bold border border-[#D49A1D]/20 shadow-lg uppercase">Control Variations</div>
                    <img loading="lazy" decoding="async" src={IMAGES.DIGITAL_4} alt="Digital Ideation 4" className="w-full h-full object-contain mix-blend-luminosity opacity-80 group-hover:scale-105 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-700" />
                  </div>
                </div>
                <p className="text-[#888888] font-sans text-sm max-w-2xl leading-relaxed mt-4">
                  Mapping the new visual hierarchy. Target ID, depth, and sensitivity tested for maximum readability across extreme contrast scenarios.
                </p>
             </motion.div>

          </motion.div>
        </section>

        {/* Final Interface */}
        <section id="interface" className="pt-40 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-16"
          >
             <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
               <span className="text-[#D49A1D] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 04 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 interface.
               </h2>
             </motion.div>

             <motion.div variants={fadeInUp} className="grid grid-cols-1 gap-8 md:gap-16 pt-8">
               <div className="bg-[#1A1A1A] p-4 md:p-8 rounded-2xl border border-white/5 space-y-8 md:space-y-16">
                 {/* Top Row / Main Interfaces */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                   <div className="relative group overflow-hidden bg-black/50 aspect-square flex justify-center items-center rounded-xl p-4">
                     <img loading="lazy" decoding="async" src={IMAGES.UI_1} alt="Final UI screen 1" className="w-full h-full object-contain drop-shadow-2xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                   </div>
                   <div className="relative group overflow-hidden bg-black/50 aspect-square flex justify-center items-center rounded-xl p-4">
                     <img loading="lazy" decoding="async" src={IMAGES.UI_2} alt="Final UI screen 2" className="w-full h-full object-contain drop-shadow-2xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                   </div>
                   <div className="relative group overflow-hidden bg-black/50 aspect-square flex justify-center items-center rounded-xl p-4">
                     <img loading="lazy" decoding="async" src={IMAGES.UI_3} alt="Final UI screen 3" className="w-full h-full object-contain drop-shadow-2xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                   </div>
                 </div>
                 
                 {/* Bottom Row / Details */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                   <div className="relative group overflow-hidden bg-black/50 aspect-square flex justify-center items-center rounded-xl p-4">
                     <img loading="lazy" decoding="async" src={IMAGES.UI_4} alt="Final UI screen 4" className="w-full h-full object-contain drop-shadow-2xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                   </div>
                   <div className="relative group overflow-hidden bg-black/50 aspect-square flex justify-center items-center rounded-xl p-4">
                     <img loading="lazy" decoding="async" src={IMAGES.UI_5} alt="Final UI screen 5" className="w-full h-full object-contain drop-shadow-2xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                   </div>
                   <div className="relative group overflow-hidden bg-black/50 aspect-square flex justify-center items-center rounded-xl p-4">
                     <img loading="lazy" decoding="async" src={IMAGES.UI_6} alt="Final UI screen 6" className="w-full h-full object-contain drop-shadow-2xl opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                   </div>
                 </div>
                 <div className="text-center pt-8 border-t border-white/5">
                   <p className="text-[#888888] font-sans text-sm max-w-2xl mx-auto leading-relaxed">
                     The final unified control interface. Each screen displays a precise function, maintaining a high-contrast ratio and leveraging large typography designed for quick acquisition.
                   </p>
                 </div>
               </div>
             </motion.div>
          </motion.div>
        </section>

        {/* Final Renders */}
        <section id="renders" className="pt-40 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-16"
          >
             <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
               <span className="text-[#D49A1D] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 05 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 outcome.
               </h2>
             </motion.div>

             <motion.div variants={fadeInUp} className="grid grid-cols-1 gap-8 pt-8">
                <div className="w-full relative rounded-2xl overflow-hidden border border-white/5 group bg-[#2b2b2b] aspect-video">
                  <img loading="lazy" decoding="async" src={IMAGES.RENDER_1} alt="Render 1" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700" />
                </div>
                <div className="w-full relative rounded-2xl overflow-hidden border border-white/5 group bg-[#2b2b2b] aspect-video">
                  <img loading="lazy" decoding="async" src={IMAGES.RENDER_2} alt="Render 2" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700" />
                </div>
                <div className="w-full relative rounded-2xl overflow-hidden border border-white/5 group bg-[#2b2b2b] aspect-video">
                  <img loading="lazy" decoding="async" src={IMAGES.RENDER_3} alt="Render 3" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700" />
                </div>
             </motion.div>
          </motion.div>
        </section>

      </main>

      {/* Learnings */}
      <section className="pt-20 pb-40 px-6 container mx-auto max-w-5xl relative z-10 block">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-[#111111]/80 backdrop-blur-md border border-white/5 p-10 md:p-16 rounded-[3rem]"
         >
            <h3 className="text-3xl font-sans text-white mb-6 uppercase tracking-wider font-bold">Takeaways</h3>
            <p className="text-[#888888] text-lg leading-relaxed font-sans">
               I got to learn a product which was completely new to me and also got to explore how and where it is used and also got my hands on figma and UI animations, overall a very interesting and fun project
            </p>
         </motion.div>
      </section>

      {/* Global Footer / CTA */}
      <section id="contact" className="mt-0 py-40 bg-[#111111] flex flex-col items-center justify-center text-center px-8 relative border-t border-[#D49A1D]/20">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="space-y-16 z-10"
         >
           <a href="mailto:designby.pratham@gmail.com" className="text-white/50 font-mono tracking-widest text-xs uppercase mb-8 block hover:text-[#D49A1D] transition-colors">
              designby.pratham@gmail.com
           </a>
          <h2 className="text-7xl md:text-[11rem] font-serif font-bold text-white tracking-tighter leading-[0.8] mb-12">
            Crafting <br />{" "}
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "2px #D49A1D" }}
            >
              Tomorrow.
            </span>
          </h2>
        </motion.div>

        <div className="mt-40 w-full max-w-screen-2xl px-8 flex flex-col md:flex-row justify-center items-center gap-12 text-[#888888] z-10 relative pointer-events-auto">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold font-mono">
            © {new Date().getFullYear()} Pratham Chopra
          </span>
          <div className="flex gap-12">
            {[
              { icon: Instagram, label: "IG", href: "https://www.instagram.com/prrathaamm/" },
              { icon: Globe, label: "BE", href: "https://www.behance.net/prathamchopra1" },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href !== "#" ? "_blank" : undefined}
                rel={social.href !== "#" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 hover:text-[#D49A1D] transition-colors group"
              >
                <social.icon className="w-5 h-5 z-10" />
                <span className="text-[10px] font-bold tracking-widest z-10 font-mono">
                  {social.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project */}
      <div className="w-full h-screen">
        <NextProjectReveal 
          id="olfa"
          title="OLFA LABS"
          category="Design For Business"
          image="/images/g400/footer/next_project.webp"
          link="/project/olfa"
          color="#FFF2E1"
        />
      </div>
    </div>
    </div>
    </PageTransition>
  );
}
