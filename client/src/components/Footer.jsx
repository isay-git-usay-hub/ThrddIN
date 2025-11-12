import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-2xl">🧵</span>
              <span className="text-2xl font-bold">ThrddIN</span>
            </div>
            <p className="text-gray-400 mb-4">
              Shop • Share • Stitch Together
            </p>
            <div className="flex space-x-4 text-2xl">
              <a href="#" className="hover:text-lavender transition">📘</a>
              <a href="#" className="hover:text-lavender transition">📷</a>
              <a href="#" className="hover:text-lavender transition">🐦</a>
              <a href="#" className="hover:text-lavender transition">📌</a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-bold text-lg mb-4">Shop</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/shop" className="hover:text-white transition">All Products</Link></li>
              <li><Link to="/shop" className="hover:text-white transition">Yarns</Link></li>
              <li><Link to="/shop" className="hover:text-white transition">Hooks & Tools</Link></li>
              <li><Link to="/shop" className="hover:text-white transition">Kits</Link></li>
              <li><Link to="/designs" className="hover:text-white transition">Patterns</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="font-bold text-lg mb-4">Community</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/community" className="hover:text-white transition">Feed</Link></li>
              <li><Link to="/learn" className="hover:text-white transition">Tutorials</Link></li>
              <li><Link to="/learn" className="hover:text-white transition">Blog</Link></li>
              <li><a href="#" className="hover:text-white transition">Challenges</a></li>
              <li><a href="#" className="hover:text-white transition">Events</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition">Shipping Info</a></li>
              <li><a href="#" className="hover:text-white transition">Returns</a></li>
              <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition">FAQs</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>© 2025 ThrddIN. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
