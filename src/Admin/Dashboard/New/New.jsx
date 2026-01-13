import React, { useState, useEffect, useRef } from 'react';
import { Home, BookOpen, Users, BarChart3, MessageSquare, DollarSign, Lock, Award, TrendingUp, PlayCircle, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

// Chart.js imports
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Doughnut, Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const LMS = () => {
  const [currentRoute, setCurrentRoute] = useState('dashboard');

  // Doughnut Chart Data
  const doughnutData = {
    labels: ['Offline Student', 'Online Student', 'Online Teachers', 'Offline Teachers'],
    datasets: [{
      data: [35, 30, 20, 15],
      backgroundColor: ['#1e293b', '#60a5fa', '#ef4444', '#84cc16'],
      borderWidth: 0,
    }]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        display: false
      }
    }
  };

  // Line Chart Data
  const lineData = {
    labels: ['', '', '', '', '', '', ''],
    datasets: [{
      data: [30, 45, 38, 52, 48, 60, 55],
      borderColor: '#84cc16',
      backgroundColor: 'transparent',
      tension: 0.4,
      pointRadius: 6,
      pointBackgroundColor: '#84cc16',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
    }]
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false }
    },
    scales: {
      x: { display: false },
      y: { display: false }
    }
  };

  // Progress Line Chart
  const progressData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      data: [20, 25, 30, 28, 40, 45],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true,
      pointRadius: 0,
    }]
  };

  const progressOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#94a3b8', font: { size: 10 } }
      },
      y: {
        grid: { color: '#e2e8f0' },
        ticks: { color: '#94a3b8', font: { size: 10 }, callback: (val) => val + '%' }
      }
    }
  };

  // Revenue Bar Chart
  const revenueData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    datasets: [{
      data: [35, 42, 38, 45, 40, 43],
      backgroundColor: '#84cc16',
      borderRadius: 4,
    }]
  };

  const revenueOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { display: false }
      },
      y: { display: false }
    }
  };

  const bestInstructors = [
    { name: 'Neelam', courses: '5 Design Courses', avatar: '👨‍💼' },
    { name: 'Donal Trump', courses: '5 Design Courses', avatar: '👩‍💼' },
    { name: 'Sita', courses: '5 Design Courses', avatar: '👩' },
    { name: 'Yogi ', courses: '5 Design Courses', avatar: '👨' }
  ];

  const popularCourses = [
    { name: 'UI/UX Designer', students: '50 students', icon: 'U' },
    { name: 'Introduction to Programming', students: '150 students', icon: 'U' },
    { name: 'Advanced Data Analysis', students: '120 students', icon: 'U' }
  ];

  return (
    <div className="sec-dashboard">
      {/* Main Content */}
      <div className="sec-content">
        {/* Header */}
        <motion.div 
          className="sec-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="sec-title">Dashboard</h1>
          <div className="sec-user-info">
            <div className="sec-avatar">A</div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="sec-stats-grid">
          {/* Total Users */}
          <motion.div 
            className="sec-card sec-card-users"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="sec-card-title">Total Users</h3>
            <div className="sec-chart-container">
              <Doughnut data={doughnutData} options={doughnutOptions} />
            </div>
            <div className="sec-legend">
              <div className="sec-legend-row">
                <div className="sec-legend-item">
                  <span className="sec-dot sec-dot-dark"></span>
                  <span className="sec-label">Offline Student</span>
                </div>
                <div className="sec-legend-item">
                  <span className="sec-dot sec-dot-red"></span>
                  <span className="sec-label">Online Teachers</span>
                </div>
              </div>
              <div className="sec-legend-row">
                <div className="sec-legend-item">
                  <span className="sec-dot sec-dot-green"></span>
                  <span className="sec-label">Online Student</span>
                </div>
                <div className="sec-legend-item">
                  <span className="sec-dot sec-dot-blue"></span>
                  <span className="sec-label">Offline Teachers</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Live Class & Video */}
          <div className="sec-card-group">
            <motion.div 
              className="sec-card sec-card-live"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="sec-card-content">
                <h3 className="sec-card-title-sm">Live class status</h3>
                <button className="sec-icon-btn sec-icon-btn-blue">
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </motion.div>

            <motion.div 
              className="sec-card sec-card-video"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 }}
            >
              <div className="sec-card-content">
                <div>
                  <h2 className="sec-stat-number">100+</h2>
                  <p className="sec-stat-label">Video Lectures</p>
                </div>
                <button className="sec-icon-btn sec-icon-btn-green">
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Best Instructors */}
          <motion.div 
            className="sec-card sec-card-instructors"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="sec-card-header">
              <h3 className="sec-card-title">Best Instructors</h3>
              <button className="sec-link-btn">See All</button>
            </div>
            <div className="sec-instructors-list">
              {bestInstructors.map((instructor, idx) => (
                <motion.div 
                  key={idx} 
                  className="sec-instructor-item"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="sec-instructor-info">
                    <div className="sec-instructor-avatar">{instructor.avatar}</div>
                    <div>
                      <p className="sec-instructor-name">{instructor.name}</p>
                      <p className="sec-instructor-courses">{instructor.courses}</p>
                    </div>
                  </div>
                  <button className="sec-courses-btn">Courses</button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sale Trend */}
        <motion.div 
          className="sec-card sec-card-sale"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <h3 className="sec-section-label">Sale</h3>
          <p className="sec-trend-text">12% higher than the last month</p>
          <div className="sec-sale-chart">
            <Line data={lineData} options={lineOptions} />
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="sec-bottom-grid">
          {/* Current Activity */}
          <motion.div 
            className="sec-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="sec-card-title">Current Activity</h3>
            <div className="sec-activity-content">
              <div>
                <h4 className="sec-activity-title">Monthly Progress</h4>
                <p className="sec-activity-subtitle">This is the latest improvement</p>
              </div>
              <div className="sec-progress-chart">
                <Line data={progressData} options={progressOptions} />
              </div>
            </div>
          </motion.div>

          {/* Revenue Trend */}
          <motion.div 
            className="sec-card sec-card-revenue"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
          >
            <h3 className="sec-card-title">Revenue Trend</h3>
            <div className="sec-revenue-amount">₹8888</div>
            <p className="sec-revenue-change">Last 30 Days <span className="sec-positive">+15%</span></p>
            <div className="sec-revenue-chart">
              <Bar data={revenueData} options={revenueOptions} />
            </div>
          </motion.div>

          {/* Popular Courses */}
          <motion.div 
            className="sec-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="sec-card-header">
              <h3 className="sec-card-title">Popular Courses</h3>
              <button className="sec-link-btn">All Courses</button>
            </div>
            <div className="sec-courses-list">
              {popularCourses.map((course, idx) => (
                <motion.div 
                  key={idx} 
                  className="sec-course-item"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="sec-course-info">
                    <div className="sec-course-icon">{course.icon}</div>
                    <div>
                      <p className="sec-course-name">{course.name}</p>
                      <p className="sec-course-students">{course.students}</p>
                    </div>
                  </div>
                  <button className="sec-view-btn">View courses</button>
                  <button className="sec-menu-btn">⋮</button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .sec-dashboard {
          min-height: 100vh;
          background: #f8fafc;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .sec-content {
          padding: 1.5rem;
          max-width: 1600px;
          margin: 0 auto;
        }

        .sec-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .sec-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1e293b;
        }

        .sec-user-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .sec-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 600;
        }

        .sec-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .sec-card {
          background: white;
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 1px 3px rgba(0,0,0,0.1);
        }

        .sec-card-users {
          grid-column: span 1;
        }

        .sec-card-instructors {
          grid-column: span 1;
        }

        .sec-card-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #64748b;
          margin-bottom: 1.5rem;
        }

        .sec-chart-container {
          height: 200px;
          margin-bottom: 1.5rem;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .sec-legend {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .sec-legend-row {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .sec-legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .sec-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .sec-dot-dark { background: #1e293b; }
        .sec-dot-green { background: #84cc16; }
        .sec-dot-red { background: #ef4444; }
        .sec-dot-blue { background: #60a5fa; }

        .sec-label {
          font-size: 0.875rem;
          color: #64748b;
        }

        .sec-card-group {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .sec-card-live {
          background: linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%);
          min-height: 120px;
        }

        .sec-card-video {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          min-height: 120px;
        }

        .sec-card-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
        }

        .sec-card-title-sm {
          font-size: 1.125rem;
          font-weight: 600;
          color: #1e293b;
        }

        .sec-stat-number {
          font-size: 2rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.25rem;
        }

        .sec-stat-label {
          font-size: 0.875rem;
          color: #64748b;
        }

        .sec-icon-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.2s;
        }

        .sec-icon-btn:hover {
          transform: scale(1.1);
        }

        .sec-icon-btn-blue {
          background: #3b82f6;
          color: white;
        }

        .sec-icon-btn-green {
          background: #84cc16;
          color: white;
        }

        .sec-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .sec-link-btn {
          background: none;
          border: none;
          color: #3b82f6;
          font-size: 0.875rem;
          cursor: pointer;
          font-weight: 500;
        }

        .sec-instructors-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .sec-instructor-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          border-radius: 8px;
          transition: background 0.2s;
        }

        .sec-instructor-item:hover {
          background: #f8fafc;
        }

        .sec-instructor-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .sec-instructor-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.25rem;
        }

        .sec-instructor-name {
          font-weight: 600;
          color: #1e293b;
          font-size: 0.875rem;
        }

        .sec-instructor-courses {
          font-size: 0.75rem;
          color: #94a3b8;
        }

        .sec-courses-btn {
          background: #e0f2fe;
          color: #3b82f6;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
        }

        .sec-card-sale {
          background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
          padding: 2rem;
        }

        .sec-section-label {
          font-size: 0.875rem;
          color: #64748b;
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .sec-trend-text {
          font-size: 1.25rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 1.5rem;
        }

        .sec-sale-chart {
          height: 150px;
        }

        .sec-bottom-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.5rem;
          margin-top: 1.5rem;
        }

        .sec-activity-content {
          margin-top: 1rem;
        }

        .sec-activity-title {
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 0.25rem;
        }

        .sec-activity-subtitle {
          font-size: 0.875rem;
          color: #94a3b8;
          margin-bottom: 1.5rem;
        }

        .sec-progress-chart {
          height: 200px;
        }

        .sec-card-revenue {
          background: linear-gradient(135deg, #ecfccb 0%, #d9f99d 100%);
        }

        .sec-revenue-amount {
          font-size: 2.5rem;
          font-weight: 700;
          color: #365314;
          margin: 1rem 0 0.5rem;
        }

        .sec-revenue-change {
          font-size: 0.875rem;
          color: #64748b;
          margin-bottom: 1.5rem;
        }

        .sec-positive {
          color: #16a34a;
          font-weight: 600;
        }

        .sec-revenue-chart {
          height: 100px;
        }

        .sec-courses-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .sec-course-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.75rem;
          border-radius: 8px;
          transition: background 0.2s;
          gap: 0.75rem;
        }

        .sec-course-item:hover {
          background: #f8fafc;
        }

        .sec-course-info {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex: 1;
        }

        .sec-course-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: #dbeafe;
          color: #3b82f6;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
        }

        .sec-course-name {
          font-weight: 600;
          color: #1e293b;
          font-size: 0.875rem;
        }

        .sec-course-students {
          font-size: 0.75rem;
          color: #94a3b8;
        }

        .sec-view-btn {
          background: #dbeafe;
          color: #3b82f6;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }

        .sec-menu-btn {
          background: none;
          border: none;
          color: #94a3b8;
          font-size: 1.5rem;
          cursor: pointer;
          padding: 0.25rem;
        }

        @media (max-width: 1280px) {
          .sec-stats-grid {
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          }
        }

        @media (max-width: 768px) {
          .sec-content {
            padding: 1rem;
          }

          .sec-title {
            font-size: 1.5rem;
          }

          .sec-stats-grid {
            grid-template-columns: 1fr;
          }

          .sec-bottom-grid {
            grid-template-columns: 1fr;
          }

          .sec-card {
            padding: 1rem;
            width:99%;
          }

          .sec-revenue-amount {
            font-size: 2rem;
          }

          .sec-course-item {
            flex-wrap: wrap;
          }

          .sec-view-btn {
            order: 3;
            flex: 1;
          }

          .sec-menu-btn {
            order: 2;
          }
        }

        @media (max-width: 480px) {
          .sec-instructor-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }

          .sec-courses-btn {
            width: 100%;
          }

          .sec-legend-row {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default LMS;