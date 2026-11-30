import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, Instagram, Linkedin, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import CustomCursor from "../components/CustomCursor";
import PageTransition from "../components/PageTransition";
import NextProjectReveal from "../components/NextProjectReveal";

const IMAGES = {
  HERO: "/images/competition/hero/hero.webp",
  DRAWING_1: "/images/competition/drawings/drawing_1.webp",
  DRAWING_2: "/images/competition/drawings/drawing_2.webp",
  DRAWING_3: "/images/competition/drawings/drawing_3.webp",
  RENDER_1: "/images/competition/renders/render_1.webp",
  RENDER_2: "/images/competition/renders/render_2.webp",
  RENDER_3: "/images/competition/renders/render_3.webp",
  RENDER_4: "/images/competition/renders/render_4.webp",
  RENDER_5: "/images/competition/renders/render_5.webp",
  RENDER_6: "/images/competition/renders/render_6.webp",
  ENV_1: "/images/competition/environments/env_1.webp",
  ENV_2: "/images/competition/environments/env_2.webp",
  ENV_3: "/images/competition/environments/env_3.webp",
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

export default function CompetitionProject() {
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
      className="bg-[#0D0A14] min-h-screen text-[#EAEAEA] font-sans selection:bg-[#FF9500] selection:text-black relative z-10"
    >
      <CustomCursor color="#FF9500" />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#FF9500] origin-left z-50 mix-blend-screen shadow-[0_0_10px_#FF9500]"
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
                 COMPETITION ARCHIVE
               </span>
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 h-12 pointer-events-auto">
            {["Brief", "Concept", "Drawings", "Renders", "Environments"].map((item, i) => (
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
               className="flex items-center justify-center px-8 h-full rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] uppercase tracking-widest font-mono text-white hover:bg-[#FF9500] hover:border-[#FF9500] hover:text-black transition-all duration-500"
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
            className="absolute inset-0 z-0 bg-[#0D0A14]"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#0D0A14] via-transparent to-transparent z-10 opacity-70" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0D0A14] via-transparent to-transparent z-10 opacity-70" />
          </motion.div>

          <div className="relative z-20 w-full max-w-[1600px] mx-auto pointer-events-none mt-20">
            <motion.div
              initial="hidden"
              animate="show"
              variants={staggerContainer}
              className="w-full grid md:grid-cols-12 gap-10"
            >
               <div className="md:col-span-8 lg:col-span-8 flex flex-col justify-start">
                  <motion.div variants={fadeInUp} className="mb-6 flex items-center gap-4">
                    <div className="w-12 h-1 bg-[#FF9500]"></div>
                    <span className="text-[#FF9500] text-[10px] font-mono tracking-[0.3em] uppercase font-bold text-shadow-sm">
                      Industrial Design
                    </span>
                  </motion.div>
                  
                  <motion.h1
                    variants={fadeInUp}
                    className="text-6xl md:text-[8rem] lg:text-[10rem] font-sans font-black tracking-tighter leading-[0.85] text-[#F5F5F5] uppercase drop-shadow-2xl mb-8"
                  >
                    TIC <br/><span className="text-[#FF9500]">TAC TOE.</span>
                  </motion.h1>

                  <motion.div variants={fadeInUp} className="text-base md:text-lg text-[#F5F5F5] font-mono leading-relaxed uppercase tracking-tight drop-shadow-lg max-w-lg p-6 border-l-2 border-[#FF9500]">
                    A conceptual redesign of a classic game into an urban, brutalist public utility installation.
                  </motion.div>
               </div>
            </motion.div>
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
               <span className="text-[#FF9500] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 01 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 context.
               </h2>
             </motion.div>

            <div className="grid grid-cols-1 mt-16 max-w-3xl">
              <motion.div variants={fadeInUp} className="space-y-6">
                <h3 className="text-xl font-mono text-[#FF9500] font-bold uppercase tracking-widest">Public Utility Design</h3>
                <p className="text-[#888888] font-sans text-lg md:text-xl leading-relaxed mix-blend-lighten">
                  The brief was to take something very simple thing around you and redesign it it a way that completely changes its usecase.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Concept / Process */}
        <section id="concept" className="pt-40 relative z-10">
           <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-16"
          >
             <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
               <span className="text-[#FF9500] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 02 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 approach.
               </h2>
             </motion.div>

            <div className="grid grid-cols-1 mt-16 max-w-6xl">
              <motion.div variants={fadeInUp} className="space-y-6">
                <h3 className="text-xl font-mono text-[#FF9500] font-bold uppercase tracking-widest">The Approach</h3>
                <p className="text-[#888888] font-sans text-lg leading-relaxed mix-blend-lighten">
                  We took the good old tic tac toe game as the base and thought of making an interactive installation using ropes and 2 different shaped knots as "X" and "O" that targets all kinds of age groups at all kinds of places.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Drawings */}
        <section id="drawings" className="pt-40 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-16"
          >
             <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
               <span className="text-[#FF9500] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 03 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 drafting.
               </h2>
             </motion.div>

             <motion.div variants={fadeInUp} className="w-full mt-20 grid grid-cols-1 border-t border-[#FF9500]/10 border-l border-r gap-0 border-b">
               {[IMAGES.DRAWING_1, IMAGES.DRAWING_2, IMAGES.DRAWING_3].map((img, idx) => (
                 <div key={idx} className="relative overflow-hidden group border-b border-[#FF9500]/10 last:border-0 w-full min-h-[30vh]">
                   <img loading="lazy" decoding="async" src={img} alt={`Drawing ${idx+1}`} className="w-full h-auto object-cover opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700" />
                 </div>
               ))}
             </motion.div>
          </motion.div>
        </section>

        {/* Renders */}
        <section id="renders" className="pt-40 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-16"
          >
             <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
               <span className="text-[#FF9500] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 04 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 outcome.
               </h2>
             </motion.div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-16">
               {[IMAGES.RENDER_1, IMAGES.RENDER_2, IMAGES.RENDER_3, IMAGES.RENDER_4, IMAGES.RENDER_5, IMAGES.RENDER_6].map((img, idx) => (
                 <motion.div key={idx} variants={fadeInUp} className="w-full bg-[#1A1A1A] relative overflow-hidden group aspect-[4/3] rounded-sm">
                   <div className="absolute inset-0 bg-[#FF9500] opacity-0 group-hover:opacity-10 transition-opacity z-10 pointer-events-none" />
                   <img loading="lazy" decoding="async" src={img} alt={`Render ${idx+1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 </motion.div>
               ))}
             </div>
          </motion.div>
        </section>

        {/* Environment */}
        <section id="environments" className="pt-40 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-16"
          >
             <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
               <span className="text-[#FF9500] font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                 [ Phase 05 ]
               </span>
               <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                 habitat.
               </h2>
             </motion.div>

             <div className="grid grid-cols-1 gap-8 mt-16">
               {[
                 {img: IMAGES.ENV_1, label: "Bus Stop Context"},
                 {img: IMAGES.ENV_2, label: "Airport Context"},
                 {img: IMAGES.ENV_3, label: "Park Context"},
               ].map((item, idx) => (
                 <motion.div key={idx} variants={fadeInUp} className="w-full bg-[#1A1A1A] relative overflow-hidden group rounded-sm min-h-[50vh] md:min-h-[70vh]">
                   <div className="absolute top-6 left-6 z-10 px-3 py-1 bg-[#0D0A14]/80 backdrop-blur-md text-[#FF9500] text-[10px] font-mono tracking-widest font-bold border border-[#FF9500]/20 shadow-lg uppercase">{item.label}</div>
                   <img loading="lazy" decoding="async" src={item.img} alt={`Environment ${idx+1}`} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]" />
                 </motion.div>
               ))}
             </div>
          </motion.div>
        </section>

      </main>

      {/* Global Footer / CTA */}
      <section id="contact" className="mt-0 py-20 bg-[#0A0A0A] flex flex-col items-center justify-center text-center px-8 relative border-t border-[#FF9500]/20">
        <a href="mailto:designby.pratham@gmail.com" className="text-white/50 font-mono tracking-widest text-xs uppercase mb-12 block hover:text-[#FF9500] transition-colors z-10">
           designby.pratham@gmail.com
        </a>
        <div className="w-full max-w-screen-2xl px-8 flex flex-col md:flex-row justify-center items-center gap-12 text-[#888888] z-10 relative pointer-events-auto">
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
                className="flex items-center gap-3 hover:text-[#FF9500] transition-colors group"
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
      <div className="w-full h-[50vh] border-t border-[#FF9500]/20 flex flex-col justify-center items-center gap-8 group cursor-pointer relative overflow-hidden">
        <Link to="/project/olfa" className="absolute inset-0 flex flex-col justify-center items-center z-20">
          <p className="text-[#FF9500] font-mono text-sm tracking-widest uppercase mb-4 group-hover:-translate-y-2 transition-transform duration-500">Next Project</p>
          <h2 className="text-6xl md:text-8xl font-black uppercase text-white group-hover:scale-105 transition-transform duration-700">OLFA LABS</h2>
        </Link>
        <div className="absolute inset-0 bg-black z-0"></div>
        <img loading="lazy" decoding="async" src="https://i.postimg.cc/4xykDQYM/IMG-20260405-WA0026-jpg.jpg" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-700 scale-105 group-hover:scale-100 mix-blend-luminosity" alt="Olfa Labs bg" />
      </div>
    </div>
    </div>
    </PageTransition>
  );
}
