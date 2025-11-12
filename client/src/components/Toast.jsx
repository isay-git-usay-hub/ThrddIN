import { useEffect } from 'react'

export default function Toast({ message, onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  return (
    <div className="fixed bottom-8 right-8 z-50 animate-slide-up">
      <div className="bg-gradient-to-r from-lavender to-mint text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3">
        <span className="text-2xl">✓</span>
        <span className="font-semibold">{message}</span>
      </div>
    </div>
  )
}
