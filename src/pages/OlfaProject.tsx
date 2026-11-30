import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowLeft, Instagram, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import CustomCursor from "../components/CustomCursor";
import PageTransition from "../components/PageTransition";
import NextProjectReveal from "../components/NextProjectReveal";

const IMAGES = [
  "/images/olfa/deck/pitch deck-01.png",
  "/images/olfa/deck/pitch deck-02.png",
  "/images/olfa/deck/pitch deck-03.png",
  "/images/olfa/deck/pitch deck-04.png",
  "/images/olfa/deck/pitch deck-05.png",
  "/images/olfa/deck/pitch deck-06.png",
  "/images/olfa/deck/pitch deck-07.png",
  "/images/olfa/deck/pitch deck-08.png",
  "/images/olfa/deck/pitch deck-09.png",
  "/images/olfa/deck/pitch deck-10.png",
  "/images/olfa/deck/pitch deck-11.png"
];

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

export default function OlfaProject() {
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
      <div className="min-h-screen bg-[#FFF2E1] text-[#1A1A1A] selection:bg-[#FACC15] selection:text-black font-sans overflow-x-hidden relative">
        <CustomCursor color="#1A1A1A" />

        {/* Dynamic Progress Bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-[#1A1A1A] origin-left z-[100]"
          style={{ scaleX }}
        />

        {/* Modern Nav */}
        <nav className="fixed w-full top-0 z-50 p-6 md:p-8 pointer-events-none">
          <div className="flex justify-between items-start max-w-[1600px] mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 pointer-events-auto"
            >
              <Link 
                to="/" 
                className="bg-black/5 backdrop-blur-md border border-black/10 w-12 h-12 rounded-full flex items-center justify-center hover:bg-black transition-all duration-500 group overflow-hidden relative"
              >
                 <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                 <ArrowLeft className="w-5 h-5 text-black group-hover:text-white relative z-10 transition-colors duration-500" />
              </Link>
              <div className="bg-black/5 backdrop-blur-md border border-black/10 px-6 py-3 rounded-full flex items-center h-12">
                 <span className="font-sans text-sm tracking-[0.3em] font-bold text-black uppercase">
                   OLFA LABS
                 </span>
              </div>
            </motion.div>

            <div className="hidden lg:flex items-center space-x-2 bg-black/5 backdrop-blur-md border border-black/10 rounded-full px-4 h-12 pointer-events-auto">
               {['Overview', 'Pitch Deck'].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                       document.getElementById(item.toLowerCase().replace(' ', '-'))?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-4 py-2 text-[10px] font-mono tracking-widest uppercase text-black/50 hover:text-black transition-colors"
                  >
                     {item}
                  </button>
               ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="pointer-events-auto"
            >
               <button 
                 className="bg-black/5 backdrop-blur-md border border-black/10 px-8 h-12 rounded-full text-xs font-mono tracking-[0.2em] text-black hover:bg-black hover:text-white transition-all duration-500 uppercase"
                 onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
               >
                  Contact
               </button>
            </motion.div>
          </div>
        </nav>

        <main className="px-6 md:px-16 container mx-auto max-w-[1600px] pt-40 pb-40 relative">
          
          {/* Integrated Hero Section */}
          <section id="overview" className="min-h-screen relative flex items-start pt-40 md:pt-48 pb-20 -mx-6 md:-mx-16 px-6 md:px-16 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 z-0 bg-[#FFF2E1]"
            >
               <img loading="lazy" decoding="async" src={IMAGES[0]} alt="Olfa Labs Hero" className="w-full h-full object-cover opacity-20 mix-blend-multiply scale-105 blur-sm" />
              <div className="absolute inset-0 bg-gradient-to-b from-[#FFF2E1] via-[#FFF2E1]/80 to-[#FFF2E1] z-10" />
            </motion.div>

            <div className="relative z-20 w-full max-w-[1600px] mx-auto pointer-events-none mt-20">
              <motion.div
                initial="hidden"
                animate="show"
                variants={staggerContainer}
                className="w-full grid md:grid-cols-12 gap-10"
              >
                 <div className="md:col-span-12 flex flex-col items-start text-left justify-center">
                    <motion.div variants={fadeInUp} className="mb-4 flex items-center gap-4 justify-start">
                      <span className="text-[#1A1A1A] text-[10px] font-mono tracking-[0.4em] uppercase font-bold text-shadow-sm">
                        Design For Business
                      </span>
                      <div className="w-12 h-px bg-[#1A1A1A]"></div>
                    </motion.div>
                    
                    <motion.h1
                      variants={fadeInUp}
                      className="text-[15vw] md:text-[10rem] lg:text-[12rem] font-sans font-black tracking-tighter leading-[0.8] text-transparent uppercase drop-shadow-sm mb-4"
                      style={{ WebkitTextStroke: '2px #1A1A1A' }}
                    >
                      OLFA<br/><span className="text-[#1A1A1A]" style={{ WebkitTextStroke: '0px' }}>LABS.</span>
                    </motion.h1>

                    <motion.div variants={fadeInUp} className="mt-4 relative z-20">
                      <span className="px-5 py-2 rounded-full border border-black/10 bg-[#FFF2E1] text-[#1A1A1A] text-sm font-mono backdrop-blur-sm tracking-wide shadow-lg">
                        Group, 1 week, 2026
                      </span>
                    </motion.div>

                    <motion.p
                      variants={fadeInUp}
                      className="text-lg md:text-xl text-[#1A1A1A]/70 font-light max-w-lg leading-relaxed pt-8 font-serif italic"
                    >
                      Uncovering the core of your business—how it operates, who it serves, and what makes it stand out. How customers find you, and what makes your brand uniquely capable of meeting their needs.
                    </motion.p>
                 </div>
              </motion.div>
            </div>
          </section>

          {/* Pitch Deck Sequential Flow */}
          <section id="pitch-deck" className="pt-0 relative z-10 w-full mt-[-10vh]">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="space-y-12 md:space-y-32 flex flex-col items-center w-full"
            >
               {IMAGES.map((src, index) => (
                 <motion.div 
                   key={index}
                   variants={fadeInUp} 
                   className="w-full max-w-6xl mx-auto overflow-hidden rounded-2xl md:rounded-[2rem] border border-black/5 shadow-2xl bg-white/50"
                 >
                   <img 
                     loading="lazy" 
                     decoding="async" 
                     src={src} 
                     alt={`Olfa Labs Pitch Deck Slide ${index + 1}`} 
                     className="w-full h-auto object-contain hover:scale-[1.02] transition-transform duration-700" 
                   />
                 </motion.div>
               ))}
            </motion.div>
          </section>

        </main>

        {/* Global Footer / CTA */}
        <section id="contact" className="mt-0 py-40 bg-[#FFF2E1] flex flex-col items-center justify-center text-center px-8 relative border-t border-black/5">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="space-y-16 z-10"
           >
             <a href="mailto:designby.pratham@gmail.com" className="text-black/50 font-mono tracking-widest text-xs uppercase mb-8 block hover:text-black transition-colors">
                designby.pratham@gmail.com
             </a>
            <h2 className="text-7xl md:text-[11rem] font-serif font-bold text-[#1A1A1A] tracking-tighter leading-[0.8] mb-12">
              Crafting <br />{" "}
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2px #1A1A1A" }}
              >
                Tomorrow.
              </span>
            </h2>
          </motion.div>

          <div className="mt-40 w-full max-w-screen-2xl px-8 flex flex-col md:flex-row justify-center items-center gap-12 text-black/60 z-10 relative pointer-events-auto">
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
                  className="flex items-center gap-3 hover:text-black transition-colors group"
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

        <section className="py-0 relative z-10 border-t border-black/10 bg-[#0A0A0A]">
           <NextProjectReveal 
             id="siraj"
             title="SIRAJ"
             category="Industrial Design / Lighting"
             image="/images/olfa/footer/next_project.webp"
             link="/project/siraj"
           />
        </section>
      </div>
    </PageTransition>
  );
}
