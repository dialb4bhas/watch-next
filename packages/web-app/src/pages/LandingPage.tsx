import { useState } from 'react';
import { motion } from 'framer-motion';
import { usePageView, useAnalytics } from '../hooks/useAnalytics';
import SignupModal from '../components/SignupModal';

export default function LandingPage() {
  usePageView('landing');
  const { track } = useAnalytics();
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-dark-bg to-dark-bg" />
        
        {/* Animated circles */}
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              Swipe, teach your taste,{' '}
              <span className="gradient-text">get daily picks</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-text mb-12 max-w-3xl mx-auto"
          >
            Discover movies across Tamil, Telugu, Malayalam, Kannada, and Hindi — curated & personalized like a friend.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              className="btn-primary text-lg px-8 py-4"
              onClick={() => {
                track('cta_click', { cta: 'join_early_access', location: 'hero' });
                setIsSignupOpen(true);
              }}
            >
              Join Early Access
            </button>
            <button 
              className="btn-secondary text-lg px-8 py-4"
              onClick={() => track('cta_click', { cta: 'how_it_works', location: 'hero' })}
            >
              See How It Works
            </button>
          </motion.div>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 justify-center mt-12"
          >
            {['Instant swipe deck', 'Daily recommendations', 'Where-to-watch chips'].map((feature, i) => (
              <div
                key={i}
                className="glass px-6 py-3 rounded-full text-sm font-medium"
              >
                {feature}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-center mb-16"
          >
            How It Works
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                step: '1', 
                title: 'Take the Quiz', 
                desc: 'Tell us your vibe in 2 minutes. Skip anytime.' 
              },
              { 
                step: '2', 
                title: 'Swipe & Teach', 
                desc: 'Like Tinder, but for movies. We learn fast.' 
              },
              { 
                step: '3', 
                title: 'Get Daily Picks', 
                desc: 'Fresh recommendations every morning. Just for you.' 
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl font-bold text-primary">{item.step}</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-muted-text text-lg">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-card-bg/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-center mb-16"
          >
            Built for Indian cinema lovers
          </motion.h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: '🎯', 
                title: 'Personalized', 
                desc: 'AI learns your taste with every swipe' 
              },
              { 
                icon: '🌏', 
                title: 'Multi-language', 
                desc: 'Tamil, Telugu, Malayalam, Kannada, Hindi' 
              },
              { 
                icon: '📺', 
                title: 'OTT tracking', 
                desc: 'Know where to watch instantly' 
              },
              { 
                icon: '⚡', 
                title: 'Daily picks', 
                desc: 'Fresh recommendations every morning' 
              },
              { 
                icon: '🔍', 
                title: 'Smart search', 
                desc: 'Find movies by vibe, not just name' 
              },
              { 
                icon: '💎', 
                title: 'Premium features', 
                desc: 'Ad-free, LLM explanations, early access' 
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
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-text">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* OTT Logos */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-muted-text text-lg mb-12"
          >
            Track availability across all major platforms
          </motion.p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            {['Netflix', 'Prime Video', 'Disney+ Hotstar', 'JioCinema', 'Aha', 'Zee5', 'SonyLiv', 'SunNXT'].map((ott, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.6, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-xl font-bold"
              >
                {ott}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to discover your next favorite movie?
            </h2>
            <p className="text-xl text-muted-text mb-8">
              Join thousands of Indian cinema lovers finding their perfect picks
            </p>
            <button 
              className="btn-primary text-lg px-12 py-4"
              onClick={() => {
                track('cta_click', { cta: 'join_early_access', location: 'bottom' });
                setIsSignupOpen(true);
              }}
            >
              Join Early Access
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">WatchNext</h3>
              <p className="text-muted-text text-sm">
                Your personal Indian content finder
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-text">
                <li><a href="/for-you" className="hover:text-white">For Users</a></li>
                <li><a href="/for-otts" className="hover:text-white">For OTTs</a></li>
                <li><a href="#" className="hover:text-white">Premium</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-text">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-text">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="text-center text-sm text-muted-text pt-8 border-t border-white/10">
            © 2025 WatchNext. Built with ❤️ for Indian cinema lovers.
          </div>
        </div>
      </footer>

      {/* Signup Modal */}
      <SignupModal isOpen={isSignupOpen} onClose={() => setIsSignupOpen(false)} />
    </div>
  );
}
