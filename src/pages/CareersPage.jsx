import React from 'react';
import PageHeader from '../components/PageHeader';
import Careers from '../components/Careers';
import careersImg from '../assets/careers_team.png';

export default function CareersPage() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Careers"
        subtitle="Join our diverse team of experts and help us lead the global energy transition."
        tag="Join Our Team"
        bgImage={careersImg}
      />
      
      <div className="py-12">
        <Careers />
      </div>
    </div>
  );
}
