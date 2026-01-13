import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const TeacherProfile = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Mock Teacher Data
  const teacher = {
    id: 1,
    name: 'Dr. Rajesh Kumar',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80',
    coverImage: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920&q=80',
    expertise: 'IIT-JEE Mathematics Expert',
    subjects: ['Mathematics', 'Advanced Calculus', 'Algebra'],
    experience: '15 years',
    rating: 4.9,
    totalStudents: 3200,
    totalReviews: 456,
    successRate: 95,
    location: 'Delhi, India',
    languages: ['English', 'Hindi'],
    availability: 'Mon-Sat, 9 AM - 9 PM',
    
    bio: `Passionate mathematics educator with a mission to make complex concepts simple and accessible. Former IIT Delhi professor turned online educator, I've helped over 3000 students crack competitive exams including JEE Advanced, NEET, and various Olympiads.

My teaching philosophy centers around building strong fundamentals and developing problem-solving intuition. I believe every student can master mathematics with the right guidance and practice methodology.`,

    teachingPhilosophy: 'I focus on concept clarity over rote learning. My goal is to make students fall in love with mathematics by showing its beauty and practical applications.',

    achievements: [
      {
        icon: '🎓',
        title: 'IIT Delhi Alumni',
        description: 'B.Tech & M.Tech in Mathematics'
      },
      {
        icon: '🏆',
        title: '500+ JEE Selections',
        description: 'Students placed in top IITs'
      },
      {
        icon: '📚',
        title: 'Published Author',
        description: '3 bestselling JEE prep books'
      },
      {
        icon: '⭐',
        title: 'Top Rated Educator',
        description: '4.9/5 rating from 450+ reviews'
      }
    ],

    stats: [
      { value: 3200, suffix: '+', label: 'Students Taught', duration: 2 },
      { value: 15, suffix: ' Years', label: 'Experience', duration: 2 },
      { value: 95, suffix: '%', label: 'Success Rate', duration: 2 },
      { value: 500, suffix: '+', label: 'IIT Selections', duration: 2 }
    ],

    certifications: [
      'Advanced Teaching Methodology - IIT Delhi',
      'Online Education Excellence - Coursera',
      'Mathematics Olympiad Trainer - IMO',
      'Vedic Mathematics Expert'
    ],

    courses: [
      {
        id: 1,
        title: 'Complete JEE Mathematics',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80',
        duration: '8 months',
        students: 892,
        rating: 4.9,
        price: 14999,
        level: 'Advanced'
      },
      {
        id: 2,
        title: 'Calculus Mastery',
        image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&q=80',
        duration: '4 months',
        students: 654,
        rating: 4.8,
        price: 9999,
        level: 'Intermediate'
      },
      {
        id: 3,
        title: 'Algebra Fundamentals',
        image: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=600&q=80',
        duration: '3 months',
        students: 723,
        rating: 4.9,
        price: 7999,
        level: 'Beginner'
      },
      {
        id: 4,
        title: 'Trigonometry Deep Dive',
        image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80',
        duration: '3 months',
        students: 567,
        rating: 4.8,
        price: 8999,
        level: 'Intermediate'
      }
    ],

    testimonials: [
      {
        id: 1,
        name: 'Priya Sharma',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
        rating: 5,
        text: 'Dr. Kumar\'s teaching transformed my understanding of mathematics. Got AIR 247 in JEE Advanced!',
        result: 'AIR 247 - JEE Advanced',
        year: '2024'
      },
      {
        id: 2,
        name: 'Rahul Verma',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        rating: 5,
        text: 'Best math teacher ever! Went from 60% to 98% in boards. His tricks are game-changers.',
        result: '98% in Boards',
        year: '2024'
      },
      {
        id: 3,
        name: 'Anjali Reddy',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80',
        rating: 5,
        text: 'Patient, knowledgeable, and always available. Made calculus actually fun!',
        result: 'NEET Qualifier',
        year: '2024'
      }
    ]
  };

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 350;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section with Parallax */}
      <section ref={containerRef} className="relative h-[70vh] sm:h-[80vh] overflow-hidden">
        {/* Background Image with Parallax */}
        <motion.div
          style={{ y }}
          className="absolute inset-0"
        >
          <div
            className="w-full h-[120%] bg-cover bg-center"
            style={{ backgroundImage: `url(${teacher.coverImage})` }}
          />
        </motion.div>

        {/* Gradient Overlays with Brand Colors */}
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, transparent 0%, #4A6A2790 50%, #4A6A27 100%)`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

        {/* Content */}
        <motion.div
          style={{ opacity }}
          className="relative h-full flex items-end"
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pb-12 sm:pb-16">
            <div className="flex flex-col md:flex-row items-end gap-6 md:gap-8">
              {/* Profile Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden ring-4 ring-white/20 shadow-2xl">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Verified Badge */}
                <div 
                  className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: '#8CC63F' }}
                >
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </motion.div>

              {/* Info */}
              <div className="flex-1">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="flex flex-wrap items-center gap-3 mb-3"
                >
                  <span 
                    className="px-4 py-1.5 rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: '#8CC63F' }}
                  >
                    ✓ Verified Expert
                  </span>
                  <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-white/10 backdrop-blur-xl border border-white/20 text-white">
                    {teacher.experience} Experience
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-3 leading-tight"
                >
                  {teacher.name}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-xl sm:text-2xl font-bold mb-4"
                  style={{ color: '#8CC63F' }}
                >
                  {teacher.expertise}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                  className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-white/80"
                >
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-bold">{teacher.rating}</span>
                    <span>({teacher.totalReviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" style={{ color: '#8CC63F' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    <span>{teacher.totalStudents.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5" style={{ color: '#8CC63F' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{teacher.location}</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="flex flex-wrap gap-3 mt-6"
                >
                  <button 
                    className="px-8 py-3 rounded-full text-white font-bold hover:scale-105 transition-all duration-300 shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, #8CC63F, #4A6A27)`,
                      boxShadow: '0 10px 30px rgba(140, 198, 63, 0.3)'
                    }}
                  >
                    Book a Session 🚀
                  </button>
                  <button className="px-8 py-3 rounded-full bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white font-bold hover:bg-white/20 transition-all duration-300">
                    Message
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12 sm:py-16">
        
        {/* Stats Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-16"
        >
          {teacher.stats.map((stat, index) => (
            <StatCounter key={index} stat={stat} index={index} />
          ))}
        </motion.section>

        {/* About Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            About Me 👋
          </h2>
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-6 sm:p-8">
            <p className="text-white/90 text-base sm:text-lg leading-relaxed mb-6 whitespace-pre-line">
              {teacher.bio}
            </p>
            <div 
              className="p-6 rounded-2xl border-l-4"
              style={{ 
                backgroundColor: 'rgba(140, 198, 63, 0.1)',
                borderColor: '#8CC63F'
              }}
            >
              <p className="text-sm font-semibold text-white/60 mb-2">Teaching Philosophy</p>
              <p className="text-white/90 leading-relaxed italic">
                "{teacher.teachingPhilosophy}"
              </p>
            </div>
          </div>
        </motion.section>

        {/* Achievements Grid */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Achievements & Credentials 🏆
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teacher.achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center group"
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl mb-4"
                >
                  {achievement.icon}
                </motion.div>
                <h3 className="text-white font-bold mb-2">{achievement.title}</h3>
                <p className="text-white/60 text-sm">{achievement.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Certifications */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Certifications 📜
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {teacher.certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center gap-3 p-4 bg-gradient-to-r from-white/5 to-transparent border border-white/10 rounded-xl hover:border-white/20 transition-colors duration-300"
              >
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: '#8CC63F' }}
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <span className="text-white/90 font-medium">{cert}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Courses by Teacher */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              My Courses 📚
            </h2>
            <button 
              className="text-sm font-semibold hover:opacity-80 transition-opacity"
              style={{ color: '#8CC63F' }}
            >
              View All →
            </button>
          </div>

          {/* Course Rail */}
          <div className="relative group">
            {/* Navigation Arrows */}
            <button
              onClick={() => scroll('left')}
              className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-black/90 backdrop-blur-sm border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 -translate-x-6"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={() => scroll('right')}
              className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 items-center justify-center rounded-full bg-black/90 backdrop-blur-sm border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 translate-x-6"
            >
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {/* Scrollable Container */}
            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {teacher.courses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex-shrink-0 w-72 snap-start group/card"
                >
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden cursor-pointer"
                  >
                    {/* Course Image */}
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      
                      {/* Level Badge */}
                      <div className="absolute top-3 right-3">
                        <span 
                          className="px-3 py-1 rounded-full text-xs font-bold text-white"
                          style={{ backgroundColor: '#8CC63F' }}
                        >
                          {course.level}
                        </span>
                      </div>

                      {/* Rating */}
                      <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-lg">
                        <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-white text-xs font-semibold">{course.rating}</span>
                      </div>

                      {/* Hover Enroll Button */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                        <button 
                          className="px-6 py-3 rounded-full text-white font-bold hover:scale-110 transition-transform duration-300"
                          style={{ backgroundColor: '#8CC63F' }}
                        >
                          Enroll Now
                        </button>
                      </div>
                    </div>

                    {/* Course Info */}
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-2">
                        {course.title}
                      </h3>
                      <div className="flex items-center justify-between text-sm text-white/60 mb-3">
                        <span>{course.duration}</span>
                        <span>{course.students} students</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold" style={{ color: '#8CC63F' }}>
                          ₹{course.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Student Testimonials */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            What Students Say 💬
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {teacher.testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl p-6"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-white/90 mb-4 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                {/* Result Badge */}
                <div 
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
                  style={{ 
                    backgroundColor: 'rgba(140, 198, 63, 0.1)',
                    border: '1px solid rgba(140, 198, 63, 0.3)'
                  }}
                >
                  <svg className="w-4 h-4" style={{ color: '#8CC63F' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  <span className="text-xs font-semibold" style={{ color: '#8CC63F' }}>
                    {testimonial.result}
                  </span>
                </div>

                {/* Student Info */}
                <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-white/20"
                  />
                  <div>
                    <div className="text-white font-semibold">{testimonial.name}</div>
                    <div className="text-white/60 text-sm">Class of {testimonial.year}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <div 
            className="rounded-3xl p-8 sm:p-12 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, #4A6A27, #8CC63F)`
            }}
          >
            {/* Background Pattern */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }}
            />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
                Ready to Start Learning? 🚀
              </h2>
              <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                Book your first session now and experience personalized learning that actually works
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-10 py-4 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-all duration-300 shadow-xl">
                  Book Free Demo Class
                </button>
                <button className="px-10 py-4 rounded-full bg-white/10 backdrop-blur-xl border-2 border-white/30 text-white font-bold text-lg hover:bg-white/20 transition-all duration-300">
                  View Availability
                </button>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

// Animated Stats Counter Component
const StatCounter = ({ stat, index }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    const duration = stat.duration * 1000;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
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
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center"
    >
      <div 
        className="text-4xl sm:text-5xl font-black mb-2"
        style={{
          background: 'linear-gradient(135deg, #8CC63F, #4A6A27)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}
      >
        {count.toLocaleString()}{stat.suffix}
      </div>
      <p className="text-white/70 text-sm font-medium">{stat.label}</p>
    </motion.div>
  );
};

export default TeacherProfile;