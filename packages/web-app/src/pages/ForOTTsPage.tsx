import { useState } from 'react';
import { motion } from 'framer-motion';
import { usePageView, useAnalytics } from '../hooks/useAnalytics';
import { apiClient } from '../lib/api-client';
import Footer from '../components/Footer';

export default function ForOTTsPage() {
  usePageView('for_otts');
  const { track } = useAnalytics();
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    track('partnership_request', { email, company, name });
    
    setIsSubmitting(true);
    try {
      await apiClient.requestPartnership({ name, email, company, message });
      setIsSubmitted(true);
    } catch (error) {
      console.error('Partnership error:', error);
      alert(error instanceof Error ? error.message : 'Failed to submit request');
    } finally {
      setIsSubmitting(false);
    }
  };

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
            Partner with <span className="gradient-text">WatchNext</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-text mb-12"
          >
            Drive traffic, increase discoverability, and engage with passionate Indian cinema fans.
          </motion.p>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-center mb-16"
          >
            Why partner with us?
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: '🎯',
                title: 'Increase Discoverability',
                desc: 'Your content reaches users actively looking for something to watch. High intent, high engagement.',
              },
              {
                icon: '📈',
                title: 'Drive Platform Traffic',
                desc: 'Direct deep links to your platform. Track clicks, conversions, and ROI.',
              },
              {
                icon: '📊',
                title: 'User Engagement Analytics',
                desc: 'Understand what content resonates. Genre preferences, language trends, watch patterns.',
              },
              {
                icon: '🎬',
                title: 'Targeted Promotion',
                desc: `Promote new releases to users who'll love them. Personalized, not spammy.`,
              },
            ].map((prop, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card"
              >
                <div className="text-5xl mb-4">{prop.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{prop.title}</h3>
                <p className="text-muted-text">{prop.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Models */}
      <section className="py-24 px-6 bg-card-bg/30">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-center mb-16"
          >
            Partnership models
          </motion.h2>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: '💰',
                title: 'Affiliate Revenue',
                desc: 'Earn commission on subscriptions driven through WatchNext.',
              },
              {
                icon: '⭐',
                title: 'Featured Content',
                desc: 'Highlight new releases in premium placements.',
              },
              {
                icon: '🤝',
                title: 'Co-Marketing',
                desc: 'Joint campaigns, social media, email newsletters.',
              },
              {
                icon: '🔌',
                title: 'API Integration',
                desc: 'Real-time availability updates, deep linking, analytics.',
              },
            ].map((model, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card text-center"
              >
                <div className="text-5xl mb-4">{model.icon}</div>
                <h3 className="text-xl font-bold mb-3">{model.title}</h3>
                <p className="text-muted-text text-sm">{model.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16"
          >
            Our reach
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { number: '10K+', label: 'Target MAU (Month 3)' },
              { number: '5', label: 'Languages' },
              { number: '50+', label: 'Swipes per user/day' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-bold text-primary mb-3">{stat.number}</div>
                <div className="text-muted-text text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-12"
          >
            {isSubmitted ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold mb-4">Thanks for your interest!</h3>
                <p className="text-muted-text text-lg">
                  {`We'll reach out within 2 business days to discuss partnership opportunities.`}
                </p>
              </div>
            ) : (
              <>
                <h2 className="text-4xl font-bold mb-4 text-center">Request Partnership Demo</h2>
                <p className="text-muted-text text-center mb-8">
                  {`Let's explore how we can work together`}
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      required
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Company Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="partnerships@yourott.com"
                      required
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Company Name</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your OTT Platform"
                      required
                      className="input w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Message (Optional)</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your partnership goals..."
                      rows={4}
                      className="input w-full"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Submitting...' : 'Request Demo'}
                  </button>

                  <p className="text-xs text-muted-text text-center">
                    We typically respond within 2 business days
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
