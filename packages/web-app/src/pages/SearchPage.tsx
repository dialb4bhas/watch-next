import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePageView, useAnalytics } from '../hooks/useAnalytics';
import { apiClient } from '../lib/api-client';
import AdSlot from '../components/AdSlot';
import type { Movie } from '@watchnext/shared';

const LANGUAGES = ['Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Hindi'];
const GENRES = ['Action', 'Drama', 'Comedy', 'Thriller', 'Romance', 'Crime', 'Historical'];
const OTT_PLATFORMS = [
  { key: 'netflix', label: 'Netflix' },
  { key: 'prime', label: 'Prime' },
  { key: 'hotstar', label: 'Hotstar' },
  { key: 'jio', label: 'JioCinema' },
];

export default function SearchPage() {
  usePageView('search');
  const { track } = useAnalytics();
  
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [selectedOTTs, setSelectedOTTs] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        const { movies } = await apiClient.getFeed(100);
        setMovies(movies);
        setFilteredMovies(movies);
      } catch (error) {
        console.error('Failed to load movies:', error);
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, []);

  useEffect(() => {
    let results = movies;

    if (query) {
      results = results.filter(m => 
        m.title.toLowerCase().includes(query.toLowerCase()) ||
        m.shortDescription.toLowerCase().includes(query.toLowerCase())
      );
    }

    if (selectedLanguages.length > 0) {
      results = results.filter(m => selectedLanguages.includes(m.language));
    }

    if (selectedGenres.length > 0) {
      results = results.filter(m => m.genres.some(g => selectedGenres.includes(g)));
    }

    if (selectedOTTs.length > 0) {
      results = results.filter(m => selectedOTTs.some(ott => m.ottFlags[ott as keyof typeof m.ottFlags]));
    }

    setFilteredMovies(results);

    if (query || selectedLanguages.length || selectedGenres.length || selectedOTTs.length) {
      track('search', { query, languages: selectedLanguages, genres: selectedGenres, otts: selectedOTTs, resultCount: results.length });
    }
  }, [query, selectedLanguages, selectedGenres, selectedOTTs, movies]);

  const toggleFilter = (value: string, list: string[], setter: (v: string[]) => void) => {
    setter(list.includes(value) ? list.filter(v => v !== value) : [...list, value]);
  };

  const clearFilters = () => {
    setSelectedLanguages([]);
    setSelectedGenres([]);
    setSelectedOTTs([]);
    setQuery('');
  };

  const activeFilterCount = selectedLanguages.length + selectedGenres.length + selectedOTTs.length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-text">Loading movies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 py-12 pt-32">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Discover <span className="gradient-text">your next watch</span>
          </h1>
          <p className="text-muted-text">Search across {movies.length} movies and shows</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies, actors, directors..."
              className="w-full px-6 py-4 pl-14 bg-card-bg rounded-2xl text-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-text" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Filter Toggle */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-6 py-3 bg-card-bg rounded-full hover:bg-card-bg/80 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>
          {activeFilterCount > 0 && (
            <button onClick={clearFilters} className="text-sm text-muted-text hover:text-white transition-colors">
              Clear all
            </button>
          )}
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass rounded-2xl p-6 mb-8"
          >
            <div className="grid md:grid-cols-3 gap-6">
              {/* Languages */}
              <div>
                <h3 className="text-sm font-medium mb-3">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map(lang => (
                    <button
                      key={lang}
                      onClick={() => toggleFilter(lang.toLowerCase(), selectedLanguages, setSelectedLanguages)}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        selectedLanguages.includes(lang.toLowerCase())
                          ? 'bg-primary text-white'
                          : 'bg-card-bg hover:bg-card-bg/80'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* Genres */}
              <div>
                <h3 className="text-sm font-medium mb-3">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {GENRES.map(genre => (
                    <button
                      key={genre}
                      onClick={() => toggleFilter(genre, selectedGenres, setSelectedGenres)}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        selectedGenres.includes(genre)
                          ? 'bg-primary text-white'
                          : 'bg-card-bg hover:bg-card-bg/80'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* OTT Platforms */}
              <div>
                <h3 className="text-sm font-medium mb-3">Available On</h3>
                <div className="flex flex-wrap gap-2">
                  {OTT_PLATFORMS.map(ott => (
                    <button
                      key={ott.key}
                      onClick={() => toggleFilter(ott.key, selectedOTTs, setSelectedOTTs)}
                      className={`px-4 py-2 rounded-full text-sm transition-all ${
                        selectedOTTs.includes(ott.key)
                          ? 'bg-primary text-white'
                          : 'bg-card-bg hover:bg-card-bg/80'
                      }`}
                    >
                      {ott.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Ad before results */}
        <div className="mb-8">
          <AdSlot slot="search-top" format="horizontal" />
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-muted-text">{filteredMovies.length} results</p>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl mb-2">No movies found</p>
            <p className="text-muted-text mb-6">Try adjusting your filters</p>
            <button onClick={clearFilters} className="btn-primary">
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {filteredMovies.map(movie => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group cursor-pointer"
                onClick={() => track('movie_click', { movieId: movie.id, source: 'search' })}
              >
                <div className="relative aspect-[2/3] rounded-xl overflow-hidden mb-3">
                  <img
                    src={movie.posterURL}
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="font-medium mb-1 line-clamp-1">{movie.title}</h3>
                <p className="text-sm text-muted-text mb-2">{movie.year} • {movie.language}</p>
                <div className="flex flex-wrap gap-1">
                  {Object.entries(movie.ottFlags).filter(([_, available]) => available).slice(0, 2).map(([ott]) => (
                    <span key={ott} className="text-xs px-2 py-1 bg-primary/20 rounded-full">
                      {ott}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
