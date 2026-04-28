import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroRenewable from '../../assets/hero_renewable.png';

export default function WhatWeDoRenewable() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Renewable Energy"
        subtitle="Accelerating the global transition to net zero with utility-scale solar and wind projects."
        tag="Renewables"
        bgImage={heroRenewable}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Harnessing Nature's Power</h2>
        <p className="text-gray-600 mb-12 max-w-3xl">Our renewable energy portfolio represents one of the fastest-growing segments of our business. We develop, own, and operate solar PV, concentrated solar power (CSP), and wind energy facilities globally.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-50 p-8 border-t-4 border-lime-400">
            <h3 className="text-2xl font-bold text-navy-900 mb-4">Solar Energy</h3>
            <p className="text-gray-600">Developing record-breaking low tariff solar PV projects and innovative CSP solutions with molten salt storage for round-the-clock dispatchable power.</p>
          </div>
          <div className="bg-gray-50 p-8 border-t-4 border-lime-400">
            <h3 className="text-2xl font-bold text-navy-900 mb-4">Wind Energy</h3>
            <p className="text-gray-600">Deploying advanced onshore wind technologies to maximize yield and deliver clean energy to national grids across the Middle East and Central Asia.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
