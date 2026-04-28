import React from 'react';
import PageHeader from '../../components/PageHeader';
import aboutImg from '../../assets/about_corporate.png';

export default function InvestorsShareholders() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Shareholder Information"
        subtitle="Key information for our investors and shareholders."
        tag="Investors"
        bgImage={aboutImg}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-gray-50 p-8">
            <h3 className="text-2xl font-bold text-navy-900 mb-4">Stock Information</h3>
            <p className="text-gray-600 mb-2"><strong>Ticker:</strong> 2082.SE</p>
            <p className="text-gray-600 mb-2"><strong>Exchange:</strong> Saudi Exchange (Tadawul)</p>
          </div>
          <div className="bg-gray-50 p-8">
            <h3 className="text-2xl font-bold text-navy-900 mb-4">Dividends</h3>
            <p className="text-gray-600">Information regarding dividend history and policy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
