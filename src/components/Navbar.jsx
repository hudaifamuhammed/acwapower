import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, ChevronRight, Search, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  {
    label: 'Who We Are',
    href: '/who-we-are',
    children: [
      { label: 'About ACWA Power', href: '/who-we-are/about' },
      { label: 'Leadership', href: '/who-we-are/leadership' },
      { label: 'Governance', href: '/who-we-are/governance' },
      { label: 'Awards & Recognition', href: '/who-we-are/awards' },
    ],
  },
  {
    label: 'What We Do',
    href: '/what-we-do',
    children: [
      { label: 'Power Generation', href: '/what-we-do/power' },
      { label: 'Water Desalination', href: '/what-we-do/water' },
      { label: 'Green Hydrogen', href: '/what-we-do/hydrogen' },
      { label: 'Renewable Energy', href: '/what-we-do/renewable' },
    ],
  },
  {
    label: 'Our Projects',
    href: '/projects',
    children: [
      { label: 'All Projects', href: '/projects/all' },
      { label: 'Under Development', href: '/projects/development' },
      { label: 'Operational', href: '/projects/operational' },
    ],
  },
  {
    label: 'Sustainability',
    href: '/sustainability',
    children: [
      { label: 'ESG Framework', href: '/sustainability/esg' },
      { label: 'Climate Action', href: '/sustainability/climate' },
      { label: 'Social Impact', href: '/sustainability/social' },
    ],
  },
  {
    label: 'Investors',
    href: '/investors',
    children: [
      { label: 'Financial Results', href: '/investors/financials' },
      { label: 'Shareholder Information', href: '/investors/shareholders' },
      { label: 'Analyst Coverage', href: '/investors/analysts' },
    ],
  },
  {
    label: 'Media',
    href: '/media',
    children: [
      { label: 'Press Releases', href: '/media/press' },
      { label: 'Media Library', href: '/media/library' },
      { label: 'Videos', href: '/media/videos' },
    ],
  },
  { label: 'Careers', href: '/careers' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = (label) => {
    clearTimeout(timeoutRef.current);
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150);
  };

  return (
    <>


      {/* Main Nav */}
      <nav className={`fixed w-full z-50 transition-all duration-400 ${scrolled ? 'bg-white shadow-2xl' : 'bg-transparent'} ${!scrolled ? 'top-0' : 'top-0'}`}
        style={{ top: scrolled ? 0 : undefined }}>
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between h-[70px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="flex flex-col leading-none">
              <span className={`font-black text-xl tracking-tight transition-colors duration-400 ${scrolled ? 'text-navy-900' : 'text-white'}`}>ACWA</span>
              <span className="text-lime-400 font-black text-xl tracking-tight -mt-1">POWER</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.label}
                onMouseEnter={() => item.children && handleMouseEnter(item.label)}
                onMouseLeave={handleMouseLeave}
                className="relative">
                <Link
                  to={item.href || '#'}
                  className={`flex items-center gap-1 px-3 py-2 text-xs font-semibold uppercase tracking-wide hover:text-lime-400 transition-colors duration-200 ${scrolled ? 'text-navy-900' : 'text-white'}`}>
                  {item.label}
                  {item.children && <ChevronDown size={12} className={`transition-transform duration-200 ${activeDropdown === item.label ? 'rotate-180' : ''}`} />}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {item.children && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      onMouseEnter={() => handleMouseEnter(item.label)}
                      onMouseLeave={handleMouseLeave}
                      className="absolute top-full left-0 bg-white border-t-2 border-lime-400 shadow-2xl min-w-[220px] z-50">
                      {item.children.map((child) => (
                        <Link key={child.label} to={child.href}
                          className="flex items-center justify-between px-5 py-3 text-navy-800 text-xs font-medium hover:bg-lime-400 hover:text-navy-900 transition-all duration-150 group border-b border-gray-100">
                          {child.label}
                          <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Search size={18} className={`hover:text-lime-400 cursor-pointer transition-colors ${scrolled ? 'text-navy-900' : 'text-white'}`} />
          </div>

          {/* Mobile hamburger */}
          <button className={`lg:hidden ${scrolled ? 'text-navy-900' : 'text-white'}`} onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white shadow-xl overflow-hidden">
              {navItems.map((item) => (
                <div key={item.label}>
                  {item.children ? (
                    <button
                      className="w-full flex items-center justify-between px-6 py-4 text-navy-900 text-sm font-semibold uppercase tracking-wide border-b border-gray-100"
                      onClick={() => setMobileExpanded(mobileExpanded === item.label ? null : item.label)}>
                      {item.label}
                      <ChevronDown size={14} className={mobileExpanded === item.label ? 'rotate-180' : ''} />
                    </button>
                  ) : (
                    <Link
                      to={item.href || '#'}
                      onClick={() => setMobileOpen(false)}
                      className="w-full flex items-center justify-between px-6 py-4 text-navy-900 text-sm font-semibold uppercase tracking-wide border-b border-gray-100">
                      {item.label}
                    </Link>
                  )}
                  <AnimatePresence>
                    {item.children && mobileExpanded === item.label && (
                      <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden bg-gray-50">
                        {item.children.map((child) => (
                          <Link key={child.label} to={child.href} onClick={() => setMobileOpen(false)}
                            className="block px-10 py-3 text-navy-800 text-xs hover:text-lime-600 border-b border-gray-100 transition-colors">
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
