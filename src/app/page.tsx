'use client';

import { useState } from 'react';
import Header from '../components/Header';
import IDLIXBanner from '../components/IDLIXBanner';
import SearchSection from '../components/SearchSection';
import MovieGrid from '../components/MovieGrid';
import MovieDetailModal from '../components/MovieDetailModal';
import VideoPlayer from '../components/VideoPlayer';
import { 
  movies, 
  Movie 
} from '../data/movies';

export default function Home() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false);
  const [videoMovie, setVideoMovie] = useState<Movie | null>(null);
  const [searchResults, setSearchResults] = useState<Movie[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const handlePlayMovie = (movie: Movie) => {
    setVideoMovie(movie);
    setIsVideoPlayerOpen(true);
    setIsModalOpen(false);
  };

  const handleMovieDetails = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  const handleCloseVideoPlayer = () => {
    setIsVideoPlayerOpen(false);
    setVideoMovie(null);
  };

  const handleSearch = (query: string) => {
    if (query.trim()) {
      const results = movies.filter(movie => 
        movie.title.toLowerCase().includes(query.toLowerCase()) ||
        movie.genre.some(genre => genre.toLowerCase().includes(query.toLowerCase()))
      );
      setSearchResults(results);
      setIsSearching(true);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  };

  const getSimilarMovies = (movie: Movie) => {
    return movies
      .filter((m: Movie) => 
        m.id !== movie.id && 
        m.genre.some((genre: string) => movie.genre.includes(genre))
      )
      .slice(0, 8);
  };

  // Get featured movies (first 12 for grid display)
  const featuredMovies = movies.slice(0, 12);

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="pt-16">
        {/* IDLIX Style Banner Ads */}
        <IDLIXBanner className="py-6" />

        {/* Search Section */}
        <SearchSection onSearch={handleSearch} />

        {/* Content */}
        {isSearching ? (
          <div className="py-8">
            <MovieGrid
              title={`Search Results (${searchResults.length} found)`}
              movies={searchResults}
              onPlayMovie={handlePlayMovie}
              onMovieDetails={handleMovieDetails}
            />
          </div>
        ) : (
          <div className="py-8">
            {/* Featured Section */}
            <MovieGrid
              title="FEATURED"
              movies={featuredMovies}
              onPlayMovie={handlePlayMovie}
              onMovieDetails={handleMovieDetails}
            />
          </div>
        )}
      </div>

      {/* Modals */}
      <MovieDetailModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onPlay={handlePlayMovie}
        similarMovies={selectedMovie ? getSimilarMovies(selectedMovie) : []}
      />

      <VideoPlayer
        movie={videoMovie!}
        isOpen={isVideoPlayerOpen}
        onClose={handleCloseVideoPlayer}
      />
    </div>
  );
}