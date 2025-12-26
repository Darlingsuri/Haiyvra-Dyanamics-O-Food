import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  spicy?: boolean;
  vegetarian?: boolean;
}

const menuItems: MenuItem[] = [
  // Starters
  {
    id: '1',
    name: 'Paneer Tikka',
    description: 'Grilled cottage cheese marinated in aromatic spices',
    price: 250,
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMGZvb2R8ZW58MXx8fHwxNzY2MDcyMjU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Starters',
    vegetarian: true,
    spicy: true
  },
  {
    id: '2',
    name: 'Chicken Wings',
    description: 'Crispy wings tossed in tangy sauce',
    price: 320,
    image: 'https://images.unsplash.com/photo-1594396442533-790e40718346?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbiUyMGZvb2R8ZW58MXx8fHwxNzY2MDk4MzIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Starters',
    spicy: true
  },

  // Main Course
  {
    id: '3',
    name: 'Chicken Biryani',
    description: 'Fragrant basmati rice with succulent chicken and aromatic spices',
    price: 350,
    image: 'https://images.unsplash.com/photo-1666190092689-e3968aa0c32c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ5YW5pJTIwcmljZSUyMGRpc2h8ZW58MXx8fHwxNzY2MTE4NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Main Course',
    spicy: true
  },
  {
    id: '4',
    name: 'Butter Chicken',
    description: 'Tender chicken in creamy tomato gravy',
    price: 380,
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMGZvb2R8ZW58MXx8fHwxNzY2MDcyMjU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Main Course'
  },
  {
    id: '5',
    name: 'Paneer Butter Masala',
    description: 'Cottage cheese in rich, creamy tomato sauce',
    price: 300,
    image: 'https://images.unsplash.com/photo-1567337710282-00832b415979?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBjdXJyeSUyMGZvb2R8ZW58MXx8fHwxNzY2MDcyMjU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Main Course',
    vegetarian: true
  },
  {
    id: '6',
    name: 'Grilled Chicken',
    description: 'Perfectly grilled chicken with herbs and spices',
    price: 400,
    image: 'https://images.unsplash.com/photo-1594396442533-790e40718346?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwY2hpY2tlbiUyMGZvb2R8ZW58MXx8fHwxNzY2MDk4MzIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Main Course'
  },

  // Breads
  {
    id: '7',
    name: 'Garlic Naan',
    description: 'Soft flatbread topped with garlic and butter',
    price: 60,
    image: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWFuJTIwYnJlYWQlMjBpbmRpYW58ZW58MXx8fHwxNzY2MDUxOTE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Breads',
    vegetarian: true
  },
  {
    id: '8',
    name: 'Butter Naan',
    description: 'Classic Indian flatbread brushed with butter',
    price: 50,
    image: 'https://images.unsplash.com/photo-1697155406014-04dc649b0953?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYWFuJTIwYnJlYWQlMjBpbmRpYW58ZW58MXx8fHwxNzY2MDUxOTE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Breads',
    vegetarian: true
  },

  // Desserts
  {
    id: '9',
    name: 'Gulab Jamun',
    description: 'Soft milk dumplings soaked in rose-flavored syrup',
    price: 120,
    image: 'https://images.unsplash.com/photo-1661182355264-4910324259b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwc3dlZXQlMjBmb29kfGVufDF8fHx8MTc2NjE1NTI5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Desserts',
    vegetarian: true
  },
  {
    id: '10',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center',
    price: 180,
    image: 'https://images.unsplash.com/photo-1661182355264-4910324259b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwc3dlZXQlMjBmb29kfGVufDF8fHx8MTc2NjE1NTI5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    category: 'Desserts',
    vegetarian: true
  },
];

const categories = ['All', 'Starters', 'Main Course', 'Breads', 'Desserts'];

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  const handleWhatsAppOrder = (item: MenuItem) => {
    const message = `Hi! I'd like to order ${item.name} (₹${item.price})`;
    const phone = '919876543210'; // Replace with actual WhatsApp business number
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-1.5 bg-red-100 text-red-700 rounded-full text-sm mb-4">
            Our Menu
          </div>
          <h2 className="text-slate-900 mb-4">
            Explore Our Delicious Menu
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            From traditional favorites to modern fusion, every dish is prepared fresh with premium ingredients
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-red-600 text-white shadow-lg scale-105'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {item.vegetarian && (
                    <span className="bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                      Veg
                    </span>
                  )}
                  {item.spicy && (
                    <span className="bg-red-600 text-white text-xs px-2 py-1 rounded-full">
                      🌶️ Spicy
                    </span>
                  )}
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-red-600">₹{item.price}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-slate-900 mb-2">{item.name}</h3>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                  {item.description}
                </p>

                {/* Order Button */}
                <button
                  onClick={() => handleWhatsAppOrder(item)}
                  className="w-full inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2.5 rounded-lg transition-all duration-300 group/btn"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order on WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No items message */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600">No items found in this category</p>
          </div>
        )}
      </div>
    </section>
  );
}