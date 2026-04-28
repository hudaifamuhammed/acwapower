import React from 'react';
import PageHeader from '../../components/PageHeader';
import aboutImg from '../../assets/about_corporate.png';

export default function InvestorsAnalysts() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Analyst Coverage"
        subtitle="Insights and coverage from major financial institutions."
        tag="Investors"
        bgImage={aboutImg}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20 text-center">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Market Coverage</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">ACWA Power is covered by numerous regional and international financial institutions, reflecting our strong position in the global market.</p>
      </div>
    </div>
  );
}
