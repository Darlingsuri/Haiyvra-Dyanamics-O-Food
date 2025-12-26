import { Mail, Linkedin, Github } from 'lucide-react';

export function BioSection() {
  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="mb-6">About Me</h2>
            <p className="text-gray-700 mb-4">
              Hi! I'm Alex Chen, a UX designer passionate about creating intuitive and delightful digital experiences. 
              With over 5 years in the industry, I've worked with startups and established companies to transform complex 
              problems into simple, elegant solutions.
            </p>
            <p className="text-gray-700 mb-6">
              My approach combines user research, strategic thinking, and visual design to create products that people love to use. 
              I believe great design is invisible—it just works.
            </p>
            <div className="flex gap-4">
              <a 
                href="mailto:alex@example.com" 
                className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
                <span>Email</span>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
              <a 
                href="https://github.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1716703432522-d6d2aab1c993?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVWCUyMGRlc2lnbiUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjYxNTE3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Workspace"
                className="w-full h-full object-cover mix-blend-overlay"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg">
              <p className="text-gray-500 text-sm">5+ Years</p>
              <p className="text-gray-900">Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
