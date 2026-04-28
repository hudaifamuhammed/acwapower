import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 250, suffix: '+', label: 'Assets in Portfolio', desc: 'Across power and water' },
  { value: 41, suffix: '', label: 'Countries', desc: 'Global footprint' },
  { value: 56.4, suffix: 'GW', label: 'Total Power Capacity', desc: 'In operation & development', decimal: true },
  { value: 7.1, suffix: 'Mm³/day', label: 'Water Production', desc: 'Desalination capacity', decimal: true },
  { value: 76, suffix: 'bn', label: 'USD Project Value', desc: 'Total portfolio value', prefix: '$' },
];

function CountUp({ target, suffix, prefix, decimal, inView }) {
  const [count, setCount] = useState(0);
  const duration = 2000;

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(decimal ? Math.round(start * 10) / 10 : Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, decimal]);

  return (
    <span>
      {prefix}{decimal ? count.toFixed(1) : count}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section ref={ref} className="bg-navy-900 py-20">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="text-lime-400 text-xs font-bold uppercase tracking-[4px] mb-3">
              Our Impact in Numbers
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
              className="text-white font-black leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              A Global Leader in<br />Clean Energy & Water
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}
            className="text-gray-400 text-sm leading-relaxed max-w-sm">
            ACWA Power is a leading developer, investor and operator of power generation, water desalination and green hydrogen projects.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-px bg-white/10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i + 0.3 }}
              className="bg-navy-900 px-6 py-8 group hover:bg-navy-800 transition-colors duration-300 cursor-default">
              <div className="text-lime-400 font-black mb-2"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', lineHeight: 1 }}>
                <CountUp
                  target={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                  decimal={stat.decimal}
                  inView={inView}
                />
              </div>
              <div className="text-white font-bold text-sm mb-1">{stat.label}</div>
              <div className="text-gray-500 text-xs">{stat.desc}</div>
              <div className="mt-4 w-8 h-0.5 bg-lime-400 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
