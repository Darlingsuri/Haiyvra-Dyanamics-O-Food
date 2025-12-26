import { ArrowRight, Phone } from 'lucide-react';

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  secondaryButtonText?: string;
  backgroundColor?: string;
}

export function CTASection({
  title = "Ready to Transform Your Food Service?",
  description = "Join hundreds of organizations that trust Haiyvra Dynamics for their food business solutions. Contact us today for a customized demo.",
  primaryButtonText = "Schedule a Demo",
  secondaryButtonText = "Contact Sales",
  backgroundColor = "bg-slate-900",
}: CTASectionProps) {
  return (
    <section className={`py-20 ${backgroundColor}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-white mb-6">
          {title}
        </h2>
        
        <p className="text-lg text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          {description}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition-colors">
            <span>{primaryButtonText}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-slate-600 text-white rounded-md hover:border-slate-500 hover:bg-slate-800 transition-colors">
            <Phone className="w-5 h-5" />
            <span>{secondaryButtonText}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
