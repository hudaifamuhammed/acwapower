import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronRight, Calendar, ArrowUpRight } from 'lucide-react';

const newsItems = [
  {
    id: 1,
    category: 'Press Release',
    categoryColor: 'text-lime-500',
    date: 'March 18, 2024',
    title: 'ACWA Power Reports Record Full Year 2023 Financial Results',
    excerpt: 'ACWA Power announced its full year 2023 financial results, reporting record revenues driven by its expanding portfolio of operational assets.',
    tag: 'Financial Results',
  },
  {
    id: 2,
    category: 'Project Update',
    categoryColor: 'text-blue-400',
    date: 'February 27, 2024',
    title: 'NEOM Green Hydrogen Project Reaches Major Construction Milestone',
    excerpt: 'The NEOM Green Hydrogen project has achieved a significant construction milestone as the world\'s largest green hydrogen facility advances towards completion.',
    tag: 'Green Hydrogen',
  },
  {
    id: 3,
    category: 'Award',
    categoryColor: 'text-yellow-400',
    date: 'January 15, 2024',
    title: 'ACWA Power Named Global Developer of the Year at IJGlobal Awards',
    excerpt: 'ACWA Power has been recognized as Global Developer of the Year at the prestigious IJGlobal Awards, cementing its position as a leader in the energy sector.',
    tag: 'Recognition',
  },
  {
    id: 4,
    category: 'Sustainability',
    categoryColor: 'text-green-400',
    date: 'January 8, 2024',
    title: 'ACWA Power Publishes Inaugural Net Zero Commitment Report',
    excerpt: 'ACWA Power has published its first-ever Net Zero Commitment Report, outlining its roadmap to achieving net-zero carbon emissions by 2050.',
    tag: 'ESG',
  },
];

export default function News() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section ref={ref} className="bg-[#f5f5f5] py-24">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="text-lime-500 text-xs font-bold uppercase tracking-[4px] mb-3">
              Latest News
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
              className="text-navy-900 font-black leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Insights &amp; Media
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}
            href="#news"
            className="flex items-center gap-2 text-navy-900 text-sm font-bold uppercase tracking-wide group hover:text-lime-600 transition-colors">
            View All News <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {newsItems.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i + 0.3, duration: 0.5 }}
              className="bg-white group cursor-pointer hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl">
              {/* Top accent */}
              <div className="h-1 bg-navy-900 group-hover:bg-lime-400 transition-colors duration-300" />

              {/* Content */}
              <div className="p-6">
                {/* Tag */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-xs font-bold uppercase tracking-wider ${item.categoryColor}`}>
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1">{item.tag}</span>
                </div>

                {/* Date */}
                <div className="flex items-center gap-1.5 mb-4">
                  <Calendar size={12} className="text-gray-400" />
                  <span className="text-gray-400 text-xs">{item.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-navy-900 font-bold text-base leading-snug mb-3 group-hover:text-lime-600 transition-colors">
                  {item.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{item.excerpt}</p>

                {/* Read more */}
                <div className="flex items-center gap-2 text-xs font-bold text-navy-900 uppercase tracking-wide group-hover:gap-3 transition-all">
                  Read More
                  <ArrowUpRight size={14} className="group-hover:text-lime-600 transition-colors" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
