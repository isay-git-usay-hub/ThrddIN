import { useState } from 'react'

export default function Community() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      user: { name: 'Sarah_Stitches', avatar: 'S', followers: 1234 },
      image: '/img/Baby Blanket Starter Kit.jpg',
      caption: 'Just finished this cozy blanket for my niece! Took me 3 weeks but so worth it 🧶💕 #crochetblanket #handmade',
      hashtags: ['crochetblanket', 'handmade'],
      likes: 234,
      comments: 18,
      timeAgo: '2 hours ago',
      liked: false
    },
    {
      id: 2,
      user: { name: 'CrochetQueen', avatar: 'C', followers: 3421 },
      image: '/img/Amigurumi Bear Pattern.jpeg',
      caption: 'My first amigurumi bear! Not perfect but I\'m so proud 🐻✨ #amigurumi #crochetaddict',
      hashtags: ['amigurumi', 'crochetaddict'],
      likes: 189,
      comments: 24,
      timeAgo: '5 hours ago',
      liked: true
    },
    {
      id: 3,
      user: { name: 'YarnAddict_Emma', avatar: 'Y', followers: 892 },
      image: '/img/Granny Square Pattern Pack.jpg',
      caption: 'New granny square project in progress! Love these pastel colors 💜 #yarnhaul #crochetcommunity',
      hashtags: ['yarnhaul', 'crochetcommunity'],
      likes: 312,
      comments: 45,
      timeAgo: '1 day ago',
      liked: false
    },
    {
      id: 4,
      user: { name: 'StitchMaster_Jo', avatar: 'S', followers: 5678 },
      image: '/img/Chunky Cardigan Pattern.webp',
      caption: 'Chunky cardigan complete! Pattern link in bio 💜 #grannysquare #crochetcardigan',
      hashtags: ['grannysquare', 'crochetcardigan'],
      likes: 567,
      comments: 89,
      timeAgo: '2 days ago',
      liked: true
    },
    {
      id: 5,
      user: { name: 'CozyCreations', avatar: 'C', followers: 2156 },
      image: '/img/Boho Market Bag.webp',
      caption: 'Market day prep! Made 20 of these boho bags for the craft fair 🌱 #crochetmarket #smallbusiness',
      hashtags: ['crochetmarket', 'smallbusiness'],
      likes: 423,
      comments: 34,
      timeAgo: '3 days ago',
      liked: false
    }
  ])

  const toggleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ))
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-5xl font-bold mb-2">Community Feed</h1>
            <p className="text-gray-600">Share your creations and get inspired</p>
          </div>
          <button className="bg-lavender text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition">
            + Create Post
          </button>
        </div>

        {/* Featured Creator */}
        <div className="bg-gradient-to-r from-lavender to-mint rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-lavender text-2xl font-bold">
                S
              </div>
              <div>
                <div className="text-sm opacity-90">✨ Featured Creator</div>
                <div className="text-2xl font-bold">StitchMaster_Jo</div>
                <div className="text-sm opacity-90">5.6K followers • Master Crocheter 🏆</div>
              </div>
            </div>
            <button className="bg-white text-lavender px-6 py-2 rounded-full font-semibold hover:shadow-lg transition">
              Follow
            </button>
          </div>
        </div>

        {/* Posts */}
        <div className="space-y-6">
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg">
              {/* Post Header */}
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-lavender rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {post.user.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-lg">{post.user.name}</div>
                    <div className="text-sm text-gray-500">{post.timeAgo}</div>
                  </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600">⋯</button>
              </div>

              {/* Post Image */}
              <div className="w-full h-96 bg-gray-100 overflow-hidden">
                <img src={post.image} alt={post.caption} className="w-full h-full object-contain" />
              </div>

              {/* Post Actions */}
              <div className="p-5">
                <div className="flex items-center gap-6 mb-4">
                  <button 
                    onClick={() => toggleLike(post.id)}
                    className="flex items-center gap-2 text-xl hover:scale-110 transition"
                  >
                    {post.liked ? '❤️' : '🤍'} <span className="text-base font-semibold">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-xl hover:scale-110 transition">
                    💬 <span className="text-base font-semibold">{post.comments}</span>
                  </button>
                  <button className="text-xl hover:scale-110 transition">📤</button>
                  <button className="ml-auto text-xl hover:scale-110 transition">🔖</button>
                </div>

                {/* Caption */}
                <div className="mb-2">
                  <span className="font-semibold mr-2">{post.user.name}</span>
                  <span className="text-gray-700">{post.caption}</span>
                </div>

                {/* View Comments */}
                <button className="text-gray-500 text-sm hover:text-gray-700">
                  View all {post.comments} comments
                </button>

                {/* Add Comment */}
                <div className="mt-3 pt-3 border-t flex gap-3">
                  <input 
                    type="text" 
                    placeholder="Add a comment..." 
                    className="flex-1 outline-none text-sm"
                  />
                  <button className="text-lavender font-semibold text-sm">Post</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="bg-white text-gray-700 px-8 py-3 rounded-full font-semibold hover:shadow-lg transition">
            Load More Posts
          </button>
        </div>
      </div>
    </div>
  )
}
