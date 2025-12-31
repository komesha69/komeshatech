
import React from 'react';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
// import TradingLab from '../components/TradingLab'; // Disabled
import Komtech from '../components/Komtech';
import Testimonials from '../components/Testimonials';
import Guarantees from '../components/Guarantees';
import FAQ from '../components/FAQ';
import TrustBadges from '../components/TrustBadges';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import SEO from '../components/SEO';

const Index = () => {
  return (
    <div className="min-h-screen bg-space-blue text-text-light overflow-x-hidden">
      <SEO />
      <Navigation />
      <Hero />
      <Komtech />
      <TrustBadges />
      <Guarantees />
      <About />
      <Skills />
      <Projects />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
