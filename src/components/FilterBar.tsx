import { Search, Grid3x3, List, SlidersHorizontal } from 'lucide-react';
import { ViewMode, DietFilter } from '../types/menu';

interface FilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  dietFilter: DietFilter;
  onDietFilterChange: (filter: DietFilter) => void;
  itemCount: number;
}

export function FilterBar({
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  dietFilter,
  onDietFilterChange,
  itemCount,
}: FilterBarProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
      <div className="flex-1 max-w-md relative w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search dishes..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        />
      </div>

      <div className="flex items-center gap-3 w-full md:w-auto">
        <div className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg">
          <SlidersHorizontal className="w-4 h-4 text-gray-500" />
          <select
            value={dietFilter}
            onChange={(e) => onDietFilterChange(e.target.value as DietFilter)}
            className="bg-transparent text-sm focus:outline-none cursor-pointer"
          >
            <option value="all">All</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="non-vegetarian">Non-Vegetarian</option>
            <option value="vegan">Vegan</option>
          </select>
        </div>

        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => onViewModeChange('grid')}
            className={`p-2 rounded transition-colors ${
              viewMode === 'grid'
                ? 'bg-white shadow-sm text-orange-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            aria-label="Grid view"
          >
            <Grid3x3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-2 rounded transition-colors ${
              viewMode === 'list'
                ? 'bg-white shadow-sm text-orange-500'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            aria-label="List view"
          >
            <List className="w-4 h-4" />
          </button>
        </div>

        <div className="text-sm text-gray-600 whitespace-nowrap">
          {itemCount} {itemCount === 1 ? 'item' : 'items'}
        </div>
      </div>
    </div>
  );
}
