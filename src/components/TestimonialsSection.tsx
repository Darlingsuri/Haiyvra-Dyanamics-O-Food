import { Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Haiyvra's food solutions have transformed our corporate dining experience. The technology platform makes ordering seamless, and the quality is consistently excellent.",
    author: "Sarah Johnson",
    role: "VP Operations",
    company: "TechCorp Global",
  },
  {
    quote: "Their institutional food management system has helped us improve nutrition tracking and reduce costs by 25% while maintaining high quality standards.",
    author: "Dr. Michael Chen",
    role: "Director of Facilities",
    company: "Metro University",
  },
  {
    quote: "From planning to execution, their event catering service is flawless. The analytics dashboard gives us complete visibility into our food service operations.",
    author: "Emily Rodriguez",
    role: "Event Manager",
    company: "Conference Solutions Inc",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 bg-slate-100 text-slate-700 rounded-full text-sm mb-4">
            Client Success Stories
          </div>
          <h2 className="text-slate-900 mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            See how organizations leverage our food service solutions to enhance their operations.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 bg-slate-50 rounded-xl relative"
            >
              <Quote className="w-8 h-8 text-orange-500 mb-4" />
              
              <p className="text-slate-700 mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              <div className="pt-6 border-t border-slate-200">
                <div className="text-slate-900 mb-1">{testimonial.author}</div>
                <div className="text-sm text-slate-600">{testimonial.role}</div>
                <div className="text-sm text-slate-500">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
