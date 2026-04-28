import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import WhatWeDo from './components/WhatWeDo';
import About from './components/About';
import Projects from './components/Projects';
import Sustainability from './components/Sustainability';
import News from './components/News';
import Investors from './components/Investors';
import Careers from './components/Careers';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <WhatWeDo />
        <About />
        <Projects />
        <Sustainability />
        <News />
        <Investors />
        <Careers />
      </main>
      <Footer />
    </div>
  );
}

export default App;
