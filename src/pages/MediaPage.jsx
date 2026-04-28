import React from 'react';
import PageHeader from '../components/PageHeader';
import News from '../components/News';
import heroRenewable from '../assets/hero_renewable.png';

export default function MediaPage() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Media & Insights"
        subtitle="Stay updated with the latest news, press releases, and insights from ACWA Power."
        tag="Newsroom"
        bgImage={heroRenewable}
      />
      
      <div className="py-12 bg-gray-50">
        <News />
      </div>
    </div>
  );
}
