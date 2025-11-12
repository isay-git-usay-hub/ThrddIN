import { useState } from 'react'

export default function Designs() {
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')

  const patterns = [
    {
      id: 1,
      name: 'Cozy Granny Square Blanket',
      designer: 'Sarah_Stitches',
      image: '/img/Granny Square Pattern Pack.jpg',
      difficulty: 'beginner',
      price: 8.99,
      downloads: 1234,
      rating: 4.8
    },
    {
      id: 2,
      name: 'Amigurumi Bear Pattern',
      designer: 'CrochetQueen',
      image: '/img/Amigurumi Bear Pattern.jpeg',
      difficulty: 'intermediate',
      price: 12.99,
      downloads: 892,
      rating: 4.9
    },
    {
      id: 3,
      name: 'Lace Doily Collection',
      designer: 'VintageStitches',
      image: '/img/Lace Doily Collection.jpeg',
      difficulty: 'advanced',
      price: 15.99,
      downloads: 456,
      rating: 4.7
    },
    {
      id: 4,
      name: 'Baby Booties Set',
      designer: 'TinyToes_Crochet',
      image: '/img/Baby Booties Set.jpg',
      difficulty: 'beginner',
      price: 6.99,
      downloads: 2341,
      rating: 5.0
    },
    {
      id: 5,
      name: 'Boho Market Bag',
      designer: 'EcoStitcher',
      image: '/img/Boho Market Bag.webp',
      difficulty: 'intermediate',
      price: 9.99,
      downloads: 1567,
      rating: 4.6
    },
    {
      id: 6,
      name: 'Intricate Mandala Wall Art',
      designer: 'ArtisanHooks',
      image: '/img/Intricate Mandala Wall Art.jpeg',
      difficulty: 'advanced',
      price: 18.99,
      downloads: 234,
      rating: 4.9
    },
    {
      id: 7,
      name: 'Simple Dishcloth Set',
      designer: 'HomeStitches',
      image: '/img/Simple Dishcloth Set.jpeg',
      difficulty: 'beginner',
      price: 4.99,
      downloads: 3421,
      rating: 4.5
    },
    {
      id: 8,
      name: 'Chunky Cardigan Pattern',
      designer: 'CozyWear_Co',
      image: '/img/Chunky Cardigan Pattern.webp',
      difficulty: 'intermediate',
      price: 14.99,
      downloads: 987,
      rating: 4.8
    },
    {
      id: 9,
      name: 'Victorian Lace Shawl',
      designer: 'ElegantThreads',
      image: '/img/Victorian Lace Shawl.webp',
      difficulty: 'advanced',
      price: 19.99,
      downloads: 345,
      rating: 5.0
    }
  ]

  const filteredPatterns = selectedDifficulty === 'all'
    ? patterns
    : patterns.filter(p => p.difficulty === selectedDifficulty)

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-5xl font-bold mb-4">Crochet Designs & Patterns</h1>
        <p className="text-gray-600 mb-8">Downloadable patterns from talented designers worldwide</p>

        {/* Difficulty Filter */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setSelectedDifficulty('all')}
            className={`px-6 py-3 rounded-full font-semibold transition ${
              selectedDifficulty === 'all'
                ? 'bg-lavender text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            All Levels
          </button>
          <button
            onClick={() => setSelectedDifficulty('beginner')}
            className={`px-6 py-3 rounded-full font-semibold transition ${
              selectedDifficulty === 'beginner'
                ? 'bg-mint text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            🌱 Beginner
          </button>
          <button
            onClick={() => setSelectedDifficulty('intermediate')}
            className={`px-6 py-3 rounded-full font-semibold transition ${
              selectedDifficulty === 'intermediate'
                ? 'bg-rose text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            ⭐ Intermediate
          </button>
          <button
            onClick={() => setSelectedDifficulty('advanced')}
            className={`px-6 py-3 rounded-full font-semibold transition ${
              selectedDifficulty === 'advanced'
                ? 'bg-lavender text-white shadow-lg'
                : 'bg-white text-gray-700 hover:bg-gray-50'
            }`}
          >
            🏆 Advanced
          </button>
        </div>

        {/* Pattern Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {filteredPatterns.map(pattern => (
            <div key={pattern.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group">
              <div className="relative h-72 overflow-hidden">
                <img 
                  src={pattern.image} 
                  alt={pattern.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                />
                <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                  ⭐ {pattern.rating}
                </div>
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-sm font-semibold text-white ${
                  pattern.difficulty === 'beginner' ? 'bg-mint' :
                  pattern.difficulty === 'intermediate' ? 'bg-rose' : 'bg-lavender'
                }`}>
                  {pattern.difficulty}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{pattern.name}</h3>
                <p className="text-sm text-gray-500 mb-3">by {pattern.designer}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">📥 {pattern.downloads.toLocaleString()} downloads</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-lavender">${pattern.price}</span>
                  <button className="bg-lavender text-white px-5 py-2 rounded-full hover:bg-opacity-90 transition font-semibold">
                    Download
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upload Pattern CTA */}
        <div className="mt-16 bg-gradient-to-r from-lavender to-mint rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Share Your Patterns</h2>
          <p className="text-lg mb-6 opacity-90">
            Join our community of designers and earn from your creativity
          </p>
          <button className="bg-white text-lavender px-8 py-3 rounded-full font-semibold hover:shadow-xl transition">
            Upload Pattern
          </button>
        </div>
      </div>
    </div>
  )
}
