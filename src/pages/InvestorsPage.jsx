import React from 'react';
import PageHeader from '../components/PageHeader';
import Investors from '../components/Investors';
import Stats from '../components/Stats';
import aboutImg from '../assets/about_corporate.png';

export default function InvestorsPage() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Investor Relations"
        subtitle="Creating long-term value for our shareholders through sustainable growth and robust financial performance."
        tag="Financial Information"
        bgImage={aboutImg}
      />
      
      <div className="py-12">
        <Investors />
      </div>
      
      <Stats />
    </div>
  );
}
