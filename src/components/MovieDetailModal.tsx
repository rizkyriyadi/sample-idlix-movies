'use client';

import { X, Play, Plus, ThumbsUp, ThumbsDown, Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import { Movie } from '../data/movies';

interface MovieDetailModalProps {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  onPlay: (movie: Movie) => void;
  similarMovies?: Movie[];
}

const MovieDetailModal = ({ movie, isOpen, onClose, onPlay, similarMovies = [] }: MovieDetailModalProps) => {
  const [isMuted, setIsMuted] = useState(true);

  if (!isOpen || !movie) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="relative min-h-screen overflow-y-auto">
        <div className="relative max-w-4xl mx-auto bg-gray-900 rounded-lg overflow-hidden my-8">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 w-10 h-10 bg-gray-800/80 rounded-full flex items-center justify-center text-white hover:bg-gray-700 transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Section */}
          <div className="relative h-96 bg-cover bg-center" style={{ backgroundImage: `url(${movie.backdrop})` }}>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
            
            {/* Audio Control */}
            <div className="absolute bottom-4 right-4">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="w-10 h-10 rounded-full border-2 border-gray-400 bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors duration-200"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            {/* Content */}
            <div className="absolute bottom-8 left-8">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {movie.title}
              </h1>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => onPlay(movie)}
                  className="flex items-center space-x-2 bg-white text-black px-6 py-3 rounded font-semibold hover:bg-gray-200 transition-colors duration-200"
                >
                  <Play className="w-5 h-5 fill-current" />
                  <span>Putar</span>
                </button>
                
                <button className="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white transition-colors duration-200">
                  <Plus className="w-5 h-5" />
                </button>
                
                <button className="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white transition-colors duration-200">
                  <ThumbsUp className="w-5 h-5" />
                </button>
                
                <button className="w-12 h-12 border-2 border-gray-400 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white transition-colors duration-200">
                  <ThumbsDown className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="md:col-span-2">
                <div className="flex items-center space-x-4 mb-4 text-sm">
                  <span className="text-green-500 font-semibold">89% Cocok</span>
                  <span className="border border-gray-500 px-2 py-1 text-gray-300 text-xs">
                    17+
                  </span>
                  <span className="text-gray-300">{movie.year}</span>
                  <span className="text-gray-300">{movie.duration}</span>
                  <div className="bg-gray-700 px-2 py-1 rounded text-xs text-white">
                    HD
                  </div>
                </div>

                <p className="text-gray-200 text-lg leading-relaxed mb-6">
                  {movie.description}
                </p>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-gray-400">Pemeran: </span>
                  <span className="text-gray-200">Tara Basro, Endy Arfian, Nasar Anuz</span>
                </div>
                
                <div>
                  <span className="text-gray-400">Genre: </span>
                  <span className="text-gray-200">{movie.genre.join(', ')}</span>
                </div>
                
                <div>
                  <span className="text-gray-400">Rating: </span>
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-400">★</span>
                    <span className="text-gray-200">{movie.rating}/10</span>
                  </div>
                </div>
                
                <div>
                  <span className="text-gray-400">Bahasa Audio: </span>
                  <span className="text-gray-200">Indonesia</span>
                </div>
                
                <div>
                  <span className="text-gray-400">Subtitle: </span>
                  <span className="text-gray-200">Indonesia, English</span>
                </div>
              </div>
            </div>

            {/* Similar Movies */}
            {similarMovies.length > 0 && (
              <div className="mt-12">
                <h3 className="text-xl font-semibold text-white mb-6">
                  Film Serupa
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {similarMovies.slice(0, 8).map((similarMovie) => (
                    <div key={similarMovie.id} className="group cursor-pointer">
                      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-gray-800 mb-3">
                        <img
                          src={similarMovie.poster}
                          alt={similarMovie.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <Play className="w-8 h-8 text-white fill-current" />
                        </div>
                      </div>
                      <h4 className="text-gray-200 text-sm font-medium line-clamp-2">
                        {similarMovie.title}
                      </h4>
                      <div className="flex items-center space-x-2 mt-1 text-xs text-gray-400">
                        <span>{similarMovie.year}</span>
                        <span>•</span>
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-400">★</span>
                          <span>{similarMovie.rating}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetailModal;