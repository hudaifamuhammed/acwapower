import React from 'react';
import PageHeader from '../../components/PageHeader';
import Investors from '../../components/Investors';
import Stats from '../../components/Stats';
import aboutImg from '../../assets/about_corporate.png';

export default function InvestorsFinancials() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Financial Results"
        subtitle="Robust financial performance driven by long-term contracted revenues."
        tag="Financials"
        bgImage={aboutImg}
      />
      <div className="py-12">
        <Investors />
      </div>
      <Stats />
    </div>
  );
}
