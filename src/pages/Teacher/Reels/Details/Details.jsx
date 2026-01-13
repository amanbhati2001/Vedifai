import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TopTeachers = () => {
  const [activeFilters, setActiveFilters] = useState({
    subject: 'All',
    class: 'All',
    mode: 'All'
  });
  const scrollRef = useRef(null);

  const primaryColor = '#4A6A27';
  const accentColor = '#8CC63F';

  const teachers = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      subject: 'Mathematics',
      class: 'Class 10-12',
      mode: 'Online',
      experience: '15 yrs',
      rating: 4.9,
      students: '2.5K',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      specialization: 'IIT-JEE Expert'
    },
    {
      id: 2,
      name: 'Anita Sharma',
      subject: 'Physics',
      class: 'Class 11-12',
      mode: 'Offline',
      experience: '12 yrs',
      rating: 4.8,
      students: '1.8K',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
      specialization: 'NEET Physics'
    },
    {
      id: 3,
      name: 'Vikram Singh',
      subject: 'Chemistry',
      class: 'Class 9-12',
      mode: 'Online',
      experience: '10 yrs',
      rating: 4.9,
      students: '2.2K',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
      specialization: 'Organic Chemistry'
    },
    {
      id: 4,
      name: 'Priya Patel',
      subject: 'English',
      class: 'Class 6-10',
      mode: 'Online',
      experience: '8 yrs',
      rating: 4.7,
      students: '1.5K',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      specialization: 'Literature & Grammar'
    },
    {
      id: 5,
      name: 'Suresh Reddy',
      subject: 'Biology',
      class: 'Class 11-12',
      mode: 'Offline',
      experience: '14 yrs',
      rating: 4.9,
      students: '1.9K',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
      specialization: 'Medical Entrance'
    },
    {
      id: 6,
      name: 'Neha Gupta',
      subject: 'Mathematics',
      class: 'Class 6-9',
      mode: 'Online',
      experience: '9 yrs',
      rating: 4.8,
      students: '1.6K',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop&crop=face',
      specialization: 'Foundation Math'
    },
    {
      id: 7,
      name: 'Arjun Mehta',
      subject: 'Computer Science',
      class: 'Class 9-12',
      mode: 'Online',
      experience: '11 yrs',
      rating: 4.9,
      students: '2.1K',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face',
      specialization: 'AI & Programming'
    },
    {
      id: 8,
      name: 'Kavita Iyer',
      subject: 'Physics',
      class: 'Class 9-10',
      mode: 'Offline',
      experience: '13 yrs',
      rating: 4.8,
      students: '1.7K',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face',
      specialization: 'Conceptual Physics'
    }
  ];

  const filterOptions = {
    subject: ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Computer Science'],
    class: ['All', 'Class 6-9', 'Class 9-10', 'Class 10-12', 'Class 11-12'],
    mode: ['All', 'Online', 'Offline']
  };

  const filteredTeachers = teachers.filter(teacher => {
    return (
      (activeFilters.subject === 'All' || teacher.subject === activeFilters.subject) &&
      (activeFilters.class === 'All' || teacher.class === activeFilters.class) &&
      (activeFilters.mode === 'All' || teacher.mode === activeFilters.mode)
    );
  });

  const handleFilterChange = (filterType, value) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = 320; // Width of each card including gap
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ backgroundColor: `${primaryColor}30` }}>
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
            <span className="text-sm font-medium text-gray-300">Expert Educators</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Top Rated <span style={{ color: accentColor }}>Instructors</span>
          </h2>
          
          <p className="text-lg text-gray-400">
            Learn from India's finest educators with proven track records
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 sm:mb-12"
        >
          <div className="flex flex-wrap gap-3 sm:gap-4 mb-4">
            {filterOptions.subject.slice(1).map((subject) => (
              <motion.button
                key={subject}
                onClick={() => handleFilterChange('subject', subject)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 sm:px-6 py-2.5 rounded-full text-sm sm:text-base font-medium transition-all duration-300 ${
                  activeFilters.subject === subject
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
                style={{
                  backgroundColor: activeFilters.subject === subject ? primaryColor : 'rgba(255,255,255,0.05)',
                  border: activeFilters.subject === subject ? `2px solid ${accentColor}` : '2px solid transparent'
                }}
              >
                {subject}
              </motion.button>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">Class:</span>
              <div className="flex gap-2">
                {filterOptions.class.slice(1).map((classOption) => (
                  <button
                    key={classOption}
                    onClick={() => handleFilterChange('class', classOption)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                      activeFilters.class === classOption
                        ? 'text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                    style={{
                      backgroundColor: activeFilters.class === classOption ? primaryColor : 'rgba(255,255,255,0.05)'
                    }}
                  >
                    {classOption}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-400">Mode:</span>
              <div className="flex gap-2">
                {filterOptions.mode.slice(1).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => handleFilterChange('mode', mode)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                      activeFilters.mode === mode
                        ? 'text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                    style={{
                      backgroundColor: activeFilters.mode === mode ? primaryColor : 'rgba(255,255,255,0.05)'
                    }}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Teachers Slider Container */}
        <div className="relative group">
          {/* Scroll Buttons */}
          <button
            onClick={() => scroll('left')}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 w-12 h-12 items-center justify-center rounded-full backdrop-blur-sm border transition-all duration-300 hover:scale-110"
            style={{ 
              backgroundColor: primaryColor,
              borderColor: accentColor
            }}
            aria-label="Scroll left"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => scroll('right')}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 w-12 h-12 items-center justify-center rounded-full backdrop-blur-sm border transition-all duration-300 hover:scale-110"
            style={{ 
              backgroundColor: primaryColor,
              borderColor: accentColor
            }}
            aria-label="Scroll right"
          >
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Teachers Scroll Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-6 -mx-4 px-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <AnimatePresence mode="popLayout">
              {filteredTeachers.map((teacher) => (
                <motion.div
                  key={teacher.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="flex-shrink-0 w-72 sm:w-80 snap-start group/card"
                >
                  <div className="relative overflow-hidden rounded-2xl border border-white/10 transition-all duration-500 group-hover/card:border-white/20 p-8">
                    {/* Background Glow */}
                    <div 
                      className="absolute inset-0 opacity-0 group-hover/card:opacity-10 transition-opacity duration-500"
                      style={{ backgroundColor: accentColor }}
                    />

                    {/* Circular Profile */}
                    <div className="relative mb-8">
                      <div className="relative mx-auto w-36 h-36">
                        {/* Outer Glow Ring */}
                        <motion.div
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          className="absolute -ins-1 rounded-full opacity-30"
                          style={{ 
                            background: `conic-gradient(from 0deg, transparent, ${accentColor}, transparent)`
                          }}
                        />
                        
                        {/* Profile Image Container */}
                        <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-black z-10">
                          <img
                            src={teacher.image}
                            alt={teacher.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        {/* Status Dot */}
                        <div className="absolute bottom-2 right-2 z-20">
                          <div 
                            className="w-4 h-4 rounded-full border-2 border-black"
                            style={{ backgroundColor: teacher.mode === 'Online' ? accentColor : primaryColor }}
                          />
                        </div>
                      </div>

                      {/* Name Badge */}
                      <div className="mt-6 text-center">
                        <h3 className="text-2xl font-bold text-white mb-2">{teacher.name}</h3>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full" style={{ backgroundColor: `${primaryColor}40` }}>
                          <span className="text-sm font-medium text-white">{teacher.subject}</span>
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="space-y-4 mb-8">
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}40` }}>
                            <svg className="w-4 h-4" style={{ color: accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-gray-300">Experience</span>
                        </div>
                        <span className="font-semibold text-white">{teacher.experience}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}40` }}>
                            <svg className="w-4 h-4" style={{ color: accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                          </div>
                          <span className="text-gray-300">Students</span>
                        </div>
                        <span className="font-semibold text-white">{teacher.students}</span>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}40` }}>
                            <svg className="w-4 h-4" style={{ color: accentColor }} fill="currentColor" viewBox="0 0 20 20">
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          </div>
                          <span className="text-gray-300">Rating</span>
                        </div>
                        <span className="font-semibold text-white">{teacher.rating}/5.0</span>
                      </div>
                    </div>

                    {/* CTA Button */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3.5 rounded-xl text-base font-semibold text-white transition-all duration-300 relative overflow-hidden"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <span className="relative z-10">View Full Profile</span>
                      <div className="absolute inset-0 bg-white/10 translate-x-full group-hover/card:translate-x-0 transition-transform duration-500" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile Scroll Indicators */}
        <div className="flex lg:hidden justify-center gap-2 mt-6">
          <div className="flex gap-1">
            {filteredTeachers.map((_, index) => (
              <div
                key={index}
                className="w-1.5 h-1.5 rounded-full bg-white/30"
              />
            ))}
          </div>
        </div>

        {/* No Results Message */}
        {filteredTeachers.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}40` }}>
              <svg className="w-10 h-10" style={{ color: accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-xl text-gray-400 mb-6">No instructors found with selected filters</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilters({ subject: 'All', class: 'All', mode: 'All' })}
              className="px-8 py-3 rounded-full text-white font-medium transition-all duration-300"
              style={{ backgroundColor: accentColor }}
            >
              Reset All Filters
            </motion.button>
          </motion.div>
        )}

        {/* Clear All Filters Button */}
        {(activeFilters.subject !== 'All' || activeFilters.class !== 'All' || activeFilters.mode !== 'All') && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-8"
          >
            <button
              onClick={() => setActiveFilters({ subject: 'All', class: 'All', mode: 'All' })}
              className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default TopTeachers;