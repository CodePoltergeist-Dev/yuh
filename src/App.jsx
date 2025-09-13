// src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import the main layout components
import Header from './layouts/headers/Index.jsx';
import Footer from './layouts/footer/Index.jsx';

// CHANGE 1: Import your existing ScrollToTop component
// Note the capitalization of the "Component" folder from your screenshot
import ScrollToTop from './Component/ScrollToTop.jsx';

// Import all of our public pages from the central export file
import { 
  LandingPage, 
  AboutPage, 
  ContactPage, 
  ServicesPage, 
  SkincarePage 
} from './Pages/Public/Index.jsx';

// Import service subpages
import MedicalDermatology from './Pages/Public/ServicesPage/components/MedicalDermatology.jsx';
import AestheticDermatology from './Pages/Public/ServicesPage/components/AestheticDermatology.jsx';
import LaserTreatments from './Pages/Public/ServicesPage/components/LaserTreatments.jsx';
import HairTreatments from './Pages/Public/ServicesPage/components/HairTreatments.jsx';
import CustomizedCare from './Pages/Public/ServicesPage/components/CustomizedCare.jsx';

function App() {
  return (
    <>
      {/* CHANGE 2: Place the ScrollToTop component here */}
      {/* It will now automatically handle scrolling for every page change */}
      <ScrollToTop />
      
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/medical-dermatology" element={<MedicalDermatology />} />
          <Route path="/services/aesthetic-dermatology" element={<AestheticDermatology />} />
          <Route path="/services/laser-treatments" element={<LaserTreatments />} />
          <Route path="/services/hair-treatments" element={<HairTreatments />} />
          <Route path="/services/customized-care" element={<CustomizedCare />} />
          <Route path="/skincare" element={<SkincarePage />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;