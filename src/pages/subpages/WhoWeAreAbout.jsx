import React from 'react';
import PageHeader from '../../components/PageHeader';
import About from '../../components/About';
import aboutImg from '../../assets/about_corporate.png';

export default function WhoWeAreAbout() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="About ACWA Power"
        subtitle="Learn about our history, our mission to drive the energy transition, and our commitment to sustainable development."
        tag="Company Profile"
        bgImage={aboutImg}
      />
      <div className="py-12">
        <About />
      </div>
    </div>
  );
}
