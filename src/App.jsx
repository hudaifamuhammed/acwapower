import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import WhoWeAre from './pages/WhoWeAre';
import WhatWeDoPage from './pages/WhatWeDoPage';
import ProjectsPage from './pages/ProjectsPage';
import SustainabilityPage from './pages/SustainabilityPage';
import InvestorsPage from './pages/InvestorsPage';
import MediaPage from './pages/MediaPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';

// Who We Are Subpages
import WhoWeAreAbout from './pages/subpages/WhoWeAreAbout';
import WhoWeAreLeadership from './pages/subpages/WhoWeAreLeadership';
import WhoWeAreGovernance from './pages/subpages/WhoWeAreGovernance';
import WhoWeAreAwards from './pages/subpages/WhoWeAreAwards';

// What We Do Subpages
import WhatWeDoPower from './pages/subpages/WhatWeDoPower';
import WhatWeDoWater from './pages/subpages/WhatWeDoWater';
import WhatWeDoHydrogen from './pages/subpages/WhatWeDoHydrogen';
import WhatWeDoRenewable from './pages/subpages/WhatWeDoRenewable';

// Projects Subpages
import ProjectsAll from './pages/subpages/ProjectsAll';
import ProjectsDevelopment from './pages/subpages/ProjectsDevelopment';
import ProjectsOperational from './pages/subpages/ProjectsOperational';

// Sustainability Subpages
import SustainabilityESG from './pages/subpages/SustainabilityESG';
import SustainabilityClimate from './pages/subpages/SustainabilityClimate';
import SustainabilitySocial from './pages/subpages/SustainabilitySocial';

// Investors Subpages
import InvestorsFinancials from './pages/subpages/InvestorsFinancials';
import InvestorsShareholders from './pages/subpages/InvestorsShareholders';
import InvestorsAnalysts from './pages/subpages/InvestorsAnalysts';

// Media Subpages
import MediaPress from './pages/subpages/MediaPress';
import MediaLibrary from './pages/subpages/MediaLibrary';
import MediaVideos from './pages/subpages/MediaVideos';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Main Category Routes */}
            <Route path="/who-we-are" element={<WhoWeAre />} />
            <Route path="/what-we-do" element={<WhatWeDoPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/sustainability" element={<SustainabilityPage />} />
            <Route path="/investors" element={<InvestorsPage />} />
            <Route path="/media" element={<MediaPage />} />
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Subpages */}
            <Route path="/who-we-are/about" element={<WhoWeAreAbout />} />
            <Route path="/who-we-are/leadership" element={<WhoWeAreLeadership />} />
            <Route path="/who-we-are/governance" element={<WhoWeAreGovernance />} />
            <Route path="/who-we-are/awards" element={<WhoWeAreAwards />} />

            <Route path="/what-we-do/power" element={<WhatWeDoPower />} />
            <Route path="/what-we-do/water" element={<WhatWeDoWater />} />
            <Route path="/what-we-do/hydrogen" element={<WhatWeDoHydrogen />} />
            <Route path="/what-we-do/renewable" element={<WhatWeDoRenewable />} />

            <Route path="/projects/all" element={<ProjectsAll />} />
            <Route path="/projects/development" element={<ProjectsDevelopment />} />
            <Route path="/projects/operational" element={<ProjectsOperational />} />

            <Route path="/sustainability/esg" element={<SustainabilityESG />} />
            <Route path="/sustainability/climate" element={<SustainabilityClimate />} />
            <Route path="/sustainability/social" element={<SustainabilitySocial />} />

            <Route path="/investors/financials" element={<InvestorsFinancials />} />
            <Route path="/investors/shareholders" element={<InvestorsShareholders />} />
            <Route path="/investors/analysts" element={<InvestorsAnalysts />} />

            <Route path="/media/press" element={<MediaPress />} />
            <Route path="/media/library" element={<MediaLibrary />} />
            <Route path="/media/videos" element={<MediaVideos />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
