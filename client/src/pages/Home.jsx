import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Home() {
  const { addToCart } = useCart()
  const featuredProducts = [
    {
      id: 1,
      name: 'Rainbow Yarn Bundle',
      price: 29.99,
      image: '/img/Rainbow Yarn Bundle (12 colors).jpg'
    },
    {
      id: 2,
      name: 'Beginner Crochet Kit',
      price: 39.99,
      image: '/img/Beginner Amigurumi Kit.jpg'
    },
    {
      id: 3,
      name: 'Premium Hook Set',
      price: 24.99,
      image: '/img/Ergonomic Crochet Hook Set.jpg'
    },
    {
      id: 4,
      name: 'Cozy Blanket Kit',
      price: 44.99,
      image: '/img/Baby Blanket Starter Kit.jpg'
    }
  ]

  const featuredPosts = [
    {
      id: 1,
      user: 'Sarah_Stitches',
      image: '/img/Baby Blanket Starter Kit.jpg',
      caption: 'Just finished this cozy baby blanket! Took 3 weeks but so worth it 🧶💕',
      likes: 234
    },
    {
      id: 2,
      user: 'CrochetQueen',
      image: '/img/Amigurumi Bear Pattern.jpeg',
      caption: 'My first amigurumi bear! So cute and cuddly 🐻✨',
      likes: 189
    },
    {
      id: 3,
      user: 'YarnAddict',
      image: '/img/Boho Market Bag.webp',
      caption: 'Working on boho market bags for the craft fair! Love this pattern 💜',
      likes: 312
    }
  ]

  const testimonials = [
    {
      id: 1,
      name: 'Emma Rodriguez',
      role: 'Beginner Crocheter',
      text: 'ThrddIN helped me learn crochet from scratch! The tutorials are amazing and the community is so supportive.',
      avatar: 'E'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Pattern Designer',
      text: 'I\'ve sold over 500 patterns on ThrddIN. It\'s the perfect platform for reaching crochet enthusiasts worldwide.',
      avatar: 'M'
    },
    {
      id: 3,
      name: 'Sofia Martinez',
      role: 'Yarn Shop Owner',
      text: 'The quality of the community and the engagement is incredible. My yarn sales have tripled since joining!',
      avatar: 'S'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-lavender via-rose to-mint py-24 overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 text-6xl opacity-20 animate-bounce">🧶</div>
        <div className="absolute bottom-10 right-10 text-6xl opacity-20 animate-bounce" style={{animationDelay: '0.5s'}}>🪝</div>
        <div className="absolute top-1/2 left-1/4 text-4xl opacity-10">✨</div>
        <div className="absolute top-1/3 right-1/4 text-4xl opacity-10">💝</div>
        
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full text-white font-semibold mb-6">
            🎉 Join 10,000+ Crochet Enthusiasts Worldwide
          </div>
          <h1 className="text-7xl font-bold text-white mb-6 drop-shadow-2xl">
            Welcome to ThrddIN 🧵
          </h1>
          <p className="text-3xl text-white mb-4 drop-shadow-lg font-semibold">
            Shop • Share • Stitch Together
          </p>
          <p className="text-xl text-white/95 max-w-3xl mx-auto mb-10 leading-relaxed">
            Your one-stop hub for premium crochet supplies, downloadable patterns, video tutorials, 
            and a vibrant community of creators sharing their handmade masterpieces
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/shop" className="bg-white text-lavender px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition transform">
              🛍️ Start Shopping
            </Link>
            <Link to="/community" className="bg-lavender text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition transform border-2 border-white">
              💬 Join Community
            </Link>
            <Link to="/learn" className="bg-mint text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition transform">
              📚 Learn Crochet
            </Link>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white">
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-sm opacity-90">Active Members</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white">
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-sm opacity-90">Patterns</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white">
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-sm opacity-90">Products</div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-sm opacity-90">Tutorials</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">Everything You Need in One Place</h2>
          <p className="text-xl text-gray-600">Shop, learn, and connect with the global crochet community</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-lavender to-purple-200 rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:scale-105 transition transform text-white">
            <div className="text-6xl mb-6">🛍️</div>
            <h3 className="text-3xl font-bold mb-4">Shop</h3>
            <p className="text-lg mb-6 text-white/90">Browse premium yarns, ergonomic hooks, complete kits, and thousands of downloadable patterns from talented designers</p>
            <Link to="/shop" className="inline-block bg-white text-lavender px-6 py-3 rounded-full font-semibold hover:shadow-lg transition">
              Browse Shop →
            </Link>
          </div>
          <div className="bg-gradient-to-br from-rose to-pink-200 rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:scale-105 transition transform text-white">
            <div className="text-6xl mb-6">💬</div>
            <h3 className="text-3xl font-bold mb-4">Community</h3>
            <p className="text-lg mb-6 text-white/90">Share your handmade creations, get inspired by others, follow your favorite makers, and join monthly challenges</p>
            <Link to="/community" className="inline-block bg-white text-rose px-6 py-3 rounded-full font-semibold hover:shadow-lg transition">
              Join Feed →
            </Link>
          </div>
          <div className="bg-gradient-to-br from-mint to-teal-200 rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:scale-105 transition transform text-white">
            <div className="text-6xl mb-6">📚</div>
            <h3 className="text-3xl font-bold mb-4">Learn</h3>
            <p className="text-lg mb-6 text-white/90">Master new stitches with step-by-step video tutorials, read expert tips, and access our comprehensive stitch library</p>
            <Link to="/learn" className="inline-block bg-white text-mint px-6 py-3 rounded-full font-semibold hover:shadow-lg transition">
              Start Learning →
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gradient-to-b from-white to-cream py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-5xl font-bold mb-3">🔥 Trending This Week</h2>
              <p className="text-xl text-gray-600">Handpicked supplies loved by our community</p>
            </div>
            <Link to="/shop" className="bg-lavender text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition">
              View All →
            </Link>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:scale-105 transition transform group">
                <div className="relative h-64 overflow-hidden">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                  <div className="absolute top-3 right-3 bg-rose text-white px-3 py-1 rounded-full text-sm font-bold">
                    ⭐ Bestseller
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{product.name}</h3>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-bold text-lavender">${product.price}</span>
                    <span className="text-sm text-gray-500">⭐ 4.9 (234)</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-gradient-to-r from-lavender to-purple-500 text-white py-3 rounded-full font-bold hover:shadow-lg transition"
                  >
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Community Posts */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-5xl font-bold mb-3">✨ Community Showcase</h2>
            <p className="text-xl text-gray-600">Amazing creations from our talented members</p>
          </div>
          <Link to="/community" className="bg-mint text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition">
            See More →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {featuredPosts.map(post => (
            <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition group">
              <div className="relative h-80 overflow-hidden">
                <img src={post.image} alt={post.caption} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
              </div>
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-lavender to-mint rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {post.user[0]}
                  </div>
                  <div className="ml-3">
                    <div className="font-bold text-lg">{post.user}</div>
                    <div className="text-sm text-gray-500">2 hours ago</div>
                  </div>
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">{post.caption}</p>
                <div className="flex items-center justify-between text-gray-600">
                  <span className="flex items-center gap-2">
                    <span className="text-xl">❤️</span>
                    <span className="font-semibold">{post.likes}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-xl">💬</span>
                    <span className="font-semibold">24</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="text-xl">📤</span>
                    <span className="font-semibold">12</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4">🎯 Shop by Category</h2>
          <p className="text-xl text-gray-600">Find exactly what you need for your next project</p>
        </div>
        <div className="grid md:grid-cols-5 gap-6">
          <Link to="/shop" className="group">
            <div className="bg-gradient-to-br from-lavender to-purple-300 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:scale-105 transition transform">
              <div className="text-6xl mb-4 group-hover:scale-110 transition">🧶</div>
              <h3 className="text-xl font-bold text-white">Yarns</h3>
              <p className="text-white/80 text-sm mt-2">200+ options</p>
            </div>
          </Link>
          <Link to="/shop" className="group">
            <div className="bg-gradient-to-br from-rose to-pink-300 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:scale-105 transition transform">
              <div className="text-6xl mb-4 group-hover:scale-110 transition">🪝</div>
              <h3 className="text-xl font-bold text-white">Hooks</h3>
              <p className="text-white/80 text-sm mt-2">50+ styles</p>
            </div>
          </Link>
          <Link to="/shop" className="group">
            <div className="bg-gradient-to-br from-mint to-teal-300 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:scale-105 transition transform">
              <div className="text-6xl mb-4 group-hover:scale-110 transition">📦</div>
              <h3 className="text-xl font-bold text-white">Kits</h3>
              <p className="text-white/80 text-sm mt-2">100+ kits</p>
            </div>
          </Link>
          <Link to="/designs" className="group">
            <div className="bg-gradient-to-br from-yellow-300 to-orange-300 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:scale-105 transition transform">
              <div className="text-6xl mb-4 group-hover:scale-110 transition">📄</div>
              <h3 className="text-xl font-bold text-white">Patterns</h3>
              <p className="text-white/80 text-sm mt-2">500+ designs</p>
            </div>
          </Link>
          <Link to="/shop" className="group">
            <div className="bg-gradient-to-br from-purple-400 to-indigo-400 rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl hover:scale-105 transition transform">
              <div className="text-6xl mb-4 group-hover:scale-110 transition">✨</div>
              <h3 className="text-xl font-bold text-white">Accessories</h3>
              <p className="text-white/80 text-sm mt-2">150+ items</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">Why Crocheters Love ThrddIN</h2>
            <p className="text-xl text-gray-600">More than just a marketplace</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-lavender rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                🚚
              </div>
              <h3 className="text-xl font-bold mb-2">Free Shipping</h3>
              <p className="text-gray-600">On orders over $50</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-rose rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                💯
              </div>
              <h3 className="text-xl font-bold mb-2">Quality Guaranteed</h3>
              <p className="text-gray-600">Premium materials only</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-mint rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                🎓
              </div>
              <h3 className="text-xl font-bold mb-2">Free Tutorials</h3>
              <p className="text-gray-600">Learn from experts</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-300 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                🏆
              </div>
              <h3 className="text-xl font-bold mb-2">Rewards Program</h3>
              <p className="text-gray-600">Earn points on every purchase</p>
            </div>
          </div>
        </div>
      </section>

      {/* Monthly Challenge */}
      <section className="bg-gradient-to-r from-purple-500 to-pink-500 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-4">
                🏆 November Challenge
              </div>
              <h2 className="text-5xl font-bold mb-6">Winter Cozy Challenge</h2>
              <p className="text-xl mb-6 text-white/90">
                Create a winter-themed project and share it with #WinterCozyChallenge to win amazing prizes!
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3">
                  <span className="text-2xl">🎁</span>
                  <span className="text-lg">Grand Prize: $500 yarn shopping spree</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-2xl">🥈</span>
                  <span className="text-lg">Runner-up: Premium hook set</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="text-2xl">🎖️</span>
                  <span className="text-lg">All participants get exclusive badge</span>
                </li>
              </ul>
              <Link to="/learn" className="inline-block bg-white text-purple-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition">
                Join Challenge →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white">
                <div className="text-4xl font-bold mb-2">234</div>
                <div className="text-sm">Participants</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white">
                <div className="text-4xl font-bold mb-2">15</div>
                <div className="text-sm">Days Left</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white">
                <div className="text-4xl font-bold mb-2">$500</div>
                <div className="text-sm">Prize Pool</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-white">
                <div className="text-4xl font-bold mb-2">3</div>
                <div className="text-sm">Winners</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-br from-lavender to-mint py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">💝 Loved by Crocheters Worldwide</h2>
            <p className="text-xl text-white/90">See what our community members are saying</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="bg-white rounded-3xl p-8 shadow-2xl hover:scale-105 transition transform">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-rose to-lavender rounded-full flex items-center justify-center text-white font-bold text-2xl">
                    {testimonial.avatar}
                  </div>
                  <div className="ml-4">
                    <div className="font-bold text-lg">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
                <div className="text-yellow-400 text-2xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-700 leading-relaxed italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="text-6xl mb-6">📬</div>
          <h2 className="text-4xl font-bold mb-4">Stay in the Loop</h2>
          <p className="text-xl text-gray-600 mb-8">
            Get weekly crochet tips, new pattern releases, and exclusive discounts
          </p>
          <div className="flex gap-4 max-w-2xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 px-6 py-4 rounded-full border-2 border-lavender focus:outline-none focus:border-mint transition text-lg"
            />
            <button className="bg-lavender text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-xl transition whitespace-nowrap">
              Subscribe
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4">Join 10,000+ subscribers. Unsubscribe anytime.</p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-mint to-lavender py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Join Our Creative Community</h2>
          <p className="text-xl text-white/90 mb-8">
            Get inspired, share your work, and connect with thousands of crochet enthusiasts
          </p>
          <button className="bg-white text-lavender px-10 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition">
            Sign Up Free
          </button>
        </div>
      </section>
    </div>
  )
}
