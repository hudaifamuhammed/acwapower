import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ChevronRight, MapPin, Zap, Droplets } from 'lucide-react';

const projects = [
  {
    id: 1,
    name: 'NEOM Green Hydrogen',
    location: 'Tabuk Province, Saudi Arabia',
    type: 'Green Hydrogen',
    capacity: '2.2 GW Electrolyser',
    status: 'Under Construction',
    statusColor: 'bg-yellow-400',
    description: 'World\'s largest green hydrogen project, producing hydrogen powered by renewable energy from wind and solar sources.',
    year: '2026',
    gradient: 'from-white to-gray-50',
    accentColor: '#EF9A9A',
    icon: Zap,
  },
  {
    id: 2,
    name: 'Hassyan Power Complex',
    location: 'Dubai, UAE',
    type: 'Power Generation',
    capacity: '2,400 MW',
    status: 'Operational',
    statusColor: 'bg-lime-400',
    description: 'A milestone clean coal-based power plant project delivering reliable electricity to Dubai\'s growing population.',
    year: '2023',
    gradient: 'from-white to-gray-50',
    accentColor: '#D2F17E',
    icon: Zap,
  },
  {
    id: 3,
    name: 'Al Khobar 1 SWRO',
    location: 'Eastern Province, Saudi Arabia',
    type: 'Water Desalination',
    capacity: '600,000 m³/day',
    status: 'Operational',
    statusColor: 'bg-lime-400',
    description: 'One of the world\'s largest seawater reverse osmosis desalination plants, serving millions of residents.',
    year: '2022',
    gradient: 'from-white to-gray-50',
    accentColor: '#4FC3F7',
    icon: Droplets,
  },
  {
    id: 4,
    name: 'Sudair Solar PV',
    location: 'Riyadh Region, Saudi Arabia',
    type: 'Renewable Energy',
    capacity: '1,500 MW',
    status: 'Under Construction',
    statusColor: 'bg-yellow-400',
    description: 'One of the world\'s largest solar photovoltaic projects, a key contributor to Saudi Arabia\'s Vision 2030.',
    year: '2025',
    gradient: 'from-white to-gray-50',
    accentColor: '#FFD54F',
    icon: Zap,
  },
  {
    id: 5,
    name: 'Kom Ombo Solar',
    location: 'Aswan, Egypt',
    type: 'Renewable Energy',
    capacity: '200 MW',
    status: 'Operational',
    statusColor: 'bg-lime-400',
    description: 'Egypt\'s first large-scale solar project, helping the country meet its renewable energy targets.',
    year: '2021',
    gradient: 'from-white to-gray-50',
    accentColor: '#FFCC80',
    icon: Zap,
  },
  {
    id: 6,
    name: 'Rabigh 3 IWP',
    location: 'Makkah, Saudi Arabia',
    type: 'Water Desalination',
    capacity: '600,000 m³/day',
    status: 'Under Construction',
    statusColor: 'bg-yellow-400',
    description: 'An independent water project using advanced SWRO technology to supply clean water at ultra-low tariffs.',
    year: '2024',
    gradient: 'from-white to-gray-50',
    accentColor: '#80CBC4',
    icon: Droplets,
  },
];

const filters = ['All', 'Power Generation', 'Water Desalination', 'Renewable Energy', 'Green Hydrogen'];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.type === activeFilter);

  return (
    <section ref={ref} className="bg-white py-24">
      <div className="max-w-[1400px] mx-auto px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 }}
              className="text-lime-600 text-xs font-bold uppercase tracking-[4px] mb-3">
              Our Projects
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }}
              className="text-navy-900 font-black leading-tight"
              style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              Landmark Projects<br />Across the Globe
            </motion.h2>
          </div>
          <motion.a
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }}
            href="#all-projects"
            className="flex items-center gap-2 text-navy-900 text-sm font-bold uppercase tracking-wide hover:gap-4 transition-all duration-300">
            View All Projects <ChevronRight size={16} />
          </motion.a>
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 text-xs font-bold uppercase tracking-wide transition-all duration-200 border rounded-sm ${
                activeFilter === f
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'border-gray-200 text-gray-500 hover:border-navy-900 hover:text-navy-900'
              }`}>
              {f}
            </button>
          ))}
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((project, i) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                className={`bg-gradient-to-br ${project.gradient} p-8 group cursor-pointer relative overflow-hidden hover:-translate-y-1 transition-transform duration-300 border border-gray-100 shadow-sm hover:shadow-xl rounded-sm`}>
                {/* Status badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`flex items-center gap-2 ${project.statusColor} text-black text-xs font-bold px-3 py-1`}>
                    <div className="w-1.5 h-1.5 rounded-full bg-black animate-pulse" />
                    {project.status}
                  </div>
                  <span className="text-gray-500 text-xs">{project.year}</span>
                </div>

                {/* Type & Icon */}
                <div className="flex items-center gap-2 mb-4">
                  <Icon size={14} style={{ color: project.accentColor }} />
                  <span className="text-xs font-medium uppercase tracking-wider" style={{ color: project.accentColor }}>
                    {project.type}
                  </span>
                </div>

                {/* Name */}
                <h3 className="text-navy-900 font-bold text-xl leading-tight mb-2">{project.name}</h3>

                {/* Location */}
                <div className="flex items-center gap-1.5 mb-4">
                  <MapPin size={12} className="text-gray-500" />
                  <span className="text-gray-400 text-xs">{project.location}</span>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{project.description}</p>

                {/* Capacity */}
                <div className="border-t border-gray-100 pt-4">
                  <div className="font-black text-xl" style={{ color: project.accentColor }}>{project.capacity}</div>
                  <div className="text-gray-500 text-xs mt-1">Total Capacity</div>
                </div>

                {/* Hover CTA */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <div className="w-10 h-10 flex items-center justify-center" style={{ background: project.accentColor }}>
                    <ChevronRight size={18} className="text-black" />
                  </div>
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: project.accentColor }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
