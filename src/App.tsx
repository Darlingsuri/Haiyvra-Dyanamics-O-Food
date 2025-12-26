import { useState } from 'react';
import { RestaurantHeader } from './components/restaurant/RestaurantHeader';
import { RestaurantHero } from './components/restaurant/RestaurantHero';
import { FeaturesSection } from './components/restaurant/FeaturesSection';
import { MenuSection } from './components/restaurant/MenuSection';
import { AboutSection } from './components/restaurant/AboutSection';
import { ContactSection } from './components/restaurant/ContactSection';
import { RestaurantFooter } from './components/restaurant/RestaurantFooter';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const scrollToSection = (sectionId: string) => {
    setCurrentPage(sectionId);
    
    // Smooth scroll to section
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOrderNow = () => {
    scrollToSection('menu');
  };

  return (
    <div className="min-h-screen bg-white">
      <RestaurantHeader currentPage={currentPage} onNavigate={scrollToSection} />
      
      <main>
        {/* Home - Hero Section */}
        <div id="home">
          <RestaurantHero onOrderNow={handleOrderNow} />
        </div>

        {/* Features */}
        <FeaturesSection />

        {/* Menu Section */}
        <div id="menu">
          <MenuSection />
        </div>

        {/* About Section */}
        <div id="about">
          <AboutSection />
        </div>

        {/* Contact Section */}
        <div id="contact">
          <ContactSection />
        </div>
      </main>

      <RestaurantFooter />
    </div>
  );
}