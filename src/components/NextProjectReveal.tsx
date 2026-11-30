import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface NextProjectProps {
  id: string;
  title: string;
  category: string;
  image: string;
  link: string;
  color?: string;
}

export default function NextProjectReveal({ title, category, image, link, color = "#ffffff" }: NextProjectProps) {
  return (
    <div className="h-screen w-full bg-[#030303] overflow-hidden flex flex-col justify-center items-center relative">
       <div className="absolute inset-0 z-0 pointer-events-none">
         <img loading="lazy" decoding="async" src={image} alt={title} className="w-full h-full object-cover opacity-30 mix-blend-luminosity brightness-50" />
         <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/50 to-transparent" />
       </div>

       <Link to={link} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="z-10 group flex flex-col items-center justify-center text-center w-full h-full cursor-pointer relative pt-20">
         <div className="flex flex-col items-center group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <span className="text-xs md:text-sm font-mono uppercase tracking-[0.3em] text-white/50 mb-6 group-hover:text-white transition-colors duration-500">
              Next Project
            </span>
            <h2 className="text-6xl md:text-[8rem] lg:text-[12rem] font-sans font-black uppercase tracking-tighter leading-none mb-6">
              <span className="text-transparent" style={{ WebkitTextStroke: `2px ${color}` }}>{title}</span>
            </h2>
            <span className="text-sm font-mono text-white/40 uppercase tracking-widest">{category}</span>
         </div>
         
         <div className="absolute bottom-12 w-full flex justify-center">
            <span className="text-[10px] font-mono tracking-widest uppercase text-white/20 group-hover:text-white/80 transition-colors">Click to explore</span>
         </div>
       </Link>
    </div>
  );
}
