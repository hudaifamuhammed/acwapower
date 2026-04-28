import React from 'react';
import PageHeader from '../components/PageHeader';
import WhatWeDo from '../components/WhatWeDo';
import heroHydrogen from '../assets/hero_hydrogen.png';

export default function WhatWeDoPage() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="What We Do"
        subtitle="Pioneering the energy transition through innovative power generation, water desalination, and green hydrogen solutions."
        tag="Our Expertise"
        bgImage={heroHydrogen}
      />
      
      <div className="py-12">
        <WhatWeDo />
      </div>
    </div>
  );
}
