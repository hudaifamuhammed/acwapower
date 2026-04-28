import React from 'react';
import PageHeader from '../../components/PageHeader';
import News from '../../components/News';
import heroRenewable from '../../assets/hero_renewable.png';

export default function MediaPress() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Press Releases"
        subtitle="The latest news and announcements from ACWA Power."
        tag="Newsroom"
        bgImage={heroRenewable}
      />
      <div className="py-12 bg-gray-50">
        <News />
      </div>
    </div>
  );
}
