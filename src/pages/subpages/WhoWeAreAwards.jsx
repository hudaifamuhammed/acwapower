import React from 'react';
import PageHeader from '../../components/PageHeader';
import heroRenewable from '../../assets/hero_renewable.png';

export default function WhoWeAreAwards() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Awards & Recognition"
        subtitle="Celebrating our global achievements and industry-leading performance in power and water."
        tag="Excellence"
        bgImage={heroRenewable}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[2023, 2022, 2021, 2020].map((year) => (
            <div key={year} className="flex gap-6 items-start bg-gray-50 p-8">
              <div className="text-4xl font-black text-lime-400">{year}</div>
              <div>
                <h3 className="text-xl font-bold text-navy-900 mb-2">Global Energy Award</h3>
                <p className="text-gray-600 text-sm">Recognized for outstanding contribution to the renewable energy sector and sustainable development initiatives.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
