import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import WhatWeDo from '../components/WhatWeDo';
import About from '../components/About';
import Projects from '../components/Projects';
import Sustainability from '../components/Sustainability';
import News from '../components/News';
import Investors from '../components/Investors';
import Careers from '../components/Careers';
import HomeContact from '../components/HomeContact';

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <WhatWeDo />
      <About />
      <Projects />
      <Sustainability />
      <News />
      <Investors />
      <Careers />
      <HomeContact />
    </>
  );
}
