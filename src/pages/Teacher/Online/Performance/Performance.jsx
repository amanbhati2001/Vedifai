import React, { useState } from 'react';
import { Home, BarChart3, List, ChevronLeft, ChevronRight, ChevronDown, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const Performance = () => {
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [selectedSubject, setSelectedSubject] = useState('Math');
  const [selectedDateRange, setSelectedDateRange] = useState('4 Weeks');
  const [showClassDropdown, setShowClassDropdown] = useState(false);
  const [showSubjectDropdown, setShowSubjectDropdown] = useState(false);
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  const [currentStudentPage, setCurrentStudentPage] = useState(0);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const students = [
    { 
      id: 1, 
      name: 'Liam Harper', 
      class: 'Class 10A', 
      rollNo: '101', 
      avatar: '👨',
      overallScore: 85,
      trend: 8,
      attendance: 92,
      assignments: 88,
      performanceData: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        data: [78, 82, 85, 85]
      }
    },
    { 
      id: 2, 
      name: 'Olivia Bennett', 
      class: 'Class 10A', 
      rollNo: '102', 
      avatar: '👩',
      overallScore: 92,
      trend: 12,
      attendance: 96,
      assignments: 94,
      performanceData: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        data: [80, 85, 90, 92]
      }
    },
    { 
      id: 3, 
      name: 'Noah Carter', 
      class: 'Class 10A', 
      rollNo: '103', 
      avatar: '👨',
      overallScore: 76,
      trend: 5,
      attendance: 88,
      assignments: 82,
      performanceData: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        data: [71, 73, 75, 76]
      }
    },
    { 
      id: 4, 
      name: 'Emma Wilson', 
      class: 'Class 10A', 
      rollNo: '104', 
      avatar: '👩',
      overallScore: 88,
      trend: 6,
      attendance: 94,
      assignments: 90,
      performanceData: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        data: [82, 85, 87, 88]
      }
    },
    { 
      id: 5, 
      name: 'William Brown', 
      class: 'Class 10A', 
      rollNo: '105', 
      avatar: '👨',
      overallScore: 79,
      trend: 4,
      attendance: 90,
      assignments: 85,
      performanceData: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        data: [75, 77, 78, 79]
      }
    },
  ];

  const overallPerformanceData = {
    overall: 82,
    trend: 5,
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    data: [75, 85, 78, 82]
  };

  const classes = ['All Classes', 'Class 10A', 'Class 10B', 'Class 11A'];
  const subjects = ['Math', 'Science', 'English', 'History'];
  const dateRanges = ['4 Weeks', '8 Weeks', '12 Weeks'];

  const studentsPerPage = 3;
  const totalPages = Math.ceil(students.length / studentsPerPage);
  const currentStudents = students.slice(
    currentStudentPage * studentsPerPage,
    (currentStudentPage + 1) * studentsPerPage
  );

  const getPerformanceData = () => {
    return selectedStudent ? selectedStudent.performanceData : overallPerformanceData;
  };

  const getCurrentTitle = () => {
    return selectedStudent ? `${selectedStudent.name}'s Performance` : 'Class Performance Overview';
  };

  const getCurrentSubtitle = () => {
    if (selectedStudent) {
      return `${selectedStudent.class} - Roll No. ${selectedStudent.rollNo}`;
    }
    return `${selectedClass} - ${selectedSubject}`;
  };

  const getChartData = () => {
    const performanceData = getPerformanceData();
    
    return {
      labels: performanceData.labels,
      datasets: [
        {
          label: selectedStudent ? `${selectedStudent.name}'s Score` : 'Class Average Score',
          data: performanceData.data,
          borderColor: '#7cb342',
          backgroundColor: 'rgba(124, 179, 66, 0.1)',
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#7cb342',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointRadius: 6,
          pointHoverRadius: 8,
        },
      ],
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: '#689f38',
          font: {
            size: 12,
            weight: '600',
          },
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.9)',
        titleColor: '#2e7d32',
        bodyColor: '#689f38',
        borderColor: '#7cb342',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return `Score: ${context.parsed.y}%`;
          }
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(124, 179, 66, 0.1)',
        },
        ticks: {
          color: '#689f38',
          font: {
            size: 11,
            weight: '600',
          },
          callback: function(value) {
            return value + '%';
          },
        },
      },
      x: {
        grid: {
          color: 'rgba(124, 179, 66, 0.1)',
        },
        ticks: {
          color: '#689f38',
          font: {
            size: 11,
            weight: '600',
          },
        },
      },
    },
  };

  const handleViewInfo = (student) => {
    alert(`Redirecting to detailed profile of ${student.name}\nThis would open a detailed student profile page with complete analytics.`);
    // In real implementation, this would navigate to student details page
  };

  return (
    <div className="sp-container">
      <style jsx>{`
        .sp-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .sp-main-content {
          max-width: 500px;
          margin: 0 auto;
          background: white;
          border-radius: 24px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
          overflow: hidden;
        }

        .sp-header {
          padding: 24px 24px 16px;
          background: linear-gradient(180deg, #ffffff 0%, #f8faf8 100%);
          border-bottom: 1px solid #e8f5e8;
        }

        .sp-title {
          color: #2e7d32;
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .sp-subtitle {
          color: #9ccc65;
          font-size: 14px;
          font-weight: 600;
        }

        .sp-filters {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 16px;
        }

        .sp-filter-btn {
          position: relative;
          padding: 12px 20px;
          background: #7cb342;
          color: white;
          border: none;
          border-radius: 50px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(124, 179, 66, 0.3);
        }

        .sp-filter-btn:hover {
          background: #689f38;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(124, 179, 66, 0.4);
        }

        .sp-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          background: white;
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
          overflow: hidden;
          z-index: 100;
          min-width: 160px;
        }

        .sp-dropdown-item {
          padding: 12px 20px;
          cursor: pointer;
          transition: background 0.2s;
          font-size: 14px;
          color: #333;
        }

        .sp-dropdown-item:hover {
          background: #f0f4f0;
        }

        .sp-content {
          padding: 0;
        }

        .sp-students-section {
          padding: 24px;
          border-bottom: 1px solid #e8f5e8;
        }

        .sp-section-title {
          color: #2e7d32;
          font-size: 20px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .sp-student-card {
          display: flex;
          align-items: flex-start;
          padding: 20px;
          background: linear-gradient(135deg, #f8faf8 0%, #ffffff 100%);
          border-radius: 20px;
          margin-bottom: 16px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
        }

        .sp-student-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }

        .sp-student-card.sp-selected {
          border: 2px solid #7cb342;
          background: linear-gradient(135deg, #f0f7f0 0%, #ffffff 100%);
        }

        .sp-student-info {
          flex: 1;
        }

        .sp-class-label {
          color: #9ccc65;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .sp-student-name {
          color: #2e7d32;
          font-size: 18px;
          font-weight: 700;
          margin: 4px 0;
        }

        .sp-roll-no {
          color: #9ccc65;
          font-size: 14px;
          font-weight: 500;
        }

        .sp-student-score {
          color: #7cb342;
          font-size: 14px;
          font-weight: 600;
          margin-top: 4px;
        }

        .sp-student-avatar {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #fce4be 0%, #f5d0a8 100%);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 40px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          margin-left: 16px;
        }

        .sp-view-info-btn {
          padding: 10px 20px;
          background: #9ccc65;
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s ease;
          margin-top: 12px;
          width: fit-content;
        }

        .sp-view-info-btn:hover {
          background: #7cb342;
          transform: scale(1.05);
        }

        .sp-pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 16px;
          margin-top: 20px;
        }

        .sp-page-btn {
          width: 40px;
          height: 40px;
          background: #2e7d32;
          color: white;
          border: none;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .sp-page-btn:hover:not(:disabled) {
          background: #1b5e20;
          transform: scale(1.1);
        }

        .sp-page-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .sp-performance-section {
          padding: 24px;
        }

        .sp-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
          margin-bottom: 32px;
        }

        .sp-stat-card {
          padding: 24px;
          background: linear-gradient(135deg, #f8faf8 0%, #ffffff 100%);
          border: 2px solid #9ccc65;
          border-radius: 20px;
          text-align: center;
        }

        .sp-stat-label {
          color: #689f38;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .sp-stat-value {
          color: #2e7d32;
          font-size: 36px;
          font-weight: 700;
        }

        .sp-detailed-stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 24px;
        }

        .sp-detailed-stat {
          padding: 16px;
          background: #f8faf8;
          border-radius: 16px;
          text-align: center;
        }

        .sp-detailed-label {
          color: #689f38;
          font-size: 12px;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .sp-detailed-value {
          color: #2e7d32;
          font-size: 20px;
          font-weight: 700;
        }

        .sp-graph-section {
          margin-top: 24px;
        }

        .sp-graph-title {
          color: #689f38;
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .sp-graph-container {
          height: 300px;
          padding: 20px;
          background: linear-gradient(180deg, #f8faf8 0%, #ffffff 100%);
          border-radius: 20px;
          position: relative;
        }

        .sp-bottom-nav {
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 16px;
          background: #7cb342;
          position: relative;
        }

        .sp-nav-btn {
          background: none;
          border: none;
          color: rgba(255, 255, 255, 0.7);
          cursor: pointer;
          padding: 12px;
          border-radius: 12px;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .sp-nav-btn:hover {
          color: white;
          background: rgba(255, 255, 255, 0.1);
        }

        .sp-nav-btn.sp-active {
          color: white;
          background: rgba(255, 255, 255, 0.2);
        }

        .sp-nav-center {
          display: flex;
          gap: 8px;
          background: #2e7d32;
          padding: 8px;
          border-radius: 50px;
        }

        .sp-nav-center-btn {
          width: 40px;
          height: 40px;
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .sp-nav-center-btn:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        @media (max-width: 600px) {
          .sp-container {
            padding: 0;
          }

          .sp-main-content {
            border-radius: 0;
            min-height: 100vh;
          }

          .sp-header {
            padding: 16px;
          }

          .sp-filters {
            padding: 16px 0 0 0;
          }

          .sp-filter-btn {
            padding: 10px 16px;
            font-size: 14px;
          }

          .sp-student-avatar {
            width: 60px;
            height: 60px;
            font-size: 30px;
            margin-left: 12px;
          }

          .sp-student-name {
            font-size: 16px;
          }

          .sp-graph-container {
            height: 250px;
            padding: 16px;
          }

          .sp-students-section, .sp-performance-section {
            padding: 16px;
          }

          .sp-view-info-btn {
            padding: 8px 16px;
            font-size: 12px;
          }
        }
      `}</style>

      <div className="sp-main-content">
        <div className="sp-header">
          <h1 className="sp-title">{getCurrentTitle()}</h1>
          <div className="sp-subtitle">{getCurrentSubtitle()}</div>
          
          <div className="sp-filters">
            <div style={{ position: 'relative' }}>
              <button
                className="sp-filter-btn"
                onClick={() => setShowClassDropdown(!showClassDropdown)}
              >
                Class <ChevronDown size={16} />
              </button>
              {showClassDropdown && (
                <motion.div
                  className="sp-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {classes.map((cls) => (
                    <div
                      key={cls}
                      className="sp-dropdown-item"
                      onClick={() => {
                        setSelectedClass(cls);
                        setShowClassDropdown(false);
                      }}
                    >
                      {cls}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            <div style={{ position: 'relative' }}>
              <button
                className="sp-filter-btn"
                onClick={() => setShowSubjectDropdown(!showSubjectDropdown)}
              >
                Subject <ChevronDown size={16} />
              </button>
              {showSubjectDropdown && (
                <motion.div
                  className="sp-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {subjects.map((subj) => (
                    <div
                      key={subj}
                      className="sp-dropdown-item"
                      onClick={() => {
                        setSelectedSubject(subj);
                        setShowSubjectDropdown(false);
                      }}
                    >
                      {subj}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            <div style={{ position: 'relative' }}>
              <button
                className="sp-filter-btn"
                onClick={() => setShowDateDropdown(!showDateDropdown)}
              >
                Date Range <ChevronDown size={16} />
              </button>
              {showDateDropdown && (
                <motion.div
                  className="sp-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {dateRanges.map((range) => (
                    <div
                      key={range}
                      className="sp-dropdown-item"
                      onClick={() => {
                        setSelectedDateRange(range);
                        setShowDateDropdown(false);
                      }}
                    >
                      {range}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <div className="sp-content">
          {/* Students List Section */}
          <div className="sp-students-section">
            <h2 className="sp-section-title">Students</h2>
            {currentStudents.map((student, index) => (
              <motion.div
                key={student.id}
                className={`sp-student-card ${selectedStudent?.id === student.id ? 'sp-selected' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                onClick={() => setSelectedStudent(student)}
              >
                <div className="sp-student-info">
                  <div className="sp-class-label">{student.class}</div>
                  <div className="sp-student-name">{student.name}</div>
                  <div className="sp-roll-no">Roll No. {student.rollNo}</div>
                  <div className="sp-student-score">Score: {student.overallScore}%</div>
                  <button
                    className="sp-view-info-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewInfo(student);
                    }}
                  >
                    <Eye size={14} />
                    View Info
                  </button>
                </div>
                <div className="sp-student-avatar">{student.avatar}</div>
              </motion.div>
            ))}

            <div className="sp-pagination">
              <button
                className="sp-page-btn"
                onClick={() => setCurrentStudentPage(prev => prev - 1)}
                disabled={currentStudentPage === 0}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                className="sp-page-btn"
                onClick={() => setCurrentStudentPage(prev => prev + 1)}
                disabled={currentStudentPage >= totalPages - 1}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Performance Graph Section */}
          <div className="sp-performance-section">
            <h2 className="sp-section-title">
              {selectedStudent ? `${selectedStudent.name}'s Performance` : 'Class Performance'}
            </h2>
            
            <div className="sp-stats">
              <motion.div
                className="sp-stat-card"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <div className="sp-stat-label">Overall Score</div>
                <div className="sp-stat-value">
                  {selectedStudent ? selectedStudent.overallScore : overallPerformanceData.overall}%
                </div>
              </motion.div>
              <motion.div
                className="sp-stat-card"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <div className="sp-stat-label">Trend</div>
                <div className="sp-stat-value">
                  +{selectedStudent ? selectedStudent.trend : overallPerformanceData.trend}%
                </div>
              </motion.div>
            </div>

            {selectedStudent && (
              <div className="sp-detailed-stats">
                <div className="sp-detailed-stat">
                  <div className="sp-detailed-label">Attendance</div>
                  <div className="sp-detailed-value">{selectedStudent.attendance}%</div>
                </div>
                <div className="sp-detailed-stat">
                  <div className="sp-detailed-label">Assignments</div>
                  <div className="sp-detailed-value">{selectedStudent.assignments}%</div>
                </div>
              </div>
            )}

            <div className="sp-graph-section">
              <div className="sp-graph-title">Performance Over {selectedDateRange}</div>
              <div className="sp-graph-container">
                <Line data={getChartData()} options={chartOptions} />
              </div>
            </div>
          </div>
        </div>

        <div className="sp-bottom-nav">
          <button className="sp-nav-btn sp-active">
            <Home size={24} />
          </button>

          <div className="sp-nav-center">
            <button className="sp-nav-center-btn">
              <ChevronLeft size={20} />
            </button>
            <button className="sp-nav-center-btn">
              <ChevronRight size={20} />
            </button>
          </div>

          <button className="sp-nav-btn">
            <List size={24} />
          </button>

          <button className="sp-nav-btn">
            <BarChart3 size={24} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Performance;