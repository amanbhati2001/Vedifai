import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const primaryColor = '#4A6A27';
  const accentColor = '#8CC63F';

  const testimonials = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'JEE Advanced Topper',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face',
      rating: 5,
      text: 'The personalized study plan helped me crack JEE Advanced with AIR 247. Best decision I ever made! Teachers are incredibly supportive.',
      result: 'AIR 247',
      emoji: '🎯'
    },
    {
      id: 2,
      name: 'Rahul Verma',
      role: 'Physics Excellence',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      rating: 5,
      text: 'From struggling with Physics to scoring 98% in boards. The adaptive learning system identified my weak areas perfectly.',
      result: '98% Score',
      emoji: '📈'
    },
    {
      id: 3,
      name: 'Anjali Reddy',
      role: 'NEET Achiever',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      rating: 5,
      text: 'Biology faculty here is exceptional. Their teaching methodology made complex topics easy to understand.',
      result: 'AIIMS Delhi',
      emoji: '⚕️'
    },
    {
      id: 4,
      name: 'Arjun Patel',
      role: 'Board Exam Star',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      rating: 5,
      text: 'Scored 95% in boards! The interactive sessions and doubt clearing were particularly helpful.',
      result: '95% Overall',
      emoji: '🎓'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-black overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          background: `radial-gradient(circle at 20% 50%, ${accentColor}15 0%, transparent 50%),
                      radial-gradient(circle at 80% 50%, ${primaryColor}10 0%, transparent 50%)`
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
            <span className="text-sm font-medium text-gray-300 tracking-wider">STUDENT SUCCESS</span>
            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
          </div>
          
          {/* Title */}
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Success <span className="italic" style={{ color: accentColor }}>Stories</span>
          </h2>
          
          {/* Subtitle */}
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Real students. Real achievements. Real inspiration.
          </p>
        </motion.div>

        {/* Testimonial Container */}
        <div className="relative">
          {/* Main Testimonial */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
              className="relative mb-12"
            >
              {/* Floating Testimonial Card */}
              <div className="relative bg-gradient-to-br from-gray-900/50 to-black/80 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12 overflow-hidden">
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-32 h-32 rounded-full blur-3xl opacity-20" style={{ backgroundColor: accentColor }} />
                <div className="absolute bottom-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20" style={{ backgroundColor: primaryColor }} />
                
                {/* Quote Marks */}
                <div className="absolute top-8 left-8 text-7xl opacity-10 font-serif" style={{ color: accentColor }}>
                  "
                </div>
                
                <div className="relative z-10">
                  {/* Student Info */}
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 mb-8">
                    {/* Profile */}
                    <div className="flex items-center gap-6">
                      <motion.div
                        whileHover={{ rotate: 5 }}
                        className="relative"
                      >
                        <div className="w-24 h-24 rounded-2xl overflow-hidden border-4" style={{ borderColor: accentColor }}>
                          <img 
                            src={testimonials[activeIndex].image} 
                            alt={testimonials[activeIndex].name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Emoji Badge */}
                        <motion.div
                          animate={{ 
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute -top-3 -right-3 w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                          style={{ 
                            backgroundColor: primaryColor,
                            border: `3px solid ${accentColor}`
                          }}
                        >
                          {testimonials[activeIndex].emoji}
                        </motion.div>
                      </motion.div>
                      
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
                          {testimonials[activeIndex].name}
                        </h3>
                        <p className="text-gray-400 text-lg">
                          {testimonials[activeIndex].role}
                        </p>
                        
                        {/* Rating */}
                        <div className="flex gap-2 mt-3">
                          {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                            <motion.svg
                              key={i}
                              animate={{ scale: [1, 1.3, 1] }}
                              transition={{ duration: 0.5, delay: i * 0.1 }}
                              className="w-6 h-6"
                              style={{ color: accentColor }}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </motion.svg>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Result Badge */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="lg:ml-auto"
                    >
                      <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl text-xl font-bold"
                        style={{ 
                          backgroundColor: `${accentColor}15`,
                          border: `2px solid ${accentColor}30`
                        }}
                      >
                        <span className="text-2xl">{testimonials[activeIndex].emoji}</span>
                        <span style={{ color: accentColor }}>{testimonials[activeIndex].result}</span>
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Testimonial Text */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl sm:text-2xl text-gray-200 leading-relaxed mb-8 italic pl-12"
                  >
                    "{testimonials[activeIndex].text}"
                  </motion.p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            {/* Student Cards */}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {testimonials.map((testimonial, index) => (
                <motion.button
                  key={testimonial.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveIndex(index)}
                  className="flex-shrink-0"
                >
                  <div className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    activeIndex === index ? 'border-white scale-110' : 'border-white/20 hover:border-white/40'
                  }`}>
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Active Indicator */}
                    {activeIndex === index && (
                      <motion.div
                        className="absolute inset-0 border-2"
                        style={{ borderColor: accentColor }}
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
            
            {/* Arrow Buttons */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.1, x: -3 }}
                whileTap={{ scale: 0.9 }}
                onClick={prevTestimonial}
                className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm border"
                style={{ 
                  backgroundColor: `${primaryColor}80`,
                  borderColor: accentColor
                }}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1, x: 3 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextTestimonial}
                className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm border"
                style={{ 
                  backgroundColor: `${primaryColor}80`,
                  borderColor: accentColor
                }}
              >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;