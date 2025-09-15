'use client';

import { useState } from 'react';
import { Play, Plus, ThumbsUp, ChevronDown } from 'lucide-react';
import { Movie } from '../data/movies';

interface MovieCardProps {
  movie: Movie;
  onPlay: (movie: Movie) => void;
  onDetails: (movie: Movie) => void;
}

const MovieCard = ({ movie, onPlay, onDetails }: MovieCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative group cursor-pointer transition-transform duration-300 hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onDetails(movie)}
    >
      {/* Movie Poster */}
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-gray-800">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover transition-opacity duration-300"
          loading="lazy"
        />
        
        {/* Hover Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPlay(movie);
              }}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:bg-gray-200 transition-colors duration-200"
            >
              <Play className="w-6 h-6 fill-current ml-1" />
            </button>
          </div>
        )}

        {/* Movie Type Badge */}
        <div className="absolute top-2 left-2">
          <span className="bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
            {movie.type === 'movie' ? 'Film' : 'Serial'}
          </span>
        </div>

        {/* Rating Badge */}
        <div className="absolute top-2 right-2">
          <div className="bg-black/80 text-white px-2 py-1 rounded text-xs font-semibold flex items-center space-x-1">
            <span className="text-yellow-400">★</span>
            <span>{movie.rating}</span>
          </div>
        </div>
      </div>

      {/* Movie Info - Appears on Hover */}
      {isHovered && (
        <div className="absolute top-full left-0 right-0 bg-gray-900 rounded-b-lg p-4 z-20 shadow-xl border border-gray-700">
          <h3 className="text-white font-semibold mb-2 text-sm line-clamp-2">
            {movie.title}
          </h3>
          
          <div className="flex items-center space-x-2 mb-3">
            <span className="text-gray-400 text-xs">{movie.year}</span>
            <span className="text-gray-400 text-xs">•</span>
            <span className="text-gray-400 text-xs">{movie.duration}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex space-x-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPlay(movie);
                }}
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:bg-gray-200 transition-colors duration-200"
              >
                <Play className="w-4 h-4 fill-current ml-0.5" />
              </button>
              
              <button className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white transition-colors duration-200">
                <Plus className="w-4 h-4" />
              </button>
              
              <button className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white transition-colors duration-200">
                <ThumbsUp className="w-4 h-4" />
              </button>
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDetails(movie);
              }}
              className="w-8 h-8 border-2 border-gray-400 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white transition-colors duration-200"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1 mt-3">
            {movie.genre.slice(0, 2).map((genre) => (
              <span 
                key={genre}
                className="text-gray-400 text-xs"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieCard;