import React from 'react';
import PageHeader from '../../components/PageHeader';
import careersImg from '../../assets/careers_team.png';

export default function WhoWeAreLeadership() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Leadership"
        subtitle="Meet the visionary leaders driving ACWA Power's global strategy and sustainable growth."
        tag="Our Team"
        bgImage={careersImg}
      />
      <div className="max-w-[1400px] mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-gray-50 p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-shadow">
              <div className="w-24 h-24 bg-navy-900 rounded-full mb-6 mx-auto" />
              <h3 className="text-navy-900 font-bold text-xl text-center mb-1">Executive Leader {i}</h3>
              <p className="text-lime-600 text-sm font-bold text-center mb-4 uppercase">Executive Position</p>
              <p className="text-gray-500 text-sm text-center">Guiding the strategic vision and operational excellence of ACWA Power globally.</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
