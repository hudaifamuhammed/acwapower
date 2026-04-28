import React from 'react';
import PageHeader from '../../components/PageHeader';
import careersImg from '../../assets/careers_team.png';

export default function SustainabilitySocial() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Social Impact"
        subtitle="Empowering communities and fostering local talent wherever we operate."
        tag="Community"
        bgImage={careersImg}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <h2 className="text-3xl font-black text-navy-900 mb-6">CSR and Local Content</h2>
        <p className="text-gray-600 max-w-3xl mb-8">We believe in creating shared value. Through robust local content programs and community investments, we ensure our projects deliver socio-economic benefits to the regions we serve.</p>
      </div>
    </div>
  );
}
