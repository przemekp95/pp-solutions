'use client';

import { useState } from 'react';

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">PP</span>
            </div>
            <span className="text-xl font-bold text-gray-900">PP Solutions</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#start" className="text-gray-700 hover:text-blue-600 transition-colors">
              Start
            </a>
            <a href="#o-nas" className="text-gray-700 hover:text-blue-600 transition-colors">
              O nas
            </a>
            <a href="#uslugi" className="text-gray-700 hover:text-blue-600 transition-colors">
              Usługi
            </a>
            <a href="#projekty" className="text-gray-700 hover:text-blue-600 transition-colors">
              Projekty
            </a>
            <a href="#kontakt" className="text-gray-700 hover:text-blue-600 transition-colors">
              Kontakt
            </a>
            <a href="/project-requests" className="text-gray-700 hover:text-blue-600 transition-colors">
              Zgłoszenia
            </a>
            <a href="/redux-demo" className="text-gray-700 hover:text-blue-600 transition-colors">
              Redux Demo
            </a>
          </div>

          {/* Language Toggle & Mobile Menu Button */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <div className="hidden sm:flex items-center space-x-2">
              <button className="flex items-center space-x-2 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <div className="w-5 h-5 bg-gray-800 rounded-sm flex items-center justify-center">
                  <span className="text-white text-xs font-bold">PL</span>
                </div>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-100 py-4">
            <div className="flex flex-col space-y-4">
              <a href="#start" className="text-gray-700 hover:text-blue-600 transition-colors">
                Start
              </a>
              <a href="#o-nas" className="text-gray-700 hover:text-blue-600 transition-colors">
                O nas
              </a>
              <a href="#uslugi" className="text-gray-700 hover:text-blue-600 transition-colors">
                Usługi
              </a>
              <a href="#projekty" className="text-gray-700 hover:text-blue-600 transition-colors">
                Projekty
              </a>
              <a href="#kontakt" className="text-gray-700 hover:text-blue-600 transition-colors">
                Kontakt
              </a>
              <div className="pt-4 border-t border-gray-100">
                <button className="flex items-center space-x-2 px-3 py-2 bg-gray-100 rounded-lg">
                  <span className="text-sm font-medium">PL</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
