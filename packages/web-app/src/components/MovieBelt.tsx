import { motion } from 'framer-motion';
import type { Movie } from '@watchnext/shared';

interface MovieBeltProps {
  title: string;
  movies: Movie[];
  onMovieClick?: (movie: Movie) => void;
}

export default function MovieBelt({ title, movies, onMovieClick }: MovieBeltProps) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="overflow-x-auto scrollbar-hide">
        <div className="flex gap-4 pb-4">
          {movies.map((movie, i) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => onMovieClick?.(movie)}
              className="flex-shrink-0 w-40 cursor-pointer group"
            >
              <div className="relative rounded-xl overflow-hidden mb-2 aspect-[2/3]">
                <img
                  src={movie.posterURL}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="flex flex-wrap gap-1">
                      {Object.entries(movie.ottFlags)
                        .filter(([_, available]) => available)
                        .slice(0, 2)
                        .map(([platform]) => (
                          <span key={platform} className="px-2 py-0.5 bg-primary rounded text-xs">
                            {platform}
                          </span>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="font-medium text-sm line-clamp-2">{movie.title}</h3>
              <p className="text-xs text-muted-text">{movie.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
