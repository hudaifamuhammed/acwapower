import React from 'react';
import PageHeader from '../components/PageHeader';
import Sustainability from '../components/Sustainability';
import heroWater from '../assets/hero_water.png';

export default function SustainabilityPage() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Sustainability"
        subtitle="Committed to protecting our planet, empowering communities, and adhering to the highest standards of governance."
        tag="ESG Framework"
        bgImage={heroWater}
      />
      
      <div className="py-12">
        <Sustainability />
      </div>
    </div>
  );
}
