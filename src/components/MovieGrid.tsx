'use client';

import { Movie } from '../data/movies';

interface MovieGridProps {
  title: string;
  movies: Movie[];
  onPlayMovie: (movie: Movie) => void;
  onMovieDetails: (movie: Movie) => void;
}

const MovieGrid = ({ title, movies, onPlayMovie, onMovieDetails }: MovieGridProps) => {
  return (
    <div className="px-4 md:px-8 mb-8">
      {/* Section Title */}
      <h2 className="text-white text-lg font-semibold mb-4 uppercase tracking-wide">
        {title}
      </h2>

      {/* Movie Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {movies.map((movie) => (
          <div 
            key={movie.id}
            className="movie-card relative group cursor-pointer"
            onClick={() => onMovieDetails(movie)}
          >
            {/* Movie Poster */}
            <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-gray-800 shadow-lg">
              <img
                src={movie.poster}
                alt={movie.title}
                className="w-full h-full object-cover transition-opacity duration-300"
                loading="lazy"
              />
              
              {/* Featured Badge */}
              <div className="absolute top-2 left-2 z-10">
                <div className="featured-badge text-white text-xs font-bold px-2 py-1 rounded">
                  FEATURED
                </div>
              </div>

              {/* Rating Badge */}
              <div className="absolute top-2 right-2 z-10">
                <div className="bg-black/80 text-white px-2 py-1 rounded text-xs font-semibold flex items-center space-x-1">
                  <span className="text-yellow-400">★</span>
                  <span>{movie.rating}</span>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlayMovie(movie);
                  }}
                  className="btn-primary px-4 py-2 rounded font-semibold"
                >
                  ▶ PLAY
                </button>
              </div>

              {/* Quality Badge */}
              <div className="absolute bottom-2 left-2">
                <div className="bg-gray-900/90 text-white px-2 py-1 rounded text-xs font-semibold">
                  HD
                </div>
              </div>

              {/* Year Badge */}
              <div className="absolute bottom-2 right-2">
                <div className="bg-gray-900/90 text-white px-2 py-1 rounded text-xs">
                  {movie.year}
                </div>
              </div>
            </div>

            {/* Movie Info */}
            <div className="mt-2">
              <h3 className="text-white text-sm font-medium line-clamp-2 leading-tight">
                {movie.title}
              </h3>
              <div className="flex items-center justify-between mt-1">
                <span className="text-gray-400 text-xs">
                  {movie.type === 'movie' ? 'Movie' : 'Series'}
                </span>
                <span className="text-gray-400 text-xs">
                  {movie.duration}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieGrid;