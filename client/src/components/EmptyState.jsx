export default function EmptyState({ icon = '📦', title, message, actionText, onAction }) {
  return (
    <div className="text-center py-16">
      <div className="text-6xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600 mb-6">{message}</p>
      {actionText && onAction && (
        <button 
          onClick={onAction}
          className="bg-lavender text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition"
        >
          {actionText}
        </button>
      )}
    </div>
  )
}
