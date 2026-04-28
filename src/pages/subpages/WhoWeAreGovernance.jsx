import React from 'react';
import PageHeader from '../../components/PageHeader';
import aboutImg from '../../assets/about_corporate.png';

export default function WhoWeAreGovernance() {
  return (
    <div className="bg-white">
      <PageHeader 
        title="Corporate Governance"
        subtitle="We uphold the highest standards of integrity, transparency, and accountability in all our global operations."
        tag="Governance"
        bgImage={aboutImg}
      />
      <div className="max-w-[1000px] mx-auto px-8 py-20 prose prose-lg prose-navy">
        <h2 className="text-3xl font-black text-navy-900 mb-6">Our Commitment to Integrity</h2>
        <p className="text-gray-600 mb-8">ACWA Power is committed to adhering to the highest standards of corporate governance. Our framework ensures accountability, fairness, and transparency in our relationship with all our stakeholders.</p>
        <div className="bg-gray-50 p-8 border-l-4 border-lime-400">
          <h3 className="text-xl font-bold text-navy-900 mb-4">Core Principles</h3>
          <ul className="list-disc pl-5 text-gray-600 space-y-2">
            <li>Ethical business conduct and zero tolerance for corruption.</li>
            <li>Transparent financial reporting and stakeholder communication.</li>
            <li>Robust risk management and compliance frameworks.</li>
            <li>Independent oversight by our Board of Directors.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
