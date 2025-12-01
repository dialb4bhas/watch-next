import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { usePageView, useAnalytics } from '../hooks/useAnalytics';
import SwipeCard from '../components/SwipeCard';
import { apiClient } from '../lib/api-client';
import type { Movie } from '@watchnext/shared';

export default function SwipeFeedPage() {
  usePageView('swipe_feed');
  const { track } = useAnalytics();
  const [cards, setCards] = useState<Movie[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const currentCard = cards[currentIndex];

  useEffect(() => {
    const loadFeed = async () => {
      try {
        const { movies } = await apiClient.getFeed(20);
        setCards(movies);
      } catch (error) {
        console.error('Failed to load feed:', error);
      } finally {
        setLoading(false);
      }
    };
    loadFeed();
  }, []);

  const handleSwipe = async (direction: 'left' | 'right' | 'up' | 'down') => {
    if (!currentCard) return;

    const actionMap = {
      left: 'dislike',
      right: 'like',
      up: 'ask_later',
      down: 'skip',
    };

    const action = actionMap[direction];
    
    track('swipe', {
      movieId: currentCard.id,
      action,
      direction,
      positionInFeed: currentIndex,
    });

    // Save to backend
    const userId = localStorage.getItem('userId') || 'guest';
    try {
      await apiClient.saveSwipe({ userId, movieId: currentCard.id, action });
    } catch (error) {
      console.error('Failed to save swipe:', error);
    }

    // Show toast
    const toastMap = {
      left: 'Not your vibe',
      right: 'Added to your taste!',
      up: 'Saved for later',
      down: 'Skipped',
    };
    setToast(toastMap[direction]);
    setTimeout(() => setToast(null), 2000);

    // Move to next card
    setCurrentIndex(prev => prev + 1);
  };

  useEffect(() => {
    if (currentCard) {
      track('card_view', {
        movieId: currentCard.id,
        positionInFeed: currentIndex,
      });
    }
  }, [currentIndex, currentCard]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
          <p className="text-muted-text">Loading your feed...</p>
        </div>
      </div>
    );
  }

  if (!currentCard) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">No more cards!</h1>
          <p className="text-muted-text mb-8">Check back tomorrow for fresh picks</p>
          <Link to="/recommendations" className="btn-primary inline-block">
            Go to Recommendations
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 pt-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-dark-bg to-dark-bg" />
      
      {/* Instructions */}
      <div className="relative z-10 text-center mb-8">
        <h1 className="text-3xl font-bold mb-2">Swipe to teach your taste</h1>
        <p className="text-muted-text">← Dislike • → Like • ↑ Ask Later • ↓ Skip</p>
      </div>

      {/* Card Stack */}
      <div className="relative w-full max-w-md aspect-[2/3]">
        <AnimatePresence>
          {cards.slice(currentIndex, currentIndex + 3).map((movie, i) => (
            <SwipeCard
              key={movie.id}
              movie={movie}
              onSwipe={handleSwipe}
              style={{
                zIndex: 3 - i,
                scale: 1 - i * 0.05,
                opacity: 1 - i * 0.3,
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-full"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress */}
      <div className="relative z-10 mt-8 text-center text-sm text-muted-text">
        {currentIndex + 1} / {cards.length}
      </div>
    </div>
  );
}
