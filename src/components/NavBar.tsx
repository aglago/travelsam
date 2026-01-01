'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Destinations', href: '/destinations' },
    { label: 'Hotels', href: '/hotels' },
    { label: 'Flights', href: '/flights' },
    { label: 'Bookings', href: '/bookings' },
  ];

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 group text-lg"
          >
            Travel.
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-800 text-base font-normal hover:text-amber-500 transition-colors duration-200 relative group"
                style={{
                  animation: `fadeInDown 0.5s ease-out ${index * 0.1}s both`
                }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Desktop Auth & Language */}
          <div className="hidden lg:flex items-center space-x-6">
            <Link
              href="/login"
              className="text-gray-800 text-base font-medium hover:text-amber-500 transition-colors duration-200"
            >
              Login
            </Link>
            
            <Button
              asChild
              variant="outline"
              className="rounded-md border-gray-800 text-gray-800 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all duration-300"
            >
              <Link href="/signup">Sign up</Link>
            </Button>

            <button className="flex items-center space-x-1 text-gray-800 hover:text-amber-500 transition-colors duration-200">
              <span className="text-base font-medium">EN</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 rounded-md text-gray-800 hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-4 bg-white border-t border-gray-100">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-gray-800 text-base font-normal hover:text-amber-500 hover:translate-x-2 transition-all duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          
          <div className="pt-4 space-y-3 border-t border-gray-100">
            <Link
              href="/login"
              className="block text-gray-800 text-base font-medium hover:text-amber-500 transition-colors duration-200"
              onClick={() => setIsMenuOpen(false)}
            >
              Login
            </Link>
            
            <Button
              asChild
              variant="outline"
              className="w-full rounded-md border-gray-800 text-gray-800 hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all duration-300"
            >
              <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                Sign up
              </Link>
            </Button>

            <button className="flex items-center space-x-1 text-gray-800 hover:text-amber-500 transition-colors duration-200">
              <span className="text-base font-medium">EN</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </nav>
  );
}
