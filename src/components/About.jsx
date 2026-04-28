import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronRight, Award, Globe, Users, TrendingUp } from 'lucide-react';
import aboutImg from '../assets/about_corporate.png';

const pillars = [
  { icon: Globe, title: 'Global Reach', desc: '41 countries with active presence and growing international portfolio' },
  { icon: Users, title: 'People First', desc: 'A diverse workforce of 5,000+ professionals committed to excellence' },
  { icon: Award, title: 'Award Winning', desc: 'Recognized globally for project excellence and sustainable practices' },
  { icon: TrendingUp, title: 'Strong Returns', desc: 'Consistent value creation with robust financial performance' },
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-white py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="text-lime-600 text-xs font-bold uppercase tracking-[4px] mb-4">
              Who We Are
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
              className="text-navy-900 font-black leading-tight mb-6"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Powering Progress,<br />Sustaining the Future
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}
              className="text-gray-600 text-base leading-relaxed mb-6">
              ACWA Power is a leading Saudi developer, investor, and operator of power generation and desalinated water production plants. Listed on the Saudi Exchange (Tadawul), we are one of the world's foremost private utilities.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.35 }}
              className="text-gray-500 text-sm leading-relaxed mb-10">
              With operations spanning emerging and established markets across Asia, Africa, the Middle East, and Europe, ACWA Power consistently delivers power and water at the lowest possible cost per unit of output, demonstrating that sustainability and economic efficiency go hand in hand.
            </motion.p>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {pillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.1 * i + 0.4 }}
                    className="flex gap-4 group">
                    <div className="flex-shrink-0 w-10 h-10 bg-navy-900 flex items-center justify-center group-hover:bg-lime-400 transition-colors duration-300">
                      <Icon size={18} className="text-lime-400 group-hover:text-navy-900 transition-colors duration-300" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-navy-900 mb-1">{pillar.title}</h4>
                      <p className="text-gray-500 text-xs leading-relaxed">{pillar.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.a
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.7 }}
              href="#about"
              className="inline-flex items-center gap-3 bg-navy-900 text-white text-sm font-bold px-8 py-4 hover:bg-lime-400 hover:text-navy-900 transition-all duration-300 group">
              Discover Our Story
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="relative">
            {/* Main large block */}
            <div className="relative bg-navy-900 h-80 lg:h-[500px] overflow-hidden">
              <img src={aboutImg} alt="About ACWA" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-black/20" />
              {/* Content inside box */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center gap-8 p-12">
                <div className="text-center">
                  <div className="text-lime-400 font-black text-7xl mb-2">20+</div>
                  <div className="text-white font-bold text-lg">Years of Excellence</div>
                  <div className="text-gray-400 text-sm mt-2">Since 2004</div>
                </div>
                <div className="w-full h-px bg-white/10" />
                <div className="grid grid-cols-2 gap-8 w-full">
                  <div className="text-center">
                    <div className="text-lime-400 font-black text-3xl">SAR 95bn</div>
                    <div className="text-gray-300 text-xs mt-1">Market Capitalization</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lime-400 font-black text-3xl">5,000+</div>
                    <div className="text-gray-300 text-xs mt-1">Employees Worldwide</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 bg-lime-400 p-6 shadow-2xl">
              <div className="text-navy-900 font-black text-3xl">Tadawul</div>
              <div className="text-navy-900/70 text-xs font-semibold mt-1">Listed on Saudi Exchange</div>
              <div className="text-navy-900 font-bold text-sm mt-2">Ticker: 2082</div>
            </div>

            {/* Accent line */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-lime-400 opacity-30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
