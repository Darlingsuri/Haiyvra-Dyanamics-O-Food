import { CheckCircle2 } from 'lucide-react';

interface FeaturesSectionProps {
  title?: string;
  description?: string;
  imageUrl?: string;
  features?: Array<{
    title: string;
    description: string;
  }>;
  imagePosition?: 'left' | 'right';
}

export function FeaturesSection({
  title = "Technology-Driven Food Operations",
  description = "Our platform combines traditional culinary excellence with modern technology to deliver seamless food service experiences at scale.",
  imageUrl = "https://images.unsplash.com/photo-1512149519538-136d1b8c574a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBraXRjaGVuJTIwY2hlZnxlbnwxfHx8fDE3NjYwNDE4MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  features = [
    {
      title: "Automated Ordering System",
      description: "Streamlined ordering with real-time inventory tracking and intelligent reordering.",
    },
    {
      title: "Quality Assurance",
      description: "Rigorous standards and monitoring to ensure consistent food quality and safety.",
    },
    {
      title: "Flexible Scheduling",
      description: "Advanced scheduling tools for deliveries, staff, and event coordination.",
    },
    {
      title: "Cost Optimization",
      description: "AI-powered analytics to reduce waste and optimize your food service budget.",
    },
  ],
  imagePosition = 'right',
}: FeaturesSectionProps) {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
          imagePosition === 'left' ? 'lg:flex-row-reverse' : ''
        }`}>
          {/* Content */}
          <div className={imagePosition === 'left' ? 'lg:order-2' : ''}>
            <h2 className="text-slate-900 mb-6">
              {title}
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              {description}
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 mb-2">{feature.title}</h4>
                    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className={imagePosition === 'left' ? 'lg:order-1' : ''}>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-200 shadow-xl">
                <img
                  src={imageUrl}
                  alt={title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-500 rounded-2xl -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
