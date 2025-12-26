export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  dietType: 'vegetarian' | 'non-vegetarian' | 'vegan';
  isBestseller?: boolean;
  spiceLevel?: number;
}

export type ViewMode = 'grid' | 'list';
export type DietFilter = 'all' | 'vegetarian' | 'non-vegetarian' | 'vegan';
