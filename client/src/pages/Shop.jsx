import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { addToCart } = useCart()

  const products = [
    {
      id: 1,
      name: 'Soft Cotton Yarn - Pastel Pink',
      price: 12.99,
      category: 'yarn',
      image: '/img/Soft Cotton Yarn - Pastel Pink.jpeg',
      difficulty: 'beginner',
      stock: 45
    },
    {
      id: 2,
      name: 'Rainbow Yarn Bundle (12 colors)',
      price: 34.99,
      category: 'yarn',
      image: '/img/Rainbow Yarn Bundle (12 colors).jpg',
      difficulty: 'all',
      stock: 23
    },
    {
      id: 3,
      name: 'Ergonomic Crochet Hook Set',
      price: 24.99,
      category: 'hook',
      image: '/img/Ergonomic Crochet Hook Set.jpg',
      difficulty: 'all',
      stock: 67
    },
    {
      id: 4,
      name: 'Beginner Amigurumi Kit',
      price: 39.99,
      category: 'kit',
      image: '/img/Beginner Amigurumi Kit.jpg',
      difficulty: 'beginner',
      stock: 12
    },
    {
      id: 5,
      name: 'Chunky Wool Yarn - Cream',
      price: 18.99,
      category: 'yarn',
      image: '/img/Chunky Wool Yarn - Cream.jpeg',
      difficulty: 'intermediate',
      stock: 34
    },
    {
      id: 6,
      name: 'Stitch Markers & Accessories',
      price: 9.99,
      category: 'accessory',
      image: '/img/Stitch Markers & Accessories.jpeg',
      difficulty: 'all',
      stock: 89
    },
    {
      id: 7,
      name: 'Granny Square Pattern Pack',
      price: 14.99,
      category: 'pattern',
      image: '/img/Granny Square Pattern Pack.jpg',
      difficulty: 'intermediate',
      stock: 999
    },
    {
      id: 8,
      name: 'Premium Bamboo Hook Set',
      price: 32.99,
      category: 'hook',
      image: '/img/Premium Bamboo Hook Set.jpg',
      difficulty: 'advanced',
      stock: 18
    },
    {
      id: 9,
      name: 'Baby Blanket Starter Kit',
      price: 44.99,
      category: 'kit',
      image: '/img/Baby Blanket Starter Kit.jpg',
      difficulty: 'beginner',
      stock: 28
    },
    {
      id: 10,
      name: 'Metallic Thread Collection',
      price: 16.99,
      category: 'yarn',
      image: '/img/Metallic Thread Collection.jpeg',
      difficulty: 'advanced',
      stock: 41
    },
    {
      id: 11,
      name: 'Crochet Project Bag',
      price: 19.99,
      category: 'accessory',
      image: '/img/Crochet Project Bag.jpg',
      difficulty: 'all',
      stock: 52
    },
    {
      id: 12,
      name: 'Advanced Lace Patterns',
      price: 19.99,
      category: 'pattern',
      image: '/img/Advanced Lace Patterns.jpeg',
      difficulty: 'advanced',
      stock: 999
    }
  ]

  const categories = [
    { id: 'all', name: 'All Products', icon: '🧵' },
    { id: 'yarn', name: 'Yarns', icon: '🧶' },
    { id: 'hook', name: 'Hooks', icon: '🪝' },
    { id: 'kit', name: 'Kits', icon: '📦' },
    { id: 'pattern', name: 'Patterns', icon: '📄' },
    { id: 'accessory', name: 'Accessories', icon: '✨' }
  ]

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory)

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-5xl font-bold mb-4">Shop</h1>
        <p className="text-gray-600 mb-8">Discover premium crochet supplies and patterns</p>

        {/* Category Filter */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-6 py-3 rounded-full font-semibold whitespace-nowrap transition ${
                selectedCategory === cat.id
                  ? 'bg-lavender text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group">
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <span className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold">
                  {product.stock > 50 ? '✓ In Stock' : `${product.stock} left`}
                </span>
              </div>
              <div className="p-5">
                <div className="text-xs text-gray-500 uppercase mb-1">
                  {product.difficulty === 'all' ? 'All Levels' : product.difficulty}
                </div>
                <h3 className="text-lg font-semibold mb-2 line-clamp-2">{product.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-lavender">${product.price}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="bg-lavender text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition text-sm font-semibold"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
