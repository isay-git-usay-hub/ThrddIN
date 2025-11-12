export default function PostCard({ post, onLike, onComment }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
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
      <img src={post.image} alt={post.caption} className="w-full h-96 object-cover" />

      {/* Post Actions */}
      <div className="p-5">
        <div className="flex items-center gap-6 mb-4">
          <button 
            onClick={() => onLike && onLike(post.id)}
            className="flex items-center gap-2 text-xl hover:scale-110 transition"
          >
            {post.liked ? '❤️' : '🤍'} <span className="text-base font-semibold">{post.likes}</span>
          </button>
          <button 
            onClick={() => onComment && onComment(post.id)}
            className="flex items-center gap-2 text-xl hover:scale-110 transition"
          >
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
  )
}
