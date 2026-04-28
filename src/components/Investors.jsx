import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, BarChart2, DollarSign, ChevronRight } from 'lucide-react';

const highlights = [
  { icon: TrendingUp, label: 'Revenue Growth', value: '+18%', sub: 'YoY 2023', color: '#D0E154' },
  { icon: BarChart2, label: 'EBITDA', value: 'SAR 7.1bn', sub: 'FY 2023', color: '#4FC3F7' },
  { icon: DollarSign, label: 'Net Income', value: 'SAR 1.8bn', sub: 'FY 2023', color: '#A5D6A7' },
];

export default function Investors() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-white py-24">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="text-lime-500 text-xs font-bold uppercase tracking-[4px] mb-3">
              Investors
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
              className="text-navy-900 font-black leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Investor Relations
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}
            href="#investors"
            className="flex items-center gap-2 text-navy-900 text-sm font-bold uppercase tracking-wide group hover:text-lime-600 transition-colors">
            Explore Investor Hub <ChevronRight size={16} />
          </motion.a>
        </div>

        {/* Financial highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {highlights.map((h, i) => {
            const Icon = h.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i + 0.3 }}
                className="border border-gray-200 p-8 group hover:border-navy-900 hover:-translate-y-1 transition-all duration-300 cursor-default">
                <div className="flex items-start justify-between mb-6">
                  <Icon size={24} style={{ color: h.color }} />
                  <span className="text-xs text-gray-400 font-medium">{h.sub}</span>
                </div>
                <div className="font-black text-3xl text-navy-900 mb-2">{h.value}</div>
                <div className="text-gray-500 text-sm">{h.label}</div>
                <div className="mt-6 w-8 h-0.5 group-hover:w-full transition-all duration-500 bg-navy-900" />
              </motion.div>
            );
          })}
        </div>

        {/* Stock ticker + links */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Stock info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.5 }}
            className="bg-navy-900 p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
              <span className="text-lime-400 text-xs font-bold uppercase tracking-wider">Live Market Data</span>
            </div>
            <div className="flex items-end gap-4 mb-2">
              <span className="text-white font-black text-4xl">2082.SE</span>
              <span className="text-lime-400 font-bold text-lg mb-1">Tadawul</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">ACWA Power International — Saudi Stock Exchange</p>
            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              {[
                { label: 'Market Cap', value: '~SAR 95bn' },
                { label: 'Shares Outstanding', value: '1.5bn' },
                { label: 'IPO Date', value: 'Oct 2021' },
                { label: 'Sector', value: 'Utilities' },
              ].map((item, i) => (
                <div key={i}>
                  <div className="text-gray-500 text-xs mb-1">{item.label}</div>
                  <div className="text-white font-bold text-sm">{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* IR Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.6 }}
            className="grid grid-cols-1 gap-3">
            {[
              { title: 'Annual Reports & Financial Statements', sub: 'Access full-year and quarterly results' },
              { title: 'Analyst Coverage & Ratings', sub: 'View analyst reports and ratings' },
              { title: 'Shareholder Information', sub: 'Dividends, structure, and AGM information' },
              { title: 'IR Calendar & Events', sub: 'Upcoming investor events and earnings dates' },
              { title: 'Regulatory Disclosures', sub: 'All CMA and Tadawul regulatory filings' },
            ].map((link, i) => (
              <a key={i} href="#"
                className="flex items-center justify-between p-5 border border-gray-200 hover:border-navy-900 hover:bg-[#f9f9f9] transition-all duration-200 group">
                <div>
                  <div className="font-bold text-sm text-navy-900 group-hover:text-lime-600 transition-colors">{link.title}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{link.sub}</div>
                </div>
                <ChevronRight size={16} className="text-gray-300 group-hover:text-lime-600 group-hover:translate-x-1 transition-all" />
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
