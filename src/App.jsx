import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBrands from './components/TrustedBrands';
import WhyChooseUs from './components/WhyChooseUs';
import WhoWeAre from './components/WhoWeAre';
import FeaturedWork from './components/FeaturedWork';
import Banner from './components/Banner';
import Services from './components/Services';
import FAQ from './components/FAQ';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  // Synchronize darkMode with DOM body class
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      root.classList.remove('dark');
      document.body.classList.add('light');
    }
  }, [darkMode]);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      
      <div className="min-h-screen flex flex-col bg-white dark:bg-obsidian-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <main className="flex-grow">
          <Hero />
          <TrustedBrands />
          <WhyChooseUs />
          <WhoWeAre />
          <FeaturedWork />
          <Banner />
          <Services />
          <FAQ />
          <Testimonials />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </>
  );
}
