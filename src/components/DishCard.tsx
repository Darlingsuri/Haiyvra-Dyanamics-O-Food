import { Plus } from 'lucide-react';
import { MenuItem, ViewMode } from '../types/menu';
import { BestsellerBadge, DietBadge } from './Badge';

interface DishCardProps {
  dish: MenuItem;
  viewMode: ViewMode;
  onOrder: (dish: MenuItem) => void;
}

export function DishCard({ dish, viewMode, onOrder }: DishCardProps) {
  if (viewMode === 'list') {
    return (
      <article className="flex gap-4 p-4 bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
        <div className="relative flex-shrink-0 w-32 h-32 rounded-lg overflow-hidden bg-gray-100">
          <img 
            src={dish.imageUrl} 
            alt={dish.name}
            className="w-full h-full object-cover"
          />
          {dish.isBestseller && (
            <BestsellerBadge className="absolute top-2 left-2" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="truncate">{dish.name}</h3>
                <DietBadge type={dish.dietType} />
              </div>
              <p className="text-gray-600 text-sm line-clamp-2">{dish.description}</p>
            </div>
            <div className="flex-shrink-0 text-right">
              <p className="text-gray-900">${dish.price.toFixed(2)}</p>
            </div>
          </div>
          
          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-gray-500">
              {dish.category}
            </div>
            <button 
              onClick={() => onOrder(dish)}
              className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </article>
    );
  }

  // Grid view
  return (
    <article className="group bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img 
          src={dish.imageUrl} 
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {dish.isBestseller && <BestsellerBadge />}
          <DietBadge type={dish.dietType} />
        </div>
      </div>
      
      <div className="p-4">
        <div className="mb-2">
          <h3 className="mb-1 line-clamp-1">{dish.name}</h3>
          <p className="text-sm text-gray-500 mb-2">{dish.category}</p>
          <p className="text-sm text-gray-600 line-clamp-2">{dish.description}</p>
        </div>
        
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <p className="text-gray-900">${dish.price.toFixed(2)}</p>
          <button 
            onClick={() => onOrder(dish)}
            className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
