import React from 'react';
import PageHeader from '../components/PageHeader';
import About from '../components/About';
import Stats from '../components/Stats';
import aboutImg from '../assets/about_corporate.png';

export default function WhoWeAre() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Who We Are"
        subtitle="We are a global leader in power generation, water desalination, and green hydrogen, driving the energy transition worldwide."
        tag="About ACWA Power"
        bgImage={aboutImg}
      />
      
      {/* Reusing existing components for rich content */}
      <div className="py-12">
        <About />
      </div>

      <Stats />
    </div>
  );
}
