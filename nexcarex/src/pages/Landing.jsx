import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/shared/Navbar';
import {
  Brain, Shield, Heart, Zap, Users, Bell, Activity, ChevronDown,
  Star, ArrowRight, Check, Phone, Mail, MapPin, Play
} from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 },
};

const features = [
  { icon: Brain, title: 'AI Routine Learning', desc: 'Learns daily habits automatically and predicts forgotten tasks with 94% accuracy.', color: '#2563EB', bg: 'bg-blue-50' },
  { icon: Bell, title: 'Smart Reminders', desc: 'Adaptive reminders that escalate intelligently — never miss medicine again.', color: '#10B981', bg: 'bg-emerald-50' },
  { icon: Activity, title: 'Health Score Engine', desc: 'Real-time health scoring across 6 dimensions with trend analysis.', color: '#6366F1', bg: 'bg-purple-50' },
  { icon: Shield, title: 'Anomaly Detection', desc: 'AI detects unusual behavior and generates risk scores before emergencies occur.', color: '#F59E0B', bg: 'bg-amber-50' },
  { icon: Users, title: 'Family Connect', desc: 'Real-time visibility for family and caregivers with instant alert systems.', color: '#EF4444', bg: 'bg-red-50' },
  { icon: Zap, title: 'Predictive Analytics', desc: 'LSTM/GRU models forecast health risks days in advance.', color: '#8B5CF6', bg: 'bg-violet-50' },
];

const steps = [
  { step: '01', title: 'Create Profile', desc: 'Set up your profile and health details in minutes.' },
  { step: '02', title: 'AI Learns Routine', desc: 'The system observes and learns your daily patterns automatically.' },
  { step: '03', title: 'Get Predictions', desc: 'Receive proactive alerts and health insights before issues arise.' },
  { step: '04', title: 'Family Stays Connected', desc: 'Family and caregivers get real-time updates and peace of mind.' },
];

const testimonials = [
  { name: 'Susan Carter', role: 'Daughter of elderly user', text: 'NexCareX gives our family incredible peace of mind. We can check on mom\'s health score from anywhere. The AI alerts are remarkably accurate.', rating: 5 },
  { name: 'Dr. James Park', role: 'Geriatric Specialist', text: 'As a physician, I recommend NexCareX to families. The medicine adherence tracking and anomaly detection are clinical-grade tools in a friendly interface.', rating: 5 },
  { name: 'Margaret Johnson', role: 'Elderly User, 72', text: 'The pictures make everything so easy! I just tap the big buttons and the AI reminds me of everything. I feel safe and independent.', rating: 5 },
];

const faqs = [
  { q: 'How does the AI learn my routine?', a: 'NexCareX uses LSTM neural networks to analyze your daily activity patterns over 7-14 days and builds a personalized behavioral model that gets smarter every day.' },
  { q: 'Is my health data secure?', a: 'All data is encrypted at rest and in transit using AES-256. We use JWT authentication, role-based access control, and full HIPAA-compliant infrastructure.' },
  { q: 'Can family members access the dashboard?', a: 'Yes, family members get a dedicated dashboard showing health scores, activity, medicine compliance, and receive instant alerts for any anomalies.' },
  { q: 'What happens in an emergency?', a: 'If multiple reminders are ignored, NexCareX automatically notifies caregivers and family members, marks the event as high priority, and generates an incident log.' },
  { q: 'Does it support multiple languages?', a: 'Yes, NexCareX supports multiple languages and offers a picture-based interface mode that reduces reliance on text entirely.' },
];

