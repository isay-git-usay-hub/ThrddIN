import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { getCartCount } = useCart()
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const cartCount = getCartCount()

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 hover:opacity-80 transition">
            <span className="text-2xl">🧵</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-lavender to-mint bg-clip-text text-transparent">
              ThrddIN
            </span>
          </Link>
          
          <div className="hidden md:flex space-x-8">
            <Link to="/shop" className="text-gray-700 hover:text-lavender transition font-medium">
              Shop
            </Link>
            <Link to="/designs" className="text-gray-700 hover:text-lavender transition font-medium">
              Designs
            </Link>
            <Link to="/community" className="text-gray-700 hover:text-lavender transition font-medium">
              Community
            </Link>
            <Link to="/learn" className="text-gray-700 hover:text-lavender transition font-medium">
              Learn
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-gray-700 hover:text-lavender transition text-xl"
            >
              🔍
            </button>
            <Link to="/cart" className="relative text-gray-700 hover:text-lavender transition text-xl">
              🛒
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-rose text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link to="/profile" className="text-gray-700 hover:text-lavender transition text-xl">
              👤
            </Link>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="pb-4">
            <input
              type="text"
              placeholder="Search for yarns, patterns, tutorials..."
              className="w-full px-4 py-2 rounded-full border-2 border-lavender focus:outline-none focus:border-mint transition"
              autoFocus
            />
          </div>
        )}
      </div>
    </nav>
  )
}
