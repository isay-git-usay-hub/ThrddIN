export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group">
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
            onClick={() => onAddToCart && onAddToCart(product)}
            className="bg-lavender text-white px-4 py-2 rounded-full hover:bg-opacity-90 transition text-sm font-semibold"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
