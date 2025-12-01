import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnalytics } from '../hooks/useAnalytics';

interface AdBlockerBannerProps {
  onUpgrade: () => void;
}

export default function AdBlockerBanner({ onUpgrade }: AdBlockerBannerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [dismissCount, setDismissCount] = useState(0);
  const { track } = useAnalytics();

  useEffect(() => {
    // Check dismiss count from localStorage
    const count = parseInt(localStorage.getItem('adBlockerDismissCount') || '0');
    setDismissCount(count);

    // Show banner if dismissed less than 3 times
    if (count < 3) {
      setIsVisible(true);
      track('adblocker_banner_view');
    }
  }, [track]);

  const handleDismiss = () => {
    const newCount = dismissCount + 1;
    setDismissCount(newCount);
    localStorage.setItem('adBlockerDismissCount', newCount.toString());
    setIsVisible(false);
    track('adblocker_banner_dismiss', { dismissCount: newCount });
  };

  const handleUpgrade = () => {
    track('adblocker_banner_upgrade_click');
    onUpgrade();
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -100, opacity: 0 }}
        className="fixed top-0 left-0 right-0 z-50 p-4"
      >
        <div className="max-w-4xl mx-auto glass rounded-2xl p-6 shadow-2xl">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>

            {/* Content */}
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-2">
                We noticed you're using an ad blocker
              </h3>
              <p className="text-muted-text mb-4">
                Ads help us keep WatchNext free for everyone. Consider supporting us by upgrading to Premium for just ₹49/month — ad-free, plus exclusive features!
              </p>

              {/* Actions */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleUpgrade}
                  className="btn-primary text-sm px-6 py-2"
                >
                  Upgrade to Premium
                </button>
                <button
                  onClick={handleDismiss}
                  className="btn-ghost text-sm px-6 py-2"
                >
                  Dismiss
                </button>
              </div>

              {/* Dismiss counter */}
              {dismissCount > 0 && (
                <p className="text-xs text-muted-text mt-3">
                  {3 - dismissCount} reminder{3 - dismissCount !== 1 ? 's' : ''} remaining
                </p>
              )}
            </div>

            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="flex-shrink-0 w-8 h-8 rounded-full hover:bg-white/5 flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
