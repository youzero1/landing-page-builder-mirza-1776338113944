'use client';

import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">L</span>
            </div>
            <span className="font-bold text-xl text-gray-900">LaunchPad</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Features</a>
            <a href="#how-it-works" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">How It Works</a>
            <a href="#testimonials" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Testimonials</a>
            <a href="#pricing" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">Pricing</a>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-3 py-2">
              Sign In
            </button>
            <button className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-5 py-2 rounded-lg transition-colors shadow-sm">
              Get Started Free
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4 space-y-3">
            <a href="#features" className="block px-2 py-2 text-gray-700 hover:text-primary-600 font-medium" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#how-it-works" className="block px-2 py-2 text-gray-700 hover:text-primary-600 font-medium" onClick={() => setMenuOpen(false)}>How It Works</a>
            <a href="#testimonials" className="block px-2 py-2 text-gray-700 hover:text-primary-600 font-medium" onClick={() => setMenuOpen(false)}>Testimonials</a>
            <a href="#pricing" className="block px-2 py-2 text-gray-700 hover:text-primary-600 font-medium" onClick={() => setMenuOpen(false)}>Pricing</a>
            <div className="flex flex-col gap-2 pt-2 border-t border-gray-100">
              <button className="text-left px-2 py-2 text-gray-700 font-medium">Sign In</button>
              <button className="bg-primary-600 text-white font-semibold px-4 py-2 rounded-lg">Get Started Free</button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
