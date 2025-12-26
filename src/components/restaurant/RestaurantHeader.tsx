import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';
import { FoodmantraLogoNew } from './FoodmantraLogoNew';

interface RestaurantHeaderProps {
  currentPage?: string;
  onNavigate?: (page: string) => void;
}

export function RestaurantHeader({ currentPage = 'home', onNavigate }: RestaurantHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    if (onNavigate) {
      onNavigate(id);
    }
    setMobileMenuOpen(false);
  };

  const handleOrderNow = () => {
    if (onNavigate) {
      onNavigate('menu');
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button 
            onClick={() => handleNavClick('home')} 
            className="flex items-center flex-shrink-0"
          >
            <FoodmantraLogoNew variant="horizontal" theme="dark" size="xl" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-base transition-colors duration-300 relative group ${
                  currentPage === item.id
                    ? 'text-red-500'
                    : 'text-white hover:text-red-500'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-red-500 transition-transform duration-300 ${
                  currentPage === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`} />
              </button>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-white border-2 border-white/20 hover:border-red-500 hover:text-red-500 rounded-lg transition-all duration-300"
            >
              <Phone className="w-4 h-4" />
              <span>Call Us</span>
            </a>
            <button
              onClick={handleOrderNow}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              <span>Order Now</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-red-500 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-800">
            <nav className="flex flex-col gap-2 mb-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left px-4 py-3 rounded-lg transition-colors ${
                    currentPage === item.id
                      ? 'bg-red-600 text-white'
                      : 'text-white hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            
            <div className="flex flex-col gap-2 px-4">
              <a
                href="tel:+919876543210"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-white border-2 border-white/20 hover:border-red-500 hover:text-red-500 rounded-lg transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>Call Us</span>
              </a>
              <button
                onClick={handleOrderNow}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all"
              >
                <span>Order Now</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}