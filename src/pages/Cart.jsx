import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, clearCart, addToCart } from '../features/cart/cartSlice'
import { createCartCheckout } from '../features/products/shopifyService'
import { ShoppingCart, Check, Truck, RefreshCw } from 'lucide-react'

const Cart = () => {
  const dispatch = useDispatch()
  const items = useSelector(state => state.cart.items)
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  const handleBuyAll = async () => {
    const lineItems = items.map(i => ({
      merchandiseId: i.id,
      quantity: i.quantity,
    }))
    const url = await createCartCheckout(lineItems)
    window.location.href = url
  }

  const updateQuantity = (id, delta) => {
    const item = items.find(i => i.id === id)
    if (item) {
      const newQuantity = item.quantity + delta
      if (newQuantity > 0) {
        dispatch(addToCart({ ...item, quantity: delta }))
      } else if (newQuantity === 0) {
        dispatch(removeFromCart(id))
      }
    }
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Navigation */}
     

      {/* Page Header */}
      <section className="bg-gradient-to-r from-orange-500 to-green-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Shopping Cart</h2>
          <p className="text-xl text-gray-100">Review your items</p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items */}
            <div className="lg:w-2/3">
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Cart Items</h3>

                {items.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">Your cart is empty</p>
                ) : (
                  <div className="space-y-4">
                   {items.map(item => (
  <div key={item.id} className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg">
    {item.image && (
      <img
        src={item.image}
        alt={item.title}
        className="w-24 h-24 rounded-lg object-cover"
      />
    )}
    <div className="flex-1">
      <h4 className="font-bold text-lg text-gray-800">{item.title}</h4>
      <p className="text-gray-600 text-sm">Price per item</p>
      <p className="text-orange-500 font-bold text-xl mt-1">${Number(item.price).toFixed(2)}</p>
    </div>
    <div className="flex items-center gap-3">
      <button
        onClick={() => updateQuantity(item.id, -1)}
        className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 text-gray-700 font-bold"
      >
        -
      </button>
      <span className="w-12 text-center font-semibold text-lg">{item.quantity}</span>
      <button
        onClick={() => updateQuantity(item.id, 1)}
        className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 text-gray-700 font-bold"
      >
        +
      </button>
    </div>
    <div className="text-right">
      <p className="font-bold text-xl text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
      <button
        onClick={() => dispatch(removeFromCart(item.id))}
        className="text-red-500 hover:text-red-700 text-sm font-semibold mt-2"
      >
        Remove
      </button>
    </div>
  </div>
))}
                  </div>
                )}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:w-1/3">
              <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h3>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal ({totalItems} items)</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="font-semibold text-green-600">FREE</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (10%)</span>
                    <span className="font-semibold">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between text-gray-800">
                    <span className="text-xl font-bold">Total</span>
                    <span className="text-2xl font-bold text-orange-500">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">Promo Code</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter code"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                    />
                    <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition font-semibold">
                      Apply
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                {items.length > 0 && (
                  <>
                    <button
                      onClick={handleBuyAll}
                      className="w-full bg-orange-500 text-white text-center py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition mb-4"
                    >
                      Buy All
                    </button>

                    <button
                      onClick={() => dispatch(clearCart())}
                      className="w-full bg-gray-500 text-white text-center py-3 rounded-xl font-semibold hover:bg-gray-600 transition mb-4"
                    >
                      Clear Cart
                    </button>
                  </>
                )}

                <a href="/products" className="block w-full text-center text-orange-500 font-semibold hover:text-orange-600 transition">
                  Continue Shopping
                </a>

                {/* Features */}
                <div className="mt-8 space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <Check className="w-5 h-5 text-green-600 mr-2" />
                    Secure Checkout
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Truck className="w-5 h-5 text-green-600 mr-2" />
                    Free shipping on orders over $50
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <RefreshCw className="w-5 h-5 text-green-600 mr-2" />
                    Easy returns within 30 days
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
 
    </div>
  )
}

export default Cart