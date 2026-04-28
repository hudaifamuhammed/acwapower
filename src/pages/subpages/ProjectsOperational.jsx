import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroWater from '../../assets/hero_water.png';

export default function ProjectsOperational() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Operational Assets"
        subtitle="Delivering reliable power and water day in and day out across our global footprint."
        tag="Operations"
        bgImage={heroWater}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20 text-center">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Operational Excellence</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Our fully operational plants maintain industry-leading availability and reliability metrics, ensuring uninterrupted supply to national grids.</p>
      </div>
    </div>
  );
}
