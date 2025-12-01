import { useState } from 'react';
import { motion } from 'framer-motion';
import { usePageView, useAnalytics } from '../hooks/useAnalytics';
import MovieBelt from '../components/MovieBelt';
import Footer from '../components/Footer';
import AdSlot from '../components/AdSlot';
import type { Movie } from '@watchnext/shared';

// Mock data
const MOCK_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'RRR',
    year: 2022,
    type: 'movie',
    language: 'telugu',
    genres: ['Action', 'Drama'],
    tags: [],
    posterURL: 'https://image.tmdb.org/t/p/w500/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg',
    shortDescription: 'Epic tale of two revolutionaries',
    ottFlags: { netflix: true, prime: false, hotstar: false, jio: false, aha: false, zee5: false, sonyliv: false, sunnxt: false },
  },
  {
    id: '2',
    title: 'KGF Chapter 2',
    year: 2022,
    type: 'movie',
    language: 'kannada',
    genres: ['Action', 'Crime'],
    tags: [],
    posterURL: 'https://image.tmdb.org/t/p/w500/yFWd2TfQvmVIfjHpB0Ca0K1QBMJ.jpg',
    shortDescription: 'Rocky rises to power',
    ottFlags: { netflix: false, prime: true, hotstar: false, jio: false, aha: false, zee5: false, sonyliv: false, sunnxt: false },
  },
];

const MOODS = [
  { id: 'cry', label: 'Make me cry', emoji: '😢' },
  { id: 'laugh', label: 'Make me laugh', emoji: '😂' },
  { id: 'scared', label: 'Make me scared', emoji: '😱' },
  { id: 'inspired', label: 'Inspire me', emoji: '✨' },
  { id: 'think', label: 'Make me think', emoji: '🤔' },
  { id: 'relax', label: 'Help me relax', emoji: '😌' },
];

export default function RecommendationsPage() {
  usePageView('recommendations');
  const { track } = useAnalytics();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    track('mood_selected', { mood: moodId });
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-12 px-6 bg-gradient-to-b from-primary/10 to-dark-bg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            Your <span className="gradient-text">Daily Picks</span>
          </h1>
          <p className="text-xl text-muted-text mb-8">
            Fresh recommendations just for you, updated every morning
          </p>

          {/* Mood Selector */}
          <div className="mt-8">
            <h2 className="text-lg font-medium mb-4">{`What's your mood?`}</h2>
            <div className="flex flex-wrap gap-3">
              {MOODS.map((mood) => (
                <motion.button
                  key={mood.id}
                  onClick={() => handleMoodSelect(mood.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    selectedMood === mood.id
                      ? 'bg-primary text-white'
                      : 'bg-card-bg hover:bg-card-bg/80'
                  }`}
                >
                  <span className="mr-2">{mood.emoji}</span>
                  {mood.label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Belts */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto space-y-8">
          <MovieBelt title="Your Daily Picks" movies={MOCK_MOVIES} />
          <MovieBelt title="Trending Now" movies={MOCK_MOVIES} />
          
          {/* Ad between belts */}
          <div className="px-6">
            <AdSlot slot="recommendations-mid-1" format="horizontal" />
          </div>
          
          <MovieBelt title="Because You Liked RRR" movies={MOCK_MOVIES} />
          <MovieBelt title="Tamil Picks for You" movies={MOCK_MOVIES} />
          
          {/* Ad between belts */}
          <div className="px-6">
            <AdSlot slot="recommendations-mid-2" format="horizontal" />
          </div>
          
          <MovieBelt title="Telugu Blockbusters" movies={MOCK_MOVIES} />
          <MovieBelt title="Feel-Good Movies" movies={MOCK_MOVIES} />
        </div>
      </section>

      <Footer />
    </div>
  );
}
