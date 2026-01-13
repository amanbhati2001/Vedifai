import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const WhyChooseUs = () => {
  const primaryColor = '#4A6A27';
  const accentColor = '#8CC63F';

  const features = [
    {
      id: 1,
      icon: '👨‍🏫',
      title: 'Expert Educators',
      description: 'Learn from India\'s top teachers with proven track records and years of experience',
      stat: '500+ Experts'
    },
    {
      id: 2,
      icon: '🎯',
      title: 'Personalized Learning',
      description: 'Custom study plans tailored to your pace and academic goals',
      stat: '100% Custom'
    },
    {
      id: 3,
      icon: '🕒',
      title: 'Flexible Schedule',
      description: 'Learn at your own pace with 24/7 access to recorded sessions',
      stat: '24/7 Access'
    },
    {
      id: 4,
      icon: '📊',
      title: 'Track Progress',
      description: 'Monitor improvement with detailed analytics and performance insights',
      stat: 'Real-time'
    },
    {
      id: 5,
      icon: '📚',
      title: 'Rich Resources',
      description: 'Access thousands of practice questions, videos, and study materials',
      stat: '10K+ Resources'
    },
    {
      id: 6,
      icon: '👥',
      title: 'Community Support',
      description: 'Join a thriving community of learners and get peer-to-peer support',
      stat: '50K+ Students'
    }
  ];

  const stats = [
    { id: 1, value: 50000, suffix: '+', label: 'Active Students', duration: 2 },
    { id: 2, value: 500, suffix: '+', label: 'Expert Teachers', duration: 2 },
    { id: 3, value: 95, suffix: '%', label: 'Success Rate', duration: 2 },
    { id: 4, value: 1000, suffix: '+', label: 'Courses Available', duration: 2 }
  ];

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-5" style={{ backgroundColor: accentColor }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-5" style={{ backgroundColor: primaryColor }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-6 backdrop-blur-sm"
            style={{ 
              backgroundColor: `${primaryColor}30`,
              border: `1px solid ${accentColor}30`
            }}
          >
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
            <span className="text-sm font-medium text-gray-300">Why Choose Us</span>
          </motion.div>
          
          {/* Title */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Why <span style={{ color: accentColor }}>We're</span> Different
          </h2>
          
          {/* Subtitle */}
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            We provide everything you need to excel in your academic journey
          </p>
        </motion.div>

        {/* Stats Counter */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {stats.map((stat, index) => (
            <StatCard 
              key={stat.id} 
              stat={stat} 
              index={index}
              primaryColor={primaryColor}
              accentColor={accentColor}
            />
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={feature.id} 
              feature={feature} 
              index={index}
              primaryColor={primaryColor}
              accentColor={accentColor}
            />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12 sm:mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-8 py-4 rounded-full text-base font-semibold text-white transition-all duration-300 overflow-hidden group/btn"
            style={{ backgroundColor: primaryColor }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Start Your Journey Today
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                →
              </motion.span>
            </span>
            
            {/* Hover Effect */}
            <div className="absolute inset-0 bg-white/10 translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
            
            {/* Border Glow */}
            <div className="absolute -inset-0.5 rounded-full opacity-0 group-hover/btn:opacity-100 transition-opacity duration-500 blur-sm"
              style={{ backgroundColor: accentColor }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

// Animated Stats Counter Component
const StatCard = ({ stat, index, primaryColor, accentColor }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    const duration = stat.duration * 1000;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth counting
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * stat.value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, stat.value, stat.duration]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
      className="relative group"
    >
      <div className="relative border border-white/10 rounded-2xl p-6 sm:p-8 text-center overflow-hidden transition-all duration-300 group-hover:border-white/20"
        style={{ backgroundColor: `${primaryColor}10` }}
      >
        {/* Glow Effect */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
          style={{ backgroundColor: accentColor }}
        />
        
        {/* Content */}
        <div className="relative z-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : { scale: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
            className="text-4xl sm:text-5xl font-bold mb-2"
            style={{ color: accentColor }}
          >
            {count.toLocaleString()}{stat.suffix}
          </motion.div>
          <p className="text-sm sm:text-base text-gray-300 font-medium">
            {stat.label}
          </p>
        </div>

        {/* Animated Border */}
        <motion.div
          className="absolute -inset-0.5 rounded-2xl border-2"
          style={{ borderColor: accentColor }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: index * 0.1 + 0.5 }}
        />
      </div>
    </motion.div>
  );
};

// Feature Card Component
const FeatureCard = ({ feature, index, primaryColor, accentColor }) => {
  return (
    <motion.div
      key={feature.id}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3 }}
        className="relative h-full"
      >
        {/* Card */}
        <div className="relative h-full border border-white/10 rounded-2xl p-6 sm:p-8 overflow-hidden transition-all duration-300 group-hover:border-white/20"
          style={{ backgroundColor: `${primaryColor}10` }}
        >
          {/* Top Glow */}
          <div 
            className="absolute top-0 left-0 right-0 h-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ backgroundColor: accentColor }}
          />
          
          {/* Content */}
          <div className="relative z-10">
            {/* Icon with Animation */}
            <motion.div
              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <div className="relative">
                {/* Icon Background */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl"
                  style={{ backgroundColor: accentColor }}
                />
                
                {/* Icon */}
                <div className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                  style={{ backgroundColor: `${primaryColor}40` }}
                >
                  {feature.icon}
                </div>
              </div>
            </motion.div>

            {/* Title */}
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
              {feature.title}
            </h3>

            {/* Description */}
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6">
              {feature.description}
            </p>

            {/* Stat Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{ 
                backgroundColor: `${primaryColor}40`,
                color: accentColor
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
              {feature.stat}
            </div>

            {/* Hover Arrow */}
            <motion.div
              initial={{ x: -10, opacity: 0 }}
              whileHover={{ x: 0, opacity: 1 }}
              className="absolute bottom-6 right-6 flex items-center gap-1 text-sm font-medium"
              style={{ color: accentColor }}
            >
              <span>Explore</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </motion.div>
          </div>

          {/* Corner Accent */}
          <div className="absolute bottom-0 right-0 w-16 h-16 rounded-tl-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500"
            style={{ backgroundColor: accentColor }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default WhyChooseUs;