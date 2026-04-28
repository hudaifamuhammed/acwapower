import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroHydrogen from '../../assets/hero_hydrogen.png';

export default function WhatWeDoHydrogen() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Green Hydrogen"
        subtitle="Leading the decarbonisation of heavy industries with at-scale green hydrogen production."
        tag="Future Energy"
        bgImage={heroHydrogen}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black text-navy-900 mb-6">NEOM Green Hydrogen Project</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We are a joint venture partner in the NEOM Green Hydrogen Company (NGHC), constructing the world's largest utility-scale, commercially-based green hydrogen facility powered entirely by renewable energy.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-lime-500 rounded-full" />
                <span className="text-navy-900 font-bold">1.2 Million Tonnes</span>
                <span className="text-gray-500 text-sm">of green ammonia per year</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-lime-500 rounded-full" />
                <span className="text-navy-900 font-bold">600 Tonnes</span>
                <span className="text-gray-500 text-sm">of green hydrogen per day</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-lime-500 rounded-full" />
                <span className="text-navy-900 font-bold">5 Million Tonnes</span>
                <span className="text-gray-500 text-sm">of CO2 saved annually</span>
              </li>
            </ul>
          </div>
          <div className="relative h-[500px]">
            <img src={heroHydrogen} alt="NEOM" className="absolute inset-0 w-full h-full object-cover rounded-sm shadow-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
