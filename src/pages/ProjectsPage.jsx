import React from 'react';
import PageHeader from '../components/PageHeader';
import Projects from '../components/Projects';
import heroRenewable from '../assets/hero_renewable.png';

export default function ProjectsPage() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Our Projects"
        subtitle="Explore our extensive global portfolio of sustainable infrastructure projects powering communities worldwide."
        tag="Global Footprint"
        bgImage={heroRenewable}
      />
      
      <div className="py-12">
        <Projects />
      </div>
    </div>
  );
}
