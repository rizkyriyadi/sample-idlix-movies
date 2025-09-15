'use client';

import { Play, Info, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { Movie } from '../data/movies';

interface HeroBannerProps {
  movie: Movie;
  onPlayClick: (movie: Movie) => void;
  onInfoClick: (movie: Movie) => void;
}

const HeroBanner = ({ movie, onPlayClick, onInfoClick }: HeroBannerProps) => {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="relative h-screen w-full">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${movie.backdrop})` }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="px-4 md:px-16 max-w-2xl">
          {/* Movie Title */}
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            {movie.title}
          </h1>

          {/* Movie Info */}
          <div className="flex items-center space-x-4 mb-4 text-sm text-gray-300">
            <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
              Terbaru
            </span>
            <span>{movie.year}</span>
            <span>{movie.duration}</span>
            <div className="flex items-center space-x-1">
              <span className="text-yellow-400">★</span>
              <span>{movie.rating}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-200 text-lg mb-8 leading-relaxed max-w-xl">
            {movie.description}
          </p>

          {/* Buttons */}
          <div className="flex space-x-4">
            <button
              onClick={() => onPlayClick(movie)}
              className="flex items-center space-x-2 bg-white text-black px-8 py-3 rounded font-semibold hover:bg-gray-200 transition-colors duration-200"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Putar</span>
            </button>
            
            <button
              onClick={() => onInfoClick(movie)}
              className="flex items-center space-x-2 bg-gray-600/70 text-white px-8 py-3 rounded font-semibold hover:bg-gray-600/90 transition-colors duration-200"
            >
              <Info className="w-5 h-5" />
              <span>Selengkapnya</span>
            </button>
          </div>

          {/* Genres */}
          <div className="flex items-center space-x-2 mt-6">
            <span className="text-gray-400 text-sm">Genre:</span>
            {movie.genre.map((genre, index) => (
              <span 
                key={genre}
                className="text-gray-200 text-sm"
              >
                {genre}{index < movie.genre.length - 1 && ', '}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Audio Control */}
      <div className="absolute bottom-24 right-4 md:right-16 z-20">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="w-12 h-12 rounded-full border-2 border-gray-400 bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors duration-200"
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5" />
          ) : (
            <Volume2 className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Age Rating Badge */}
      <div className="absolute bottom-24 left-4 md:left-16 z-20">
        <div className="bg-gray-800/90 text-white px-3 py-1 rounded text-sm font-semibold border border-gray-600">
          17+
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;