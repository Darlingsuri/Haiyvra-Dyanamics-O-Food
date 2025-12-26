import { Award, Clock, Heart, Users } from 'lucide-react';

export function AboutSection() {
  const features = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Made with Love',
      description: 'Every dish is crafted with passion and attention to detail'
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: 'Premium Quality',
      description: 'Only the finest ingredients make it to your plate'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Fast Service',
      description: 'Quick delivery without compromising on quality'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Expert Chefs',
      description: '10+ years of culinary excellence and expertise'
    }
  ];

  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-block px-4 py-1.5 bg-red-100 text-red-700 rounded-full text-sm mb-4">
              About Us
            </div>
            
            <h2 className="text-slate-900 mb-6">
              Your Destination for<br />
              Authentic Flavors
            </h2>

            <p className="text-slate-600 mb-6 leading-relaxed">
              Welcome to <span className="text-red-600">Foodmantra</span>, where culinary tradition meets modern innovation. 
              For over a decade, we've been serving authentic dishes that bring joy to thousands of food lovers.
            </p>

            <p className="text-slate-600 mb-8 leading-relaxed">
              Our expert chefs use time-honored recipes and the freshest ingredients to create memorable dining experiences. 
              From traditional Indian cuisine to contemporary fusion dishes, every meal tells a story of passion and excellence.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <div className="text-3xl text-red-600 mb-1">10+</div>
                <div className="text-sm text-slate-600">Years of Excellence</div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <div className="text-3xl text-red-600 mb-1">50+</div>
                <div className="text-sm text-slate-600">Signature Dishes</div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <div className="text-3xl text-red-600 mb-1">5000+</div>
                <div className="text-sm text-slate-600">Happy Customers</div>
              </div>
              <div className="bg-white p-5 rounded-xl shadow-sm">
                <div className="text-3xl text-red-600 mb-1">4.9★</div>
                <div className="text-sm text-slate-600">Customer Rating</div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600 mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}