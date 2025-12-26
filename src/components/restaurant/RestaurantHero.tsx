import { ChevronRight } from 'lucide-react';
import heroBg from 'figma:asset/cf4975af317c8e74e6d790ef984d3945fb56319f.png';

interface RestaurantHeroProps {
  onOrderNow?: () => void;
}

export function RestaurantHero({ onOrderNow }: RestaurantHeroProps) {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Foodmantra Hero Background"
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(90deg, hsla(213, 77%, 14%, 0.7) 0%, hsla(202, 27%, 45%, 0.7) 100%)'
          }}
        />
      </div>

      {/* Top Right CTA Buttons */}
      <div className="absolute top-8 right-8 z-20 flex flex-col sm:flex-row gap-4">
        <button
          onClick={onOrderNow}
          className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group"
        >
          <span>Order Now</span>
          <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </button>
        
        <button
          onClick={() => {
            const element = document.getElementById('menu');
            element?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white px-8 py-4 rounded-lg border-2 border-white/30 transition-all duration-300"
        >
          View Menu
        </button>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full h-full flex items-end">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="max-w-4xl">
            {/* Main Headline */}
            <h1 className="text-white mb-6">
              Hot. Fresh.<br />
              Delicious Food.
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-slate-200 leading-relaxed">
              Experience authentic flavors crafted with passion. From traditional recipes to modern fusion, every dish tells a story of culinary excellence.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Hidden */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0">
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/70 rounded-full" />
        </div>
      </div>
    </section>
  );
}