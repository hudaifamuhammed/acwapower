import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import heroRenewable from '../assets/hero_renewable.png';
import heroHydrogen from '../assets/hero_hydrogen.png';
import heroWater from '../assets/hero_water.png';

const slides = [
  {
    id: 1,
    tag: 'Renewable Energy',
    title: 'Driving a\nSustainable\nFuture',
    subtitle: 'We develop, invest in, and operate power generation and desalinated water production plants across emerging and established markets.',
    cta: 'Explore Our Work',
    ctaLink: '#projects',
    img: heroRenewable,
    accent: 'Energy for Generations',
  },
  {
    id: 2,
    tag: 'Green Hydrogen',
    title: 'Pioneering\nGreen\nHydrogen',
    subtitle: 'ACWA Power is at the forefront of green hydrogen production, enabling a decarbonised global energy system.',
    cta: 'Learn More',
    ctaLink: '#hydrogen',
    img: heroHydrogen,
    accent: 'NEOM Green Hydrogen',
  },
  {
    id: 3,
    tag: 'Water Desalination',
    title: 'Securing\nWater for\nMillions',
    subtitle: 'ACWA Power delivers critical water infrastructure enabling access to clean water across water-scarce regions worldwide.',
    cta: 'Discover Projects',
    ctaLink: '#water',
    img: heroWater,
    accent: 'Sustainable Water Solutions',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const prev = () => setCurrent((p) => (p - 1 + slides.length) % slides.length);
  const next = () => setCurrent((p) => (p + 1) % slides.length);

  const slide = slides[current];

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background gradient */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
        >
          <img src={slide.img} alt="Background" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" /> {/* Minimal dark gradient overlay */}
        </motion.div>
      </AnimatePresence>

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-5"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      {/* Geometric shapes */}
      <div className="absolute right-0 top-0 w-1/2 h-full overflow-hidden pointer-events-none">
        <div className="absolute right-[-10%] top-[-10%] w-[120%] h-[120%] opacity-10">
          <svg viewBox="0 0 600 600" className="w-full h-full">
            <circle cx="300" cy="300" r="280" fill="none" stroke="#D0E154" strokeWidth="1" />
            <circle cx="300" cy="300" r="200" fill="none" stroke="#D0E154" strokeWidth="0.5" />
            <circle cx="300" cy="300" r="120" fill="none" stroke="#D0E154" strokeWidth="0.5" />
            <line x1="20" y1="300" x2="580" y2="300" stroke="#D0E154" strokeWidth="0.5" />
            <line x1="300" y1="20" x2="300" y2="580" stroke="#D0E154" strokeWidth="0.5" />
          </svg>
        </div>
      </div>

      {/* Lime accent bar */}
      <div className="absolute left-0 top-0 w-1 h-full bg-lime-400" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-[1400px] mx-auto px-8 lg:px-16 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="max-w-3xl">
              {/* Tag */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3 mb-6">
                <div className="w-8 h-px bg-lime-400" />
                <span className="text-lime-400 text-xs font-bold uppercase tracking-[3px]">{slide.tag}</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white font-black leading-none mb-6"
                style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', whiteSpace: 'pre-line' }}>
                {slide.title}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-gray-300 text-base md:text-lg leading-relaxed mb-10 max-w-xl">
                {slide.subtitle}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-4 items-center">
                <a href={slide.ctaLink}
                  className="inline-flex items-center gap-2 bg-lime-400 text-black text-sm font-bold px-8 py-4 hover:bg-lime-500 transition-all duration-300 tracking-wide uppercase">
                  {slide.cta}
                  <ChevronRight size={16} />
                </a>
                <button className="flex items-center gap-2 text-white text-sm font-semibold border border-white/30 px-6 py-4 hover:border-lime-400 hover:text-lime-400 transition-all duration-300">
                  <Play size={14} fill="currentColor" />
                  Watch Video
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide controls */}
      <div className="absolute bottom-10 left-8 lg:left-16 z-20 flex items-center gap-6">
        <button onClick={prev} className="w-10 h-10 border border-white/30 text-white hover:border-lime-400 hover:text-lime-400 flex items-center justify-center transition-all duration-200">
          <ChevronLeft size={18} />
        </button>
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`transition-all duration-300 ${i === current ? 'w-8 h-1 bg-lime-400' : 'w-4 h-1 bg-white/30 hover:bg-white/60'}`} />
          ))}
        </div>
        <button onClick={next} className="w-10 h-10 border border-white/30 text-white hover:border-lime-400 hover:text-lime-400 flex items-center justify-center transition-all duration-200">
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-10 right-8 lg:right-16 z-20 text-white/50 text-sm font-mono">
        <span className="text-lime-400 font-bold text-lg">{String(current + 1).padStart(2, '0')}</span>
        <span className="mx-2">/</span>
        <span>{String(slides.length).padStart(2, '0')}</span>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2">
        <span className="text-white/40 text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
