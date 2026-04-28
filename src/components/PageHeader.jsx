import React from 'react';
import { motion } from 'framer-motion';

export default function PageHeader({ title, subtitle, bgImage, tag }) {
  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-navy-900">
      {/* Background Image */}
      {bgImage && (
        <>
          <img src={bgImage} alt={title} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </>
      )}

      <div className="relative z-10 max-w-[1400px] mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-lime-400" />
            <span className="text-lime-400 text-xs font-bold uppercase tracking-[3px]">{tag || title}</span>
          </div>
          <h1 className="text-white font-black text-5xl lg:text-7xl leading-tight mb-6">
            {title}
          </h1>
          {subtitle && (
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
