export default function Learn() {
  const tutorials = [
    {
      id: 1,
      title: 'Crochet Basics for Absolute Beginners',
      instructor: 'Sarah_Stitches',
      duration: '15:32',
      thumbnail: '/img/Ergonomic Crochet Hook Set.jpg',
      level: 'Beginner',
      views: '45K'
    },
    {
      id: 2,
      title: 'Mastering the Granny Square',
      instructor: 'CrochetQueen',
      duration: '22:15',
      thumbnail: '/img/Granny Square Pattern Pack.jpg',
      level: 'Beginner',
      views: '32K'
    },
    {
      id: 3,
      title: 'Advanced Amigurumi Techniques',
      instructor: 'StitchMaster_Jo',
      duration: '28:45',
      thumbnail: '/img/Amigurumi Bear Pattern.jpeg',
      level: 'Advanced',
      views: '18K'
    },
    {
      id: 4,
      title: 'Color Changes Made Easy',
      instructor: 'YarnAddict_Emma',
      duration: '12:20',
      thumbnail: '/img/Rainbow Yarn Bundle (12 colors).jpg',
      level: 'Intermediate',
      views: '27K'
    },
    {
      id: 5,
      title: 'Creating Perfect Tension',
      instructor: 'CozyCreations',
      duration: '18:50',
      thumbnail: '/img/Chunky Wool Yarn - Cream.jpeg',
      level: 'Intermediate',
      views: '21K'
    },
    {
      id: 6,
      title: 'Intricate Lace Patterns',
      instructor: 'VintageStitches',
      duration: '35:12',
      thumbnail: '/img/Victorian Lace Shawl.webp',
      level: 'Advanced',
      views: '12K'
    }
  ]

  const blogPosts = [
    {
      id: 1,
      title: '10 Essential Stitches Every Crocheter Should Know',
      excerpt: 'Master these fundamental stitches to unlock endless creative possibilities...',
      author: 'Sarah_Stitches',
      date: 'Nov 8, 2025',
      readTime: '5 min read',
      image: '/img/Simple Dishcloth Set.jpeg'
    },
    {
      id: 2,
      title: 'Choosing the Right Yarn for Your Project',
      excerpt: 'A comprehensive guide to yarn weights, fibers, and their best uses...',
      author: 'YarnAddict_Emma',
      date: 'Nov 5, 2025',
      readTime: '8 min read',
      image: '/img/Soft Cotton Yarn - Pastel Pink.jpeg'
    },
    {
      id: 3,
      title: 'Winter Crochet Trends 2025',
      excerpt: 'Discover the hottest patterns and color palettes for this season...',
      author: 'TrendyHooks',
      date: 'Nov 1, 2025',
      readTime: '6 min read',
      image: '/img/Chunky Cardigan Pattern.webp'
    }
  ]

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-5xl font-bold mb-4">Learning Hub</h1>
        <p className="text-gray-600 mb-12">Master new techniques and stay inspired</p>

        {/* Video Tutorials Section */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">Video Tutorials</h2>
            <button className="text-lavender hover:underline font-semibold">View All →</button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {tutorials.map(tutorial => (
              <div key={tutorial.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition group cursor-pointer">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={tutorial.thumbnail} 
                    alt={tutorial.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-3xl">▶️</span>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {tutorial.duration}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                      tutorial.level === 'Beginner' ? 'bg-mint text-white' :
                      tutorial.level === 'Intermediate' ? 'bg-rose text-white' : 'bg-lavender text-white'
                    }`}>
                      {tutorial.level}
                    </span>
                    <span className="text-xs text-gray-500">👁️ {tutorial.views} views</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 line-clamp-2">{tutorial.title}</h3>
                  <p className="text-sm text-gray-600">by {tutorial.instructor}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Blog Section */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold">Latest Articles</h2>
            <button className="text-lavender hover:underline font-semibold">View All →</button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {blogPosts.map(post => (
              <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition cursor-pointer">
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{post.date} • {post.readTime}</div>
                  <h3 className="text-xl font-semibold mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">by {post.author}</span>
                    <button className="text-lavender font-semibold hover:underline">Read More →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Stitch Library */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Stitch Library</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {['Chain Stitch', 'Single Crochet', 'Double Crochet', 'Half Double Crochet', 
              'Treble Crochet', 'Slip Stitch', 'Magic Ring', 'Granny Square'].map((stitch, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition text-center cursor-pointer">
                <div className="text-4xl mb-3">🧵</div>
                <h3 className="font-semibold">{stitch}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* Monthly Challenge */}
        <section className="bg-gradient-to-r from-rose to-lavender rounded-2xl p-12 text-center text-white">
          <div className="text-5xl mb-4">🏆</div>
          <h2 className="text-4xl font-bold mb-4">November Challenge: Winter Cozy</h2>
          <p className="text-xl mb-6 opacity-90">
            Create a winter-themed project and share it with #WinterCozyChallenge
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-white text-lavender px-8 py-3 rounded-full font-semibold hover:shadow-xl transition">
              Join Challenge
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-lavender transition">
              View Entries
            </button>
          </div>
        </section>
      </div>
    </div>
  )
}
