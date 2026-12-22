import { ExternalImage } from '../components/ExternalMedia';
import Viewer from '../components/Viewer';
import ProjectNav from '../components/ProjectNav';
import { useRef, useState } from "react";
import { motion, useScroll, useSpring, useMotionValue, useMotionTemplate } from "motion/react";
import { Instagram, Globe } from "lucide-react";
import CustomCursor from "../components/CustomCursor";
import PageTransition from "../components/PageTransition";
import NextProjectReveal from "../components/NextProjectReveal";
import { imageDimensionsFor } from '../utils/imageDimensions';

const IMAGES = {
  HERO: "https://i.postimg.cc/Xq79CDGJ/edit-15.jpg",
  AESTHETIC_1: "https://i.postimg.cc/bNV9Q8RZ/edit-1.jpg",
  AESTHETIC_2: "https://i.postimg.cc/7ZCM9cBt/yo.jpg",
  DETAIL_1: "https://i.postimg.cc/mkXCNNCS/6U0A0677.jpg",
  DETAIL_2: "https://i.postimg.cc/Hkf0h2KS/6U0A1789-(1).jpg",
  DETAIL_3: "https://i.postimg.cc/cLV7bmjX/6U0A1801.jpg",
  COMP_1: "https://i.postimg.cc/kG1KFFKk/qual.jpg",
  COMP_2:
    "https://i.postimg.cc/BvH59FfG/Gemini-Generated-Image-calgkfcalgkfcalg.png",
  MOCKUP_1: "https://i.postimg.cc/qR00TRvH/final-(1).jpg",
  MOCKUP_2: "https://i.postimg.cc/R0w9yf91/final-(2).jpg",
  MOCKUP_3: "https://i.postimg.cc/bv18Wbpf/final-(3).png",
  MOCKUP_4: "https://i.postimg.cc/HxHHgxkT/final-(4).png",
  MOCKUP_5: "https://i.postimg.cc/sXyyrXDk/final-(5).png",
  MOCKUP_6: "https://i.postimg.cc/Dz1FHsFC/final-(6).jpg",
  MOCKUP_7: "https://i.postimg.cc/LXRRpX6r/final-(7).png",
  MOCKUP_8: "https://i.postimg.cc/g03dQRdf/final-(8).jpg",
};

const ALL_GALLERY_IMAGES = [
  IMAGES.AESTHETIC_1,
  IMAGES.AESTHETIC_2,
  IMAGES.DETAIL_1,
  IMAGES.DETAIL_2,
  IMAGES.DETAIL_3,
  IMAGES.COMP_1,
  IMAGES.COMP_2,
  IMAGES.MOCKUP_1,
  IMAGES.MOCKUP_2,
  IMAGES.MOCKUP_3,
  IMAGES.MOCKUP_4,
  IMAGES.MOCKUP_5,
  IMAGES.MOCKUP_6,
  IMAGES.MOCKUP_7,
  IMAGES.MOCKUP_8,
];

const fadeInUp: any = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] },
  },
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

function TiltImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useMotionTemplate`${mouseYSpring}deg`;
  const rotateY = useMotionTemplate`${mouseXSpring}deg`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct * 20); // max rotation 10 deg
    y.set(yPct * -20); // max rotation -10 deg
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden cursor-crosshair transform-gpu flex items-center justify-center bg-[#10002b] ${className}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="w-full h-full relative"
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          scale: 1.05,
        }}
      >
        <ExternalImage loading="lazy" decoding="async" src={src} alt={alt} className="w-full h-full object-contain"  {...imageDimensionsFor(src)}/>
        {/* subtle reflection */}
        <motion.div
          className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-[#c77dff]/20 to-transparent mix-blend-overlay"
          style={{
            opacity: useMotionTemplate`${useSpring(useMotionValue(x.get() ? 1 : 0))}`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}

function SpotlightImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const springConfig = { damping: 40, stiffness: 200, mass: 0.5 };

  const mouseXV = useMotionValue(-1000);
  const mouseYV = useMotionValue(-1000);

  const mouseX = useSpring(mouseXV, springConfig);
  const mouseY = useSpring(mouseYV, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseXV.set(e.clientX - rect.left);
    mouseYV.set(e.clientY - rect.top);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    const rect = e.currentTarget.getBoundingClientRect();
    mouseXV.set(e.clientX - rect.left);
    mouseYV.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden group bg-[#0e0018] cursor-crosshair ${className}`}
    >
      {/* Keep the complete photograph visible on touch screens. */}
      <ExternalImage
        src={src}
        loading="lazy"
        decoding="async"
        alt={alt}
        className="absolute inset-0 w-full h-full object-contain transition-opacity duration-1000"
       {...imageDimensionsFor(src)}/>

      {/* Spotlight Layer */}
      <motion.div
        className="absolute inset-0 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        <motion.div
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            maskImage: useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, black 30%, transparent 100%)`,
            WebkitMaskImage: useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, black 30%, transparent 100%)`,
          }}
        >
        <img loading="lazy" decoding="async" src={src} alt="" className="w-full h-full object-contain"  {...imageDimensionsFor(src)}/>
        </motion.div>

        {/* Subtle Glow behind the mask */}
        <motion.div
          className="absolute origin-top-left pointer-events-none"
          style={{
            width: 500,
            height: 500,
            x: useMotionTemplate`calc(${mouseX}px - 250px)`,
            y: useMotionTemplate`calc(${mouseY}px - 250px)`,
          }}
        >
           <div className="w-full h-full bg-[#9d4edd] rounded-full blur-[80px] mix-blend-overlay opacity-40" />
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function KuromiProject() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <PageTransition>
    <div className="bg-[#030303] overflow-x-hidden relative">
    <div
      ref={containerRef}
      className="bg-[#05000a] min-h-screen text-[#EAEAEA] font-sans selection:bg-[#9d4edd] selection:text-white relative z-10"
    >
      <CustomCursor color="#9d4edd" />
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#c77dff] origin-left z-50 mix-blend-screen"
        style={{ scaleX }}
      />

      {/* Nav */}
      <ProjectNav title="Kuromi" sections={{
        "context": "Context", "inspiration": "Inspiration", "gallery": "Gallery", "mockups": "Mockups", "contact": "Contact"
      }} />

      <main className="case-main kuromiproject px-6 md:px-16 container mx-auto max-w-[1600px] pt-40 pb-40">
        {/* Hero Section */}
        <section className="min-h-[80vh] flex flex-col justify-center relative">
          {/* Subtle background text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] md:text-[20rem] font-serif font-bold text-[#10002b] whitespace-nowrap opacity-50 select-none z-0">
            8BITDO
          </div>
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerContainer}
            className="w-full relative z-10"
          >
            <motion.div variants={fadeInUp} className="mb-8 flex">
              <span className="px-4 py-2 rounded-full border border-[#9d4edd]/30 text-[#e0aaff] bg-[#3c096c]/20 text-[11px] font-mono tracking-[0.2em] uppercase backdrop-blur-md">
                Product Communication Focus
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-6xl md:text-[9.8rem] font-serif font-bold tracking-tighter leading-[0.8] text-white mb-12 mix-blend-exclusion"
            >
              8BITDO x <br />
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2px #c77dff" }}
              >
                KUROMI
              </span>
            </motion.h1>

            <motion.div variants={fadeInUp} className="mt-8 relative z-20">
               <span className="px-5 py-2 rounded-full border border-[#c77dff]/20 bg-[#c77dff]/5 text-[#c77dff]/80 text-sm font-mono backdrop-blur-sm tracking-wide shadow-lg">
                  Group, 2 weeks, 2026
               </span>
            </motion.div>

            <div className="grid grid-cols-1 gap-10 mt-20">
              <motion.div
                variants={fadeInUp}
                className="text-lg md:text-xl text-[#e0aaff]/60 font-mono leading-relaxed max-w-3xl"
              >
                An evocative photoshoot blending 8BitDo's retro gaming precision
                with Kuromi's rebellious purples and deep blacks. Revealing the
                character of the product through curated lighting and
                composition.
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* The Brands - Intro & Context */}
        <section id="context" className="pt-20 lg:pt-40">
           <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8 mb-20">
             <span className="text-[#c77dff] font-mono text-[11px] tracking-[0.2em] uppercase shrink-0">
               [ Phase 01 ]
             </span>
             <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
               context.
             </h2>
           </motion.div>
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.48 }}
              >
                 <h2 className="text-4xl md:text-6xl font-serif font-bold text-white tracking-tight mb-8">
                    Two Worlds <br /><span className="text-[#c77dff] italic">Collide.</span>
                 </h2>
                 <p className="text-[#e0aaff]/90 font-mono text-sm leading-relaxed mb-6">
                    <strong className="text-white font-serif tracking-widest uppercase">8BitDo</strong> is renowned for its immaculate retro-gaming hardware. Precision, nostalgia, and build quality define their DNA. Their visual language is typically sterile, technical, and grounded in classic gaming tropes.
                 </p>
                 <p className="text-[#e0aaff]/90 font-mono text-sm leading-relaxed mb-6">
                    <strong className="text-white font-serif tracking-widest uppercase">Kuromi</strong>, the rebellious counterpart in the Sanrio universe, brings a chaotic, edgy, yet undeniably cute energy. She represents the "punk" side of kawaii culture.
                 </p>
                 <p className="text-[#e0aaff]/90 font-mono text-base leading-relaxed">
                    <strong>Why this makes sense:</strong> Gamers today aren't just looking for performance; they want hardware that reflects their personality. This collaboration bridges the gap between high-performance tech and expressive pop-culture aesthetics, creating a peripheral that is both a tool and a statement piece.
                 </p>
              </motion.div>
              <div className="grid grid-cols-2 gap-4 h-[400px] lg:h-[500px]">
                 <motion.div
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.48 }}
                   className="rounded-lg overflow-hidden border border-[#3c096c]/30 h-full mt-12 bg-white p-8 flex items-center justify-center"
                 >
                   <ExternalImage loading="lazy" decoding="async" src="https://i.postimg.cc/C13RV675/34197312-328091271059402-6840253585209425920-n.jpg" alt="8BitDo Controller" className="w-full h-auto object-contain"  {...imageDimensionsFor("https://i.postimg.cc/C13RV675/34197312-328091271059402-6840253585209425920-n.jpg")}/>
                 </motion.div>
                 <motion.div
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   transition={{ duration: 0.48, delay: 0.2 }}
                   className="rounded-lg overflow-hidden border border-[#3c096c]/30 h-full mb-12"
                 >
                   <ExternalImage loading="lazy" decoding="async" src="https://i.postimg.cc/kXy0rRMv/download.jpg" alt="Kuromi Aesthetic" className="w-full h-full object-cover"  {...imageDimensionsFor("https://i.postimg.cc/kXy0rRMv/download.jpg")}/>
                 </motion.div>
              </div>
           </div>
        </section>

        {/* 8BitDo Brand Language */}
        <section className="pt-40">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.48 }}
             className="max-w-4xl mb-16"
           >
              <h3 className="text-3xl font-serif text-white mb-6">Current 8BitDo Brand Language</h3>
              <p className="text-[#e0aaff]/90 font-mono text-sm leading-relaxed">
                 Before reinventing the wheel, we analyzed where 8BitDo stands. Their current photography is clean, brightly lit, and deeply focused on the product silhouette against neutral backdrops. It's safe, professional, and undeniably effective for conveying quality, but lacks emotional punch.
              </p>
           </motion.div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-auto md:h-[400px]">
              {[
                  "https://i.postimg.cc/BQM1jNQp/04-xl.jpg",
                  "https://i.postimg.cc/2SyLhvV4/1-(1).jpg",
                  "https://i.postimg.cc/2SyLhvVQ/slide-15.jpg",
                  "https://i.postimg.cc/cLCtwYr7/slide-7.jpg"
              ].map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="rounded-lg overflow-hidden border border-white/10 hover:opacity-100 transition-opacity h-[300px] md:h-[400px]"
                >
                   <ExternalImage loading="lazy" decoding="async" src={img} alt={`8BitDo Standard ${i+1}`} className="w-full h-full object-cover"  {...imageDimensionsFor(img)}/>
                </motion.div>
              ))}
           </div>
        </section>

        {/* Moodboard */}
        <section id="inspiration" className="pt-40">
           <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.48 }}
             className="w-full mb-16"
           >
              <div className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8 mb-6">
                <span className="text-[#c77dff] font-mono text-[11px] tracking-[0.2em] uppercase shrink-0">
                  [ Phase 02 ]
                </span>
                <div className="flex flex-col gap-6">
                  <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                    inspiration.
                  </h2>
                  <p className="text-[#e0aaff]/90 font-mono text-sm leading-relaxed max-w-xl text-left">
                     To bring Kuromi into this world, we leaned into vaporwave aesthetics, cyberpunk lighting, and high-fashion editorial portraiture. We wanted deep purples, dramatic shadows, and neon highlights to make the product feel less like a tool and more like an artifact of a vibrant subculture.
                  </p>
                </div>
              </div>
           </motion.div>

           <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
             className="w-full max-h-[70svh] md:h-[60vh] rounded-lg overflow-hidden border border-[#9d4edd]/30"
           >
              <ExternalImage loading="lazy" decoding="async" src="https://i.postimg.cc/g2bkkZ3N/Group-54.png" alt="Moodboard" className="block w-full h-auto max-h-[70svh] object-contain md:h-full md:object-cover"  {...imageDimensionsFor("https://i.postimg.cc/g2bkkZ3N/Group-54.png")}/>
           </motion.div>
        </section>

        {/* Hero Interactive Image - Moving this to be the start of our photos */}
        <motion.section
          id="our-photos"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="pt-40"
        >
          <div className="w-full h-[60vh] md:h-[80vh] rounded-lg overflow-hidden border border-[#9d4edd]/10 ">
            <SpotlightImage
              src={IMAGES.HERO}
              alt="Kuromi Hero Edit"
              className="w-full h-full"
            />
          </div>
          <p className="text-center text-[#e0aaff] text-xs font-mono tracking-[0.3em] uppercase mt-6">
            [ Explore the Details — Hover & Reveal ]
          </p>
        </motion.section>

        {/* Photoshoot */}
        <section id="gallery" className="pt-60 pb-32">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-32"
          >
            <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
              <span className="text-[#c77dff] font-mono text-[11px] tracking-[0.2em] uppercase shrink-0">
                [ Phase 03 ]
              </span>
              <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                gallery.
              </h2>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
              {[
                { src: IMAGES.AESTHETIC_1, alt: "Primary Styling" },
                { src: IMAGES.AESTHETIC_2, alt: "Secondary Styling" },
                { src: IMAGES.DETAIL_1, alt: "Controller Macro" },
                { src: IMAGES.DETAIL_2, alt: "D-Pad Close-up" },
                { src: IMAGES.DETAIL_3, alt: "Button Close-up" },
                { src: IMAGES.COMP_1, alt: "Composition" },
                { src: IMAGES.COMP_2, alt: "Composition Overview" }
              ].map((img, idx) => (
                <motion.button type="button"
                  key={idx}
                  variants={fadeInUp}
                  className="w-full md:w-[calc(50%-1rem)] rounded-md overflow-hidden cursor-zoom-in group"
                  onClick={() => setLightboxIndex(idx)}
                >
                  <ExternalImage interactive
                    loading="lazy" decoding="async" src={img.src}
                    alt={img.alt}
                    className="w-full h-auto object-contain transition-transform duration-700"
                   {...imageDimensionsFor(img.src)}/>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Mockups */}
        <section id="mockups" className="pt-32 pb-40">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="space-y-32"
          >
            <motion.div variants={fadeInUp} className="w-full flex flex-col md:flex-row items-baseline gap-4 md:gap-16 border-t border-white/20 pt-8">
              <span className="text-[#c77dff] font-mono text-[11px] tracking-[0.2em] uppercase shrink-0">
                [ Phase 04 ]
              </span>
              <h2 className="text-4xl md:text-[5rem] font-sans font-light text-white tracking-tighter lowercase leading-none">
                mockups.
              </h2>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
              {[
                { src: IMAGES.MOCKUP_1, alt: "Mockup 1" },
                { src: IMAGES.MOCKUP_2, alt: "Mockup 2" },
                { src: IMAGES.MOCKUP_3, alt: "Mockup 3" },
                { src: IMAGES.MOCKUP_4, alt: "Mockup 4" },
                { src: IMAGES.MOCKUP_5, alt: "Mockup 5" },
                { src: IMAGES.MOCKUP_6, alt: "Mockup 6" },
                { src: IMAGES.MOCKUP_7, alt: "Mockup 7" },
                { src: IMAGES.MOCKUP_8, alt: "Mockup 8" }
              ].map((img, idx) => (
                <motion.button type="button"
                  key={`mockup-${idx}`}
                  variants={fadeInUp}
                  className="w-full md:w-[calc(50%-1rem)] rounded-md overflow-hidden cursor-zoom-in group"
                  onClick={() => setLightboxIndex(idx + 7)}
                >
                  <ExternalImage interactive
                    loading="lazy" decoding="async" src={img.src}
                    alt={img.alt}
                    className="w-full h-auto object-contain transition-transform duration-700"
                   {...imageDimensionsFor(img.src)}/>
                </motion.button>
              ))}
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
           className="bg-[#111111]/80 backdrop-blur-md border border-white/5 p-10 md:p-16 rounded-lg"
         >
            <h3 className="text-3xl font-sans text-white mb-6 tracking-tight">Takeaways</h3>
            <p className="text-[#e0aaff]/90 text-lg leading-relaxed font-mono">
               I got to explore so much about the professional camera, its settings, shutter speed, exposure etc. I also got to learn what lightning and backdrop goes well for a specific shoot, overall it was a very enjoyable and fun experience
            </p>
         </motion.div>
      </section>

      {/* Global Footer / CTA */}
      <section id="contact" className="mt-0 py-40 bg-[#05000a] flex flex-col items-center justify-center text-center px-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-[#9d4edd]/30 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(157,78,221,0.05)_0%,transparent_70%)] pointer-events-none" />

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           className="space-y-16 z-10"
         >
           <a href="mailto:designby.pratham@gmail.com" className="text-white/70 font-mono tracking-widest text-xs uppercase mb-8 block hover:text-[#9d4edd] transition-colors">
              designby.pratham@gmail.com
           </a>
           <h2 className="text-7xl md:text-[11rem] font-serif font-bold text-white tracking-tighter leading-[0.8] mb-12">
            Crafting <br />{" "}
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "2px #c77dff" }}
            >
              Tomorrow.
            </span>
          </h2>
        </motion.div>

        <div className="mt-40 w-full max-w-screen-2xl px-8 flex flex-col md:flex-row justify-center items-center gap-12 text-white/65 z-10 relative pointer-events-auto">
          <span className="text-[11px] uppercase tracking-[0.4em] font-bold">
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
                className="flex items-center gap-3 hover:text-white hover:text-[#9d4edd] transition-colors group"
              >
                <social.icon className="w-5 h-5 z-10" />
                <span className="text-[11px] font-bold tracking-widest z-10">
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
          id="disco"
          title="G-400"
          category="UI/UX & Hardware Redesign"
          image="/images/g400/renders/render_1.webp"
          link="/project/disco"
          color="#D49A1D"
        />
      </div>
      {lightboxIndex !== null && <Viewer src={ALL_GALLERY_IMAGES[lightboxIndex]} alt={"Kuromi gallery image " + (lightboxIndex + 1)} close={() => setLightboxIndex(null)} step={by => setLightboxIndex((lightboxIndex + by + ALL_GALLERY_IMAGES.length) % ALL_GALLERY_IMAGES.length)} />}
    </div>
    </div>
    </PageTransition>
  );
}
