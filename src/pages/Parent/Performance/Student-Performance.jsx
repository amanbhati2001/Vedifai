import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Award, BookOpen, CheckCircle, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from "react-router-dom";

export default function StudentPerformance() {
    const navigate = useNavigate();
  const [currentMonth, setCurrentMonth] = useState(new Date(2025, 3, 1));
  const [activeTab, setActiveTab] = useState('overview');

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                  'July', 'August', 'September', 'October', 'November', 'December'];
  
  const getDaysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const renderCalendar = () => {
    const daysInMonth = getDaysInMonth(currentMonth);
    const firstDay = getFirstDayOfMonth(currentMonth);
    const days = [];

    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className="stp-calendar-empty"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = day === 10;
      const hasEvent = day === 10 || day === 20;
      days.push(
        <motion.div
          key={day}
          whileHover={{ scale: 1.1 }}
          className={`stp-calendar-day ${isToday ? 'stp-calendar-today' : ''} ${hasEvent ? 'stp-calendar-event' : ''}`}
        >
          <span className="stp-day-number">{day}</span>
        </motion.div>
      );
    }

    return days;
  };

  const progressStats = [
    { label: 'Course\nCompleted', value: '4 of 10', icon: BookOpen },
    { label: 'Assignment\nCompleted', value: '4 of 10', icon: CheckCircle },
    { label: 'Quiz\nAttempted', value: '4 of 10', icon: Target },
    { label: 'Badges\nEarning', value: '4 of 10', icon: Award }
  ];

  const courses = [
    { name: 'Python Basics', percentage: 80, status: 'Ongoing' },
    { name: 'Data Science Intro', percentage: 100, status: 'Completed' },
    { name: 'HTML & CSS', percentage: 45, status: 'Ongoing' }
  ];

  const badges = [
    { name: 'Completed First Quiz', icon: '📝' },
    { name: 'Scored 90% In Python Quiz', icon: '✨' },
    { name: 'Earned Data Science Badge', icon: '🏆' }
  ];

  const learningGoals = [
    { progress: 75, label: 'Weekly Goal' },
    { progress: 60, label: 'Goal 2' },
    { progress: 40, label: 'Goal 3' }
  ];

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

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="stp-container"
    >
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .stp-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 1.5rem;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .stp-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .stp-title {
          font-size: 2rem;
          font-weight: 700;
          color: #2c3e50;
        }

        .stp-view-btn {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
        }

        .stp-view-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(16, 185, 129, 0.4);
        }

        .stp-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .stp-stat-card {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          text-align: center;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .stp-stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
          border-color: #10b981;
        }

        .stp-stat-icon {
          width: 40px;
          height: 40px;
          margin: 0 auto 0.75rem;
          color: #10b981;
        }

        .stp-stat-label {
          font-size: 0.875rem;
          color: #6b7280;
          margin-bottom: 0.5rem;
          font-weight: 500;
          line-height: 1.2;
        }

        .stp-stat-value {
          font-size: 1.75rem;
          font-weight: 700;
          color: #2c3e50;
        }

        .stp-section {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .stp-section-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin-bottom: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .stp-course-table {
          width: 100%;
          border-collapse: collapse;
        }

        .stp-course-header {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 1rem;
          padding: 1rem;
          background: #f9fafb;
          border-radius: 8px;
          font-weight: 600;
          color: #6b7280;
          margin-bottom: 0.5rem;
          font-size: 0.875rem;
        }

        .stp-course-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 1rem;
          padding: 1rem;
          border-bottom: 1px solid #e5e7eb;
          align-items: center;
          transition: all 0.3s ease;
        }

        .stp-course-row:hover {
          background: #f9fafb;
        }

        .stp-course-row:last-child {
          border-bottom: none;
        }

        .stp-course-name {
          font-weight: 600;
          color: #2c3e50;
        }

        .stp-progress-bar {
          width: 100%;
          height: 8px;
          background: #e5e7eb;
          border-radius: 10px;
          overflow: hidden;
        }

        .stp-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #10b981 0%, #059669 100%);
          border-radius: 10px;
          transition: width 0.5s ease;
        }

        .stp-status {
          font-size: 0.875rem;
          font-weight: 500;
          color: #6b7280;
        }

        .stp-calendar-container {
          background: white;
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 2rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .stp-calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .stp-calendar-month {
          font-size: 1.5rem;
          font-weight: 700;
          color: #2c3e50;
        }

        .stp-calendar-nav {
          display: flex;
          gap: 0.5rem;
        }

        .stp-calendar-btn {
          width: 36px;
          height: 36px;
          border: none;
          background: #f0f0f0;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          color: #2c3e50;
        }

        .stp-calendar-btn:hover {
          background: #10b981;
          color: white;
        }

        .stp-calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .stp-calendar-day {
          aspect-ratio: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border: 2px solid #e5e7eb;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          background: white;
          font-weight: 500;
          color: #2c3e50;
          font-size: 0.875rem;
          position: relative;
        }

        .stp-calendar-empty {
          aspect-ratio: 1;
        }

        .stp-calendar-day:hover {
          border-color: #10b981;
          background: #f0fdf4;
        }

        .stp-calendar-today {
          background: #10b981;
          color: white;
          border-color: #10b981;
          font-weight: 700;
        }

        .stp-calendar-event {
          border-color: #10b981;
          background: #f0fdf4;
        }

        .stp-day-number {
          font-size: 1rem;
          font-weight: 600;
        }

        .stp-calendar-info {
          background: #f9fafb;
          padding: 1rem;
          border-radius: 8px;
          font-size: 0.875rem;
          color: #6b7280;
          margin-top: 1rem;
        }

        .stp-calendar-info-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin: 0.25rem 0;
        }

        .stp-calendar-info-dot {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #10b981;
        }

        .stp-goals-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .stp-goal-item {
          background: #f9fafb;
          padding: 1rem;
          border-radius: 8px;
          transition: all 0.3s ease;
        }

        .stp-goal-item:hover {
          background: #f0fdf4;
        }

        .stp-goal-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #2c3e50;
          margin-bottom: 0.5rem;
        }

        .stp-goal-bar {
          width: 100%;
          height: 6px;
          background: #e5e7eb;
          border-radius: 10px;
          overflow: hidden;
        }

        .stp-goal-fill {
          height: 100%;
          border-radius: 10px;
          background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
          transition: width 0.5s ease;
        }

        .stp-badge-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
        }

        .stp-badge-card {
          background: #f9fafb;
          padding: 1.5rem;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 1rem;
          border: 2px solid transparent;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .stp-badge-card:hover {
          background: #f0fdf4;
          border-color: #10b981;
          transform: translateY(-2px);
        }

        .stp-badge-icon {
          font-size: 2rem;
        }

        .stp-badge-name {
          font-weight: 600;
          color: #2c3e50;
          font-size: 0.95rem;
        }

        .stp-carousel {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
        }

        .stp-carousel-btn {
          width: 40px;
          height: 40px;
          border: none;
          background: #2c3e50;
          border-radius: 50%;
          cursor: pointer;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .stp-carousel-btn:hover {
          background: #10b981;
        }

        @media (max-width: 768px) {
          .stp-container {
            padding: 1rem;
          }

          .stp-title {
            font-size: 1.5rem;
          }

          .stp-stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.75rem;
          }

          .stp-stat-card {
            padding: 1rem;
          }

          .stp-stat-label {
            font-size: 0.75rem;
          }

          .stp-stat-value {
            font-size: 1.5rem;
          }

          .stp-section {
            padding: 1rem;
            margin-bottom: 1.5rem;
          }

          .stp-section-title {
            font-size: 1.25rem;
          }

          .stp-course-header,
          .stp-course-row {
            grid-template-columns: 1fr;
            gap: 0.5rem;
            padding: 0.75rem;
          }

          .stp-badge-grid {
            grid-template-columns: 1fr;
          }

          .stp-calendar-day {
            font-size: 0.75rem;
          }

          .stp-view-btn {
            width: 100%;
            padding: 0.6rem 1rem;
            font-size: 0.9rem;
          }
        }

        @media (max-width: 480px) {
          .stp-container {
            padding: 0.75rem;
          }

          .stp-title {
            font-size: 1.25rem;
          }

          .stp-stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.5rem;
          }

          .stp-stat-card {
            padding: 0.75rem;
          }

          .stp-stat-label {
            font-size: 0.7rem;
          }

          .stp-stat-value {
            font-size: 1.25rem;
          }

          .stp-stat-icon {
            width: 30px;
            height: 30px;
          }

          .stp-section {
            padding: 0.75rem;
            margin-bottom: 1rem;
          }

          .stp-section-title {
            font-size: 1.1rem;
          }

          .stp-calendar-day {
            font-size: 0.65rem;
          }
        }
      `}</style>

      <div className="stp-header">
        <h1 className="stp-title">Progress Overview</h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="stp-view-btn"
          onClick={() => alert('Redirecting to Course Page...')}
        >
          View Course
        </motion.button>
      </div>

      <motion.div className="stp-stats-grid" variants={containerVariants}>
        {progressStats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div key={idx} className="stp-stat-card" variants={itemVariants}>
              <Icon className="stp-stat-icon" />
              <div className="stp-stat-label">{stat.label}</div>
              <div className="stp-stat-value">{stat.value}</div>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div className="stp-section" variants={itemVariants}>
        <h2 className="stp-section-title">Course wise progress tracker</h2>
        <div className="stp-course-header">
          <span>Course Name</span>
          <span>% Complete</span>
          <span>Status</span>
        </div>
        {courses.map((course, idx) => (
          <motion.div
            key={idx}
            className="stp-course-row"
            whileHover={{ backgroundColor: '#f9fafb' }}
          >
            <span className="stp-course-name">{course.name}</span>
            <div className="stp-progress-bar">
              <motion.div
                className="stp-progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${course.percentage}%` }}
                transition={{ duration: 1, delay: idx * 0.1 }}
              />
            </div>
            <span className="stp-status">{course.status}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="stp-calendar-container" variants={itemVariants}>
        <div className="stp-calendar-header">
          <h2 className="stp-calendar-month">{months[currentMonth.getMonth()]}</h2>
          <div className="stp-calendar-nav">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="stp-calendar-btn"
              onClick={handlePrevMonth}
            >
              <ChevronLeft size={18} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="stp-calendar-btn"
              onClick={handleNextMonth}
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </div>

        <div style={{ marginBottom: '1rem' }}>
          <div className="stp-calendar-grid">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
              <div key={idx} style={{ textAlign: 'center', fontWeight: 'bold', color: '#6b7280', marginBottom: '0.5rem' }}>
                {day}
              </div>
            ))}
            {renderCalendar()}
          </div>
        </div>

        <div className="stp-calendar-info">
          <div className="stp-calendar-info-item">
            <span className="stp-calendar-info-dot"></span>
            <span>10 Apr 10</span>
            <span style={{ marginLeft: '1rem' }}>Hours: 1.5</span>
          </div>
          <div className="stp-calendar-info-item">
            <span className="stp-calendar-info-dot"></span>
            <span>Assignments: 1</span>
          </div>
        </div>
      </motion.div>

      <motion.div className="stp-section" variants={itemVariants}>
        <div className="stp-section-title">
          <span>Learning Goals</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="stp-view-btn"
             onClick={() => navigate("/view-course")}
          >
            View Details
          </motion.button>
        </div>
        <div className="stp-goals-container">
          {learningGoals.map((goal, idx) => (
            <motion.div
              key={idx}
              className="stp-goal-item"
              whileHover={{ scale: 1.02 }}
            >
              <div className="stp-goal-label">You are {goal.progress}% to your {goal.label}</div>
              <div className="stp-goal-bar">
                <motion.div
                  className="stp-goal-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  transition={{ duration: 1, delay: idx * 0.1 }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div className="stp-section" variants={itemVariants}>
        <h2 className="stp-section-title">Skill Badges</h2>
        <div className="stp-badge-grid">
          {badges.map((badge, idx) => (
            <motion.div
              key={idx}
              className="stp-badge-card"
              whileHover={{ scale: 1.05 }}
              onClick={() => alert(`Badge: ${badge.name}`)}
            >
              <span className="stp-badge-icon">{badge.icon}</span>
              <span className="stp-badge-name">{badge.name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="stp-carousel"
        style={{ marginTop: '2rem', marginBottom: '1rem' }}
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="stp-carousel-btn"
          onClick={() => alert('Previous section')}
        >
          <ChevronLeft size={20} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="stp-carousel-btn"
          onClick={() => alert('Next section')}
        >
          <ChevronRight size={20} />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}