import React from 'react';
import { Link } from 'react-router-dom';
import { Link2, AtSign, Share2, MessageCircle, Hash, MapPin, Phone, Mail, ChevronRight, Rss } from 'lucide-react';

const footerLinks = {
  'Who We Are': ['About ACWA Power', 'Leadership Team', 'Governance', 'Awards & Recognition', 'History'],
  'What We Do': ['Power Generation', 'Water Desalination', 'Renewable Energy', 'Green Hydrogen', 'Asset Management'],
  'Our Projects': ['All Projects', 'Under Development', 'Operational Assets', 'Project Map', 'Portfolio'],
  'Sustainability': ['ESG Framework', 'Climate Action', 'Social Impact', 'Net Zero Commitment', 'ESG Reports'],
  'Investors': ['Financial Results', 'Annual Reports', 'Shareholder Info', 'Analyst Coverage', 'IR Calendar'],
};

const socials = [
  { icon: Link2, href: '#', label: 'LinkedIn' },
  { icon: AtSign, href: '#', label: 'Twitter' },
  { icon: Share2, href: '#', label: 'YouTube' },
  { icon: MessageCircle, href: '#', label: 'Facebook' },
  { icon: Hash, href: '#', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      {/* CTA Banner */}
      <div className="bg-lime-400 py-12">
        <div className="max-w-[1400px] mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-black font-black text-2xl mb-1">Ready to Power the Future?</h3>
            <p className="text-black/80 text-sm">Partner with ACWA Power to develop world-class energy and water projects.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact"
              className="inline-flex items-center gap-2 bg-black text-white text-sm font-bold px-8 py-4 hover:bg-[#1a1a1a] transition-all group">
              Contact Us <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/projects"
              className="inline-flex items-center gap-2 border-2 border-black text-black text-sm font-bold px-8 py-4 hover:bg-black hover:text-white transition-all">
              Our Projects
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-[1400px] mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="text-white font-black text-2xl tracking-tight">ACWA</div>
              <div className="text-lime-400 font-black text-2xl tracking-tight -mt-1">POWER</div>
            </div>
            <p className="text-gray-500 text-xs leading-relaxed mb-6">
              A leading developer, investor, and operator of power generation and desalinated water production plants worldwide.
            </p>
            {/* Social */}
            <div className="flex gap-3 flex-wrap">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a key={s.label} href={s.href} aria-label={s.label}
                    className="w-9 h-9 border border-white/10 flex items-center justify-center text-gray-500 hover:border-lime-400 hover:text-lime-400 transition-all duration-200">
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="lg:col-span-1">
              <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-5 border-b border-white/10 pb-3">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-500 text-xs hover:text-lime-400 transition-colors duration-200 hover:pl-1 block transition-all">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact bar */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <MapPin size={16} className="text-lime-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-white font-semibold text-xs mb-1">Headquarters</div>
              <div className="text-gray-500 text-xs leading-relaxed">
                ACWA Power, Kingdom Tower<br />
                P.O. Box 30582<br />
                Riyadh, Saudi Arabia 11564
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={16} className="text-lime-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-white font-semibold text-xs mb-1">Phone</div>
              <div className="text-gray-500 text-xs">043709400</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail size={16} className="text-lime-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-white font-semibold text-xs mb-1">Email</div>
              <div className="text-gray-500 text-xs">info@acwapower.me</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} ACWA Power International. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            {['Privacy Policy', 'Cookie Policy', 'Terms of Use', 'Sitemap', 'Whistleblower Policy'].map((link) => (
              <a key={link} href="#" className="text-gray-600 text-xs hover:text-lime-400 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
