import React from 'react';
import { NavLink } from 'react-router-dom';
import { Compass, Facebook, Twitter, Instagram, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Col 1: Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Compass className="text-primary w-8 h-8" />
              <span className="text-2xl font-bold tracking-tight text-gray-900">
                Wave <span className="text-primary">Tours</span>
              </span>
            </div>
            <p className="text-gray-500 leading-relaxed max-w-xs">
              Experience the world with unparalleled luxury and care. Wave Tours curates unforgettable journeys for the modern traveler.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><NavLink to="/" className="text-gray-500 hover:text-primary transition-colors">Home</NavLink></li>
              <li><NavLink to="/packages" className="text-gray-500 hover:text-primary transition-colors">Packages</NavLink></li>
              <li><NavLink to="/gallery" className="text-gray-500 hover:text-primary transition-colors">Gallery</NavLink></li>
              <li><NavLink to="/contact" className="text-gray-500 hover:text-primary transition-colors">Contact</NavLink></li>
            </ul>
          </div>

          {/* Col 3: Legal */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Legal</h3>
            <ul className="space-y-4">
              <li><NavLink to="/privacy-policy" className="text-gray-500 hover:text-primary transition-colors">Privacy Policy</NavLink></li>
              <li><NavLink to="#" className="text-gray-500 hover:text-primary transition-colors">Terms of Service</NavLink></li>
              <li><NavLink to="#" className="text-gray-500 hover:text-primary transition-colors">Refund Policy</NavLink></li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Social */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Stay Updated</h3>
            <p className="text-gray-500 mb-4 text-sm">Subscribe to our newsletter for the latest luxury travel insights and exclusive offers.</p>
            <form className="mb-6 relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-lg hover:bg-primary-hover transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                <ArrowRight size={18} />
              </button>
            </form>
            <div className="flex gap-4">
              <a href="#" className="bg-white p-2.5 rounded-full text-gray-600 hover:text-primary hover:shadow-md transition-all border border-gray-100">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white p-2.5 rounded-full text-gray-600 hover:text-primary hover:shadow-md transition-all border border-gray-100">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-white p-2.5 rounded-full text-gray-600 hover:text-primary hover:shadow-md transition-all border border-gray-100">
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 text-center text-gray-400 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Wave Tours. All rights reserved.</p>
          <p>Designed for wanderlust.</p>
        </div>
      </div>
    </footer>
  );
}
