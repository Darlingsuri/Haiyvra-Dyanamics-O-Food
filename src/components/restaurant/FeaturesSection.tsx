import { Truck, ShieldCheck, Clock, CreditCard } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: <Truck className="w-6 h-6" />,
      title: 'Fast Delivery',
      description: 'Quick delivery to your doorstep within 30-45 minutes',
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Quality Guaranteed',
      description: 'Fresh ingredients and hygienic food preparation',
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Open Daily',
      description: 'Serving you 7 days a week with extended hours',
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: 'Easy Payment',
      description: 'Multiple payment options for your convenience',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl hover:bg-slate-50 transition-colors group"
            >
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-red-600 group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
