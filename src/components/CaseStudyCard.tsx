import { ArrowRight } from 'lucide-react';

interface CaseStudyCardProps {
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  tags: string[];
}

export function CaseStudyCard({ title, description, category, imageUrl, tags }: CaseStudyCardProps) {
  return (
    <article className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-2xl bg-gray-100 mb-6 aspect-[4/3]">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
          <ArrowRight className="w-5 h-5 text-gray-900" />
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-sm text-blue-600 uppercase tracking-wider">{category}</p>
        <h3 className="text-gray-900 group-hover:text-blue-600 transition-colors">{title}</h3>
        <p className="text-gray-600">{description}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {tags.map((tag) => (
            <span 
              key={tag}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
