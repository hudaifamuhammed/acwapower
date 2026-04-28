import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronRight, Zap, Droplets, Wind, Flame } from 'lucide-react';

const sectors = [
  {
    icon: Zap,
    title: 'Power Generation',
    desc: 'We develop, invest in, and operate power generation plants using conventional and renewable sources, providing reliable electricity to millions.',
    stat: '30+ GW',
    statLabel: 'Power Capacity',
    color: '#D2F17E',
    bg: 'from-white to-gray-50',
  },
  {
    icon: Droplets,
    title: 'Water Desalination',
    desc: 'Our desalination projects provide critical water infrastructure, delivering clean water solutions to water-scarce regions across the globe.',
    stat: '7.1 Mm³/day',
    statLabel: 'Water Production',
    color: '#4FC3F7',
    bg: 'from-white to-gray-50',
  },
  {
    icon: Wind,
    title: 'Renewable Energy',
    desc: 'Solar, wind, and hybrid renewable projects form the backbone of our transition to a sustainable energy future with zero-carbon targets.',
    stat: '23+ GW',
    statLabel: 'Renewable Capacity',
    color: '#A5D6A7',
    bg: 'from-white to-gray-50',
  },
  {
    icon: Flame,
    title: 'Green Hydrogen',
    desc: 'We are pioneering large-scale green hydrogen production, driving the decarbonisation of hard-to-abate sectors globally.',
    stat: '2.2 GW',
    statLabel: 'Electrolyser Capacity',
    color: '#EF9A9A',
    bg: 'from-white to-gray-50',
  },
];

export default function WhatWeDo() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-gray-50 py-24">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="max-w-xl mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
            className="text-lime-600 text-xs font-bold uppercase tracking-[4px] mb-3">
            What We Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
            className="text-navy-900 font-black leading-tight mb-4"
            style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Shaping the Energy &amp;<br />Water of Tomorrow
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}
            className="text-gray-600 text-sm leading-relaxed">
            From conventional power to cutting-edge renewables and green hydrogen, ACWA Power covers the full spectrum of energy transition.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {sectors.map((sector, i) => {
            const Icon = sector.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i + 0.3, duration: 0.6 }}
                className={`bg-gradient-to-b ${sector.bg} p-8 group cursor-pointer relative overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 rounded-sm`}>
                {/* Icon */}
                <div className="mb-6 w-12 h-12 flex items-center justify-center border border-gray-100 bg-white group-hover:border-opacity-50 transition-colors shadow-sm rounded-full"
                  style={{ borderColor: sector.color + '40' }}>
                  <Icon size={22} style={{ color: sector.color }} />
                </div>

                {/* Title */}
                <h3 className="text-navy-900 font-bold text-lg mb-3 leading-tight">{sector.title}</h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed mb-8">{sector.desc}</p>

                {/* Stat */}
                <div className="mt-auto">
                  <div className="font-black text-2xl mb-1" style={{ color: sector.color }}>{sector.stat}</div>
                  <div className="text-gray-500 text-xs uppercase tracking-wide">{sector.statLabel}</div>
                </div>

                {/* CTA */}
                <div className="mt-6 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide group-hover:gap-4 transition-all duration-300"
                  style={{ color: sector.color }}>
                  Learn More <ChevronRight size={14} />
                </div>

                {/* Bottom border accent */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: sector.color }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
