import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroRenewable from '../../assets/hero_renewable.png';

export default function SustainabilityClimate() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Climate Action"
        subtitle="Leading the transition to net zero through aggressive decarbonisation targets."
        tag="Environment"
        bgImage={heroRenewable}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Our Pathway to Net Zero</h2>
        <p className="text-gray-600 max-w-3xl mb-8">We have committed to achieving net zero emissions by 2050, with an interim target of 50% reduction in our carbon intensity by 2030.</p>
        <div className="bg-lime-400 p-8 rounded-sm inline-block">
          <h3 className="text-xl font-bold text-navy-900">Target 2050</h3>
          <p className="text-navy-900/80 font-medium">Net Zero Emissions</p>
        </div>
      </div>
    </div>
  );
}
