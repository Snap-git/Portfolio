import { Embed } from '../components/ExternalMedia';
import Viewer from '../components/Viewer';
import ProjectNav from '../components/ProjectNav';
import { useState, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, AnimatePresence } from "motion/react";
import { Instagram, Globe, ChevronDown, X } from "lucide-react";
import CustomCursor from "../components/CustomCursor";
import { SirajAvatar } from "../components/SirajAvatar";
import PageTransition from "../components/PageTransition";
import NextProjectReveal from "../components/NextProjectReveal";
import { imageDimensionsFor } from '../utils/imageDimensions';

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
  NEW_MOODBOARD: "/images/siraj/moodboard_new.webp",
  MOOD_4:
    "/images/siraj/mood/mood4.webp",
  MOOD_5:
    "/images/siraj/mood/mood5.webp",
  SKETCHES:
    "/images/siraj/drafts/sketches.webp",
  IDEATIONS: "/images/siraj/Sketches.webp",
  CAD_1:
    "/images/siraj/draft_1.webp",
  CAD_TOP:
    "/images/siraj/draft_2.webp",
  CAD_BASE:
    "/images/siraj/draft_3.webp",
  DRAWING_1: "/images/siraj/draw_1.webp",
  DRAWING_2: "/images/siraj/draw_2.webp",
  DRAWING_3: "/images/siraj/draw_3.webp",
  STAIN_1: "/images/siraj/SS_1.webp",
  STAIN_2: "/images/siraj/SS_2.webp",
  STAIN_3: "/images/siraj/SS_3.webp",
  STAIN_4: "/images/siraj/SS_4.webp",
  MOCKUP_1: "/images/siraj/mock_1.webp",
  MOCKUP_2: "/images/siraj/mock_2.webp",
  MOCKUP_3: "/images/siraj/mock_3.webp",
  MOCKUP_4: "/images/siraj/mock_4.webp",
};

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.075,
      delayChildren: 0.1,
    },
  },
};

