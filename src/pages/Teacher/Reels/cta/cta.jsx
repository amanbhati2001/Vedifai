import { useState, useRef } from 'react';
import { motion } from 'framer-motion';

const CallToAction = () => {
  const [email, setEmail] = useState('');
  const primaryColor = '#4A6A27';
  const accentColor = '#8CC63F';

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Email submitted:', email);
    setEmail('');
  };

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Animated Gradient Orbs */}
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0]
          }}
          transition={{ 
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-10 w-64 h-64 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: accentColor }}
        />
        
        <motion.div 
          animate={{ 
            x: [0, -80, 0],
            y: [0, 60, 0]
          }}
          transition={{ 
            duration: 12,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 right-10 w-72 h-72 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: primaryColor }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
        <div className="text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-6 backdrop-blur-sm"
            style={{ 
              backgroundColor: `${primaryColor}30`,
              border: `1px solid ${accentColor}30`
            }}
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
            <span className="text-sm font-medium text-gray-300">Ready to Start?</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Start Your <span style={{ color: accentColor }}>Journey</span> Today
          </motion.h2>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg sm:text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Join 50,000+ students who are already transforming their future
          </motion.p>

          {/* Email Signup Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="max-w-md mx-auto mb-12"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-6 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-white placeholder-gray-400 focus:outline-none focus:border-white/30 transition-all duration-300"
                  required
                />
                <div className="absolute inset-0 rounded-full opacity-0 hover:opacity-10 transition-opacity duration-300"
                  style={{ backgroundColor: accentColor }}
                />
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="px-8 py-4 rounded-full text-white font-semibold transition-all duration-300 relative overflow-hidden group/btn"
                style={{ backgroundColor: primaryColor }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get Started
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    →
                  </motion.span>
                </span>
                <div className="absolute inset-0 bg-white/10 translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
              </motion.button>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              By signing up, you agree to our Terms and Privacy Policy
            </p>
          </motion.form>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          >
            {[
              { value: '50K+', label: 'Active Students', emoji: '👥' },
              { value: '500+', label: 'Expert Teachers', emoji: '🎓' },
              { value: '4.9', label: 'Rating', emoji: '⭐' },
              { value: '95%', label: 'Success Rate', emoji: '🏆' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="text-center group"
              >
                <div className="text-3xl mb-2">{stat.emoji}</div>
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1" style={{ color: accentColor }}>
                  {stat.value}
                </div>
                <p className="text-sm text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full text-white font-semibold transition-all duration-300 relative overflow-hidden group/btn-primary"
              style={{ backgroundColor: accentColor }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                🚀 Start Free Trial
              </span>
              <div className="absolute inset-0 bg-white/20 translate-x-full group-hover/btn-primary:translate-x-0 transition-transform duration-500" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full text-white font-semibold transition-all duration-300 border relative overflow-hidden group/btn-secondary"
              style={{ 
                borderColor: accentColor,
                backgroundColor: 'transparent'
              }}
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                ▶️ Watch Demo
              </span>
              <div className="absolute inset-0 bg-white/5 translate-x-[-100%] group-hover/btn-secondary:translate-x-0 transition-transform duration-500" />
            </motion.button>
          </motion.div>

          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12"
          >
            <p className="text-gray-400 mb-6">Trusted by students from</p>
            <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8">
              {['IIT', 'AIIMS', 'Harvard', 'Stanford', 'MIT'].map((institute, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  className="px-4 py-2 rounded-lg backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <span className="text-white font-medium">{institute}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;