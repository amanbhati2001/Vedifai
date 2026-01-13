import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Courses = () => {
  const [activeTab, setActiveTab] = useState('trending');
  const [hoveredTab, setHoveredTab] = useState(null);
  const scrollRef = useRef(null);

  const primaryColor = '#4A6A27';
  const accentColor = '#8CC63F';

  const tabs = [
    { id: 'trending', label: 'Trending', icon: '🔥' },
    { id: 'jee', label: 'IIT-JEE', icon: '🎓' },
    { id: 'neet', label: 'NEET', icon: '⚕️' },
    { id: 'boards', label: 'Boards', icon: '📚' },
    { id: 'programming', label: 'Programming', icon: '💻' }
  ];

  const allCourses = {
    trending: [
      {
        id: 1,
        title: 'Complete Mathematics Mastery',
        instructor: 'Dr. Rajesh Kumar',
        level: 'Advanced',
        students: '3.2K',
        rating: 4.9,
        price: '₹12,999',
        duration: '6 months',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80',
        tag: 'Bestseller'
      },
      {
        id: 2,
        title: 'Physics for IIT-JEE',
        instructor: 'Prof. Anita Sharma',
        level: 'Advanced',
        students: '2.8K',
        rating: 4.8,
        price: '₹14,999',
        duration: '8 months',
        image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=600&q=80',
        tag: 'Hot'
      },
      {
        id: 3,
        title: 'Organic Chemistry Complete',
        instructor: 'Mr. Vikram Singh',
        level: 'Intermediate',
        students: '2.5K',
        rating: 4.9,
        price: '₹11,999',
        duration: '5 months',
        image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80',
        tag: 'New'
      },
      {
        id: 4,
        title: 'English Literature & Grammar',
        instructor: 'Ms. Priya Patel',
        level: 'All Levels',
        students: '1.9K',
        rating: 4.7,
        price: '₹8,999',
        duration: '4 months',
        image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80',
        tag: 'Popular'
      },
      {
        id: 5,
        title: 'Python Programming Bootcamp',
        instructor: 'Mr. Arjun Mehta',
        level: 'Beginner',
        students: '3.5K',
        rating: 4.9,
        price: '₹9,999',
        duration: '3 months',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80',
        tag: 'Bestseller'
      },
      {
        id: 6,
        title: 'Biology NEET Preparation',
        instructor: 'Dr. Suresh Reddy',
        level: 'Advanced',
        students: '2.2K',
        rating: 4.8,
        price: '₹13,999',
        duration: '7 months',
        image: 'https://images.unsplash.com/photo-1578496480157-697fc14d2e55?w=600&q=80',
        tag: 'Hot'
      }
    ],
    jee: [
      {
        id: 7,
        title: 'JEE Advanced Mathematics',
        instructor: 'Dr. Rajesh Kumar',
        level: 'Advanced',
        students: '2.9K',
        rating: 4.9,
        price: '₹15,999',
        duration: '10 months',
        image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&q=80',
        tag: 'Bestseller'
      },
      {
        id: 8,
        title: 'JEE Physics Problem Solving',
        instructor: 'Prof. Anita Sharma',
        level: 'Advanced',
        students: '2.6K',
        rating: 4.8,
        price: '₹14,999',
        duration: '9 months',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&q=80',
        tag: 'Popular'
      },
      {
        id: 9,
        title: 'JEE Chemistry Masterclass',
        instructor: 'Mr. Vikram Singh',
        level: 'Advanced',
        students: '2.4K',
        rating: 4.9,
        price: '₹14,999',
        duration: '9 months',
        image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=600&q=80',
        tag: 'Hot'
      }
    ],
    neet: [
      {
        id: 11,
        title: 'NEET Biology Complete',
        instructor: 'Dr. Suresh Reddy',
        level: 'Advanced',
        students: '2.7K',
        rating: 4.9,
        price: '₹13,999',
        duration: '8 months',
        image: 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=600&q=80',
        tag: 'Bestseller'
      },
      {
        id: 12,
        title: 'NEET Physics Crash Course',
        instructor: 'Dr. Kavita Iyer',
        level: 'Advanced',
        students: '2.1K',
        rating: 4.8,
        price: '₹12,999',
        duration: '6 months',
        image: 'https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=600&q=80',
        tag: 'Hot'
      },
      {
        id: 13,
        title: 'NEET Chemistry Solutions',
        instructor: 'Mr. Vikram Singh',
        level: 'Advanced',
        students: '2.3K',
        rating: 4.9,
        price: '₹12,999',
        duration: '7 months',
        image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&q=80',
        tag: 'New'
      }
    ],
    boards: [
      {
        id: 15,
        title: 'Class 10 Mathematics',
        instructor: 'Ms. Neha Gupta',
        level: 'Intermediate',
        students: '3.4K',
        rating: 4.8,
        price: '₹7,999',
        duration: '6 months',
        image: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=600&q=80',
        tag: 'Popular'
      },
      {
        id: 16,
        title: 'Class 12 Physics Board Prep',
        instructor: 'Prof. Anita Sharma',
        level: 'Advanced',
        students: '2.8K',
        rating: 4.9,
        price: '₹9,999',
        duration: '6 months',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80',
        tag: 'Bestseller'
      },
      {
        id: 17,
        title: 'Class 12 Chemistry Boards',
        instructor: 'Mr. Vikram Singh',
        level: 'Advanced',
        students: '2.6K',
        rating: 4.8,
        price: '₹9,999',
        duration: '6 months',
        image: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=600&q=80',
        tag: 'Hot'
      }
    ],
    programming: [
      {
        id: 19,
        title: 'Python Programming Mastery',
        instructor: 'Mr. Arjun Mehta',
        level: 'All Levels',
        students: '4.2K',
        rating: 4.9,
        price: '₹9,999',
        duration: '4 months',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80',
        tag: 'Bestseller'
      },
      {
        id: 20,
        title: 'Web Development Bootcamp',
        instructor: 'Ms. Riya Shah',
        level: 'Beginner',
        students: '3.8K',
        rating: 4.8,
        price: '₹11,999',
        duration: '5 months',
        image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=600&q=80',
        tag: 'Hot'
      },
      {
        id: 21,
        title: 'Data Science with Python',
        instructor: 'Dr. Amit Verma',
        level: 'Intermediate',
        students: '2.9K',
        rating: 4.9,
        price: '₹13,999',
        duration: '6 months',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
        tag: 'New'
      }
    ]
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const cardWidth = 320;
      const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
      scrollRef.current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const getTagColor = (tag) => {
    switch (tag) {
      case 'Bestseller':
        return accentColor;
      case 'Hot':
        return '#FF6B6B';
      case 'New':
        return '#4ECDC4';
      case 'Popular':
        return '#FFD93D';
      default:
        return accentColor;
    }
  };

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 bg-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${accentColor}20 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-14 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ 
            backgroundColor: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)'
          }}>
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: accentColor }} />
            <span className="text-sm font-medium text-gray-300">Premium Courses</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Discover <span style={{ color: accentColor }}>Future</span> Learning
          </h2>
          
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            From competitive exams to cutting-edge skills - transform your future
          </p>
        </motion.div>

        {/* Enhanced Tabs with Better Background */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10 sm:mb-14"
        >
          {/* Tabs Container with Glass Background */}
          <div className="relative">
            <div className="absolute inset-0 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10" />
            
            <div className="relative flex flex-wrap justify-center gap-2 p-2">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onMouseEnter={() => setHoveredTab(tab.id)}
                  onMouseLeave={() => setHoveredTab(null)}
                  onClick={() => setActiveTab(tab.id)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="relative px-5 py-3 rounded-xl text-sm sm:text-base font-medium transition-all duration-300"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="text-lg">{tab.icon}</span>
                    <span className={activeTab === tab.id ? 'text-white' : 'text-gray-400'}>
                      {tab.label}
                    </span>
                  </span>
                  
                  {/* Hover Effect - Subtle background */}
                  {hoveredTab === tab.id && activeTab !== tab.id && (
                    <motion.div
                      layoutId="hoverEffect"
                      className="absolute inset-0 rounded-xl bg-white/10"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                    />
                  )}
                  
                  {/* Active Tab - Gradient Background */}
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-xl"
                      style={{
                        background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 25
                      }}
                    >
                      {/* Inner Glow */}
                      <div className="absolute inset-0 rounded-xl border border-white/20" />
                    </motion.div>
                  )}
                  
                  {/* Active Border Animation */}
                  {activeTab === tab.id && (
                    <motion.div
                      className="absolute -inset-[1px] rounded-[13px] border-2"
                      style={{ borderColor: accentColor }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Courses Slider */}
        <div className="relative group">
          {/* Scroll Buttons */}
          <button
            onClick={() => scroll('left')}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-10 w-12 h-12 items-center justify-center rounded-full transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
            style={{ 
              backgroundColor: primaryColor,
              border: `2px solid ${accentColor}`
            }}
            aria-label="Scroll left"
          >
            <motion.svg 
              className="w-5 h-5 text-white"
              animate={{ x: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </motion.svg>
          </button>

          <button
            onClick={() => scroll('right')}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-10 w-12 h-12 items-center justify-center rounded-full transition-all duration-300 hover:scale-110 opacity-0 group-hover:opacity-100 backdrop-blur-sm"
            style={{ 
              backgroundColor: primaryColor,
              border: `2px solid ${accentColor}`
            }}
            aria-label="Scroll right"
          >
            <motion.svg 
              className="w-5 h-5 text-white"
              animate={{ x: [0, 3, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </motion.svg>
          </button>

          {/* Courses Container */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden"
            >
              <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide pb-8 -mx-4 px-4 snap-x snap-mandatory"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {allCourses[activeTab].map((course) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex-shrink-0 w-72 sm:w-80 snap-start group/card"
                  >
                    {/* Course Card with Glass Effect */}
                    <div className="relative p-0.5 rounded-2xl group-hover/card:opacity-100 transition-opacity duration-500"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.1), transparent)'
                      }}
                    >
                      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-b from-gray-900/80 to-black/80 backdrop-blur-sm border border-white/10 transition-all duration-500 group-hover/card:border-white/20">
                        
                        {/* Course Image */}
                        <div className="relative h-48 overflow-hidden">
                          <motion.img
                            src={course.image}
                            alt={course.title}
                            className="w-full h-full object-cover"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          
                          {/* Tag */}
                          <div className="absolute top-4 left-4">
                            <span
                              className="px-3 py-1.5 rounded-full text-xs font-bold text-white backdrop-blur-sm border"
                              style={{ 
                                backgroundColor: getTagColor(course.tag),
                                borderColor: 'rgba(255,255,255,0.2)'
                              }}
                            >
                              {course.tag}
                            </span>
                          </div>
                          
                          {/* Rating */}
                          <div className="absolute top-4 right-4">
                            <div className="flex items-center gap-1 bg-black/70 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                              <svg className="w-4 h-4" style={{ color: accentColor }} fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              <span className="text-white text-sm font-bold">{course.rating}</span>
                            </div>
                          </div>
                        </div>

                        {/* Course Info */}
                        <div className="p-6 space-y-4">
                          <div>
                            <h4 className="text-xl font-bold text-white mb-2 line-clamp-2 leading-tight">
                              {course.title}
                            </h4>
                            <p className="text-sm text-gray-400">{course.instructor}</p>
                          </div>
                          
                          {/* Stats */}
                          <div className="grid grid-cols-2 gap-4">
                            <div className="flex items-center gap-2">
                              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}40` }}>
                                <svg className="w-5 h-5" style={{ color: accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                              </div>
                              <div>
                                <p className="text-sm text-gray-400">Duration</p>
                                <p className="text-white font-medium">{course.duration}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${primaryColor}40` }}>
                                <svg className="w-5 h-5" style={{ color: accentColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                              </div>
                              <div>
                                <p className="text-sm text-gray-400">Students</p>
                                <p className="text-white font-medium">{course.students}</p>
                              </div>
                            </div>
                          </div>
                          
                          {/* Price & Level */}
                          <div className="flex items-center justify-between pt-4 border-t border-white/10">
                            <div>
                              <p className="text-sm text-gray-400">Price</p>
                              <p className="text-2xl font-bold" style={{ color: accentColor }}>
                                {course.price}
                              </p>
                            </div>
                            <div className="px-3 py-1.5 rounded-full text-sm" style={{ 
                              backgroundColor: `${primaryColor}40`,
                              color: 'white'
                            }}>
                              {course.level}
                            </div>
                          </div>
                          
                          {/* CTA Button */}
                          <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-3.5 rounded-xl text-base font-semibold text-white transition-all duration-300 relative overflow-hidden group/btn"
                            style={{ 
                              background: `linear-gradient(135deg, ${primaryColor} 0%, ${accentColor} 100%)`
                            }}
                          >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                              Enroll Now
                              <motion.span
                                animate={{ x: [0, 4, 0] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                              >
                                →
                              </motion.span>
                            </span>
                            <div className="absolute inset-0 bg-white/20 translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500" />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-10"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3.5 rounded-full text-white font-medium transition-all duration-300 relative overflow-hidden group/viewAll"
            style={{ 
              border: `2px solid ${accentColor}`,
              backgroundColor: 'transparent'
            }}
          >
            <span className="relative z-10">View All Courses</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover/viewAll:translate-x-[100%] transition-transform duration-1000" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Courses;