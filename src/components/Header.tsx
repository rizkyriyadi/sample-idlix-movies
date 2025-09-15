'use client';

import { useState } from 'react';
import { Search, Menu, ChevronDown } from 'lucide-react';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const navigationItems = [
    { label: 'Movies', icon: '🎬' },
    { label: 'TV Series', icon: '📺' },
    { label: 'Genre', icon: '🎭' },
    { label: 'Year', icon: '📅' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gray-900">
      <div className="flex items-center justify-between px-4 md:px-8 py-3">
        {/* Logo */}
        <div className="flex items-center space-x-8">
          <div className="text-red-600 text-3xl font-bold tracking-wider">
            IDLIX
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navigationItems.map((item, index) => (
              <div key={index} className="relative group">
                <button className="flex items-center space-x-2 px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded transition-colors duration-200">
                  <span className="text-sm">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>
            ))}
          </nav>
        </div>

        {/* Right side - Search */}
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="flex items-center bg-gray-800 border border-gray-700 rounded-lg">
              <Search className="w-4 h-4 text-gray-400 ml-3" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-white px-3 py-2 outline-none w-64 text-sm"
              />
            </div>
          </div>

          {/* Mobile Menu */}
          <button className="md:hidden text-gray-300 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;