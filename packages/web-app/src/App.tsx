import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAdBlocker } from './hooks/useAdBlocker';
import AdBlockerBanner from './components/AdBlockerBanner';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import LandingPage from './pages/LandingPage';
import ForYouPage from './pages/ForYouPage';
import ForOTTsPage from './pages/ForOTTsPage';
import OnboardingQuizPage from './pages/OnboardingQuizPage';
import SwipeFeedPage from './pages/SwipeFeedPage';
import RecommendationsPage from './pages/RecommendationsPage';
import SearchPage from './pages/SearchPage';
import AuthCallbackPage from './pages/AuthCallbackPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  const { isBlocked } = useAdBlocker();
  const [showAuth, setShowAuth] = useState(false);

  const handleUpgrade = () => {
    // Navigate to premium page (to be implemented)
    console.log('Navigate to premium');
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar onLoginClick={() => setShowAuth(true)} />
      {isBlocked && <AdBlockerBanner onUpgrade={handleUpgrade} />}
      <AuthModal isOpen={showAuth} onClose={() => setShowAuth(false)} />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen"
      >
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/for-you" element={<ForYouPage />} />
          <Route path="/for-otts" element={<ForOTTsPage />} />
          <Route path="/onboarding" element={<OnboardingQuizPage />} />
          <Route path="/swipe" element={<SwipeFeedPage />} />
          <Route path="/recommendations" element={<RecommendationsPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />
        </Routes>
      </motion.div>
    </BrowserRouter>
  );
}

export default App;
