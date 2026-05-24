import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../CartContext';
import { motion, AnimatePresence } from 'motion/react';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="pt-48 pb-24 text-center max-w-7xl mx-auto px-4">
        <div className="bg-zinc-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
          <ShoppingBag size={40} className="text-zinc-300" />
        </div>
        <h2 className="text-3xl font-bold text-zinc-900 mb-4">Your cart is empty</h2>
        <p className="text-zinc-500 mb-10">Looks like you haven't added anything to your cart yet.</p>
        <Link
          to="/shop"
          className="inline-block bg-emerald-600 text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold text-zinc-900 mb-12">Shopping Cart ({totalItems})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence mode="popLayout">
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm"
              >
                <div className="w-24 h-32 rounded-2xl overflow-hidden bg-zinc-100 flex-shrink-0">
                  <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                </div>
                
                <div className="flex-grow space-y-1 text-center sm:text-left">
                  <h3 className="font-bold text-zinc-900 text-lg">{item.name}</h3>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest">{item.category}</p>
                  {(item.selectedSize || item.selectedColor) && (
                    <p className="text-sm text-zinc-500">
                      {item.selectedSize && `Size: ${item.selectedSize}`}
                      {item.selectedSize && item.selectedColor && ' | '}
                      {item.selectedColor && `Color: ${item.selectedColor}`}
                    </p>
                  )}
                  <p className="font-bold text-emerald-600 text-lg pt-2">${item.price}</p>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="flex items-center bg-zinc-100 rounded-xl px-2 py-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-zinc-600 hover:text-zinc-900"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-bold text-zinc-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-zinc-600 hover:text-zinc-900"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-3 text-zinc-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-zinc-900 text-white p-8 rounded-3xl sticky top-32">
            <h2 className="text-2xl font-bold mb-8">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-zinc-400">
                <span>Subtotal</span>
                <span className="text-white font-medium">${totalPrice}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Shipping</span>
                <span className="text-white font-medium">Free</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Tax</span>
                <span className="text-white font-medium">$0.00</span>
              </div>
              <div className="border-t border-zinc-800 pt-4 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-emerald-500">${totalPrice}</span>
              </div>
            </div>

            <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all group">
              <span>Checkout Now</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            
            <p className="text-center text-[10px] text-zinc-500 mt-6 uppercase tracking-widest">
              Secure checkout powered by MOBILE MONENY and BANK of Kigali
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
