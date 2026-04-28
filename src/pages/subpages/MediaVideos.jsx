import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroRenewable from '../../assets/hero_renewable.png';

export default function MediaVideos() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Videos"
        subtitle="Watch our latest corporate videos, project documentaries, and interviews."
        tag="Multimedia"
        bgImage={heroRenewable}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20 text-center">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Featured Videos</h2>
        <div className="aspect-video bg-navy-900 max-w-4xl mx-auto flex items-center justify-center">
          <span className="text-lime-400 font-bold">Video Player Placeholder</span>
        </div>
      </div>
    </div>
  );
}
