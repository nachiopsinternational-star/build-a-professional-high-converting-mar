import React, { useState } from 'react';
import Link from 'next/link';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold tracking-tight text-amber-900">Cacao & Craft</span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-sm font-medium text-stone-600 hover:text-amber-900 transition-colors">
                Home
              </Link>
              <Link href="/products" className="text-sm font-medium text-stone-600 hover:text-amber-900 transition-colors">
                Shop
              </Link>
              <Link href="/about" className="text-sm font-medium text-stone-600 hover:text-amber-900 transition-colors">
                Our Story
              </Link>
              <Link href="/contact" className="text-sm font-medium text-stone-600 hover:text-amber-900 transition-colors">
                Contact
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/cart" className="text-sm font-medium text-stone-600 hover:text-amber-900 transition-colors">
                Cart
              </Link>
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-stone-600 hover:text-amber-900 focus:outline-none"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/" className="block px-3 py-2 rounded-md text-base font-medium text-stone-600 hover:text-amber-900 hover:bg-stone-50">
                Home
              </Link>
              <Link href="/products" className="block px-3 py-2 rounded-md text-base font-medium text-stone-600 hover:text-amber-900 hover:bg-stone-50">
                Shop
              </Link>
              <Link href="/about" className="block px-3 py-2 rounded-md text-base font-medium text-stone-600 hover:text-amber-900 hover:bg-stone-50">
                Our Story
              </Link>
              <Link href="/contact" className="block px-3 py-2 rounded-md text-base font-medium text-stone-600 hover:text-amber-900 hover:bg-stone-50">
                Contact
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-stone-900 text-stone-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Cacao & Craft</h3>
              <p className="text-sm text-stone-400">
                Artisanal chocolate crafted with passion, from bean to bar.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Shop</h4>
              <ul className="space-y-2">
                <li><Link href="/products" className="text-sm hover:text-amber-400 transition-colors">All Products</Link></li>
                <li><Link href="/products?category=dark" className="text-sm hover:text-amber-400 transition-colors">Dark Chocolate</Link></li>
                <li><Link href="/products?category=milk" className="text-sm hover:text-amber-400 transition-colors">Milk Chocolate</Link></li>
                <li><Link href="/products?category=vegan" className="text-sm hover:text-amber-400 transition-colors">Vegan</Link></li>
                <li><Link href="/products?category=gifts" className="text-sm hover:text-amber-400 transition-colors">Gift Sets</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-sm hover:text-amber-400 transition-colors">Our Story</Link></li>
                <li><Link href="/contact" className="text-sm hover:text-amber-400 transition-colors">Contact Us</Link></li>
                <li><Link href="/faq" className="text-sm hover:text-amber-400 transition-colors">FAQ</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/privacy" className="text-sm hover:text-amber-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-sm hover:text-amber-400 transition-colors">Terms of Service</Link></li>
                <li><Link href="/shipping" className="text-sm hover:text-amber-400 transition-colors">Shipping Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-stone-700 text-center">
            <p className="text-sm text-stone-400">© {new Date().getFullYear()} Cacao & Craft. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}