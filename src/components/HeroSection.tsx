import { ArrowRight, Phone } from 'lucide-react';

interface HeroSectionProps {
  subBrandName?: string;
  headline?: string;
  description?: string;
  imageUrl?: string;
}

export function HeroSection({
  subBrandName = "Food Business Solutions",
  headline = "Enterprise Food Services That Scale With Your Business",
  description = "From corporate catering to institutional food management, we deliver professional culinary solutions powered by cutting-edge technology and operational excellence.",
  imageUrl = "https://images.unsplash.com/photo-1628838463043-b81a343794d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwZm9vZCUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzY2MDgwMTExfDA&ixlib=rb-4.1.0&q=80&w=1080"
}: HeroSectionProps) {
  return (
    <section className="relative bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 lg:py-24">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <div className="inline-block px-4 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm mb-6">
              {subBrandName}
            </div>
            
            <h1 className="mb-6 text-slate-900">
              {headline}
            </h1>
            
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              {description}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors">
                <span>Order Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-slate-300 text-slate-700 rounded-md hover:border-slate-400 hover:bg-slate-50 transition-colors">
                <Phone className="w-5 h-5" />
                <span>Contact Sales</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-slate-200">
              <div>
                <div className="text-slate-900 mb-1">500+</div>
                <div className="text-sm text-slate-600">Clients Served</div>
              </div>
              <div>
                <div className="text-slate-900 mb-1">50K+</div>
                <div className="text-sm text-slate-600">Daily Orders</div>
              </div>
              <div>
                <div className="text-slate-900 mb-1">99.8%</div>
                <div className="text-sm text-slate-600">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 shadow-2xl">
              <img
                src={imageUrl}
                alt="Premium food service"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                </div>
                <div>
                  <div className="text-slate-900 mb-1">Live Support</div>
                  <div className="text-sm text-slate-600">24/7 Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
