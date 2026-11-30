import { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionTemplate,
  AnimatePresence,
} from "motion/react";
import {
  ArrowRight,
  Download,
  Instagram,
  Linkedin,
  Globe,
  ChevronDown,
  Award,
  Zap,
  Shield,
  Sparkles,
  ArrowLeft,
  Paintbrush,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import CustomCursor from "../components/CustomCursor";
import { SirajAvatar } from "../components/SirajAvatar";
import PageTransition from "../components/PageTransition";
import NextProjectReveal from "../components/NextProjectReveal";

const IMAGES = {
  // Replace these two exact URLs with your final On/Off images
  LIGHT_ON: "/images/siraj/lights_on.webp",
  LIGHT_OFF: "/images/siraj/lights_off_new.webp",
  HERO_LAMP:
    "/images/siraj/hero/hero_lamp.webp",
  MOOD_1:
    "/images/siraj/mood/mood1.webp",
  MOOD_2:
    "/images/siraj/mood/mood2.webp",
  NEW_MOODBOARD: "/images/siraj/moodboard_new.png",
  MOOD_4:
    "/images/siraj/mood/mood4.webp",
  MOOD_5:
    "/images/siraj/mood/mood5.webp",
  SKETCHES:
    "/images/siraj/drafts/sketches.webp",
  IDEATIONS: "/images/siraj/Sketches.png",
  CAD_1:
    "/images/siraj/draft_1.png",
  CAD_TOP:
    "/images/siraj/draft_2.png",
  CAD_BASE:
    "/images/siraj/draft_3.png",
  DRAWING_1: "/images/siraj/draw_1.png",
  DRAWING_2: "/images/siraj/draw_2.png",
  DRAWING_3: "/images/siraj/draw_3.png",
  STAIN_1: "/images/siraj/SS_1.jpeg",
  STAIN_2: "/images/siraj/SS_2.jpeg",
  STAIN_3: "/images/siraj/SS_3.jpeg",
  STAIN_4: "/images/siraj/SS_4.jpeg",
  MOCKUP_1: "/images/siraj/mock_1.jpeg",
  MOCKUP_2: "/images/siraj/mock_2.jpeg",
  MOCKUP_3: "/images/siraj/mock_3.jpeg",
  MOCKUP_4: "/images/siraj/mock_4.jpeg",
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

const fadeInUp: any = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function SirajProject() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  const [scrolled, setScrolled] = useState(false);
  const [isLightOn, setIsLightOn] = useState(false);
  const [lampHoverZone, setLampHoverZone] = useState<
    "dome" | "macrame" | "base" | null
  >(null);
  const [hoveredIdeation, setHoveredIdeation] = useState<number | null>(null);
  const [selectedDrawing, setSelectedDrawing] = useState<string | null>(null);
  const [moodBg, setMoodBg] = useState("#0A0A0A");

  const handleMoodboardLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    try {
      const img = e.currentTarget;
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, 1, 1);
        const pixel = ctx.getImageData(0, 0, 1, 1).data;
        const toHex = (n: number) => n.toString(16).padStart(2, "0");
        const hex = `#${toHex(pixel[0])}${toHex(pixel[1])}${toHex(pixel[2])}`;
        setMoodBg(hex);
      }
    } catch (err) {
      console.warn("Could not extract image color", err);
    }
  };
  const ideationOpinions = [
    "Too thin maybe?",
    "Not proportionate",
    "No base",
    "Needs some GIRTH",
    "Nice form but too thick",
    "Does not follow themeboard!",
    "Whats that base?",
    "No stability",
    "Again no proportions",
    "That looks perfect"
  ];

  // Parallax effects
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <PageTransition>
    <div className="bg-[#030303] overflow-x-hidden relative">
    <div
      className="relative min-h-screen bg-luxe-brown selection:bg-luxe-gold selection:text-luxe-dark text-luxe-light z-10"
      ref={containerRef}
    >
      <CustomCursor />
      <div className="noise-overlay" />

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-luxe-gold z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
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
                 SIRAJ
               </span>
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 h-12 pointer-events-auto">
            {["Concept", "Ideation", "CAD", "Drawings"].map((item, i) => (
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
               className="flex items-center justify-center px-8 h-full rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] uppercase tracking-widest font-mono text-white hover:bg-[#D4AF37] hover:border-[#D4AF37] hover:text-black transition-all duration-500"
               onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
             >
               Contact
             </motion.button>
          </div>
        </div>
      </nav>

      <main className="relative mx-auto max-w-[1600px] px-8 md:px-16 pt-32 space-y-40 pb-40">
        {/* Dynamic Hero Section */}
        <section
          id="hero"
          className="relative min-h-[85vh] flex items-center justify-between overflow-visible"
        >
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10"
          >
            {/* Left: Massive Typography Priority */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={staggerContainer}
              className="space-y-8 relative z-20"
            >
              <motion.div variants={fadeInUp} className="relative mt-8">
                <span className="text-luxe-gold/20 text-[40vw] md:text-[16rem] lg:text-[18rem] absolute -top-12 md:-top-24 -left-4 md:-left-12 arabic-header leading-none select-none opacity-40">
                  سراج
                </span>
                <h1 className="text-[24vw] md:text-[9rem] lg:text-[12rem] font-serif font-bold text-white leading-[0.8] tracking-tighter mix-blend-screen drop-shadow-2xl">
                  SIRAJ
                </h1>
              </motion.div>

              <motion.div variants={fadeInUp} className="mt-8 relative z-20">
                 <span className="px-5 py-2 rounded-full border border-luxe-gold/20 bg-luxe-gold/5 text-luxe-gold/80 text-sm font-mono backdrop-blur-sm tracking-wide shadow-lg">
                    Duo, 4 weeks, 2025
                 </span>
              </motion.div>

              <motion.p
                variants={fadeInUp}
                className="text-lg md:text-xl text-white/60 font-light max-w-lg leading-relaxed pt-8 font-serif italic"
              >
                A contemporary interpretation of traditional Arabian
                illumination, redefining the spatial experience through shadow
                and glow.
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col gap-10 pt-4 relative"
              >
                <div className="absolute top-0 left-[100px] w-0 h-0 z-40" style={{ pointerEvents: 'none' }}>
                  <SirajAvatar isLightOn={isLightOn} />
                </div>
                <div
                  className="flex items-center gap-6 cursor-pointer group w-max relative z-50 py-4 pr-12 -my-4 -ml-4 pl-4"
                  onClick={() => setIsLightOn(!isLightOn)}
                >
                  <div
                    className="w-[84px] h-[44px] rounded-full p-1 flex items-center relative transition-colors duration-1000 ease-in-out border border-white/10"
                    style={{
                      backgroundColor: isLightOn
                        ? "rgba(212,175,55,0.1)"
                        : "rgba(0,0,0,0.6)",
                    }}
                  >
                    <motion.div
                      animate={{ x: isLightOn ? 40 : 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 35,
                      }}
                      className={`w-9 h-9 rounded-full shadow-lg flex items-center justify-center ${isLightOn ? "bg-luxe-gold shadow-[0_0_15px_rgba(212,175,55,0.5)]" : "bg-[#1a1a1a]"}`}
                    >
                      <div
                        className={`w-3 h-[2px] rounded-full transition-colors duration-500 ${isLightOn ? "bg-luxe-dark" : "bg-white/20"}`}
                      />
                    </motion.div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-10">
                  <button className="bg-luxe-gold text-luxe-dark px-10 py-5 rounded-full font-bold text-[10px] uppercase tracking-[0.3em] hover:scale-105 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all transform-gpu">
                    Explore Project
                  </button>
                  <div className="flex items-center gap-6 text-white/30 text-[10px] tracking-widest uppercase ornament-line">
                    <span className="w-12 h-px bg-white/20" />
                    Scroll to Discover
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Interactive Lamp Image */}
            <motion.div
              initial={{ opacity: 0, x: 100, rotate: -2 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative aspect-[3/4] max-w-lg mx-auto w-full z-10"
            >
              <div
                className={`absolute inset-0 blur-[150px] rounded-full transition-all duration-1000 ease-in-out ${isLightOn ? "bg-luxe-gold/20 scale-110" : "bg-transparent scale-90"}`}
              />
              <div className="glass-card p-4 h-[75vh] max-h-[800px] w-full rounded-[3rem] group">
                <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden">
                  {/* Light OFF Image (Default Hero with darker filter until actual images are added) */}
                  <img
                    src={IMAGES.LIGHT_OFF}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out group-hover:scale-105"
                    style={{
                      opacity: isLightOn ? 0 : 1,
                      filter: "brightness(0.9) saturate(0.9)",
                    }}
                    alt="Siraj Lamp Off"
                  />
                  {/* Light ON Image */}
                  <img
                    src={IMAGES.LIGHT_ON}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out group-hover:scale-105"
                    style={{
                      opacity: isLightOn ? 1 : 0,
                      filter: "brightness(1.1)",
                    }}
                    alt="Siraj Lamp On"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>

          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/20">
            <ChevronDown className="w-6 h-6 animate-bounce" />
          </div>
        </section>

        {/* Bento Concept Section */}
        <section id="concept" className="pt-10">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-12 gap-8"
          >
            {/* Large Bento text box */}
            <motion.div
              variants={fadeInUp}
              className="md:col-span-12 glass-card p-12 md:p-24 rounded-[3.5rem] flex flex-col justify-between items-start space-y-16 min-h-[500px]"
            >
              <div className="space-y-8">
                <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
                  <span className="text-luxe-gold font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                    [ Phase 01 ]
                  </span>
                  <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                    context.
                  </h2>
                </motion.div>
              </div>
              <p className="text-xl text-white/60 font-serif italic leading-relaxed max-w-2xl">
                This floor lamp explores light as an experience, inspired by
                domed architecture and the soft glow of enclosed night spaces.
                Traditional macramé tassels are used to build a direct and
                respectful formal relationship with its Arabic source
                inspiration.
              </p>
              <div className="flex flex-wrap gap-4">
                {["Teak Wood", "Brass", "Diffused LED"].map((tag) => (
                  <span
                    key={tag}
                    className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-[10px] text-white/60 tracking-widest uppercase font-bold hover:bg-luxe-gold hover:text-luxe-dark cursor-default transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* INSPIRATION CANVAS (Left Side) */}
            <motion.div
              variants={fadeInUp}
              className="md:col-span-8 glass-card rounded-[3.5rem] relative min-h-[400px] md:min-h-[600px] overflow-hidden group border border-white/5 transition-colors duration-1000"
              style={{ backgroundColor: moodBg }}
            >
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4 md:p-12">
                <motion.img
                  crossOrigin="anonymous"
                  onLoad={handleMoodboardLoad}
                  src={IMAGES.NEW_MOODBOARD}
                  className="w-full h-full object-contain opacity-100"
                  alt="Moodboard"
                  animate={{
                    scale:
                      lampHoverZone === "dome"
                        ? 2.2
                        : lampHoverZone === "macrame"
                          ? 2.5
                          : lampHoverZone === "base"
                            ? 2.5
                            : 1,
                    x:
                      lampHoverZone === "dome"
                        ? "0%"
                        : lampHoverZone === "macrame"
                          ? "-40%"
                          : lampHoverZone === "base"
                            ? "40%"
                            : "0%",
                    y:
                      lampHoverZone === "dome"
                        ? "-30%"
                        : lampHoverZone === "macrame"
                          ? "0%"
                          : lampHoverZone === "base"
                            ? "40%"
                            : "0%",
                  }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>

              {/* Text Overlays */}
              <div
                className={`absolute inset-0 bg-black/70 transition-opacity duration-1000 ${lampHoverZone ? "opacity-100" : "opacity-0"}`}
              />

              <div className="absolute inset-0 p-8 md:p-16 flex flex-col justify-center items-center text-center pointer-events-none z-30">
                <AnimatePresence mode="wait">
                  {lampHoverZone === "dome" && (
                    <motion.div
                      key="dome"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                      className="max-w-md"
                    >
                      <h4 className="text-3xl md:text-5xl font-serif text-luxe-gold mb-6">
                        Architectural Domes
                      </h4>
                      <p className="text-white/70 text-sm md:text-base leading-relaxed">
                        The iconic silhouette of traditional Arabic domes
                        inspired the overarching canopy of the Siraj lamp,
                        providing a protective and encompassing form.
                      </p>
                    </motion.div>
                  )}
                  {lampHoverZone === "macrame" && (
                    <motion.div
                      key="macrame"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                      className="max-w-md"
                    >
                      <h4 className="text-3xl md:text-5xl font-serif text-luxe-gold mb-6">
                        Traditional Macramé
                      </h4>
                      <p className="text-white/70 text-sm md:text-base leading-relaxed">
                        Tassels that pay homage to centuries-old weaving
                        techniques, offering an elegant diffusion of light and a
                        tactile connection to heritage.
                      </p>
                    </motion.div>
                  )}
                  {lampHoverZone === "base" && (
                    <motion.div
                      key="base"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                      className="max-w-md"
                    >
                      <h4 className="text-3xl md:text-5xl font-serif text-luxe-gold mb-6">
                        Classic Chirag Base
                      </h4>
                      <p className="text-white/70 text-sm md:text-base leading-relaxed">
                        Rooted in history, the heavy wooden base mirrors
                        traditional oil lamps, ensuring stability while rooting
                        the design in classic proportions.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="absolute inset-x-8 top-8 flex justify-between items-start pointer-events-none z-20">
                <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50">
                  Concept Mapping
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-colors duration-1000 ${lampHoverZone ? "text-luxe-gold" : "text-white/30"}`}
                >
                  Inspiration Source
                </span>
              </div>
            </motion.div>

            {/* REALIZATION LAMP (Controller) */}
            <motion.div
              variants={fadeInUp}
              className={`md:col-span-4 glass-card rounded-[3.5rem] relative min-h-[400px] md:min-h-[600px] overflow-hidden group border transition-all duration-1000 ${lampHoverZone ? "border-luxe-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.1)]" : "border-white/5"}`}
            >
              <div className="w-full h-full p-2 absolute inset-0">
                <div className="relative w-full h-full rounded-[2.8rem] overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={IMAGES.LIGHT_OFF}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1.5s] ${lampHoverZone ? "opacity-0" : "opacity-100"}`}
                    alt="Lamp Off"
                  />
                  <img
                    src={IMAGES.LIGHT_ON}
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1.5s] ease-in-out ${lampHoverZone ? "opacity-100 scale-105" : "opacity-0 scale-100"}`}
                    alt="Lamp On"
                  />

                  {/* Hover Zones */}
                  <div
                    className="absolute inset-x-0 top-0 h-[35%] z-30 cursor-crosshair"
                    onMouseEnter={() => setLampHoverZone("dome")}
                    onMouseLeave={() => setLampHoverZone(null)}
                  />
                  <div
                    className="absolute inset-x-0 top-[35%] h-[35%] z-30 cursor-crosshair"
                    onMouseEnter={() => setLampHoverZone("macrame")}
                    onMouseLeave={() => setLampHoverZone(null)}
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-[30%] z-30 cursor-crosshair"
                    onMouseEnter={() => setLampHoverZone("base")}
                    onMouseLeave={() => setLampHoverZone(null)}
                  />

                  <div
                    className={`absolute inset-0 bg-linear-to-t from-luxe-dark to-transparent transition-opacity duration-1000 pointer-events-none ${lampHoverZone ? "opacity-40" : "opacity-80"}`}
                  />
                </div>
              </div>

              <div className="absolute inset-0 p-10 flex flex-col justify-between pointer-events-none z-20">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/50">
                    Interact
                  </span>
                </div>

                <div>
                  <h3
                    className={`text-3xl md:text-2xl lg:text-3xl font-serif mb-4 transition-colors duration-1000 ${lampHoverZone ? "text-luxe-gold" : "text-white/80"}`}
                  >
                    Hover to Reveal
                  </h3>

                  {/* Indicator Dots */}
                  <div className="flex gap-2 items-center">
                    <div
                      className={`w-2 h-2 rounded-full transition-colors duration-500 ${lampHoverZone === "dome" ? "bg-luxe-gold shadow-[0_0_10px_#D4AF37]" : "bg-white/20"}`}
                    />
                    <div
                      className={`w-2 h-2 rounded-full transition-colors duration-500 ${lampHoverZone === "macrame" ? "bg-luxe-gold shadow-[0_0_10px_#D4AF37]" : "bg-white/20"}`}
                    />
                    <div
                      className={`w-2 h-2 rounded-full transition-colors duration-500 ${lampHoverZone === "base" ? "bg-luxe-gold shadow-[0_0_10px_#D4AF37]" : "bg-white/20"}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>


          </motion.div>
        </section>

        {/* Interactive Ideation Section */}
        <section id="ideation" className="pt-20 border-t border-white/10">
          <div className="flex flex-col gap-20">
            <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-12">
              <div className="space-y-8 max-w-2xl">
                <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8 mt-[-32px]">
                  <span className="text-luxe-gold font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                    [ Phase 02 ]
                  </span>
                  <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                    process.
                  </h2>
                </motion.div>
              </div>
              <div className="max-w-xl space-y-8">
                <p className="text-xl text-white/60 font-light leading-relaxed">
                  We iterate through rapid ideations before ever touching a screen, ensuring the emotional weight of the design remains intact.
                </p>
                <div className="flex items-center gap-4 text-luxe-gold/80 italic font-serif">
                  <span className="w-2 h-2 rounded-full bg-luxe-gold animate-pulse" />
                  <span className="text-lg">Hover over the sketches to view design notes</span>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-full glass-card p-4 md:p-8 rounded-[3rem] md:rounded-[4rem]"
            >
              <div className="absolute -top-20 -left-10 md:-left-32 text-[10rem] md:text-[15rem] arabic-header opacity-[0.03] rotate-12 pointer-events-none z-0">
                فكرة
              </div>
              <div className="relative z-10 w-full overflow-hidden bg-[#faf8f5] rounded-[2rem] md:rounded-[3rem]">
                <img
                  src={IMAGES.IDEATIONS}
                  className="w-full h-auto object-contain mix-blend-multiply"
                  style={{ imageRendering: '-webkit-optimize-contrast', transform: 'translateZ(0)' }}
                  alt="Ideations"
                />
                
                {/* 2x5 Grid Overlay */}
                <div className="absolute inset-0 grid grid-cols-5 grid-rows-2">
                  {ideationOpinions.map((opinion, index) => (
                    <div
                      key={index}
                      className="relative cursor-crosshair group flex items-center justify-center p-4 transition-all duration-300 hover:bg-black/5"
                      onMouseEnter={() => setHoveredIdeation(index)}
                      onMouseLeave={() => setHoveredIdeation(null)}
                    >
                      {/* Background dimming for unhovered items */}
                      <div 
                        className={`absolute inset-0 bg-black/40 transition-opacity duration-500 pointer-events-none
                          ${hoveredIdeation !== null && hoveredIdeation !== index ? "opacity-100" : "opacity-0"}`}
                      />
                      
                      <AnimatePresence>
                        {hoveredIdeation === index && (
                          <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.9 }}
                            className="absolute z-50 pointer-events-none flex items-center justify-center -translate-y-12"
                          >
                            <div className="bg-luxe-dark/95 backdrop-blur-md border border-white/10 shadow-2xl px-6 py-4 rounded-3xl text-center min-w-[max-content]">
                              <p className={`font-serif text-lg md:text-xl tracking-wide ${index === 9 ? 'text-luxe-gold font-bold italic' : 'text-white'}`}>
                                {opinion}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 3D CAD Section */}
        <section id="cad" className="pt-20">
          <div className="space-y-20">
            <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
              <span className="text-luxe-gold font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                [ Phase 03 ]
              </span>
              <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                drafts.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Left Isolated */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="lg:col-span-4 glass-card rounded-[3.5rem] p-10 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <h4 className="text-white font-serif text-3xl">
                    Digital Precision
                  </h4>
                  <div className="space-y-4 pt-4">
                    {[
                      { name: "Housing", val: "Teak Wood" },
                      { name: "Diffuser", val: "Acrylic Sheet" },
                      { name: "Core", val: "Brass Coated Wireframe" },
                    ].map((spec) => (
                      <div
                        key={spec.name}
                        className="flex justify-between items-center text-sm uppercase tracking-widest"
                      >
                        <span className="text-white/40 font-bold">
                          {spec.name}
                        </span>
                        <span className="text-white/80">{spec.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-12 opacity-80 mix-blend-screen bg-white/5 rounded-2xl p-6">
                  <img
                    src={IMAGES.CAD_1}
                    className="w-full h-auto object-contain"
                    alt="CAD Isolated"
                  />
                </div>
              </motion.div>

              {/* Right Grid */}
              <div className="lg:col-span-8 grid grid-cols-2 gap-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="col-span-2 glass-card rounded-[3.5rem] overflow-hidden h-[500px] flex items-center justify-center p-0 relative"
                >
                  <iframe src="https://my.spline.design/untitled-2n4b53tMVssCcNwbWdfJPwI6/" frameBorder="0" width="100%" height="100%" className="absolute inset-0 w-full h-full pointer-events-auto" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass-card rounded-[3.5rem] overflow-hidden h-[300px]"
                >
                  <img
                    src={IMAGES.CAD_TOP}
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-all duration-700 hover:scale-105"
                    alt="CAD Top"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-card rounded-[3.5rem] overflow-hidden h-[300px]"
                >
                  <img
                    src={IMAGES.CAD_BASE}
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-all duration-700 hover:scale-105"
                    alt="CAD Base"
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Working Drawings */}
        <section id="drawings" className="pt-20">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-16"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tight"
            >
              Working Drawings
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              <motion.div
                variants={fadeInUp}
                className="glass-card !bg-white/90 rounded-[3rem] overflow-hidden flex items-center justify-center min-h-[400px] shadow-2xl hover:!bg-white transition-colors duration-500 cursor-pointer p-8 group relative"
                onClick={() => setSelectedDrawing(IMAGES.DRAWING_1)}
              >
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <span className="text-black bg-white/80 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest backdrop-blur-md">View Larger</span>
                </div>
                <img
                  src={IMAGES.DRAWING_1}
                  className="w-full h-auto mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-105"
                  alt="Working Drawing 1"
                />
              </motion.div>
              <motion.div
                variants={fadeInUp}
                className="glass-card !bg-white/90 rounded-[3rem] overflow-hidden flex items-center justify-center min-h-[400px] shadow-2xl hover:!bg-white transition-colors duration-500 cursor-pointer p-8 group relative"
                onClick={() => setSelectedDrawing(IMAGES.DRAWING_2)}
              >
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <span className="text-black bg-white/80 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest backdrop-blur-md">View Larger</span>
                </div>
                <img
                  src={IMAGES.DRAWING_2}
                  className="w-full h-auto mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-105"
                  alt="Working Drawing 2"
                />
              </motion.div>
              <motion.div
                variants={fadeInUp}
                className="glass-card !bg-white/90 rounded-[3rem] overflow-hidden flex items-center justify-center min-h-[400px] shadow-2xl hover:!bg-white transition-colors duration-500 cursor-pointer p-8 relative group"
                onClick={() => setSelectedDrawing(IMAGES.DRAWING_3)}
              >
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <span className="text-black bg-white/80 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest backdrop-blur-md">View Larger</span>
                </div>
                <img
                  src={IMAGES.DRAWING_3}
                  className="w-[85%] h-auto mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-105"
                  alt="Working Drawing 3"
                />
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* The Making */}
        <section id="the-making" className="pt-20">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-20"
          >
            <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
              <span className="text-luxe-gold font-mono text-[10px] tracking-[0.2em] uppercase shrink-0">
                [ Phase 04 ]
              </span>
              <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                production.
              </h2>
            </motion.div>

            {/* Stain Sampling */}
            <div className="space-y-10">
              <h3 className="text-3xl font-serif text-white flex items-center gap-4">
                <span className="w-12 h-px bg-luxe-gold" />
                Stain Sampling
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={`stain-${i}`}
                    variants={fadeInUp}
                    className="glass-card !bg-white/5 rounded-[2rem] overflow-hidden shadow-2xl aspect-square relative group"
                  >
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <img
                      src={(IMAGES as any)[`STAIN_${i}`]}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                      alt={`Stain Sample ${i}`}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* 1:5 Mockup */}
            <div className="space-y-10">
              <h3 className="text-3xl font-serif text-white flex items-center gap-4">
                <span className="w-12 h-px bg-luxe-gold" />
                1:5 Mockup
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={`mockup-${i}`}
                    variants={fadeInUp}
                    className="glass-card !bg-white/5 rounded-[2rem] overflow-hidden shadow-2xl aspect-[3/4] relative group"
                  >
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <img
                      src={(IMAGES as any)[`MOCKUP_${i}`]}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                      alt={`1:5 Mockup ${i}`}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Learnings */}
      <section className="pt-20 pb-40 px-6 container mx-auto max-w-5xl relative z-10 block">
         <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-[#111111]/80 backdrop-blur-md border border-white/5 p-10 md:p-16 rounded-[3rem] relative overflow-hidden"
         >
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
               <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-luxe-gold">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
               </svg>
            </div>
            
            <h3 className="text-3xl font-serif text-white mb-6">Takeaways</h3>
            <p className="text-white/70 text-lg leading-relaxed font-light">
               I learnt and practiced a lot of Rhino 8 and Fusion 360, I also got to explore physical prototyping by using machines like the lathe machine, sanding machine, etc. Overall a little heavy but wonderful experience.
            </p>
         </motion.div>
      </section>

      {/* Global Footer / CTA */}
      <section id="contact" className="mt-0 py-40 bg-[#050505] flex flex-col items-center justify-center text-center px-8 relative overflow-hidden border-t border-luxe-gold/20">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-luxe-gold/30 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)] pointer-events-none" />
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="space-y-16 z-10 relative pointer-events-auto"
         >
           <a href="mailto:designby.pratham@gmail.com" className="text-luxe-gold/50 font-mono tracking-widest text-xs uppercase mb-8 block hover:text-luxe-gold transition-colors relative z-10 pointer-events-auto">
              designby.pratham@gmail.com
           </a>
          <h2 className="text-7xl md:text-[11rem] font-serif font-bold text-white tracking-tighter leading-[0.8] mb-12 drop-shadow-lg">
            Crafting <br />{" "}
            <span
              className="text-transparent italic"
              style={{ WebkitTextStroke: "2px #D4AF37" }}
            >
              Tomorrow.
            </span>
          </h2>
        </motion.div>

        <div className="mt-40 w-full max-w-screen-2xl px-8 flex flex-col md:flex-row justify-center items-center gap-12 text-luxe-gold/50 relative z-10 pointer-events-auto">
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
                className="flex items-center gap-3 hover:text-luxe-gold transition-colors group"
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
          id="kuromi"
          title="8BITDO X KUROMI"
          category="Product Communication"
          image="https://i.postimg.cc/Xq79CDGJ/edit-15.jpg"
          link="/project/kuromi"
          color="#c77dff"
        />
      </div>

      {/* Image Modal */}
      <AnimatePresence>
        {selectedDrawing && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDrawing(null)}
            className="fixed inset-0 z-[1100] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-sm cursor-zoom-out"
          >
            <button 
              onClick={() => setSelectedDrawing(null)}
              className="absolute top-6 right-6 p-4 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedDrawing}
              className="w-auto h-auto max-w-full max-h-full object-contain rounded-2xl bg-white/95"
              alt="Enlarged view"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </div>
    </PageTransition>
  );
}
