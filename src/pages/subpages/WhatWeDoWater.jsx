import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroWater from '../../assets/hero_water.png';

export default function WhatWeDoWater() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Water Desalination"
        subtitle="Addressing global water scarcity with cutting-edge, energy-efficient reverse osmosis technologies."
        tag="Water"
        bgImage={heroWater}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Clean Water for All</h2>
        <p className="text-gray-600 mb-8 max-w-3xl">We are the world's largest private water desalination company. Our focus is on delivering high-quality potable water efficiently and sustainably to regions facing critical water stress.</p>
        <div className="bg-navy-900 p-12 text-white mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="text-5xl font-black text-lime-400 mb-2">7.1</div>
            <div className="font-bold">Million m³/day</div>
            <p className="text-sm text-gray-400 mt-2">Total desalination capacity in operation and development.</p>
          </div>
          <div>
            <div className="text-5xl font-black text-lime-400 mb-2">16</div>
            <div className="font-bold">Mega Plants</div>
            <p className="text-sm text-gray-400 mt-2">Operating across the Middle East, Africa, and Asia.</p>
          </div>
          <div>
            <div className="text-5xl font-black text-lime-400 mb-2">RO</div>
            <div className="font-bold">Technology</div>
            <p className="text-sm text-gray-400 mt-2">Pioneering energy-efficient Reverse Osmosis solutions.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
