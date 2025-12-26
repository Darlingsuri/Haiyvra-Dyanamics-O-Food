export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
  isSpicy?: boolean;
  isPopular?: boolean;
}

export const menuCategories = [
  { id: 'all', name: 'All Items' },
  { id: 'starters', name: 'Starters' },
  { id: 'main-course', name: 'Main Course' },
  { id: 'pizza', name: 'Pizza' },
  { id: 'pasta', name: 'Pasta' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'beverages', name: 'Beverages' },
];

export const menuItems: MenuItem[] = [
  // Starters
  {
    id: 'starter-1',
    name: 'Paneer Tikka',
    description: 'Marinated cottage cheese cubes grilled to perfection with bell peppers and onions',
    price: 12.99,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1690915475414-9aaecfd3ba74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMGRpc2h8ZW58MXx8fHwxNzY2MTI3NDc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
    isPopular: true,
  },
  {
    id: 'starter-2',
    name: 'Chicken Wings',
    description: 'Crispy buffalo wings served with ranch dressing and celery sticks',
    price: 14.99,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1692018079077-a1ad86a0ca23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJnZXIlMjBmcmllcyUyMHBsYXRlfGVufDF8fHx8MTc2NjE1Mzc0NXww&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: false,
    isSpicy: true,
  },
  {
    id: 'starter-3',
    name: 'Garlic Bread',
    description: 'Toasted bread with garlic butter, herbs, and melted mozzarella cheese',
    price: 8.99,
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1748540459503-19efc015143b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMHNwcmVhZHxlbnwxfHx8fDE3NjYwNzk2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
  },

  // Main Course
  {
    id: 'main-1',
    name: 'Butter Chicken',
    description: 'Tender chicken in rich tomato-based creamy gravy with authentic spices',
    price: 18.99,
    category: 'main-course',
    image: 'https://images.unsplash.com/photo-1690915475414-9aaecfd3ba74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMGRpc2h8ZW58MXx8fHwxNzY2MTI3NDc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: false,
    isPopular: true,
  },
  {
    id: 'main-2',
    name: 'Dal Makhani',
    description: 'Black lentils slow-cooked with butter, cream, and aromatic spices',
    price: 14.99,
    category: 'main-course',
    image: 'https://images.unsplash.com/photo-1690915475414-9aaecfd3ba74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMGRpc2h8ZW58MXx8fHwxNzY2MTI3NDc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
    isPopular: true,
  },
  {
    id: 'main-3',
    name: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with lemon herb butter and seasonal vegetables',
    price: 24.99,
    category: 'main-course',
    image: 'https://images.unsplash.com/photo-1748540459503-19efc015143b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMHNwcmVhZHxlbnwxfHx8fDE3NjYwNzk2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: false,
  },

  // Pizza
  {
    id: 'pizza-1',
    name: 'Margherita Pizza',
    description: 'Classic pizza with fresh mozzarella, basil, and tomato sauce',
    price: 16.99,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1563245738-9169ff58eccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY2MTExNjgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
    isPopular: true,
  },
  {
    id: 'pizza-2',
    name: 'BBQ Chicken Pizza',
    description: 'Grilled chicken, BBQ sauce, red onions, and cilantro on a crispy crust',
    price: 19.99,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1563245738-9169ff58eccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY2MTExNjgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: false,
  },
  {
    id: 'pizza-3',
    name: 'Veggie Supreme',
    description: 'Bell peppers, mushrooms, olives, onions, and fresh tomatoes',
    price: 17.99,
    category: 'pizza',
    image: 'https://images.unsplash.com/photo-1563245738-9169ff58eccf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY2MTExNjgwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
  },

  // Pasta
  {
    id: 'pasta-1',
    name: 'Alfredo Pasta',
    description: 'Fettuccine pasta in rich and creamy parmesan alfredo sauce',
    price: 15.99,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1711539137930-3fa2ae6cec60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGRpc2glMjBjbG9zZXVwfGVufDF8fHx8MTc2NjA0ODEyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
    isPopular: true,
  },
  {
    id: 'pasta-2',
    name: 'Arrabiata Pasta',
    description: 'Penne pasta in spicy tomato sauce with garlic and red chili flakes',
    price: 14.99,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1711539137930-3fa2ae6cec60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGRpc2glMjBjbG9zZXVwfGVufDF8fHx8MTc2NjA0ODEyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
    isSpicy: true,
  },
  {
    id: 'pasta-3',
    name: 'Chicken Pesto Pasta',
    description: 'Pasta with grilled chicken, fresh basil pesto, and cherry tomatoes',
    price: 17.99,
    category: 'pasta',
    image: 'https://images.unsplash.com/photo-1711539137930-3fa2ae6cec60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXN0YSUyMGRpc2glMjBjbG9zZXVwfGVufDF8fHx8MTc2NjA0ODEyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: false,
  },

  // Desserts
  {
    id: 'dessert-1',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center, served with vanilla ice cream',
    price: 9.99,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZSUyMGNob2NvbGF0ZXxlbnwxfHx8fDE3NjYxMjMwNDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
    isPopular: true,
  },
  {
    id: 'dessert-2',
    name: 'Tiramisu',
    description: 'Classic Italian dessert with coffee-soaked ladyfingers and mascarpone',
    price: 8.99,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZSUyMGNob2NvbGF0ZXxlbnwxfHx8fDE3NjYxMjMwNDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
  },
  {
    id: 'dessert-3',
    name: 'Cheesecake',
    description: 'New York style cheesecake with berry compote topping',
    price: 7.99,
    category: 'desserts',
    image: 'https://images.unsplash.com/photo-1607257882338-70f7dd2ae344?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZSUyMGNob2NvbGF0ZXxlbnwxfHx8fDE3NjYxMjMwNDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
  },

  // Beverages
  {
    id: 'beverage-1',
    name: 'Fresh Lime Soda',
    description: 'Refreshing lime juice with soda water and mint',
    price: 4.99,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1748540459503-19efc015143b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMHNwcmVhZHxlbnwxfHx8fDE3NjYwNzk2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
  },
  {
    id: 'beverage-2',
    name: 'Mango Lassi',
    description: 'Traditional yogurt drink blended with sweet mango pulp',
    price: 5.99,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1748540459503-19efc015143b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMHNwcmVhZHxlbnwxfHx8fDE3NjYwNzk2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
    isPopular: true,
  },
  {
    id: 'beverage-3',
    name: 'Cold Coffee',
    description: 'Chilled coffee blended with milk and ice cream',
    price: 6.99,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1748540459503-19efc015143b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwZm9vZCUyMHNwcmVhZHxlbnwxfHx8fDE3NjYwNzk2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isVeg: true,
  },
];
