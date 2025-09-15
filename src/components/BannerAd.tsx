'use client';

import { X } from 'lucide-react';
import { useState } from 'react';

interface BannerAdProps {
  type: 'header' | 'horizontal' | 'sidebar';
  title: string;
  description: string;
  imageUrl: string;
  ctaText: string;
  ctaUrl?: string;
  className?: string;
  dismissible?: boolean;
}

const BannerAd = ({ 
  type, 
  title, 
  description, 
  imageUrl, 
  ctaText, 
  ctaUrl, 
  className = '',
  dismissible = false 
}: BannerAdProps) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const handleClick = () => {
    if (ctaUrl) {
      window.open(ctaUrl, '_blank');
    }
  };

  const getLayoutClasses = () => {
    switch (type) {
      case 'header':
        return 'w-full h-20 flex items-center bg-gradient-to-r from-blue-600 to-purple-600 px-4 md:px-16';
      case 'horizontal':
        return 'w-full h-32 md:h-40 flex items-center bg-gradient-to-r from-green-600 to-blue-600 rounded-lg overflow-hidden';
      case 'sidebar':
        return 'w-full h-64 flex flex-col bg-gradient-to-b from-red-600 to-orange-600 rounded-lg overflow-hidden';
      default:
        return '';
    }
  };

  const getContentLayout = () => {
    if (type === 'sidebar') {
      return (
        <div className="flex flex-col h-full p-4 text-white relative">
          {dismissible && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsVisible(false);
              }}
              className="absolute top-2 right-2 w-6 h-6 bg-black/30 rounded-full flex items-center justify-center hover:bg-black/50 transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          )}
          <div className="flex-1 flex flex-col justify-center">
            <h3 className="font-bold text-lg mb-2 leading-tight">{title}</h3>
            <p className="text-sm opacity-90 mb-4 flex-1">{description}</p>
            <button
              onClick={handleClick}
              className="bg-white text-gray-900 px-4 py-2 rounded font-semibold text-sm hover:bg-gray-100 transition-colors"
            >
              {ctaText}
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-center space-x-4 w-full text-white">
        {dismissible && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsVisible(false);
            }}
            className="w-8 h-8 bg-black/30 rounded-full flex items-center justify-center hover:bg-black/50 transition-colors ml-auto order-last"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        
        <div className="flex items-center space-x-4 flex-1">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-12 h-12 md:w-16 md:h-16 rounded-lg object-cover"
          />
          <div className="flex-1">
            <h3 className="font-bold text-sm md:text-base mb-1">{title}</h3>
            <p className="text-xs md:text-sm opacity-90">{description}</p>
          </div>
          <button
            onClick={handleClick}
            className="bg-white text-gray-900 px-4 py-2 rounded font-semibold text-sm hover:bg-gray-100 transition-colors whitespace-nowrap"
          >
            {ctaText}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div 
      className={`${getLayoutClasses()} cursor-pointer group transition-transform duration-200 hover:scale-[1.02] ${className}`}
      onClick={handleClick}
    >
      {getContentLayout()}
    </div>
  );
};

// Pre-defined ads for demo
export const demoAds = {
  header: {
    type: 'header' as const,
    title: 'Contoh Iklan Header',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
    imageUrl: 'https://via.placeholder.com/64x64/6b7280/ffffff?text=AD',
    ctaText: 'Klik Disini',
    ctaUrl: '#demo',
    dismissible: true
  },
  horizontal: {
    type: 'horizontal' as const,
    title: 'Banner Horizontal',
    description: 'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua',
    imageUrl: 'https://via.placeholder.com/64x64/6b7280/ffffff?text=AD',
    ctaText: 'Lihat Selengkapnya',
    ctaUrl: '#demo',
    dismissible: true
  },
  sidebar: {
    type: 'sidebar' as const,
    title: 'Contoh Sidebar',
    description: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris',
    imageUrl: 'https://via.placeholder.com/64x64/6b7280/ffffff?text=AD',
    ctaText: 'Lorem Ipsum',
    ctaUrl: '#demo',
    dismissible: true
  }
};

export default BannerAd;