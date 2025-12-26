import { Building2, Users, Utensils, TrendingUp } from 'lucide-react';

interface Solution {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const solutions: Solution[] = [
  {
    icon: <Building2 className="w-6 h-6" />,
    title: 'Corporate Catering',
    description: 'Scalable meal solutions for offices and corporate events with advanced planning tools.',
    features: ['Custom menus', 'Bulk ordering', 'Scheduled delivery', 'Dietary tracking'],
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Institutional Services',
    description: 'Complete food service management for educational and healthcare facilities.',
    features: ['Menu planning', 'Nutrition analysis', 'Compliance reporting', 'Inventory management'],
  },
  {
    icon: <Utensils className="w-6 h-6" />,
    title: 'Event Solutions',
    description: 'Professional catering and food service for conferences and large-scale events.',
    features: ['Event planning', 'Staff coordination', 'Equipment rental', 'On-site support'],
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: 'Analytics Platform',
    description: 'Data-driven insights to optimize food costs, waste reduction, and operations.',
    features: ['Real-time reports', 'Cost analysis', 'Trend forecasting', 'Performance metrics'],
  },
];

export function SolutionsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-slate-100 text-slate-700 rounded-full text-sm mb-4">
            Our Solutions
          </div>
          <h2 className="text-slate-900 mb-4">
            Comprehensive Food Service Technology
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            End-to-end solutions designed for efficiency, scalability, and excellence in food service operations.
          </p>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="group p-6 bg-slate-50 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 border border-transparent hover:border-slate-200"
            >
              <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                {solution.icon}
              </div>
              
              <h3 className="text-slate-900 mb-3">
                {solution.title}
              </h3>
              
              <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                {solution.description}
              </p>
              
              <ul className="space-y-2">
                {solution.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
