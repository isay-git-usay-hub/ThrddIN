import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart()

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-4xl font-bold mb-4">Your Cart is Empty</h2>
          <p className="text-xl text-gray-600 mb-8">Add some amazing crochet supplies to get started!</p>
          <Link to="/shop" className="inline-block bg-lavender text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition">
            Start Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-5xl font-bold">Shopping Cart</h1>
          <button 
            onClick={clearCart}
            className="text-rose hover:text-red-600 font-semibold transition"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-6 shadow-lg flex gap-6">
                <div className="w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-gray-100">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-contain"
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                      {item.category && (
                        <p className="text-sm text-gray-500 capitalize">{item.category}</p>
                      )}
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-rose transition text-xl"
                    >
                      ✕
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-full bg-gray-200 hover:bg-lavender hover:text-white transition font-bold"
                      >
                        −
                      </button>
                      <span className="text-lg font-semibold w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-full bg-gray-200 hover:bg-lavender hover:text-white transition font-bold"
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-lavender">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                      <div className="text-sm text-gray-500">
                        ${item.price.toFixed(2)} each
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-8 shadow-lg sticky top-24">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold">${getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-mint">
                    {getCartTotal() >= 50 ? 'FREE' : '$5.99'}
                  </span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>
                    <span className="text-lavender">
                      ${(getCartTotal() + (getCartTotal() >= 50 ? 0 : 5.99)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {getCartTotal() < 50 && (
                <div className="bg-mint/10 border border-mint rounded-lg p-4 mb-6">
                  <p className="text-sm text-gray-700">
                    💡 Add <span className="font-bold">${(50 - getCartTotal()).toFixed(2)}</span> more for FREE shipping!
                  </p>
                </div>
              )}

              <button className="w-full bg-gradient-to-r from-lavender to-purple-500 text-white py-4 rounded-full font-bold text-lg hover:shadow-xl transition mb-3">
                Proceed to Checkout
              </button>
              
              <Link 
                to="/shop" 
                className="block text-center text-lavender hover:text-purple-600 font-semibold transition"
              >
                Continue Shopping
              </Link>

              <div className="mt-6 pt-6 border-t space-y-3">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="text-xl">🔒</span>
                  <span>Secure checkout</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="text-xl">🚚</span>
                  <span>Free shipping over $50</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span className="text-xl">↩️</span>
                  <span>30-day return policy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
