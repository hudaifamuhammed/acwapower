import React from 'react';
import PageHeader from '../../components/PageHeader';
import Sustainability from '../../components/Sustainability';
import aboutImg from '../../assets/about_corporate.png';

export default function SustainabilityESG() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="ESG Framework"
        subtitle="Integrating Environmental, Social, and Governance principles into every aspect of our business."
        tag="Sustainability"
        bgImage={aboutImg}
      />
      <div className="py-12 bg-gray-50">
        <Sustainability />
      </div>
    </div>
  );
}
