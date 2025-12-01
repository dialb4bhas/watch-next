import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnalytics } from '../hooks/useAnalytics';
import { apiClient } from '../lib/api-client';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LANGUAGES = ['Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Hindi'];
const GENRES = [
  'Mass Action',
  'Feel-Good',
  'Legal Drama',
  'Emotional Family',
  'Dark Thriller',
  'Slice-of-Life',
  'Crime Investigation',
  'Romantic Comedy',
];

export default function SignupModal({ isOpen, onClose }: SignupModalProps) {
  const [email, setEmail] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { track } = useAnalytics();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || selectedLanguages.length === 0) return;

    setIsSubmitting(true);
    track('signup_submit', {
      email,
      languages: selectedLanguages,
      genres: selectedGenres,
      source: 'landing_page',
    });

    try {
      await apiClient.joinWaitlist({
        email,
        languages: selectedLanguages.map(l => l.toLowerCase()),
        genres: selectedGenres,
      });

      setIsSuccess(true);

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setEmail('');
        setSelectedLanguages([]);
        setSelectedGenres([]);
      }, 3000);
    } catch (error) {
      console.error('Waitlist error:', error);
      alert(error instanceof Error ? error.message : 'Failed to join waitlist');
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleLanguage = (lang: string) => {
    setSelectedLanguages(prev =>
      prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]
    );
  };

  const toggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(prev => prev.filter(g => g !== genre));
    } else if (selectedGenres.length < 3) {
      setSelectedGenres(prev => [...prev, genre]);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative glass rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 w-10 h-10 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold mb-4">You're on the list!</h2>
              <p className="text-muted-text text-lg">
                We'll send you an invite soon. Get ready to discover amazing movies! 🎬
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              <h2 className="text-3xl font-bold mb-2">Join Early Access</h2>
              <p className="text-muted-text mb-8">
                Be among the first to experience personalized movie discovery
              </p>

              {/* Email */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="input w-full"
                />
              </div>

              {/* Languages */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">
                  Preferred Languages <span className="text-primary">*</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleLanguage(lang)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedLanguages.includes(lang)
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
              <div className="mb-8">
                <label className="block text-sm font-medium mb-3">
                  Top 3 Genres <span className="text-muted-text text-xs">(optional)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {GENRES.map((genre) => (
                    <button
                      key={genre}
                      type="button"
                      onClick={() => toggleGenre(genre)}
                      disabled={!selectedGenres.includes(genre) && selectedGenres.length >= 3}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        selectedGenres.includes(genre)
                          ? 'bg-primary text-white'
                          : 'bg-card-bg hover:bg-card-bg/80 disabled:opacity-50 disabled:cursor-not-allowed'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
                {selectedGenres.length > 0 && (
                  <p className="text-xs text-muted-text mt-2">
                    {selectedGenres.length}/3 selected
                  </p>
                )}
              </div>

              {/* Privacy */}
              <p className="text-xs text-muted-text mb-6">
                By signing up, you agree to our{' '}
                <a href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </a>
                . We store only what we need.
              </p>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting || !email || selectedLanguages.length === 0}
                className="btn-primary w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Joining...' : 'Join Early Access'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
