import React from 'react';
import PageHeader from '../../components/PageHeader';
import Projects from '../../components/Projects';
import heroRenewable from '../../assets/hero_renewable.png';

export default function ProjectsAll() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="All Projects"
        subtitle="Explore our complete portfolio of power, water, and green hydrogen assets globally."
        tag="Portfolio"
        bgImage={heroRenewable}
      />
      <div className="py-12">
        <Projects />
      </div>
    </div>
  );
}
