import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-zinc-900 text-zinc-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-white">
              ZIZI<span className="text-emerald-500">.</span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-400">
              Modern fashion for the contemporary individual. We believe in quality, sustainability, and timeless style.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/shop" className="hover:text-emerald-500 transition-colors">Shop All</Link></li>
              <li><Link to="/shop?category=Men" className="hover:text-emerald-500 transition-colors">Men's Collection</Link></li>
              <li><Link to="/shop?category=Women" className="hover:text-emerald-500 transition-colors">Women's Collection</Link></li>
              <li><Link to="/about" className="hover:text-emerald-500 transition-colors">Our Story</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center space-x-3">
                <MapPin size={18} className="text-emerald-500" />
                <span>123 Fashion Ave, Kigali, Rwanda</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-emerald-500" />
                <span>+250 788 000 000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-emerald-500" />
                <span>hello@zizi.rw</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6">Newsletter</h4>
            <p className="text-sm text-zinc-400 mb-4">Subscribe to get special offers and first look at new arrivals.</p>
            <form className="flex space-x-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-zinc-800 border-none rounded-lg px-4 py-2 text-sm w-full focus:ring-2 focus:ring-emerald-500 outline-none"
              />
              <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-zinc-800 pt-8 text-center text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Zizi Fashion Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
