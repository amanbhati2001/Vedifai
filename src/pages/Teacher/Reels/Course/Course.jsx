import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const AllCourses = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    class: 'All',
    subject: 'All',
    level: 'All',
    price: 'All',
    duration: 'All'
  });
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [showFilters, setShowFilters] = useState(false);
  const [displayCount, setDisplayCount] = useState(12);

  // Filter Options
  const filters = {
    class: ['All', 'Class 6-9', 'Class 9-10', 'Class 10-12', 'Class 11-12', 'JEE', 'NEET'],
    subject: ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Computer Science'],
    level: ['All', 'Beginner', 'Intermediate', 'Advanced'],
    price: ['All', 'Free', 'Under ₹5000', '₹5000-₹10000', '₹10000-₹15000', 'Above ₹15000'],
    duration: ['All', 'Under 3 months', '3-6 months', '6-12 months', 'Above 12 months']
  };

  // Mock Courses Data
  const allCourses = [
    {
      id: 1,
      title: 'Complete JEE Mathematics',
      subtitle: 'Master calculus, algebra & geometry',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80',
      instructor: 'Dr. Rajesh Kumar',
      instructorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
      class: 'JEE',
      subject: 'Mathematics',
      level: 'Advanced',
      price: 14999,
      originalPrice: 19999,
      duration: '8 months',
      students: 892,
      rating: 4.9,
      reviews: 234,
      badge: 'Bestseller',
      lastUpdated: '2025'
    },
    {
      id: 2,
      title: 'Physics for NEET',
      subtitle: 'Complete physics preparation',
      image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=600&q=80',
      instructor: 'Prof. Anita Sharma',
      instructorImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80',
      class: 'NEET',
      subject: 'Physics',
      level: 'Advanced',
      price: 12999,
      originalPrice: 16999,
      duration: '6 months',
      students: 654,
      rating: 4.8,
      reviews: 187,
      badge: 'Hot',
      lastUpdated: '2025'
    },
    {
      id: 3,
      title: 'Organic Chemistry Mastery',
      subtitle: 'From basics to advanced reactions',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&q=80',
      instructor: 'Mr. Vikram Singh',
      instructorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      class: 'Class 11-12',
      subject: 'Chemistry',
      level: 'Intermediate',
      price: 11999,
      originalPrice: 14999,
      duration: '5 months',
      students: 723,
      rating: 4.9,
      reviews: 198,
      badge: 'New',
      lastUpdated: '2025'
    },
    {
      id: 4,
      title: 'English Literature & Grammar',
      subtitle: 'Master language skills',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80',
      instructor: 'Ms. Priya Patel',
      instructorImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      class: 'Class 9-10',
      subject: 'English',
      level: 'All Levels',
      price: 8999,
      originalPrice: 11999,
      duration: '4 months',
      students: 567,
      rating: 4.7,
      reviews: 145,
      badge: 'Popular',
      lastUpdated: '2025'
    },
    {
      id: 5,
      title: 'Python Programming Bootcamp',
      subtitle: 'Learn to code from scratch',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80',
      instructor: 'Mr. Arjun Mehta',
      instructorImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80',
      class: 'Class 9-12',
      subject: 'Computer Science',
      level: 'Beginner',
      price: 9999,
      originalPrice: 12999,
      duration: '3 months',
      students: 834,
      rating: 4.9,
      reviews: 267,
      badge: 'Bestseller',
      lastUpdated: '2025'
    },
    {
      id: 6,
      title: 'Biology NEET Complete',
      subtitle: 'Comprehensive NEET biology prep',
      image: 'https://images.unsplash.com/photo-1578496480157-697fc14d2e55?w=600&q=80',
      instructor: 'Dr. Suresh Reddy',
      instructorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      class: 'NEET',
      subject: 'Biology',
      level: 'Advanced',
      price: 13999,
      originalPrice: 17999,
      duration: '7 months',
      students: 678,
      rating: 4.8,
      reviews: 189,
      badge: 'Hot',
      lastUpdated: '2025'
    },
    {
      id: 7,
      title: 'Class 10 Mathematics',
      subtitle: 'Score 95+ in boards',
      image: 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=600&q=80',
      instructor: 'Ms. Neha Gupta',
      instructorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
      class: 'Class 9-10',
      subject: 'Mathematics',
      level: 'Intermediate',
      price: 7999,
      originalPrice: 9999,
      duration: '6 months',
      students: 945,
      rating: 4.8,
      reviews: 278,
      badge: 'Popular',
      lastUpdated: '2025'
    },
    {
      id: 8,
      title: 'Advanced Calculus',
      subtitle: 'Deep dive into calculus',
      image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&q=80',
      instructor: 'Dr. Rajesh Kumar',
      instructorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
      class: 'Class 11-12',
      subject: 'Mathematics',
      level: 'Advanced',
      price: 10999,
      originalPrice: 13999,
      duration: '4 months',
      students: 456,
      rating: 4.9,
      reviews: 134,
      badge: 'New',
      lastUpdated: '2025'
    },
    {
      id: 9,
      title: 'Web Development Bootcamp',
      subtitle: 'HTML, CSS, JS & React',
      image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=600&q=80',
      instructor: 'Ms. Riya Shah',
      instructorImage: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&q=80',
      class: 'Class 9-12',
      subject: 'Computer Science',
      level: 'Intermediate',
      price: 11999,
      originalPrice: 14999,
      duration: '5 months',
      students: 723,
      rating: 4.8,
      reviews: 201,
      badge: 'Hot',
      lastUpdated: '2025'
    },
    {
      id: 10,
      title: 'Physics Board Exam Prep',
      subtitle: 'Class 12 physics mastery',
      image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&q=80',
      instructor: 'Dr. Kavita Iyer',
      instructorImage: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80',
      class: 'Class 11-12',
      subject: 'Physics',
      level: 'Advanced',
      price: 9999,
      originalPrice: 12999,
      duration: '6 months',
      students: 589,
      rating: 4.8,
      reviews: 167,
      badge: 'Popular',
      lastUpdated: '2025'
    },
    {
      id: 11,
      title: 'Data Science with Python',
      subtitle: 'Learn ML & AI basics',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80',
      instructor: 'Dr. Amit Verma',
      instructorImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      class: 'Class 11-12',
      subject: 'Computer Science',
      level: 'Advanced',
      price: 13999,
      originalPrice: 17999,
      duration: '6 months',
      students: 412,
      rating: 4.9,
      reviews: 156,
      badge: 'New',
      lastUpdated: '2025'
    },
    {
      id: 12,
      title: 'Chemistry Board Prep',
      subtitle: 'Complete class 12 chemistry',
      image: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=600&q=80',
      instructor: 'Mr. Vikram Singh',
      instructorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      class: 'Class 11-12',
      subject: 'Chemistry',
      level: 'Advanced',
      price: 9999,
      originalPrice: 12999,
      duration: '6 months',
      students: 634,
      rating: 4.8,
      reviews: 178,
      badge: 'Popular',
      lastUpdated: '2025'
    }
  ];

  // Filter courses
  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedFilters.class === 'All' || course.class === selectedFilters.class;
    const matchesSubject = selectedFilters.subject === 'All' || course.subject === selectedFilters.subject;
    const matchesLevel = selectedFilters.level === 'All' || course.level === selectedFilters.level;
    
    return matchesSearch && matchesClass && matchesSubject && matchesLevel;
  });

  // Sort courses
  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.students - a.students;
      case 'rating':
        return b.rating - a.rating;
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const displayedCourses = sortedCourses.slice(0, displayCount);

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setSelectedFilters({
      class: 'All',
      subject: 'All',
      level: 'All',
      price: 'All',
      duration: 'All'
    });
    setSearchQuery('');
  };

  const loadMore = () => {
    setDisplayCount(prev => prev + 12);
  };

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'Bestseller':
        return '#8CC63F';
      case 'Hot':
        return '#FF6B6B';
      case 'New':
        return '#4ECDC4';
      case 'Popular':
        return '#FFD93D';
      default:
        return '#8CC63F';
    }
  };

  // CourseCard Component
  const CourseCard = ({ course, index, viewMode, getBadgeColor }) => (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`group cursor-pointer overflow-hidden rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-500 ${
        viewMode === 'grid' 
          ? 'bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm' 
          : 'flex flex-col sm:flex-row gap-6 p-6'
      }`}
      whileHover={{ y: -4 }}
    >
      {viewMode === 'grid' ? (
        <>
          {/* Badge */}
          <div className="relative">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-48 object-cover"
            />
            <span
              className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: getBadgeColor(course.badge) }}
            >
              {course.badge}
            </span>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-green-400 transition-colors duration-300">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                  {course.subtitle}
                </p>
              </div>
              <span className="text-xs font-semibold text-white/60 bg-white/10 rounded-full px-3 py-1 ml-2 whitespace-nowrap">
                {course.class}
              </span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              <img
                src={course.instructorImage}
                alt={course.instructor}
                className="w-10 h-10 rounded-full border-2 border-white/20"
              />
              <div>
                <p className="text-sm font-medium text-white/80">{course.instructor}</p>
                <p className="text-xs text-gray-400">Instructor</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm mb-4">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1 text-yellow-400">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  {course.rating}
                </span>
                <span className="text-gray-400">({course.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-gray-400">{course.duration}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">₹{course.price.toLocaleString()}</span>
                <span className="text-sm text-gray-400 line-through">₹{course.originalPrice.toLocaleString()}</span>
              </div>
              <button
                className="px-5 py-2.5 rounded-xl font-semibold text-white hover:scale-105 transition-all duration-300"
                style={{ backgroundColor: '#4A6A27' }}
              >
                Enroll Now
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          {/* List View */}
          <div className="flex-shrink-0 sm:w-64">
            <div className="relative">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 sm:h-full rounded-2xl object-cover"
              />
              <span
                className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: getBadgeColor(course.badge) }}
              >
                {course.badge}
              </span>
            </div>
          </div>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors duration-300">
                  {course.title}
                </h3>
                <p className="text-gray-400 mb-4">{course.subtitle}</p>
                
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="text-sm font-semibold text-white/80 bg-white/10 rounded-full px-4 py-1.5">
                    {course.class}
                  </span>
                  <span className="text-sm font-semibold text-white/80 bg-white/10 rounded-full px-4 py-1.5">
                    {course.subject}
                  </span>
                  <span className="text-sm font-semibold text-white/80 bg-white/10 rounded-full px-4 py-1.5">
                    {course.level}
                  </span>
                </div>
              </div>
              
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-white">₹{course.price.toLocaleString()}</span>
                <span className="text-sm text-gray-400 line-through">₹{course.originalPrice.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center gap-3">
                <img
                  src={course.instructorImage}
                  alt={course.instructor}
                  className="w-12 h-12 rounded-full border-2 border-white/20"
                />
                <div>
                  <p className="font-medium text-white">{course.instructor}</p>
                  <p className="text-sm text-gray-400">Instructor</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-white font-semibold">{course.rating}</span>
                  <span className="text-gray-400">({course.reviews} reviews)</span>
                </div>

                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="text-gray-400">{course.students.toLocaleString()} students</span>
                </div>

                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-400">{course.duration}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-white/10">
              <div className="text-sm text-gray-400">
                Last updated: {course.lastUpdated}
              </div>
              <div className="flex gap-4">
                <button
                  className="px-6 py-3 rounded-xl font-semibold text-white border border-white/20 hover:bg-white/5 transition-all duration-300"
                >
                  View Details
                </button>
                <button
                  className="px-6 py-3 rounded-xl font-semibold text-white hover:scale-105 transition-all duration-300"
                  style={{ backgroundColor: '#4A6A27' }}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-black pt-20 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 sm:mb-12"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-4">
            Explore All Courses 📚
          </h1>
          <p className="text-lg sm:text-xl text-gray-400">
            Find the perfect course to level up your learning game
          </p>
        </motion.div>

        {/* Search & Actions Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-8 flex flex-col lg:flex-row gap-4"
        >
          {/* Search Bar */}
          <div className="flex-1 relative">
            <svg 
              className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-2xl text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition-all duration-300"
            />
          </div>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden px-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-semibold flex items-center justify-center gap-2 hover:bg-white/10 transition-all duration-300"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
            Filters
          </button>

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-semibold focus:outline-none focus:border-white/30 transition-all duration-300 cursor-pointer appearance-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23ffffff'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 1rem center',
              backgroundSize: '1.25rem',
              paddingRight: '3rem'
            }}
          >
            <option value="popular" className="bg-gray-900">Most Popular</option>
            <option value="rating" className="bg-gray-900">Highest Rated</option>
            <option value="newest" className="bg-gray-900">Newest First</option>
            <option value="price-low" className="bg-gray-900">Price: Low to High</option>
            <option value="price-high" className="bg-gray-900">Price: High to Low</option>
          </select>

          {/* View Toggle */}
          <div className="hidden sm:flex gap-2 bg-white/5 border border-white/10 rounded-2xl p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-3 rounded-xl transition-all duration-300 ${
                viewMode === 'grid' 
                  ? 'bg-white/10 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-3 rounded-xl transition-all duration-300 ${
                viewMode === 'list' 
                  ? 'bg-white/10 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </motion.div>

        {/* Active Filters Display */}
        {(selectedFilters.class !== 'All' || selectedFilters.subject !== 'All' || selectedFilters.level !== 'All' || searchQuery) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="text-sm text-gray-400">Active filters:</span>
            {Object.entries(selectedFilters).map(([key, value]) => 
              value !== 'All' && (
                <span
                  key={key}
                  className="px-4 py-2 rounded-full text-sm font-medium border flex items-center gap-2"
                  style={{ 
                    backgroundColor: 'rgba(140, 198, 63, 0.1)',
                    borderColor: '#8CC63F',
                    color: '#8CC63F'
                  }}
                >
                  {value}
                  <button onClick={() => handleFilterChange(key, 'All')}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              )
            )}
            {searchQuery && (
              <span
                className="px-4 py-2 rounded-full text-sm font-medium border flex items-center gap-2"
                style={{ 
                  backgroundColor: 'rgba(140, 198, 63, 0.1)',
                  borderColor: '#8CC63F',
                  color: '#8CC63F'
                }}
              >
                Search: "{searchQuery}"
                <button onClick={() => setSearchQuery('')}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </span>
            )}
            <button
              onClick={clearFilters}
              className="text-sm text-gray-400 hover:text-white underline"
            >
              Clear all
            </button>
          </motion.div>
        )}

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filters Sidebar */}
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`lg:w-72 flex-shrink-0 ${showFilters ? 'block' : 'hidden lg:block'}`}
          >
            <div className="lg:sticky lg:top-24 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 rounded-3xl p-6 space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Filters</h3>
                {(selectedFilters.class !== 'All' || selectedFilters.subject !== 'All' || selectedFilters.level !== 'All') && (
                  <button
                    onClick={clearFilters}
                    className="text-sm font-semibold hover:opacity-80 transition-opacity"
                    style={{ color: '#8CC63F' }}
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Class Filter */}
              <div>
                <label className="block text-sm font-semibold text-white/80 mb-3">Class</label>
                <div className="space-y-2">
                  {filters.class.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleFilterChange('class', option)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                        selectedFilters.class === option
                          ? 'text-white'
                          : 'text-gray-400 hover:bg-white/5'
                      }`}
                      style={{
                        backgroundColor: selectedFilters.class === option ? '#4A6A27' : 'transparent'
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject Filter */}
              <div>
                <label className="block text-sm font-semibold text-white/80 mb-3">Subject</label>
                <div className="space-y-2">
                  {filters.subject.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleFilterChange('subject', option)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                        selectedFilters.subject === option
                          ? 'text-white'
                          : 'text-gray-400 hover:bg-white/5'
                      }`}
                      style={{
                        backgroundColor: selectedFilters.subject === option ? '#4A6A27' : 'transparent'
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div>
                <label className="block text-sm font-semibold text-white/80 mb-3">Level</label>
                <div className="space-y-2">
                  {filters.level.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleFilterChange('level', option)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                        selectedFilters.level === option
                          ? 'text-white'
                          : 'text-gray-400 hover:bg-white/5'
                      }`}
                      style={{
                        backgroundColor: selectedFilters.level === option ? '#4A6A27' : 'transparent'
                      }}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Courses Content */}
          <div className="flex-1">
            {/* Results Count */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 flex items-center justify-between"
            >
              <p className="text-white/60">
                Showing <span className="font-bold text-white">{displayedCourses.length}</span> of <span className="font-bold text-white">{sortedCourses.length}</span> courses
              </p>
            </motion.div>

            {/* Courses */}
            {displayedCourses.length > 0 ? (
              <>
                <motion.div
                  className={`grid gap-6 ${
                    viewMode === 'grid' 
                      ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' 
                      : 'grid-cols-1'
                  }`}
                >
                  <AnimatePresence mode="popLayout">
                    {displayedCourses.map((course, index) => (
                      <CourseCard
                        key={course.id}
                        course={course}
                        index={index}
                        viewMode={viewMode}
                        getBadgeColor={getBadgeColor}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* Load More Button */}
                {displayCount < sortedCourses.length && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-12 text-center"
                  >
                    <button
                      onClick={loadMore}
                      className="px-8 py-4 rounded-full font-bold text-white hover:scale-105 transition-all duration-300"
                      style={{ backgroundColor: '#4A6A27' }}
                    >
                      Load More Courses
                    </button>
                  </motion.div>
                )}
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <svg
                  className="w-24 h-24 mx-auto text-gray-400 mb-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-2xl font-bold text-white mb-2">No courses found</h3>
                <p className="text-gray-400 mb-6 max-w-md mx-auto">
                  We couldn't find any courses matching your search. Try adjusting your filters or search terms.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-3 rounded-xl font-semibold text-white hover:scale-105 transition-all duration-300"
                  style={{ backgroundColor: '#4A6A27' }}
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </div>
        </div>

        {/* Mobile Filter Modal */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 lg:hidden"
            >
              <div 
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                onClick={() => setShowFilters(false)}
              />
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25 }}
                className="absolute right-0 top-0 h-full w-full max-w-sm bg-gray-900 border-l border-white/10 overflow-y-auto"
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white">Filters</h3>
                    <button
                      onClick={() => setShowFilters(false)}
                      className="p-2 hover:bg-white/10 rounded-lg"
                    >
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  
                  {/* Mobile Filter Content */}
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-white/80 mb-3">Class</label>
                      <div className="space-y-2">
                        {filters.class.map((option) => (
                          <button
                            key={option}
                            onClick={() => {
                              handleFilterChange('class', option);
                              setShowFilters(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                              selectedFilters.class === option
                                ? 'text-white'
                                : 'text-gray-400 hover:bg-white/5'
                            }`}
                            style={{
                              backgroundColor: selectedFilters.class === option ? '#4A6A27' : 'transparent'
                            }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white/80 mb-3">Subject</label>
                      <div className="space-y-2">
                        {filters.subject.map((option) => (
                          <button
                            key={option}
                            onClick={() => {
                              handleFilterChange('subject', option);
                              setShowFilters(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                              selectedFilters.subject === option
                                ? 'text-white'
                                : 'text-gray-400 hover:bg-white/5'
                            }`}
                            style={{
                              backgroundColor: selectedFilters.subject === option ? '#4A6A27' : 'transparent'
                            }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-white/80 mb-3">Level</label>
                      <div className="space-y-2">
                        {filters.level.map((option) => (
                          <button
                            key={option}
                            onClick={() => {
                              handleFilterChange('level', option);
                              setShowFilters(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                              selectedFilters.level === option
                                ? 'text-white'
                                : 'text-gray-400 hover:bg-white/5'
                            }`}
                            style={{
                              backgroundColor: selectedFilters.level === option ? '#4A6A27' : 'transparent'
                            }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AllCourses;