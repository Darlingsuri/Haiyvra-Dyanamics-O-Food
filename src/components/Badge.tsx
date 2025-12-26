import { Leaf, Flame } from 'lucide-react';

interface BestsellerBadgeProps {
  className?: string;
}

export function BestsellerBadge({ className = '' }: BestsellerBadgeProps) {
  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 bg-amber-500 text-white rounded text-xs ${className}`}>
      <Flame className="w-3 h-3" />
      <span>Bestseller</span>
    </div>
  );
}

interface DietBadgeProps {
  type: 'vegetarian' | 'non-vegetarian' | 'vegan';
  className?: string;
}

export function DietBadge({ type, className = '' }: DietBadgeProps) {
  const configs = {
    vegetarian: {
      color: 'border-green-600 text-green-600',
      icon: <div className="w-2 h-2 rounded-full bg-green-600" />,
      label: 'Veg',
    },
    'non-vegetarian': {
      color: 'border-red-600 text-red-600',
      icon: <div className="w-2 h-2 rounded-full bg-red-600" />,
      label: 'Non-Veg',
    },
    vegan: {
      color: 'border-green-700 text-green-700',
      icon: <Leaf className="w-3 h-3 fill-green-700" />,
      label: 'Vegan',
    },
  };

  const config = configs[type];

  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 border ${config.color} rounded text-xs ${className}`}>
      {config.icon}
      <span>{config.label}</span>
    </div>
  );
}
