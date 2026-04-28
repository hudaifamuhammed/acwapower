import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronRight, Briefcase, Users, Award, BookOpen } from 'lucide-react';
import careersImg from '../assets/careers_team.png';

export default function Careers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const perks = [
    { icon: Briefcase, title: 'Global Opportunities', desc: 'Work across 41 countries with diverse international projects' },
    { icon: Users, title: 'Inclusive Culture', desc: 'A diverse, multicultural team that values every voice' },
    { icon: Award, title: 'Growth & Development', desc: 'World-class learning programs and career progression paths' },
    { icon: BookOpen, title: 'Competitive Benefits', desc: 'Industry-leading compensation, health, and wellbeing packages' },
  ];

  return (
    <section ref={ref} className="bg-white py-24">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="relative order-2 lg:order-1">
            <div className="relative p-10 overflow-hidden shadow-xl rounded-sm">
              <img src={careersImg} alt="Careers" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-bl from-black/80 via-black/50 to-black/20" />
              {/* Content */}
              <div className="relative z-10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-lime-400 opacity-5 rounded-full -translate-y-1/2 translate-x-1/2" />

              <div className="text-lime-400 font-black text-8xl opacity-10 absolute top-4 right-6 leading-none select-none">
                ACWA
              </div>

              <p className="text-lime-400 text-xs font-bold uppercase tracking-[4px] mb-4">Join Our Team</p>
              <h3 className="text-white font-black text-3xl leading-tight mb-6">Build the Energy<br />Future With Us</h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                We're always looking for talented, passionate individuals who want to make a real difference in the world's energy and water landscape.
              </p>

              <div className="space-y-4 mb-8">
                {['Engineers & Technical Experts', 'Finance & Investment Professionals', 'Operations & Maintenance Specialists', 'Corporate & Support Functions'].map((role, i) => (
                  <div key={i} className="flex items-center gap-3 text-gray-300 text-sm">
                    <div className="w-1.5 h-1.5 bg-lime-400 flex-shrink-0" />
                    {role}
                  </div>
                ))}
              </div>

              <a href="#careers"
                className="inline-flex items-center gap-2 bg-lime-400 text-navy-900 text-sm font-bold px-8 py-4 hover:bg-lime-500 transition-all duration-300 group">
                Explore Careers
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              </div>
            </div>
          </motion.div>

          {/* Right perks */}
          <div className="order-1 lg:order-2">
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="text-lime-400 text-xs font-bold uppercase tracking-[4px] mb-3">
              Careers at ACWA Power
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
              className="text-navy-900 font-black leading-tight mb-10"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Shape Tomorrow's<br />Energy Landscape
            </motion.h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {perks.map((perk, i) => {
                const Icon = perk.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.15 * i + 0.3 }}
                    className="group">
                    <div className="w-12 h-12 border border-gray-200 group-hover:border-lime-600 flex items-center justify-center mb-4 transition-colors rounded-sm">
                      <Icon size={20} className="text-lime-600" />
                    </div>
                    <h4 className="text-navy-900 font-bold mb-2">{perk.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{perk.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
