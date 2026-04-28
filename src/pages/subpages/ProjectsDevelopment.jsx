import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroHydrogen from '../../assets/hero_hydrogen.png';

export default function ProjectsDevelopment() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Under Development"
        subtitle="Assets currently in the construction and advanced development phases."
        tag="Development"
        bgImage={heroHydrogen}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20 text-center">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Building Tomorrow's Infrastructure</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">We have a robust pipeline of high-value assets under construction, ensuring sustained growth and continuous delivery of essential resources.</p>
      </div>
    </div>
  );
}
