import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, Users, Clock, Star, Play, FileText, CheckCircle, Lock, Calendar, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function CourseViewDashboard() {
  const navigate = useNavigate();
  const [selectedCourse, setSelectedCourse] = useState(0);
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const courses = [
    {
      id: 1,
      name: 'Python Basics',
      instructor: 'Sarah Johnson',
      rating: 4.8,
      students: 2543,
      duration: '8 weeks',
      progress: 80,
      status: 'ongoing',
      description: 'Learn Python fundamentals including variables, loops, functions, and data structures.',
      image: 'bg-blue-500',
      lessons: 24,
      completedLessons: 19,
      modules: [
        { title: 'Introduction to Python', lessons: 3, completed: 3, duration: '2h' },
        { title: 'Variables and Data Types', lessons: 4, completed: 4, duration: '3h' },
        { title: 'Control Flow', lessons: 5, completed: 4, duration: '4h' },
        { title: 'Functions', lessons: 4, completed: 4, duration: '3h' },
        { title: 'Object-Oriented Programming', lessons: 8, completed: 4, duration: '6h' }
      ],
      prerequisites: 'None',
      difficulty: 'Beginner',
      certificateAvailable: true,
      enrollmentDate: '2025-01-15',
      lastAccessed: '2025-10-08',
      assignments: 8,
      completedAssignments: 6,
      quizzes: 6,
      completedQuizzes: 4
    },
    {
      id: 2,
      name: 'Data Science Intro',
      instructor: 'Michael Chen',
      rating: 4.9,
      students: 1876,
      duration: '12 weeks',
      progress: 100,
      status: 'completed',
      description: 'Master the fundamentals of data science, including statistics, data visualization, and machine learning basics.',
      image: 'bg-green-500',
      lessons: 32,
      completedLessons: 32,
      modules: [
        { title: 'Data Fundamentals', lessons: 4, completed: 4, duration: '3h' },
        { title: 'Statistics for Data Science', lessons: 6, completed: 6, duration: '5h' },
        { title: 'Data Visualization', lessons: 5, completed: 5, duration: '4h' },
        { title: 'Machine Learning Basics', lessons: 8, completed: 8, duration: '7h' },
        { title: 'Real-world Projects', lessons: 9, completed: 9, duration: '8h' }
      ],
      prerequisites: 'Python Basics',
      difficulty: 'Intermediate',
      certificateAvailable: true,
      enrollmentDate: '2024-08-20',
      lastAccessed: '2025-10-05',
      assignments: 10,
      completedAssignments: 10,
      quizzes: 8,
      completedQuizzes: 8
    },
    {
      id: 3,
      name: 'HTML & CSS',
      instructor: 'Emma Williams',
      rating: 4.7,
      students: 3421,
      duration: '6 weeks',
      progress: 45,
      status: 'ongoing',
      description: 'Build beautiful websites with HTML and CSS. Learn responsive design and modern web development practices.',
      image: 'bg-orange-500',
      lessons: 28,
      completedLessons: 13,
      modules: [
        { title: 'HTML Basics', lessons: 5, completed: 5, duration: '4h' },
        { title: 'Semantic HTML', lessons: 4, completed: 3, duration: '3h' },
        { title: 'CSS Fundamentals', lessons: 6, completed: 5, duration: '5h' },
        { title: 'Responsive Design', lessons: 7, completed: 0, duration: '6h' },
        { title: 'Advanced CSS', lessons: 6, completed: 0, duration: '5h' }
      ],
      prerequisites: 'None',
      difficulty: 'Beginner',
      certificateAvailable: true,
      enrollmentDate: '2025-03-10',
      lastAccessed: '2025-10-08',
      assignments: 6,
      completedAssignments: 2,
      quizzes: 5,
      completedQuizzes: 2
    },
    {
      id: 4,
      name: 'JavaScript Advanced',
      instructor: 'David Rodriguez',
      rating: 4.6,
      students: 1654,
      duration: '10 weeks',
      progress: 0,
      status: 'not-started',
      description: 'Advanced JavaScript concepts including async/await, closures, prototypes, and modern ES6+ features.',
      image: 'bg-yellow-500',
      lessons: 26,
      completedLessons: 0,
      modules: [
        { title: 'ES6 Fundamentals', lessons: 5, completed: 0, duration: '4h' },
        { title: 'Async Programming', lessons: 6, completed: 0, duration: '5h' },
        { title: 'Closures & Scope', lessons: 4, completed: 0, duration: '3h' },
        { title: 'Object-Oriented JavaScript', lessons: 5, completed: 0, duration: '4h' },
        { title: 'Advanced Patterns', lessons: 6, completed: 0, duration: '5h' }
      ],
      prerequisites: 'Python Basics, HTML & CSS',
      difficulty: 'Advanced',
      certificateAvailable: true,
      enrollmentDate: '2025-05-01',
      lastAccessed: 'Not accessed',
      assignments: 8,
      completedAssignments: 0,
      quizzes: 7,
      completedQuizzes: 0
    },
    {
      id: 5,
      name: 'React Masterclass',
      instructor: 'Lisa Anderson',
      rating: 4.9,
      students: 2109,
      duration: '10 weeks',
      progress: 65,
      status: 'ongoing',
      description: 'Build modern React applications. Master hooks, state management, routing, and best practices.',
      image: 'bg-purple-500',
      lessons: 30,
      completedLessons: 20,
      modules: [
        { title: 'React Fundamentals', lessons: 6, completed: 6, duration: '5h' },
        { title: 'Hooks Deep Dive', lessons: 5, completed: 5, duration: '4h' },
        { title: 'State Management', lessons: 5, completed: 5, duration: '4h' },
        { title: 'React Router', lessons: 4, completed: 4, duration: '3h' },
        { title: 'Real-world Projects', lessons: 10, completed: 0, duration: '8h' }
      ],
      prerequisites: 'JavaScript Advanced',
      difficulty: 'Advanced',
      certificateAvailable: true,
      enrollmentDate: '2025-04-12',
      lastAccessed: '2025-10-07',
      assignments: 9,
      completedAssignments: 6,
      quizzes: 6,
      completedQuizzes: 4
    }
  ];

  const filteredCourses = courses.filter(course => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'ongoing') return course.status === 'ongoing';
    if (activeFilter === 'completed') return course.status === 'completed';
    if (activeFilter === 'not-started') return course.status === 'not-started';
    return true;
  });

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const handleContinueCourse = (course) => {
    navigate('/view-course', { state: { course } });
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="stpv-container"
    >
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .stpv-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 1.5rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .stpv-header {
          margin-bottom: 2rem;
        }

        .stpv-title {
          font-size: 2.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .stpv-subtitle {
          font-size: 1rem;
          color: #6b7280;
        }

        .stpv-filter-bar {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .stpv-filter-btn {
          padding: 0.5rem 1.25rem;
          border: 2px solid #e5e7eb;
          background: white;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
          color: #6b7280;
        }

        .stpv-filter-btn:hover,
        .stpv-filter-btn.active {
          background: #10b981;
          color: white;
          border-color: #10b981;
        }

        .stpv-courses-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        .stpv-course-card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .stpv-course-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
        }

        .stpv-course-header {
          height: 150px;
          background-size: cover;
          background-position: center;
          display: flex;
          align-items: flex-end;
          padding: 1rem;
          position: relative;
          overflow: hidden;
        }

        .stpv-course-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.4), transparent);
          z-index: 0;
        }

        .stpv-course-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: #10b981;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
          z-index: 2;
        }

        .stpv-course-badge.completed {
          background: #3b82f6;
        }

        .stpv-course-badge.locked {
          background: #ef4444;
        }

        .stpv-course-body {
          padding: 1.5rem;
        }

        .stpv-course-name {
          font-size: 1.25rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .stpv-course-instructor {
          font-size: 0.875rem;
          color: #6b7280;
          margin-bottom: 1rem;
        }

        .stpv-course-rating {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
          font-size: 0.875rem;
        }

        .stpv-star {
          color: #fbbf24;
        }

        .stpv-course-meta {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e5e7eb;
        }

        .stpv-meta-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: #6b7280;
        }

        .stpv-meta-icon {
          width: 18px;
          height: 18px;
          color: #10b981;
        }

        .stpv-progress-section {
          margin-bottom: 1rem;
        }

        .stpv-progress-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.5rem;
          display: flex;
          justify-content: space-between;
        }

        .stpv-progress-bar {
          width: 100%;
          height: 8px;
          background: #e5e7eb;
          border-radius: 10px;
          overflow: hidden;
        }

        .stpv-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981 0%, #059669 100%);
          border-radius: 10px;
          transition: width 0.5s ease;
        }

        .stpv-course-actions {
          display: flex;
          gap: 0.75rem;
        }

        .stpv-btn {
          flex: 1;
          padding: 0.75rem;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.875rem;
        }

        .stpv-btn-primary {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
        }

        .stpv-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
        }

        .stpv-btn-secondary {
          background: #f3f4f6;
          color: #2c3e50;
          border: 2px solid #e5e7eb;
        }

        .stpv-btn-secondary:hover {
          background: #e5e7eb;
        }

        .stpv-detail-modal {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }

        .stpv-detail-content {
          background: white;
          border-radius: 12px;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .stpv-close-btn {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          width: 36px;
          height: 36px;
          background: #f3f4f6;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          transition: all 0.3s ease;
          z-index: 10;
        }

        .stpv-close-btn:hover {
          background: #e5e7eb;
        }

        .stpv-detail-header {
          height: 200px;
          background-size: cover;
          background-position: center;
          position: relative;
          margin-bottom: 2rem;
        }

        .stpv-detail-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.5));
        }

        .stpv-detail-body {
          padding: 2rem;
          padding-top: 0;
        }

        .stpv-detail-title {
          font-size: 2rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 1rem;
        }

        .stpv-detail-instructor {
          font-size: 1rem;
          color: #6b7280;
          margin-bottom: 1.5rem;
        }

        .stpv-detail-section {
          margin-bottom: 2rem;
        }

        .stpv-detail-section-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 1rem;
          border-bottom: 2px solid #10b981;
          padding-bottom: 0.5rem;
        }

        .stpv-detail-description {
          color: #6b7280;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .stpv-stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .stpv-stat-box {
          background: #f9fafb;
          padding: 1.25rem;
          border-radius: 8px;
          border-left: 4px solid #10b981;
        }

        .stpv-stat-label {
          font-size: 0.875rem;
          color: #6b7280;
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .stpv-stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
        }

        .stpv-module-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .stpv-module-item {
          background: #f9fafb;
          padding: 1.25rem;
          border-radius: 8px;
          border: 2px solid #e5e7eb;
          transition: all 0.3s ease;
        }

        .stpv-module-item:hover {
          border-color: #10b981;
          background: #f0fdf4;
        }

        .stpv-module-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.75rem;
        }

        .stpv-module-title {
          font-weight: 600;
          color: #2c3e50;
          flex: 1;
        }

        .stpv-module-progress {
          font-size: 0.875rem;
          color: #6b7280;
          background: white;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
        }

        .stpv-module-bar {
          width: 100%;
          height: 6px;
          background: #e5e7eb;
          border-radius: 10px;
          overflow: hidden;
        }

        .stpv-module-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981 0%, #059669 100%);
          border-radius: 10px;
        }

        .stpv-detail-actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid #e5e7eb;
        }

        .stpv-detail-actions .stpv-btn {
          padding: 1rem;
          font-size: 1rem;
        }

        @media (max-width: 768px) {
          .stpv-container {
            padding: 1rem;
          }

          .stpv-title {
            font-size: 1.75rem;
          }

          .stpv-courses-grid {
            grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
            gap: 1rem;
          }

          .stpv-detail-content {
            max-height: 95vh;
          }

          .stpv-detail-body {
            padding: 1.25rem;
          }

          .stpv-detail-title {
            font-size: 1.5rem;
          }

          .stpv-stats-grid {
            grid-template-columns: 1fr;
          }

          .stpv-filter-bar {
            gap: 0.5rem;
          }

          .stpv-filter-btn {
            padding: 0.4rem 1rem;
            font-size: 0.875rem;
          }
        }

        @media (max-width: 480px) {
          .stpv-container {
            padding: 0.75rem;
          }

          .stpv-title {
            font-size: 1.5rem;
          }

          .stpv-courses-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .stpv-course-header {
            height: 120px;
          }

          .stpv-course-body {
            padding: 1rem;
          }

          .stpv-course-name {
            font-size: 1.1rem;
          }

          .stpv-filter-bar {
            gap: 0.25rem;
            overflow-x: auto;
          }

          .stpv-filter-btn {
            padding: 0.4rem 0.75rem;
            font-size: 0.75rem;
            white-space: nowrap;
          }

          .stpv-detail-modal {
            padding: 0.5rem;
          }

          .stpv-detail-body {
            padding: 1rem;
          }

          .stpv-detail-title {
            font-size: 1.25rem;
          }

          .stpv-close-btn {
            width: 32px;
            height: 32px;
            top: 1rem;
            right: 1rem;
          }

          .stpv-detail-actions {
            flex-direction: column;
          }

          .stpv-detail-actions .stpv-btn {
            width: 100%;
          }
        }
      `}</style>

      <div className="stpv-header">
        <h1 className="stpv-title">My Courses</h1>
        <p className="stpv-subtitle">View all your enrolled courses and track your progress</p>
      </div>

      <div className="stpv-filter-bar">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`stpv-filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
          onClick={() => setActiveFilter('all')}
        >
          All Courses
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`stpv-filter-btn ${activeFilter === 'ongoing' ? 'active' : ''}`}
          onClick={() => setActiveFilter('ongoing')}
        >
          Ongoing
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`stpv-filter-btn ${activeFilter === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveFilter('completed')}
        >
          Completed
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`stpv-filter-btn ${activeFilter === 'not-started' ? 'active' : ''}`}
          onClick={() => setActiveFilter('not-started')}
        >
          Not Started
        </motion.button>
      </div>

      <motion.div
        className="stpv-courses-grid"
        variants={containerVariants}
      >
        {filteredCourses.map((course, idx) => (
          <motion.div
            key={course.id}
            className="stpv-course-card"
            variants={itemVariants}
            onClick={() => setExpandedCourse(course)}
            whileHover={{ scale: 1.02 }}
          >
            <div className={`stpv-course-header ${course.image}`}>
              <motion.div
                className={`stpv-course-badge ${
                  course.status === 'completed' ? 'completed' : 
                  course.status === 'not-started' ? 'locked' : ''
                }`}
                whileHover={{ scale: 1.1 }}
              >
                {course.status === 'completed' ? 'Completed' : 
                 course.status === 'not-started' ? 'Not Started' : 'Ongoing'}
              </motion.div>
            </div>

            <div className="stpv-course-body">
              <h3 className="stpv-course-name">{course.name}</h3>
              <p className="stpv-course-instructor">by {course.instructor}</p>

              <div className="stpv-course-rating">
                <Star className="stpv-star" size={16} />
                <span>{course.rating} ({course.students.toLocaleString()} students)</span>
              </div>

              <div className="stpv-course-meta">
                <div className="stpv-meta-item">
                  <Clock className="stpv-meta-icon" size={16} />
                  <span>{course.duration}</span>
                </div>
                <div className="stpv-meta-item">
                  <BookOpen className="stpv-meta-icon" size={16} />
                  <span>{course.lessons} lessons</span>
                </div>
              </div>

              <div className="stpv-progress-section">
                <div className="stpv-progress-label">
                  <span>Progress</span>
                  <span>{course.progress}%</span>
                </div>
                <div className="stpv-progress-bar">
                  <motion.div
                    className="stpv-progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${course.progress}%` }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                  />
                </div>
              </div>

              <div className="stpv-course-actions">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="stpv-btn stpv-btn-primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleContinueCourse(course);
                  }}
                >
                  {course.progress === 0 ? 'Start' : 'Continue'}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="stpv-btn stpv-btn-secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    setExpandedCourse(course);
                  }}
                >
                  Details
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {expandedCourse && (
        <motion.div
          className="stpv-detail-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setExpandedCourse(null)}
        >
          <motion.div
            className="stpv-detail-content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="stpv-close-btn"
              onClick={() => setExpandedCourse(null)}
            >
              ✕
            </motion.button>

            <div className={`stpv-detail-header ${expandedCourse.image}`} />

            <div className="stpv-detail-body">
              <h2 className="stpv-detail-title">{expandedCourse.name}</h2>
              <p className="stpv-detail-instructor">Instructor: {expandedCourse.instructor}</p>

              <div className="stpv-detail-section">
                <p className="stpv-detail-description">{expandedCourse.description}</p>

                <div className="stpv-stats-grid">
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Overall Progress</div>
                    <div className="stpv-stat-value">{expandedCourse.progress}%</div>
                  </div>
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Lessons Completed</div>
                    <div className="stpv-stat-value">{expandedCourse.completedLessons}/{expandedCourse.lessons}</div>
                  </div>
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Assignments</div>
                    <div className="stpv-stat-value">{expandedCourse.completedAssignments}/{expandedCourse.assignments}</div>
                  </div>
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Quizzes Completed</div>
                    <div className="stpv-stat-value">{expandedCourse.completedQuizzes}/{expandedCourse.quizzes}</div>
                  </div>
                </div>

                <div className="stpv-progress-section">
                  <div className="stpv-progress-label">
                    <span>Overall Course Progress</span>
                    <span>{expandedCourse.progress}%</span>
                  </div>
                  <div className="stpv-progress-bar">
                    <motion.div
                      className="stpv-progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${expandedCourse.progress}%` }}
                      transition={{ duration: 1.5 }}
                    />
                  </div>
                </div>
              </div>

              <div className="stpv-detail-section">
                <h3 className="stpv-detail-section-title">Course Information</h3>
                <div className="stpv-stats-grid">
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Difficulty Level</div>
                    <div className="stpv-stat-value" style={{ fontSize: '1.1rem' }}>{expandedCourse.difficulty}</div>
                  </div>
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Duration</div>
                    <div className="stpv-stat-value" style={{ fontSize: '1.1rem' }}>{expandedCourse.duration}</div>
                  </div>
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Enrolled Date</div>
                    <div className="stpv-stat-value" style={{ fontSize: '1rem' }}>{expandedCourse.enrollmentDate}</div>
                  </div>
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Last Accessed</div>
                    <div className="stpv-stat-value" style={{ fontSize: '1rem' }}>{expandedCourse.lastAccessed}</div>
                  </div>
                </div>
              </div>

              <div className="stpv-detail-section">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <h3 className="stpv-detail-section-title" style={{ marginBottom: 0 }}>Prerequisites</h3>
                  <span style={{ fontSize: '0.875rem', color: '#6b7280', background: '#f0fdf4', padding: '0.25rem 0.75rem', borderRadius: '20px' }}>
                    {expandedCourse.prerequisites === 'None' ? '✓ No Prerequisites' : expandedCourse.prerequisites}
                  </span>
                </div>
              </div>

              <div className="stpv-detail-section">
                <h3 className="stpv-detail-section-title">Course Modules</h3>
                <div className="stpv-module-list">
                  {expandedCourse.modules.map((module, idx) => (
                    <motion.div
                      key={idx}
                      className="stpv-module-item"
                      whileHover={{ scale: 1.02 }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <div className="stpv-module-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1 }}>
                          {module.completed === module.lessons ? (
                            <CheckCircle size={20} style={{ color: '#10b981' }} />
                          ) : (
                            <BookOpen size={20} style={{ color: '#6b7280' }} />
                          )}
                          <span className="stpv-module-title">{module.title}</span>
                        </div>
                        <div className="stpv-module-progress">
                          {module.completed}/{module.lessons}
                        </div>
                      </div>
                      <div className="stpv-module-bar">
                        <motion.div
                          className="stpv-module-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${(module.completed / module.lessons) * 100}%` }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                        />
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.5rem', display: 'flex', gap: '1rem' }}>
                        <span>⏱️ {module.duration} hours</span>
                        <span>📚 {module.lessons} lessons</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="stpv-detail-section">
                <h3 className="stpv-detail-section-title">Course Details</h3>
                <div className="stpv-stats-grid">
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Rating</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Star size={24} fill="currentColor" />
                      {expandedCourse.rating}
                    </div>
                  </div>
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Enrolled Students</div>
                    <div className="stpv-stat-value">{expandedCourse.students.toLocaleString()}</div>
                  </div>
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Total Lessons</div>
                    <div className="stpv-stat-value">{expandedCourse.lessons}</div>
                  </div>
                  <div className="stpv-stat-box">
                    <div className="stpv-stat-label">Certificate</div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: expandedCourse.certificateAvailable ? '#10b981' : '#ef4444' }}>
                      {expandedCourse.certificateAvailable ? '✓ Available' : 'Not Available'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="stpv-detail-actions">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="stpv-btn stpv-btn-primary"
                  onClick={() => {
                    handleContinueCourse(expandedCourse);
                    setExpandedCourse(null);
                  }}
                >
                  <Play size={18} style={{ marginRight: '0.5rem', display: 'inline' }} />
                  {expandedCourse.progress === 0 ? 'Start Course' : 'Continue Learning'}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="stpv-btn stpv-btn-secondary"
                  onClick={() => setExpandedCourse(null)}
                >
                  Close
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
}