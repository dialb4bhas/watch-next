/**
 * Movie data loader with validation
 */

import { MovieSchema, type Movie } from './schemas';

export async function loadMovies(jsonPath: string): Promise<Movie[]> {
  try {
    const response = await fetch(jsonPath);
    const data = await response.json();
    
    if (!Array.isArray(data)) {
      throw new Error('Movie data must be an array');
    }

    const movies: Movie[] = [];
    const errors: string[] = [];

    data.forEach((item, index) => {
      try {
        const movie = MovieSchema.parse(item);
        movies.push(movie);
      } catch (error) {
        errors.push(`Movie ${index + 1} (${item.title || 'unknown'}): ${error}`);
      }
    });

    if (errors.length > 0) {
      console.warn(`Loaded ${movies.length} movies with ${errors.length} errors:`);
      errors.forEach(err => console.warn(err));
    }

    return movies;
  } catch (error) {
    console.error('Failed to load movies:', error);
    throw error;
  }
}

export function filterMoviesByLanguage(movies: Movie[], language: string): Movie[] {
  return movies.filter(m => m.language === language);
}

export function filterMoviesByOTT(movies: Movie[], ott: keyof Movie['ottFlags']): Movie[] {
  return movies.filter(m => m.ottFlags[ott]);
}

export function searchMovies(movies: Movie[], query: string): Movie[] {
  const lowerQuery = query.toLowerCase();
  return movies.filter(m => 
    m.title.toLowerCase().includes(lowerQuery) ||
    m.shortDescription.toLowerCase().includes(lowerQuery) ||
    m.genres.some(g => g.toLowerCase().includes(lowerQuery)) ||
    m.tags.some(t => t.toLowerCase().includes(lowerQuery))
  );
}
