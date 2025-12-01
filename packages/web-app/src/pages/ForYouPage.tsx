import { useState } from 'react';
import { motion } from 'framer-motion';
import { usePageView, useAnalytics } from '../hooks/useAnalytics';
import SignupModal from '../components/SignupModal';
import Footer from '../components/Footer';

export default function ForYouPage() {
  usePageView('for_you');
  const { track } = useAnalytics();
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  return (
    <div className="relative overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-dark-bg to-dark-bg" />
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-bold mb-6"
          >
            Made for <span className="gradient-text">movie lovers</span> like you
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-text mb-12"
          >
            Stop scrolling endlessly. Start discovering movies you&apos;ll actually love.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="btn-primary text-lg px-12 py-4"
            onClick={() => {
              track('cta_click', { cta: 'join_early_access', location: 'for_you_hero' });
              setIsSignupOpen(true);
            }}
          >
            Join Early Access
          </motion.button>
        </div>
      </section>

      {/* Current Features */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-center mb-16"
          >
            What you get today
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Personalized Swipe Feed',
                desc: `Like Tinder, but for movies. Swipe right on what you love, left on what you don't. We learn fast.`,
              },
              {
                icon: '📅',
                title: 'Daily Recommendations',
                desc: 'Fresh picks every morning, tailored to your taste. No more decision fatigue.',
              },
              {
                icon: '🌏',
                title: '5 Languages',
                desc: 'Tamil, Telugu, Malayalam, Kannada, Hindi. All in one place.',
              },
              {
                icon: '📺',
                title: 'OTT Tracking',
                desc: 'Know exactly where to watch. Netflix, Prime, Hotstar, and 5 more platforms.',
              },
              {
                icon: '💾',
                title: 'Watchlist & Favorites',
                desc: `Save movies for later. Mark what you've watched. Never lose track.`,
              },
              {
                icon: '🔍',
                title: 'Smart Search',
                desc: `Find movies by vibe, not just name. "Dark thriller with family emotions" works.`,
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-text">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium Features */}
      <section className="py-24 px-6 bg-card-bg/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-block px-4 py-2 bg-primary/20 rounded-full text-primary text-sm font-medium mb-4">
              Coming Soon
            </div>
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              Go Premium for ₹49/month
            </h2>
            <p className="text-xl text-muted-text">
              Unlock exclusive features and support indie development
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {[
              {
                icon: '🚫',
                title: 'Ad-Free',
                desc: 'Clean, uninterrupted experience. No distractions.',
              },
              {
                icon: '🤖',
                title: 'LLM Explanations',
                desc: `"Why we picked this for you" — personalized AI insights.`,
              },
              {
                icon: '💬',
                title: 'Chat with Archetypes',
                desc: 'Talk to movie characters. Ask for recommendations.',
              },
              {
                icon: '⚡',
                title: 'Early Access',
                desc: 'Try new features first. Shape the product.',
              },
              {
                icon: '🎬',
                title: 'Premium Content',
                desc: 'Exclusive lists, behind-the-scenes, director cuts.',
              },
              {
                icon: '❤️',
                title: 'Support Indie',
                desc: 'Help us stay independent. No VC pressure.',
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card text-center"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-text text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <button
              className="btn-primary text-lg px-12 py-4"
              onClick={() => {
                track('cta_click', { cta: 'join_early_access', location: 'for_you_premium' });
                setIsSignupOpen(true);
              }}
            >
              Join Early Access
            </button>
            <p className="text-sm text-muted-text mt-4">
              Premium launches with 1000+ users. Be first in line.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-12"
          >
            Join thousands of cinema lovers
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { number: '1000+', label: 'Early Access Signups' },
              { number: '5', label: 'Languages Supported' },
              { number: '8', label: 'OTT Platforms' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-text">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <SignupModal isOpen={isSignupOpen} onClose={() => setIsSignupOpen(false)} />
    </div>
  );
}
