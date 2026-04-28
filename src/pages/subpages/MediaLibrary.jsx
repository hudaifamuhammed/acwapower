import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroRenewable from '../../assets/hero_renewable.png';

export default function MediaLibrary() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Media Library"
        subtitle="High-resolution images and brand assets for media use."
        tag="Resources"
        bgImage={heroRenewable}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20 text-center">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Asset Downloads</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">Access our official logos, executive portraits, and high-quality project photography.</p>
      </div>
    </div>
  );
}
