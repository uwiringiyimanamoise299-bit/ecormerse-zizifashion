import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, Truck, ShieldCheck, RotateCcw } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../CartContext';
import { motion } from 'motion/react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = PRODUCTS.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '');
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <Link to="/shop" className="text-emerald-600 font-bold hover:underline">Back to shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
    // Optional: show a toast or redirect
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-zinc-500 hover:text-zinc-900 transition-colors mb-8"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">Back</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-[3/4] rounded-3xl overflow-hidden bg-zinc-100"
          >
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, idx) => (
              <div key={idx} className="aspect-square rounded-xl overflow-hidden bg-zinc-100 cursor-pointer border-2 border-transparent hover:border-emerald-600 transition-all">
                <img src={img} alt={`${product.name} ${idx}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              <span className="text-zinc-400 text-xs font-medium ml-2">(48 Reviews)</span>
            </div>
            <h1 className="text-4xl font-bold text-zinc-900 mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-emerald-600">${product.price}</p>
          </div>

          <p className="text-zinc-600 leading-relaxed">{product.description}</p>

          {/* Size Selector */}
          {product.sizes && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-bold text-zinc-900">Select Size</h4>
                <button className="text-xs text-zinc-500 underline hover:text-emerald-600">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-xl text-sm font-bold transition-all ${
                      selectedSize === size
                        ? 'bg-zinc-900 text-white shadow-lg'
                        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color Selector */}
          {product.colors && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-zinc-900">Select Color</h4>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                      selectedColor === color
                        ? 'bg-zinc-900 text-white shadow-lg'
                        : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity & Add to Cart */}
          <div className="flex items-center space-x-4 pt-4">
            <div className="flex items-center bg-zinc-100 rounded-xl px-2 py-1">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 flex items-center justify-center text-zinc-600 hover:text-zinc-900"
              >
                -
              </button>
              <span className="w-8 text-center font-bold text-zinc-900">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 flex items-center justify-center text-zinc-600 hover:text-zinc-900"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-grow bg-emerald-600 hover:bg-emerald-700 text-white h-12 rounded-xl font-bold flex items-center justify-center space-x-3 transition-all shadow-lg shadow-emerald-600/20"
            >
              <ShoppingCart size={20} />
              <span>Add to Cart</span>
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-zinc-100">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <Truck size={20} />
              </div>
              <span className="text-xs font-medium text-zinc-600">Free Shipping</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <ShieldCheck size={20} />
              </div>
              <span className="text-xs font-medium text-zinc-600">2 Year Warranty</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                <RotateCcw size={20} />
              </div>
              <span className="text-xs font-medium text-zinc-600">30 Day Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
