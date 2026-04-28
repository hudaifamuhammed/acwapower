import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronRight, Leaf, Sun, Wind, Droplets } from 'lucide-react';

const goals = [
  { icon: Sun, value: '70%', label: 'Renewables by 2030', color: '#FFD54F' },
  { icon: Leaf, label: 'Net Zero by 2050', value: '0', suffix: 'CO₂', color: '#A5D6A7' },
  { icon: Wind, value: '23 GW', label: 'Clean Capacity', color: '#4FC3F7' },
  { icon: Droplets, value: '100%', label: 'Water Recycled', color: '#80DEEA' },
];

export default function Sustainability() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="relative bg-white py-24 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg className="w-full h-full" viewBox="0 0 1400 600" preserveAspectRatio="xMidYMid slice">
          <circle cx="700" cy="300" r="500" fill="none" stroke="#D0E154" strokeWidth="1" />
          <circle cx="700" cy="300" r="350" fill="none" stroke="#D0E154" strokeWidth="0.5" />
          <circle cx="700" cy="300" r="200" fill="none" stroke="#D0E154" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="text-lime-600 text-xs font-bold uppercase tracking-[4px] mb-4">
              Sustainability
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
              className="text-navy-900 font-black leading-tight mb-6"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Committed to a<br />
              <span className="text-lime-500">Sustainable</span> Tomorrow
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}
              className="text-gray-600 leading-relaxed mb-6 text-base">
              At ACWA Power, sustainability is at the core of everything we do. Our ESG framework ensures that every project we undertake contributes positively to the communities we serve, the environment we protect, and the economies we power.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.35 }}
              className="text-gray-500 leading-relaxed mb-10 text-sm">
              We are committed to transitioning towards a 70% renewable energy portfolio by 2030 and achieving net-zero emissions by 2050, setting the benchmark for the global energy industry.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4">
              <a href="#sustainability"
                className="inline-flex items-center gap-2 bg-lime-400 text-black text-sm font-bold px-8 py-4 hover:bg-lime-500 transition-all duration-300 group">
                ESG Framework <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#esg-report"
                className="inline-flex items-center gap-2 border border-gray-300 text-navy-900 text-sm font-bold px-8 py-4 hover:border-lime-500 hover:text-lime-600 transition-all duration-300">
                Download Report
              </a>
            </motion.div>
          </div>

          {/* Right: Goals grid */}
          <div className="grid grid-cols-2 gap-4">
            {goals.map((goal, i) => {
              const Icon = goal.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.15 * i + 0.4 }}
                  className="bg-gray-50 border border-gray-100 p-6 hover:border-lime-400 hover:bg-white hover:shadow-lg transition-all duration-300 group">
                  <Icon size={24} className="mb-4" style={{ color: goal.color }} />
                  <div className="font-black text-2xl text-navy-900 mb-1">
                    {goal.value}
                    {goal.suffix && <span className="text-sm ml-1" style={{ color: goal.color }}>{goal.suffix}</span>}
                  </div>
                  <div className="text-gray-500 text-xs font-medium">{goal.label}</div>
                  <div className="mt-4 w-6 h-0.5 group-hover:w-full transition-all duration-500" style={{ background: goal.color }} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom ESG bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-100 border-t border-gray-100">
          {[
            { letter: 'E', title: 'Environmental', desc: 'Reducing emissions, protecting biodiversity, and advancing clean energy transition.' },
            { letter: 'S', title: 'Social', desc: 'Empowering communities, ensuring safety, and creating inclusive employment opportunities.' },
            { letter: 'G', title: 'Governance', desc: 'Upholding integrity, transparency, and ethical business practices across all operations.' },
          ].map((esg, i) => (
            <div key={i} className="bg-white px-8 py-8 group hover:bg-gray-50 transition-colors">
              <div className="text-lime-500 font-black text-5xl mb-4 opacity-30 group-hover:opacity-100 transition-opacity">{esg.letter}</div>
              <h4 className="text-navy-900 font-bold text-lg mb-2">{esg.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{esg.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