const AIOrb = () => (
  <div className="relative w-80 h-80 mx-auto">
    {/* Outer rings */}
    {[1, 2, 3].map(i => (
      <motion.div
        key={i}
        className="absolute inset-0 rounded-full border border-blue-400/20"
        animate={{ scale: [1, 1.1 * i, 1], opacity: [0.5, 0.2, 0.5] }}
        transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut' }}
        style={{ margin: `${i * 20}px` }}
      />
    ))}
    {/* Core */}
    <motion.div
      animate={{ scale: [1, 1.05, 1], rotate: [0, 180, 360] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-12 rounded-full"
      style={{
        background: 'conic-gradient(from 0deg, #2563EB, #10B981, #6366F1, #2563EB)',
        filter: 'blur(2px)',
      }}
    />
    <div className="absolute inset-14 rounded-full gradient-primary flex items-center justify-center shadow-glow-blue">
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <Heart className="w-16 h-16 text-white" fill="white" />
      </motion.div>
    </div>
    {/* Orbiting dots */}
    {[
      { icon: '💊', angle: 0 },
      { icon: '🧠', angle: 60 },
      { icon: '❤️', angle: 120 },
      { icon: '🏃', angle: 180 },
      { icon: '😊', angle: 240 },
      { icon: '📊', angle: 300 },
    ].map((dot, i) => (
      <motion.div
        key={i}
        className="absolute w-10 h-10 glass rounded-full flex items-center justify-center text-lg shadow-lg"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear', delay: i * 0.5 }}
        style={{
          top: '50%',
          left: '50%',
          transformOrigin: '0 0',
          transform: `rotate(${dot.angle}deg) translateX(130px) translateY(-50%)`,
        }}
      >
        {dot.icon}
      </motion.div>
    ))}
  </div>
);

const Landing = () => {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar transparent />

      {/* Hero */}
      <section className="relative min-h-screen gradient-hero flex items-center overflow-hidden">
        {/* BG particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full"
              style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
              animate={{ y: [-20, 20], opacity: [0.2, 0.8, 0.2] }}
              transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white/80 text-sm mb-6"
            >
              <Zap className="w-4 h-4 text-yellow-400" />
              AI-Powered Elderly Care Platform
            </motion.div>

            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Smarter Care,
              <br />
              <span className="text-gradient">Better Living</span>
            </h1>

            <p className="text-lg text-white/70 mb-8 max-w-xl leading-relaxed">
              NexCareX uses advanced AI to learn daily routines, predict forgotten tasks,
              detect health anomalies, and keep families connected — empowering elderly
              independence with intelligent, compassionate care.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                to="/register"
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl gradient-primary text-white font-semibold shadow-glow-blue hover:scale-105 transition-transform"
              >
                Get Started Free <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/login"
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 backdrop-blur border border-white/20 text-white font-semibold hover:bg-white/20 transition-colors"
              >
                Sign In
              </Link>
              <a
                href="#features"
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-white/20 text-white/80 font-medium hover:border-white/40 transition-colors"
              >
                <Play className="w-4 h-4" /> Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8">
              {[
                { value: '94%', label: 'AI Accuracy' },
                { value: '10K+', label: 'Active Users' },
                { value: '99.9%', label: 'Uptime' },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-white/60">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — AI Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <AIOrb />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.a
          href="#features"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Features</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">
              Everything Elderly Care Needs
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Powered by machine learning models trained on millions of behavioral patterns
              to deliver truly personalized care.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-12 h-12 ${f.bg} rounded-2xl flex items-center justify-center mb-4`}>
                  <f.icon className="w-6 h-6" style={{ color: f.color }} />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className="text-sm font-semibold text-emerald-600 uppercase tracking-wider">How It Works</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Simple Setup, Powerful Results</h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                {...fadeUp}
                transition={{ delay: i * 0.15 }}
                className="text-center relative"
              >
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] right-[-calc(50%-2rem)] h-0.5 bg-gradient-to-r from-blue-200 to-transparent" />
                )}
                <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-glow-blue">
                  {s.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Capabilities */}
      <section id="ai" className="py-24 gradient-hero overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className="text-sm font-semibold text-emerald-400 uppercase tracking-wider">AI Capabilities</span>
            <h2 className="text-4xl font-bold text-white mt-2 mb-4">Enterprise-Grade Machine Learning</h2>
            <p className="text-lg text-white/60 max-w-2xl mx-auto">
              Six specialized AI models working in concert to deliver proactive, personalized care.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'LSTM / GRU Networks', desc: 'Time-series forecasting of daily routines and health trends', icon: '🧠' },
              { title: 'Isolation Forest', desc: 'Unsupervised anomaly detection in behavioral patterns', icon: '🔍' },
              { title: 'XGBoost Classifier', desc: 'Medicine adherence and appointment compliance prediction', icon: '⚡' },
              { title: 'Sentiment Analysis', desc: 'NLP-powered mood detection from user interactions', icon: '💬' },
              { title: 'Random Forest', desc: 'Health risk scoring and multi-factor assessment', icon: '🌲' },
              { title: 'Recommendation Engine', desc: 'Personalized activity and wellness suggestions', icon: '🎯' },
            ].map((ai, i) => (
              <motion.div
                key={ai.title}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-colors"
              >
                <div className="text-3xl mb-3">{ai.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{ai.title}</h3>
                <p className="text-white/60 text-sm">{ai.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessibility */}
      <section id="accessibility" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeUp}>
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Accessibility First</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6">
              Designed for Every Ability
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              NexCareX is built with WCAG 2.1 AA compliance from the ground up.
              Every feature is designed for elderly users who may have visual,
              motor, or cognitive challenges.
            </p>
            <div className="space-y-4">
              {[
                'Extra-large fonts and high contrast mode',
                'Picture-based navigation with visual icons',
                'Voice support and audio reminders',
                'One-touch confirmation buttons',
                'Flash and vibration alerts',
                'Dark mode and low-vision mode',
              ].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ delay: 0.3 }}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🔤', title: 'Large Fonts', desc: 'Up to 200% text scaling' },
                { icon: '🌙', title: 'Dark Mode', desc: 'Eye-friendly night theme' },
                { icon: '🖼️', title: 'Picture Mode', desc: 'Visual-first navigation' },
                { icon: '🔊', title: 'Voice Alerts', desc: 'Audio reminder system' },
              ].map(item => (
                <div key={item.title} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 text-center">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Testimonials</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Trusted by Families Everywhere</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                {...fadeUp}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">FAQ</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Common Questions</h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                {...fadeUp}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-semibold text-gray-900">{faq.q}</span>
                  <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }}>
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp} className="text-center mb-16">
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Contact</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2">Get In Touch</h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div {...fadeUp}>
              <div className="space-y-6">
                {[
                  { icon: Phone, label: 'Phone', value: '+1 (800) NexCareX' },
                  { icon: Mail, label: 'Email', value: 'care@nexcarex.ai' },
                  { icon: MapPin, label: 'Office', value: '123 Innovation Drive, San Francisco, CA' },
                ].map(item => (
                  <div key={item.label} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">{item.label}</p>
                      <p className="font-medium text-gray-800">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div {...fadeUp} transition={{ delay: 0.2 }}>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm" />
                  <input type="text" placeholder="Last Name" className="px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm" />
                <textarea rows={4} placeholder="Your message..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm resize-none" />
                <button type="submit" className="w-full py-3 rounded-xl gradient-primary text-white font-semibold hover:opacity-90 transition-opacity">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 gradient-hero">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div {...fadeUp}>
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Transform Elderly Care?</h2>
            <p className="text-white/70 mb-8">Join thousands of families who trust NexCareX for proactive, AI-powered care.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/register" className="px-8 py-4 rounded-2xl gradient-primary text-white font-semibold shadow-glow-blue hover:scale-105 transition-transform border border-blue-400">
                Start Free Today
              </Link>
              <Link to="/login" className="px-8 py-4 rounded-2xl bg-white/10 border border-white/30 text-white font-semibold hover:bg-white/20 transition-colors">
                Sign In
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" fill="white" />
                </div>
                <span className="text-lg font-bold">Nex<span className="text-gradient">Care</span>X</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                AI-powered elderly companion for smarter care and better living.
              </p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'How It Works', 'Pricing', 'Security'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
              { title: 'Support', links: ['Help Center', 'Contact', 'Privacy', 'Terms'] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-semibold mb-3 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">© 2026 NexCareX. All rights reserved.</p>
            <p className="text-gray-400 text-sm">Built with ❤️ for elderly care</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
