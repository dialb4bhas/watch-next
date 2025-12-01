import { motion, useMotionValue, useTransform } from 'framer-motion';
import type { Movie } from '@watchnext/shared';

interface SwipeCardProps {
  movie: Movie;
  onSwipe: (direction: 'left' | 'right' | 'up' | 'down') => void;
  style?: React.CSSProperties;
}

export default function SwipeCard({ movie, onSwipe, style }: SwipeCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  const opacity = useTransform(x, [-200, -100, 0, 100, 200], [0, 1, 1, 1, 0]);

  const handleDragEnd = (_: any, info: any) => {
    const threshold = 100;
    
    if (Math.abs(info.offset.x) > threshold) {
      onSwipe(info.offset.x > 0 ? 'right' : 'left');
    } else if (info.offset.y < -threshold) {
      onSwipe('up');
    } else if (info.offset.y > threshold) {
      onSwipe('down');
    }
  };

  const ottPlatforms = Object.entries(movie.ottFlags)
    .filter(([_, available]) => available)
    .map(([platform]) => platform);

  return (
    <motion.div
      drag
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      onDragEnd={handleDragEnd}
      style={{ x, y, rotate, opacity, ...style }}
      className="absolute w-full h-full cursor-grab active:cursor-grabbing"
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
        {/* Poster */}
        <img
          src={movie.posterURL}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        
        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <h2 className="text-4xl font-bold mb-2">{movie.title}</h2>
          <p className="text-lg text-muted-text mb-4">
            {movie.year} • {movie.language.charAt(0).toUpperCase() + movie.language.slice(1)}
          </p>
          
          {/* Genre chips */}
          <div className="flex flex-wrap gap-2 mb-4">
            {movie.genres.slice(0, 3).map((genre) => (
              <span key={genre} className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm">
                {genre}
              </span>
            ))}
          </div>
          
          {/* OTT chips */}
          {ottPlatforms.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {ottPlatforms.map((platform) => (
                <span key={platform} className="px-3 py-1 bg-primary/80 rounded-full text-xs font-medium">
                  {platform}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
