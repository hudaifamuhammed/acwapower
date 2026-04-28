import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroRenewable from '../../assets/hero_renewable.png';

export default function WhatWeDoPower() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Power Generation"
        subtitle="We deliver reliable, low-cost power through our portfolio of conventional and renewable energy plants."
        tag="Power"
        bgImage={heroRenewable}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Powering the Future</h2>
        <p className="text-gray-600 mb-8 max-w-3xl">Our power generation portfolio is essential to driving economic growth and human development. We focus on high-efficiency, reliable technologies that provide sustainable baseload power.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="h-64 bg-gray-200">
            <img src={heroRenewable} alt="Plant" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-navy-900 mb-4">56.4 GW Capacity</h3>
            <p className="text-gray-600">Across our global portfolio, we have over 56.4 GW of power generation capacity in operation and under development, making us a key player in the global energy market.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
