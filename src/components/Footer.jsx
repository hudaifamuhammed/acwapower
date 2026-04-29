import React from 'react';
import { Link } from 'react-router-dom';
import { Link2, AtSign, Share2, MessageCircle, Hash, MapPin, Phone, Mail, ChevronRight, Rss } from 'lucide-react';

const footerLinks = {
  'Who We Are': [
    { name: 'About ACWA Power', path: '/who-we-are/about' },
    { name: 'Leadership Team', path: '/who-we-are/leadership' },
    { name: 'Governance', path: '/who-we-are/governance' },
    { name: 'Awards & Recognition', path: '/who-we-are/awards' },
    { name: 'History', path: '/who-we-are' }
  ],
  'What We Do': [
    { name: 'Power Generation', path: '/what-we-do/power' },
    { name: 'Water Desalination', path: '/what-we-do/water' },
    { name: 'Renewable Energy', path: '/what-we-do/renewable' },
    { name: 'Green Hydrogen', path: '/what-we-do/hydrogen' },
    { name: 'Asset Management', path: '/what-we-do' }
  ],
  'Our Projects': [
    { name: 'All Projects', path: '/projects/all' },
    { name: 'Under Development', path: '/projects/development' },
    { name: 'Operational Assets', path: '/projects/operational' },
    { name: 'Project Map', path: '/projects' },
    { name: 'Portfolio', path: '/projects' }
  ],
  'Sustainability': [
    { name: 'ESG Framework', path: '/sustainability/esg' },
    { name: 'Climate Action', path: '/sustainability/climate' },
    { name: 'Social Impact', path: '/sustainability/social' },
    { name: 'Net Zero Commitment', path: '/sustainability' },
    { name: 'ESG Reports', path: '/sustainability' }
  ],
  'Investors': [
    { name: 'Financial Results', path: '/investors/financials' },
    { name: 'Annual Reports', path: '/investors' },
    { name: 'Shareholder Info', path: '/investors/shareholders' },
    { name: 'Analyst Coverage', path: '/investors/analysts' },
    { name: 'IR Calendar', path: '/investors' }
  ],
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
      {/* <div className="bg-lime-400 py-12">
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
      </div> */}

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
                  <li key={link.name}>
                    <Link to={link.path} className="text-gray-400 text-sm font-medium hover:text-lime-400 transition-colors duration-200 hover:pl-1 block transition-all">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact bar */}
        <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-lime-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-white font-bold text-sm mb-2 border-b border-white/20 pb-2 pr-4 inline-block">Headquarters</div>
              <div className="text-gray-300 text-sm font-medium leading-relaxed">
                Kingdom Tower, Riyadh<br />
                Saudi Arabia.
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-lime-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-white font-bold text-sm mb-2 border-b border-white/20 pb-2 pr-4 inline-block">Address</div>
              <div className="text-gray-300 text-sm font-medium leading-relaxed">
                The One Tower - Al Thanyah First -<br />
                Al Barsha Heights - Dubai
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone size={18} className="text-lime-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-white font-bold text-sm mb-1 border-b border-white/20 pb-2 pr-4 inline-block">Phone</div>
              <a href="tel:047076591" className="text-gray-300 text-sm font-medium hover:text-lime-400 transition-colors block mt-1">047076591</a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail size={18} className="text-lime-400 mt-0.5 flex-shrink-0" />
            <div>
              <div className="text-white font-bold text-sm mb-1 border-b border-white/20 pb-2 pr-4 inline-block">Mail Id</div>
              <a href="mailto:info@acwapower.me" className="text-gray-300 text-sm font-medium hover:text-lime-400 transition-colors block mt-1">info@acwapower.me</a>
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
