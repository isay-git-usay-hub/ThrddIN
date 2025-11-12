import { useState } from 'react'

export default function Profile() {
  const [activeTab, setActiveTab] = useState('posts')
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [profileData, setProfileData] = useState({
    username: 'Sarah_Stitches',
    bio: '🧶 Crochet enthusiast | Pattern designer | Yarn addict\n📍 Portland, OR | Sharing my handmade journey ✨',
    location: 'Portland, OR'
  })

  const userPosts = [
    {
      id: 1,
      image: '/img/Baby Blanket Starter Kit.jpg',
      likes: 234,
      comments: 18
    },
    {
      id: 2,
      image: '/img/Amigurumi Bear Pattern.jpeg',
      likes: 189,
      comments: 24
    },
    {
      id: 3,
      image: '/img/Granny Square Pattern Pack.jpg',
      likes: 312,
      comments: 45
    },
    {
      id: 4,
      image: '/img/Boho Market Bag.webp',
      likes: 156,
      comments: 12
    },
    {
      id: 5,
      image: '/img/Victorian Lace Shawl.webp',
      likes: 278,
      comments: 31
    },
    {
      id: 6,
      image: '/img/Chunky Cardigan Pattern.webp',
      likes: 423,
      comments: 56
    }
  ]

  const savedItems = [
    {
      id: 1,
      image: '/img/Lace Doily Collection.jpeg',
      type: 'Pattern'
    },
    {
      id: 2,
      image: '/img/Intricate Mandala Wall Art.jpeg',
      type: 'Product'
    },
    {
      id: 3,
      image: '/img/Baby Booties Set.jpg',
      type: 'Post'
    }
  ]

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
          <div className="flex items-start gap-8">
            <div className="w-32 h-32 bg-gradient-to-br from-lavender to-mint rounded-full flex items-center justify-center text-white text-5xl font-bold flex-shrink-0">
              S
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <h1 className="text-3xl font-bold">{profileData.username}</h1>
                <button 
                  onClick={() => setIsEditingProfile(!isEditingProfile)}
                  className="bg-lavender text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition"
                >
                  {isEditingProfile ? 'Cancel' : 'Edit Profile'}
                </button>
              </div>
              
              <div className="flex gap-8 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold">42</div>
                  <div className="text-gray-600 text-sm">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">1.2K</div>
                  <div className="text-gray-600 text-sm">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">856</div>
                  <div className="text-gray-600 text-sm">Following</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">2,450</div>
                  <div className="text-gray-600 text-sm">Points</div>
                </div>
              </div>

              {isEditingProfile ? (
                <div className="space-y-4 mb-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                    <input
                      type="text"
                      value={profileData.username}
                      onChange={(e) => setProfileData({...profileData, username: e.target.value})}
                      className="w-full px-4 py-2 border-2 border-lavender rounded-lg focus:outline-none focus:border-mint transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Bio</label>
                    <textarea
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                      rows="3"
                      className="w-full px-4 py-2 border-2 border-lavender rounded-lg focus:outline-none focus:border-mint transition"
                    />
                  </div>
                  <button 
                    onClick={() => setIsEditingProfile(false)}
                    className="bg-mint text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition"
                  >
                    Save Changes
                  </button>
                </div>
              ) : (
                <p className="text-gray-700 mb-4 whitespace-pre-line">
                  {profileData.bio}<br/>
                </p>
              )}

              <div className="flex gap-2">
                <span className="bg-mint text-white px-3 py-1 rounded-full text-sm font-semibold">
                  🏆 Master Crocheter
                </span>
                <span className="bg-rose text-white px-3 py-1 rounded-full text-sm font-semibold">
                  ⭐ Top Contributor
                </span>
                <span className="bg-lavender text-white px-3 py-1 rounded-full text-sm font-semibold">
                  🎨 Pattern Designer
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-2">🛍️</div>
            <div className="text-2xl font-bold text-lavender">12</div>
            <div className="text-sm text-gray-600">Orders</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-2">📥</div>
            <div className="text-2xl font-bold text-mint">8</div>
            <div className="text-sm text-gray-600">Downloads</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-2">❤️</div>
            <div className="text-2xl font-bold text-rose">1.8K</div>
            <div className="text-sm text-gray-600">Total Likes</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-2xl font-bold text-lavender">45</div>
            <div className="text-sm text-gray-600">Day Streak</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('posts')}
              className={`flex-1 py-4 font-semibold transition ${
                activeTab === 'posts'
                  ? 'text-lavender border-b-2 border-lavender'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              📸 My Posts
            </button>
            <button
              onClick={() => setActiveTab('saved')}
              className={`flex-1 py-4 font-semibold transition ${
                activeTab === 'saved'
                  ? 'text-lavender border-b-2 border-lavender'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              🔖 Saved
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`flex-1 py-4 font-semibold transition ${
                activeTab === 'wishlist'
                  ? 'text-lavender border-b-2 border-lavender'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              💝 Wishlist
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'posts' && (
              <div className="grid grid-cols-3 gap-4">
                {userPosts.map(post => (
                  <div key={post.id} className="relative group cursor-pointer">
                    <img 
                      src={post.image} 
                      alt="Post" 
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition rounded-lg flex items-center justify-center gap-6 text-white font-semibold">
                      <span>❤️ {post.likes}</span>
                      <span>💬 {post.comments}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'saved' && (
              <div className="grid grid-cols-3 gap-4">
                {savedItems.map(item => (
                  <div key={item.id} className="relative group cursor-pointer">
                    <img 
                      src={item.image} 
                      alt="Saved" 
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold">
                      {item.type}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="text-center py-12 text-gray-500">
                <div className="text-5xl mb-4">💝</div>
                <p>Your wishlist is empty</p>
                <button className="mt-4 bg-lavender text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg transition">
                  Browse Shop
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