const fadeInUp: any = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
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
  const reduced = useReducedMotion();
  const heroY = useTransform(scrollYProgress, [0, 0.2], [0, -80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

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
      <ProjectNav title="SIRAJ" sections={{
        "concept": "Concept", "ideation": "Ideation", "cad": "CAD", "drawings": "Drawings", "the-making": "The making", "contact": "Contact"
      }} />

      <main className="case-main sirajproject relative mx-auto max-w-[1600px] px-8 md:px-16 pt-32 space-y-40 pb-40">
        {/* Dynamic Hero Section */}
        <section
          id="hero"
          className="relative min-h-[85vh] flex items-center justify-between overflow-visible"
        >
          <motion.div
            style={reduced ? undefined : { y: heroY, opacity: heroOpacity }}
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
                <h1 className="text-[24vw] md:text-[9rem] lg:text-[10vw] xl:text-[12rem] font-serif font-bold text-white leading-[0.8] tracking-tighter mix-blend-screen drop-shadow-2xl">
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
                <button type="button" role="switch" aria-label="Lamp power" aria-checked={isLightOn}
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
                      className={`w-9 h-9 rounded-full shadow-lg flex items-center justify-center ${isLightOn ? "bg-luxe-gold" : "bg-[#1a1a1a]"}`}
                    >
                      <div
                        className={`w-3 h-[2px] rounded-full transition-colors duration-500 ${isLightOn ? "bg-luxe-dark" : "bg-white/20"}`}
                      />
                    </motion.div>
                  </div>
                </button>

                <div className="flex flex-wrap items-center gap-10">
                  <a href="#concept" className="bg-luxe-gold text-luxe-dark px-10 py-5 rounded-full font-bold text-[11px] uppercase tracking-[0.3em] hover:scale-105  transition-all transform-gpu">
                    Explore Project
                  </a>
                  <div className="flex items-center gap-6 text-white/65 text-[11px] tracking-widest uppercase ornament-line">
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
              <div className="glass-card h-full w-full rounded-lg group">
                <div className="relative w-full h-full rounded-md overflow-hidden">
                  {/* Lamp off */}
                  <img
                    src={IMAGES.LIGHT_OFF}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500"
                    style={{
                      opacity: isLightOn ? 0 : 1,

                    }}
                    alt="Siraj Lamp Off"
                   {...imageDimensionsFor(IMAGES.LIGHT_OFF)}/>
                  {/* Light ON Image */}
                  <img
                    src={IMAGES.LIGHT_ON}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-contain transition-opacity duration-500"
                    style={{
                      opacity: isLightOn ? 1 : 0,

                    }}
                    alt="Siraj Lamp On"
                   {...imageDimensionsFor(IMAGES.LIGHT_ON)}/>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-white/20">
            <ChevronDown className="w-6 h-6 motion-safe:animate-bounce motion-reduce:animate-none" />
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
              className="md:col-span-12 glass-card p-12 md:p-24 rounded-lg flex flex-col justify-between items-start space-y-16 min-h-[500px]"
            >
              <div className="space-y-8">
                <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
                  <span className="text-luxe-gold font-mono text-[11px] tracking-[0.2em] uppercase shrink-0">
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
                    className="px-6 py-3 rounded-full bg-white/5 border border-white/10 text-[11px] text-white/60 tracking-widest uppercase font-bold hover:bg-luxe-gold hover:text-luxe-dark cursor-default transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* INSPIRATION CANVAS (Left Side) */}
            <motion.div
              variants={fadeInUp}
              className="md:col-span-8 glass-card rounded-lg relative min-h-[400px] md:min-h-[600px] overflow-hidden group border border-white/5 transition-colors duration-1000"
              style={{ backgroundColor: moodBg }}
            >
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none p-4 md:p-12">
                <motion.img
                  crossOrigin="anonymous"
                  onLoad={handleMoodboardLoad}
                  src={IMAGES.NEW_MOODBOARD}
                  loading="lazy"
                  decoding="async"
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
                 {...imageDimensionsFor(IMAGES.NEW_MOODBOARD)}/>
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
                <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-white/70">
                  Concept Mapping
                </span>
                <span
                  className={`text-[11px] uppercase tracking-[0.3em] font-bold transition-colors duration-1000 ${lampHoverZone ? "text-luxe-gold" : "text-white/65"}`}
                >
                  Inspiration Source
                </span>
              </div>
            </motion.div>

            {/* REALIZATION LAMP (Controller) */}
            <motion.div
              variants={fadeInUp}
              className={`md:col-span-4 glass-card rounded-lg relative min-h-[400px] md:min-h-[600px] overflow-hidden group border transition-all duration-1000 ${lampHoverZone ? "border-luxe-gold/30 " : "border-white/5"}`}
            >
              <div className="w-full h-full p-2 absolute inset-0">
                <div className="relative w-full h-full rounded-[2.8rem] overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={IMAGES.LIGHT_OFF}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1.5s] ${lampHoverZone ? "opacity-0" : "opacity-100"}`}
                    alt="Lamp Off"
                   {...imageDimensionsFor(IMAGES.LIGHT_OFF)}/>
                  <img
                    src={IMAGES.LIGHT_ON}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 w-full h-full object-cover transition-all duration-[1.5s] ease-in-out ${lampHoverZone ? "opacity-100 scale-105" : "opacity-0 scale-100"}`}
                    alt="Lamp On"
                   {...imageDimensionsFor(IMAGES.LIGHT_ON)}/>

                  {/* Hover Zones */}
                  <button
                    type="button"
                    aria-label="Preview the lamp dome lighting"
                    className="absolute inset-x-0 top-0 h-[35%] z-30 cursor-crosshair bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-luxe-gold"
                    onMouseEnter={() => setLampHoverZone("dome")}
                    onMouseLeave={() => setLampHoverZone(null)}
                    onFocus={() => setLampHoverZone("dome")}
                    onBlur={() => setLampHoverZone(null)}
                    onTouchStart={() => setLampHoverZone("dome")}
                  />
                  <button
                    type="button"
                    aria-label="Preview the lamp macramé lighting"
                    className="absolute inset-x-0 top-[35%] h-[35%] z-30 cursor-crosshair bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-luxe-gold"
                    onMouseEnter={() => setLampHoverZone("macrame")}
                    onMouseLeave={() => setLampHoverZone(null)}
                    onFocus={() => setLampHoverZone("macrame")}
                    onBlur={() => setLampHoverZone(null)}
                    onTouchStart={() => setLampHoverZone("macrame")}
                  />
                  <button
                    type="button"
                    aria-label="Preview the lamp base lighting"
                    className="absolute inset-x-0 bottom-0 h-[30%] z-30 cursor-crosshair bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-luxe-gold"
                    onMouseEnter={() => setLampHoverZone("base")}
                    onMouseLeave={() => setLampHoverZone(null)}
                    onFocus={() => setLampHoverZone("base")}
                    onBlur={() => setLampHoverZone(null)}
                    onTouchStart={() => setLampHoverZone("base")}
                  />

                  <div
                    className={`absolute inset-0 bg-linear-to-t from-luxe-dark to-transparent transition-opacity duration-1000 pointer-events-none ${lampHoverZone ? "opacity-40" : "opacity-80"}`}
                  />
                </div>
              </div>

              <div className="absolute inset-0 p-10 flex flex-col justify-between pointer-events-none z-20">
                <div className="flex justify-between items-start">
                  <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-white/70">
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
                      className={`w-2 h-2 rounded-full transition-colors duration-500 ${lampHoverZone === "dome" ? "bg-luxe-gold " : "bg-white/20"}`}
                    />
                    <div
                      className={`w-2 h-2 rounded-full transition-colors duration-500 ${lampHoverZone === "macrame" ? "bg-luxe-gold " : "bg-white/20"}`}
                    />
                    <div
                      className={`w-2 h-2 rounded-full transition-colors duration-500 ${lampHoverZone === "base" ? "bg-luxe-gold " : "bg-white/20"}`}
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
                  <span className="text-luxe-gold font-mono text-[11px] tracking-[0.2em] uppercase shrink-0">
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
                  <span className="text-lg">Explore the sketches to view design notes</span>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative w-full glass-card p-4 md:p-8 rounded-lg md:rounded-[4rem]"
            >
              <div className="absolute -top-20 -left-10 md:-left-32 text-[10rem] md:text-[15rem] arabic-header opacity-[0.03] rotate-12 pointer-events-none z-0">
                فكرة
              </div>
              <div className="relative z-10 w-full overflow-hidden bg-[#faf8f5] rounded-lg md:rounded-lg">
                <img
                  src={IMAGES.IDEATIONS}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain mix-blend-multiply"
                  style={{ imageRendering: '-webkit-optimize-contrast', transform: 'translateZ(0)' }}
                  alt="Ideations"
                 {...imageDimensionsFor(IMAGES.IDEATIONS)}/>

                {/* 2x5 Grid Overlay */}
                <div className="absolute inset-0 grid grid-cols-5 grid-rows-2">
                  {ideationOpinions.map((opinion, index) => (
                    <button
                      type="button"
                      key={index}
                      aria-label={`Show design note: ${opinion}`}
                      aria-pressed={hoveredIdeation === index}
                      className="relative min-w-0 min-h-0 h-full w-full appearance-none border-0 bg-transparent p-4 text-inherit cursor-crosshair group flex items-center justify-center transition-all duration-300 hover:bg-black/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-luxe-gold"
                      onMouseEnter={() => setHoveredIdeation(index)}
                      onMouseLeave={() => setHoveredIdeation(null)}
                      onFocus={() => setHoveredIdeation(index)}
                      onBlur={() => setHoveredIdeation(null)}
                      onTouchStart={() => setHoveredIdeation(index)}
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
                    </button>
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
              <span className="text-luxe-gold font-mono text-[11px] tracking-[0.2em] uppercase shrink-0">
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
                className="lg:col-span-4 glass-card rounded-lg p-10 flex flex-col justify-between"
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
                        <span className="text-white/65 font-bold">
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
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto object-contain"
                    alt="CAD Isolated"
                   {...imageDimensionsFor(IMAGES.CAD_1)}/>
                </div>
              </motion.div>

              {/* Right Grid */}
              <div className="lg:col-span-8 grid grid-cols-2 gap-10">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="col-span-2 overflow-hidden flex items-center justify-center p-0 relative"
                >
                  <Embed title="Interactive SIRAJ lamp model" src="https://my.spline.design/untitled-2n4b53tMVssCcNwbWdfJPwI6/" />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="glass-card rounded-lg overflow-hidden h-[300px]"
                >
                  <img
                    src={IMAGES.CAD_TOP}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-all duration-700 hover:scale-105"
                    alt="CAD Top"
                   {...imageDimensionsFor(IMAGES.CAD_TOP)}/>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="glass-card rounded-lg overflow-hidden h-[300px]"
                >
                  <img
                    src={IMAGES.CAD_BASE}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-all duration-700 hover:scale-105"
                    alt="CAD Base"
                   {...imageDimensionsFor(IMAGES.CAD_BASE)}/>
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <motion.button type="button"
                variants={fadeInUp}
                className="glass-card !bg-white/90 rounded-lg overflow-hidden flex items-center justify-center shadow-sm hover:!bg-white transition-colors duration-500 cursor-pointer p-8 group relative"
                onClick={() => setSelectedDrawing(IMAGES.DRAWING_1)}
              >
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <span className="text-black bg-white/80 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest backdrop-blur-md">View Larger</span>
                </div>
                <img
                  src={IMAGES.DRAWING_1}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-105"
                  alt="Working Drawing 1"
                 {...imageDimensionsFor(IMAGES.DRAWING_1)}/>
              </motion.button>
              <motion.button type="button"
                variants={fadeInUp}
                className="glass-card !bg-white/90 rounded-lg overflow-hidden flex items-center justify-center shadow-sm hover:!bg-white transition-colors duration-500 cursor-pointer p-8 group relative"
                onClick={() => setSelectedDrawing(IMAGES.DRAWING_2)}
              >
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <span className="text-black bg-white/80 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest backdrop-blur-md">View Larger</span>
                </div>
                <img
                  src={IMAGES.DRAWING_2}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-105"
                  alt="Working Drawing 2"
                 {...imageDimensionsFor(IMAGES.DRAWING_2)}/>
              </motion.button>
              <motion.button type="button"
                variants={fadeInUp}
                className="glass-card !bg-white/90 rounded-lg overflow-hidden flex items-center justify-center shadow-sm hover:!bg-white transition-colors duration-500 cursor-pointer p-8 relative group"
                onClick={() => setSelectedDrawing(IMAGES.DRAWING_3)}
              >
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                  <span className="text-black bg-white/80 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest backdrop-blur-md">View Larger</span>
                </div>
                <img
                  src={IMAGES.DRAWING_3}
                  loading="lazy"
                  decoding="async"
                  className="w-[85%] h-auto mix-blend-multiply opacity-90 transition-transform duration-500 group-hover:scale-105"
                  alt="Working Drawing 3"
                 {...imageDimensionsFor(IMAGES.DRAWING_3)}/>
              </motion.button>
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
              <span className="text-luxe-gold font-mono text-[11px] tracking-[0.2em] uppercase shrink-0">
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
                    className="glass-card !bg-white/5 rounded-lg overflow-hidden shadow-2xl aspect-square relative group"
                  >
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <img
                      src={(IMAGES as any)[`STAIN_${i}`]}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                      alt={`Stain Sample ${i}`}
                     {...imageDimensionsFor((IMAGES as any)[`STAIN_${i}`])}/>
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
                    className="glass-card !bg-white/5 rounded-lg overflow-hidden shadow-2xl aspect-[3/4] relative group"
                  >
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                    <img
                      src={(IMAGES as any)[`MOCKUP_${i}`]}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:opacity-100 transition-all duration-700 group-hover:scale-105"
                      alt={`1:5 Mockup ${i}`}
                     {...imageDimensionsFor((IMAGES as any)[`MOCKUP_${i}`])}/>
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
           className="bg-[#111111]/80 backdrop-blur-md border border-white/5 p-10 md:p-16 rounded-lg relative overflow-hidden"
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
           <a href="mailto:designby.pratham@gmail.com" className="text-luxe-gold/90 font-mono tracking-widest text-xs uppercase mb-8 block hover:text-luxe-gold transition-colors relative z-10 pointer-events-auto">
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

        <div className="mt-40 w-full max-w-screen-2xl px-8 flex flex-col md:flex-row justify-center items-center gap-12 text-luxe-gold/90 relative z-10 pointer-events-auto">
          <span className="text-[11px] uppercase tracking-[0.4em] font-bold font-mono">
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
                <span className="text-[11px] font-bold tracking-widest z-10 font-mono">
                  {social.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Next Project */}
      <div className="w-full">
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
      {selectedDrawing && <Viewer src={selectedDrawing} alt="SIRAJ working drawing" close={() => setSelectedDrawing(null)} />}
    </div>
    </div>
    </PageTransition>
  );
}
