import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Eye, 
  X, 
  Users, 
  BookOpen, 
  ChevronDown,
  User,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Award,
  BarChart3
} from 'lucide-react';

const Enroll = () => {
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [showSubjectDropdown, setShowSubjectDropdown] = useState(false);
  const [showClassDropdown, setShowClassDropdown] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showStudentModal, setShowStudentModal] = useState(false);

  const subjects = ['All Subjects', 'Mathematics', 'Science', 'English', 'History', 'Computer Science'];
  const classes = ['All Classes', 'Class 10A', 'Class 10B', 'Class 11A', 'Class 11B', 'Class 12A'];

  const enrollmentStats = {
    totalStudents: 156,
    mathematics: 145,
    science: 132,
    english: 148,
    history: 120,
    computerScience: 98
  };

  const students = [
    {
      id: 1,
      name: 'Aarav Sharma',
      class: 'Class 10A',
      rollNo: '101',
      avatar: '👨‍🎓',
      email: 'aarav.sharma@school.com',
      phone: '+91 98765 43210',
      address: '123 Main Street, Mumbai',
      enrollmentDate: '2023-04-15',
      subjects: ['Mathematics', 'Science', 'English', 'Computer Science'],
      performance: {
        mathematics: 92,
        science: 88,
        english: 85,
        computerScience: 95
      },
      attendance: 96
    },
    {
      id: 2,
      name: 'Priya Patel',
      class: 'Class 10A',
      rollNo: '102',
      avatar: '👩‍🎓',
      email: 'priya.patel@school.com',
      phone: '+91 98765 43211',
      address: '456 Oak Avenue, Delhi',
      enrollmentDate: '2023-04-16',
      subjects: ['Mathematics', 'Science', 'English', 'History'],
      performance: {
        mathematics: 85,
        science: 92,
        english: 90,
        history: 88
      },
      attendance: 98
    },
    {
      id: 3,
      name: 'Rohan Kumar',
      class: 'Class 10B',
      rollNo: '103',
      avatar: '👨‍🎓',
      email: 'rohan.kumar@school.com',
      phone: '+91 98765 43212',
      address: '789 Pine Road, Bangalore',
      enrollmentDate: '2023-04-17',
      subjects: ['Mathematics', 'Science', 'Computer Science'],
      performance: {
        mathematics: 78,
        science: 82,
        computerScience: 88
      },
      attendance: 92
    },
    {
      id: 4,
      name: 'Sneha Gupta',
      class: 'Class 11A',
      rollNo: '104',
      avatar: '👩‍🎓',
      email: 'sneha.gupta@school.com',
      phone: '+91 98765 43213',
      address: '321 Elm Street, Chennai',
      enrollmentDate: '2023-04-18',
      subjects: ['Mathematics', 'Science', 'English', 'History', 'Computer Science'],
      performance: {
        mathematics: 95,
        science: 90,
        english: 92,
        history: 85,
        computerScience: 94
      },
      attendance: 99
    },
    {
      id: 5,
      name: 'Vikram Singh',
      class: 'Class 11B',
      rollNo: '105',
      avatar: '👨‍🎓',
      email: 'vikram.singh@school.com',
      phone: '+91 98765 43214',
      address: '654 Maple Lane, Kolkata',
      enrollmentDate: '2023-04-19',
      subjects: ['Mathematics', 'Science', 'English'],
      performance: {
        mathematics: 82,
        science: 85,
        english: 80
      },
      attendance: 94
    },
    {
      id: 6,
      name: 'Ananya Reddy',
      class: 'Class 12A',
      rollNo: '106',
      avatar: '👩‍🎓',
      email: 'ananya.reddy@school.com',
      phone: '+91 98765 43215',
      address: '987 Cedar Court, Hyderabad',
      enrollmentDate: '2023-04-20',
      subjects: ['Mathematics', 'Science', 'Computer Science'],
      performance: {
        mathematics: 90,
        science: 88,
        computerScience: 92
      },
      attendance: 97
    }
  ];

  const filteredStudents = students.filter(student => {
    const subjectMatch = selectedSubject === 'All Subjects' || 
                         student.subjects.includes(selectedSubject);
    const classMatch = selectedClass === 'All Classes' || 
                      student.class === selectedClass;
    return subjectMatch && classMatch;
  });

  const handleViewStudent = (student) => {
    setSelectedStudent(student);
    setShowStudentModal(true);
  };

  const handleCloseModal = () => {
    setShowStudentModal(false);
    setSelectedStudent(null);
  };

  const getSubjectEnrollment = (subject) => {
    if (subject === 'All Subjects') return enrollmentStats.totalStudents;
    const key = subject.toLowerCase().replace(' ', '');
    return enrollmentStats[key] || 0;
  };

  return (
    <div className="sd-container">
      <style jsx>{`
        .sd-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .sd-main-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        .sd-header {
          background: white;
          border-radius: 24px;
          padding: 30px;
          margin-bottom: 24px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .sd-title {
          color: #2e7d32;
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 8px;
          text-align: center;
        }

        .sd-subtitle {
          color: #9ccc65;
          font-size: 1.1rem;
          font-weight: 600;
          text-align: center;
          margin-bottom: 30px;
        }

        .sd-filters {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        .sd-filter-btn {
          position: relative;
          padding: 12px 24px;
          background: #7cb342;
          color: white;
          border: none;
          border-radius: 50px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(124, 179, 66, 0.3);
        }

        .sd-filter-btn:hover {
          background: #689f38;
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(124, 179, 66, 0.4);
        }

        .sd-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          background: white;
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
          overflow: hidden;
          z-index: 100;
          min-width: 200px;
        }

        .sd-dropdown-item {
          padding: 12px 20px;
          cursor: pointer;
          transition: background 0.2s;
          font-size: 0.9rem;
          color: #333;
          border-bottom: 1px solid #f0f0f0;
        }

        .sd-dropdown-item:hover {
          background: #f0f4f0;
        }

        .sd-dropdown-item:last-child {
          border-bottom: none;
        }

        .sd-stats-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .sd-stat-card {
          background: linear-gradient(135deg, #f8faf8 0%, #ffffff 100%);
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border: 2px solid #e8f5e8;
          transition: all 0.3s ease;
        }

        .sd-stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          border-color: #7cb342;
        }

        .sd-stat-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .sd-stat-icon {
          width: 48px;
          height: 48px;
          background: #7cb342;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .sd-stat-title {
          color: #2e7d32;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .sd-stat-value {
          color: #2e7d32;
          font-size: 2.5rem;
          font-weight: 700;
          text-align: center;
        }

        .sd-stat-label {
          color: #9ccc65;
          font-size: 0.9rem;
          font-weight: 600;
          text-align: center;
          margin-top: 4px;
        }

        .sd-students-section {
          background: white;
          border-radius: 24px;
          padding: 30px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        .sd-section-title {
          color: #2e7d32;
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 24px;
          text-align: center;
        }

        .sd-students-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 20px;
        }

        .sd-student-card {
          background: linear-gradient(135deg, #f8faf8 0%, #ffffff 100%);
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border: 2px solid #e8f5e8;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .sd-student-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          border-color: #7cb342;
        }

        .sd-student-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .sd-student-avatar {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #fce4be 0%, #f5d0a8 100%);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .sd-student-info {
          flex: 1;
          margin-left: 16px;
        }

        .sd-student-name {
          color: #2e7d32;
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .sd-student-class {
          color: #9ccc65;
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .sd-student-roll {
          color: #689f38;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .sd-view-btn {
          background: #7cb342;
          color: white;
          border: none;
          border-radius: 12px;
          padding: 10px 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.3s ease;
        }

        .sd-view-btn:hover {
          background: #689f38;
          transform: scale(1.05);
        }

        .sd-student-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 16px;
        }

        .sd-detail-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #666;
          font-size: 0.85rem;
        }

        .sd-detail-icon {
          color: #7cb342;
          width: 16px;
        }

        .sd-modal-overlay {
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
          padding: 20px;
        }

        .sd-modal {
          background: white;
          border-radius: 24px;
          width: 90%;
          max-width: 600px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .sd-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 30px 30px 20px;
          border-bottom: 2px solid #e8f5e8;
        }

        .sd-modal-title {
          color: #2e7d32;
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0;
        }

        .sd-close-btn {
          background: none;
          border: none;
          color: #666;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: background 0.3s ease;
        }

        .sd-close-btn:hover {
          background: #f0f0f0;
        }

        .sd-modal-content {
          padding: 30px;
        }

        .sd-student-profile {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
        }

        .sd-profile-avatar {
          width: 100px;
          height: 100px;
          background: linear-gradient(135deg, #fce4be 0%, #f5d0a8 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .sd-profile-info {
          flex: 1;
        }

        .sd-profile-name {
          color: #2e7d32;
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .sd-profile-details {
          color: #666;
          font-size: 1rem;
          line-height: 1.5;
        }

        .sd-details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 30px;
        }

        .sd-detail-card {
          background: #f8faf8;
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #e8f5e8;
        }

        .sd-detail-card-title {
          color: #2e7d32;
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .sd-contact-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .sd-contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #666;
          font-size: 0.9rem;
        }

        .sd-performance-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 12px;
        }

        .sd-performance-item {
          background: white;
          border-radius: 12px;
          padding: 16px;
          text-align: center;
          border: 1px solid #e8f5e8;
        }

        .sd-performance-subject {
          color: #689f38;
          font-size: 0.9rem;
          font-weight: 600;
          margin-bottom: 4px;
        }

        .sd-performance-score {
          color: #2e7d32;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .sd-subjects-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .sd-subject-tag {
          background: #7cb342;
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .sd-header {
            padding: 20px;
          }

          .sd-title {
            font-size: 2rem;
          }

          .sd-filters {
            flex-direction: column;
            align-items: center;
          }

          .sd-filter-btn {
            width: 100%;
            max-width: 300px;
            justify-content: center;
          }

          .sd-students-grid {
            grid-template-columns: 1fr;
          }

          .sd-student-header {
            flex-direction: column;
            gap: 16px;
            text-align: center;
          }

          .sd-student-info {
            margin-left: 0;
          }

          .sd-student-details {
            grid-template-columns: 1fr;
          }

          .sd-modal {
            width: 95%;
            margin: 10px;
          }

          .sd-student-profile {
            flex-direction: column;
            text-align: center;
          }

          .sd-details-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .sd-container {
            padding: 10px;
          }

          .sd-header {
            padding: 16px;
          }

          .sd-title {
            font-size: 1.8rem;
          }

          .sd-students-section {
            padding: 20px;
          }

          .sd-modal-content {
            padding: 20px;
          }
        }
      `}</style>

      <div className="sd-main-content">
        {/* Header Section */}
        <div className="sd-header">
          <h1 className="sd-title">Student Details & Enrollment</h1>
          <p className="sd-subtitle">Comprehensive overview of student enrollment and performance</p>
          
          <div className="sd-filters">
            <div style={{ position: 'relative' }}>
              <button
                className="sd-filter-btn"
                onClick={() => setShowSubjectDropdown(!showSubjectDropdown)}
              >
                <BookOpen size={18} />
                {selectedSubject}
                <ChevronDown size={16} />
              </button>
              {showSubjectDropdown && (
                <motion.div
                  className="sd-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {subjects.map((subject) => (
                    <div
                      key={subject}
                      className="sd-dropdown-item"
                      onClick={() => {
                        setSelectedSubject(subject);
                        setShowSubjectDropdown(false);
                      }}
                    >
                      {subject}
                    </div>
                  ))}
                </motion.div>
              )}
            </div>

            <div style={{ position: 'relative' }}>
              <button
                className="sd-filter-btn"
                onClick={() => setShowClassDropdown(!showClassDropdown)}
              >
                <Users size={18} />
                {selectedClass}
                <ChevronDown size={16} />
              </button>
              {showClassDropdown && (
                <motion.div
                  className="sd-dropdown"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {classes.map((cls) => (
                    <div
                      key={cls}
                      className="sd-dropdown-item"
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
          </div>
        </div>

        {/* Statistics Section */}
        <div className="sd-stats-section">
          <motion.div 
            className="sd-stat-card"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="sd-stat-header">
              <div className="sd-stat-icon">
                <Users size={24} />
              </div>
              <div className="sd-stat-title">Total Enrollment</div>
            </div>
            <div className="sd-stat-value">{enrollmentStats.totalStudents}</div>
            <div className="sd-stat-label">Students Enrolled</div>
          </motion.div>

          {subjects.filter(subject => subject !== 'All Subjects').map((subject, index) => (
            <motion.div 
              key={subject}
              className="sd-stat-card"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300, delay: index * 0.1 }}
            >
              <div className="sd-stat-header">
                <div className="sd-stat-icon">
                  <BookOpen size={24} />
                </div>
                <div className="sd-stat-title">{subject}</div>
              </div>
              <div className="sd-stat-value">{getSubjectEnrollment(subject)}</div>
              <div className="sd-stat-label">Students Enrolled</div>
            </motion.div>
          ))}
        </div>

        {/* Students List Section */}
        <div className="sd-students-section">
          <h2 className="sd-section-title">
            Students ({filteredStudents.length})
          </h2>
          
          <div className="sd-students-grid">
            {filteredStudents.map((student, index) => (
              <motion.div
                key={student.id}
                className="sd-student-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="sd-student-header">
                  <div className="sd-student-avatar">
                    {student.avatar}
                  </div>
                  <div className="sd-student-info">
                    <div className="sd-student-name">{student.name}</div>
                    <div className="sd-student-class">{student.class}</div>
                    <div className="sd-student-roll">Roll No: {student.rollNo}</div>
                  </div>
                  <button
                    className="sd-view-btn"
                    onClick={() => handleViewStudent(student)}
                  >
                    <Eye size={16} />
                    View
                  </button>
                </div>

                <div className="sd-student-details">
                  <div className="sd-detail-item">
                    <Mail size={16} className="sd-detail-icon" />
                    {student.email}
                  </div>
                  <div className="sd-detail-item">
                    <Award size={16} className="sd-detail-icon" />
                    Attendance: {student.attendance}%
                  </div>
                  <div className="sd-detail-item">
                    <BookOpen size={16} className="sd-detail-icon" />
                    {student.subjects.length} Subjects
                  </div>
                  <div className="sd-detail-item">
                    <Calendar size={16} className="sd-detail-icon" />
                    Joined: {new Date(student.enrollmentDate).toLocaleDateString()}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Student Details Modal */}
      <AnimatePresence>
        {showStudentModal && selectedStudent && (
          <motion.div
            className="sd-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
          >
            <motion.div
              className="sd-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sd-modal-header">
                <h2 className="sd-modal-title">Student Profile</h2>
                <button className="sd-close-btn" onClick={handleCloseModal}>
                  <X size={24} />
                </button>
              </div>

              <div className="sd-modal-content">
                <div className="sd-student-profile">
                  <div className="sd-profile-avatar">
                    {selectedStudent.avatar}
                  </div>
                  <div className="sd-profile-info">
                    <div className="sd-profile-name">{selectedStudent.name}</div>
                    <div className="sd-profile-details">
                      {selectedStudent.class} • Roll No: {selectedStudent.rollNo}
                    </div>
                    <div className="sd-profile-details">
                      Enrollment Date: {new Date(selectedStudent.enrollmentDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div className="sd-details-grid">
                  <div className="sd-detail-card">
                    <div className="sd-detail-card-title">
                      <User size={20} />
                      Contact Information
                    </div>
                    <div className="sd-contact-info">
                      <div className="sd-contact-item">
                        <Mail size={16} />
                        {selectedStudent.email}
                      </div>
                      <div className="sd-contact-item">
                        <Phone size={16} />
                        {selectedStudent.phone}
                      </div>
                      <div className="sd-contact-item">
                        <MapPin size={16} />
                        {selectedStudent.address}
                      </div>
                    </div>
                  </div>

                  <div className="sd-detail-card">
                    <div className="sd-detail-card-title">
                      <BookOpen size={20} />
                      Subjects Enrolled
                    </div>
                    <div className="sd-subjects-list">
                      {selectedStudent.subjects.map((subject, index) => (
                        <span key={index} className="sd-subject-tag">
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="sd-detail-card">
                  <div className="sd-detail-card-title">
                    <BarChart3 size={20} />
                    Academic Performance
                  </div>
                  <div className="sd-performance-grid">
                    {Object.entries(selectedStudent.performance).map(([subject, score]) => (
                      <div key={subject} className="sd-performance-item">
                        <div className="sd-performance-subject">
                          {subject.charAt(0).toUpperCase() + subject.slice(1)}
                        </div>
                        <div className="sd-performance-score">
                          {score}%
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Enroll;