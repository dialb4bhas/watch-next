import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { usePageView, useAnalytics } from '../hooks/useAnalytics';
import { apiClient } from '../lib/api-client';

const LANGUAGES = ['Tamil', 'Telugu', 'Malayalam', 'Kannada', 'Hindi'];
const VIBES = [
  'Mass Action',
  'Feel-Good',
  'Legal Drama',
  'Emotional Family',
  'Dark Thriller',
  'Slice-of-Life',
  'Crime Investigation',
  'Romantic Comedy',
];
const MOODS = [
  { question: 'Friday night after work?', options: ['Action-packed', 'Heartwarming', 'Mind-bending'] },
  { question: 'Rainy Sunday afternoon?', options: ['Cozy romance', 'Intense thriller', 'Feel-good comedy'] },
  { question: 'Long flight ahead?', options: ['Epic saga', 'Light binge', 'Documentary'] },
  { question: 'With family?', options: ['Wholesome drama', 'Comedy', 'Musical'] },
  { question: 'Late night solo?', options: ['Dark mystery', 'Emotional', 'Inspiring'] },
];

export default function OnboardingQuizPage() {
  usePageView('onboarding_quiz');
  const { track } = useAnalytics();
  const navigate = useNavigate();

  const [step, setStep] = useState(0); // 0=welcome, 1=languages, 2=vibes, 3=moods, 4=results
  const [languages, setLanguages] = useState<string[]>([]);
  const [vibes, setVibes] = useState<string[]>([]);
  const [moodAnswers, setMoodAnswers] = useState<Record<number, string>>({});
  const [userId, setUserId] = useState<string>('');
  const [isRetake, setIsRetake] = useState(false);

  useEffect(() => {
    const loadExistingData = async () => {
      const storedUserId = localStorage.getItem('userId') || `user-${Date.now()}`;
      setUserId(storedUserId);
      localStorage.setItem('userId', storedUserId);

      try {
        const data = await apiClient.getOnboarding(storedUserId);
        if (data.languages) {
          setLanguages(data.languages.map((l: string) => l.charAt(0).toUpperCase() + l.slice(1)));
          setVibes(data.vibes || []);
          setMoodAnswers(data.moodAnswers || {});
          setIsRetake(true);
        }
      } catch (error) {
        // No existing data, fresh start
      }
    };
    loadExistingData();
  }, []);

  const handleStart = () => {
    track('quiz_start', {});
    setStep(1);
  };

  const handleSkip = () => {
    track('quiz_skip', { step });
    navigate('/swipe');
  };

  const handleLanguagesNext = () => {
    if (languages.length === 0) return;
    track('quiz_step_complete', { step: 1, languages });
    setStep(2);
  };

  const handleVibesNext = () => {
    if (vibes.length < 3) return;
    track('quiz_step_complete', { step: 2, vibes });
    setStep(3);
  };

  const handleMoodAnswer = (moodIndex: number, answer: string) => {
    setMoodAnswers(prev => ({ ...prev, [moodIndex]: answer }));
    if (moodIndex === MOODS.length - 1) {
      track('quiz_step_complete', { step: 3, moodAnswers: { ...moodAnswers, [moodIndex]: answer } });
      setTimeout(() => setStep(4), 500);
    }
  };

  const handleComplete = async () => {
    track('quiz_complete', { languages, vibes, moodAnswers, isRetake });
    
    try {
      const payload = {
        userId,
        languages: languages.map(l => l.toLowerCase()),
        vibes,
        moodAnswers,
      };

      if (isRetake) {
        await apiClient.updateOnboarding(payload);
      } else {
        await apiClient.saveOnboarding(payload);
      }
      navigate('/swipe');
    } catch (error) {
      console.error('Failed to save onboarding:', error);
      navigate('/swipe');
    }
  };

  const toggleLanguage = (lang: string) => {
    setLanguages(prev => prev.includes(lang) ? prev.filter(l => l !== lang) : [...prev, lang]);
  };

  const toggleVibe = (vibe: string) => {
    if (vibes.includes(vibe)) {
      setVibes(prev => prev.filter(v => v !== vibe));
    } else if (vibes.length < 5) {
      setVibes(prev => [...prev, vibe]);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-12 pt-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-dark-bg to-dark-bg" />
      
      {/* Skip Button */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 z-50 px-6 py-3 rounded-full bg-card-bg/50 hover:bg-card-bg transition-colors"
      >
        Skip & Start Swiping →
      </button>

      <AnimatePresence mode="wait">
        {/* Welcome Screen */}
        {step === 0 && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="relative z-10 text-center max-w-2xl"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              {isRetake ? `Let's update your ` : `Let's find your `}<span className="gradient-text">perfect picks</span>
            </h1>
            <p className="text-xl text-muted-text mb-12">
              {isRetake ? 'Update your preferences to refine your recommendations' : 'Answer a few quick questions so we can personalize your feed'}
            </p>
            <button onClick={handleStart} className="btn-primary text-xl px-12 py-4">
              {`Let's Go! 🎬`}
            </button>
          </motion.div>
        )}

        {/* Step 1: Languages */}
        {step === 1 && (
          <motion.div
            key="languages"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="relative z-10 max-w-3xl w-full"
          >
            <div className="text-center mb-12">
              <div className="text-sm text-muted-text mb-4">Step 1 of 3</div>
              <h2 className="text-4xl md:text-6xl font-bold mb-4">
                Which languages do you <span className="gradient-text">vibe</span> with?
              </h2>
              <p className="text-muted-text">Select all that apply</p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center mb-12">
              {LANGUAGES.map(lang => (
                <button
                  key={lang}
                  onClick={() => toggleLanguage(lang)}
                  className={`px-8 py-4 rounded-2xl text-lg font-medium transition-all ${
                    languages.includes(lang)
                      ? 'bg-primary text-white scale-105'
                      : 'bg-card-bg hover:bg-card-bg/80'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={handleLanguagesNext}
                disabled={languages.length === 0}
                className="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Vibes */}
        {step === 2 && (
          <motion.div
            key="vibes"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="relative z-10 max-w-4xl w-full"
          >
            <div className="text-center mb-12">
              <div className="text-sm text-muted-text mb-4">Step 2 of 3</div>
              <h2 className="text-4xl md:text-6xl font-bold mb-4">
                {`Pick the vibes you `}<span className="gradient-text">{`can't resist`}</span>
              </h2>
              <p className="text-muted-text">Select 3-5 vibes</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {VIBES.map(vibe => (
                <button
                  key={vibe}
                  onClick={() => toggleVibe(vibe)}
                  disabled={!vibes.includes(vibe) && vibes.length >= 5}
                  className={`p-6 rounded-2xl text-center font-medium transition-all ${
                    vibes.includes(vibe)
                      ? 'bg-primary text-white scale-105'
                      : 'bg-card-bg hover:bg-card-bg/80 disabled:opacity-50 disabled:cursor-not-allowed'
                  }`}
                >
                  {vibe}
                </button>
              ))}
            </div>

            <div className="text-center">
              <p className="text-sm text-muted-text mb-4">{vibes.length}/5 selected</p>
              <button
                onClick={handleVibesNext}
                disabled={vibes.length < 3}
                className="btn-primary text-lg px-12 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next →
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Moods */}
        {step === 3 && (
          <motion.div
            key="moods"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="relative z-10 max-w-2xl w-full"
          >
            <div className="text-center mb-12">
              <div className="text-sm text-muted-text mb-4">Step 3 of 3</div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Quick <span className="gradient-text">mood check</span>
              </h2>
            </div>

            <div className="space-y-8">
              {MOODS.map((mood, i) => (
                <div key={i} className="card">
                  <h3 className="text-xl font-bold mb-4">{mood.question}</h3>
                  <div className="flex flex-wrap gap-3">
                    {mood.options.map(option => (
                      <button
                        key={option}
                        onClick={() => handleMoodAnswer(i, option)}
                        className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${
                          moodAnswers[i] === option
                            ? 'bg-primary text-white'
                            : 'bg-card-bg hover:bg-card-bg/80'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Results Screen */}
        {step === 4 && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 text-center max-w-2xl"
          >
            <div className="w-24 h-24 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-12 h-12 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Your taste profile is <span className="gradient-text">ready!</span>
            </h1>

            <div className="glass rounded-3xl p-8 mb-12">
              <div className="mb-6">
                <h3 className="text-sm text-muted-text mb-3">Languages</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {languages.map(lang => (
                    <span key={lang} className="px-4 py-2 bg-primary/20 rounded-full text-sm">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-sm text-muted-text mb-3">Vibes</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {vibes.map(vibe => (
                    <span key={vibe} className="px-4 py-2 bg-primary/20 rounded-full text-sm">
                      {vibe}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <button onClick={handleComplete} className="btn-primary text-xl px-12 py-4 mb-4">
              Start Swiping! 🎬
            </button>
            <button onClick={() => setStep(1)} className="block mx-auto text-muted-text hover:text-white transition-colors">
              Retake Quiz
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
