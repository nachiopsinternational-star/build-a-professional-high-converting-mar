import React from 'react';
import Link from 'next/link';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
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
            </div>
          </div>
        </div>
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
          <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-stone-400 mb-4 md:mb-0">© 2023 Cacao & Craft. All rights reserved.</p>
            <div className="flex space-x-6">
              <Link href="#" className="text-stone-400 hover:text-amber-400 transition-colors">
                <span className="sr-only">Facebook</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </Link>
              <Link href="#" className="text-stone-400 hover:text-amber-400 transition-colors">
                <span className="sr-only">Instagram</span>
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.025.06 1.378.06 3.808v.001c0 2.43-.013 2.785-.06 3.809-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-.012 0-.025 0-.037 0-.012 0-.025 0-.037 0a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.377-.06-3.809v-.001c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 0112.315 2zm-.77 5.03a.75.75 0 00-.75.75v2.496c0 .414.336.75.75.75h2.496a.75.75 0 00.75-.75V7.78a.75.75 0 00-.75-.75h-2.496zm-2.218 2.218a2.218 2.218 0 100 4.436 2.218 2.218 0 000-4.436zm9.852 2.218a.75.75 0 10.75-.75.75.75 0 00-.75.75zm-2.218 2.218a2.218 2.218 0 100 4.436 2.218 2.218 0 000-4.436zm-4.93-4.93a.75.75 0 00-.75.75v3.74c0 .414.336.75.75.75h3.74a.75.75 0 00.75-.75v-3.74a.75.75 0 00-.75-.75h-3.74z" clipRule="evenodd" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}