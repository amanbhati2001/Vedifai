import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Search, 
  Bell, 
  MessageSquare, 
  Calendar, 
  Eye, 
  Trash2, 
  Upload,
  Plus,
  FileText,
  Download,
  Edit3,
  User,
  BookOpen,
  Award,
  Clock
} from 'lucide-react';

const ExamApp = () => {
  const [sqActiveTab, setActiveTab] = useState('active');
  const [sqShowScheduleModal, setShowScheduleModal] = useState(false);
  const [sqShowUploadModal, setShowUploadModal] = useState(false);
  const [sqShowQuizModal, setShowQuizModal] = useState(false);
  const [sqShowParticipantModal, setShowParticipantModal] = useState(false);
  const [sqQuizType, setQuizType] = useState('mcq');
  const [sqInstantResult, setInstantResult] = useState(false);
  const [sqAllowReview, setAllowReview] = useState(false);
  const [sqStudentView, setStudentView] = useState('all');
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [selectedParticipant, setSelectedParticipant] = useState(null);

  const [sqQuizzes] = useState([
    {
      id: 1,
      title: 'Math Quiz 1',
      subject: 'Class 10 - Mathematics',
      date: '2024-10-15',
      status: 'active',
      description: 'This quiz covers basic algebra and geometry concepts from chapters 1-3.',
      totalMarks: 100,
      timeLimit: 60,
      questions: 25,
      instructions: 'Answer all questions. No negative marking. Show your work for calculation questions.',
      files: ['math_quiz_questions.pdf', 'answer_sheet_template.docx']
    },
    {
      id: 2,
      title: 'Science Exam 2',
      subject: 'Class 11 - Physics',
      date: '2024-10-20',
      status: 'active',
      description: 'Comprehensive physics exam covering mechanics and thermodynamics.',
      totalMarks: 80,
      timeLimit: 90,
      questions: 30,
      instructions: 'Multiple choice and numerical problems. Use scientific calculator.',
      files: ['physics_exam_paper.pdf']
    }
  ]);

  const [sqParticipants] = useState([
    { 
      rollNo: '101', 
      name: 'Alex Turner', 
      class: 'Class 10A',
      grade: 'A',
      marks: 92,
      totalMarks: 100,
      submissionDate: '2024-10-15 10:30 AM',
      status: 'Submitted',
      feedback: 'Excellent performance in algebra section. Good work!'
    },
    { 
      rollNo: '102', 
      name: 'Jamie Cook', 
      class: 'Class 10A',
      grade: 'B+',
      marks: 85,
      totalMarks: 100,
      submissionDate: '2024-10-15 11:15 AM',
      status: 'Submitted',
      feedback: 'Good attempt. Need to improve in geometry problems.'
    },
    { 
      rollNo: '103', 
      name: 'Matt Helders', 
      class: 'Class 10A',
      grade: '',
      marks: '',
      totalMarks: 100,
      submissionDate: '',
      status: 'Not Submitted',
      feedback: ''
    },
    { 
      rollNo: '104', 
      name: "Nick O'Malley", 
      class: 'Class 10A',
      grade: 'A-',
      marks: 88,
      totalMarks: 100,
      submissionDate: '2024-10-15 09:45 AM',
      status: 'Submitted',
      feedback: 'Well done. Consistent performance across all sections.'
    },
    { 
      rollNo: '105', 
      name: 'Miles Kane', 
      class: 'Class 10A',
      grade: '',
      marks: '',
      totalMarks: 100,
      submissionDate: '',
      status: 'Not Submitted',
      feedback: ''
    }
  ]);

  const sqModalVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 }
  };

  const sqOverlayVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const sqTabVariants = {
    inactive: { opacity: 0.7 },
    active: { opacity: 1 }
  };

  const handleViewQuiz = (quiz) => {
    setSelectedQuiz(quiz);
    setShowQuizModal(true);
  };

  const handleViewParticipant = (participant) => {
    setSelectedParticipant(participant);
    setShowParticipantModal(true);
  };

  const handleDownloadQuiz = (quiz) => {
    alert(`Downloading quiz: ${quiz.title}`);
    // Actual download logic would go here
  };

  const handleDownloadParticipant = (participant) => {
    alert(`Downloading result for: ${participant.name}`);
    // Actual download logic would go here
  };

  const handleEditParticipant = (participant) => {
    alert(`Editing grade for: ${participant.name}`);
    // Actual edit logic would go here
  };

  const handleDeleteParticipant = (participant) => {
    if (window.confirm(`Are you sure you want to delete ${participant.name}'s record?`)) {
      alert(`Deleted record for: ${participant.name}`);
      // Actual delete logic would go here
    }
  };

  return (
    <>
      <style>{`
        .sq-app-container {
          min-height: 100vh;
          background-color: #f9fafb;
        }

        .sq-main-content {
          max-width: 80rem;
          margin: 0 auto;
          padding: 1.5rem 1rem;
        }

        .sq-action-buttons {
          margin-bottom: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .sq-btn-primary {
          flex: 1;
          background-color: #10b981;
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 500;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .sq-btn-primary:hover {
          background-color: #059669;
        }

        .sq-btn-secondary {
          flex: 1;
          background-color: #f3f4f6;
          color: #374151;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: 500;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .sq-btn-secondary:hover {
          background-color: #e5e7eb;
        }

        .sq-tabs-container {
          background-color: white;
          border-radius: 0.5rem;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          margin-bottom: 1.5rem;
        }

        .sq-tabs-header {
          display: flex;
          border-bottom: 1px solid #e5e7eb;
        }

        .sq-tab-btn {
          flex: 1;
          padding: 1rem 1.5rem;
          font-weight: 500;
          background: none;
          border: none;
          cursor: pointer;
          position: relative;
          transition: color 0.2s;
        }

        .sq-tab-btn.active {
          color: #059669;
        }

        .sq-tab-btn.inactive {
          color: #6b7280;
        }

        .sq-tab-btn.inactive:hover {
          color: #111827;
        }

        .sq-tab-indicator {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 2px;
          background-color: #10b981;
        }

        .sq-tab-content {
          padding: 1.5rem;
        }

        .sq-section-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: #111827;
          margin-bottom: 1.5rem;
        }

        .sq-quiz-card {
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          padding: 1rem;
          margin-bottom: 1rem;
          transition: box-shadow 0.2s;
        }

        .sq-quiz-card:hover {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .sq-quiz-card-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .sq-quiz-title {
          font-size: 1.125rem;
          font-weight: 600;
          color: #2563eb;
        }

        .sq-quiz-subtitle {
          color: #6b7280;
          font-size: 0.875rem;
        }

        .sq-quiz-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .sq-quiz-date {
          font-size: 0.875rem;
          color: #6b7280;
        }

        .sq-action-icon-btn {
          padding: 0.5rem;
          border-radius: 0.5rem;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .sq-action-icon-btn:hover {
          background-color: #f3f4f6;
        }

        .sq-action-icon-btn.delete:hover {
          background-color: #fef2f2;
        }

        .sq-participants-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .sq-student-filter {
          display: flex;
          gap: 0.5rem;
          background-color: #d1fae5;
          border-radius: 9999px;
          padding: 0.25rem;
          margin-bottom: 1.5rem;
        }

        .sq-filter-btn {
          flex: 1;
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          font-weight: 500;
          border: none;
          cursor: pointer;
          transition: all 0.2s;
        }

        .sq-filter-btn.active {
          background-color: #059669;
          color: white;
        }

        .sq-filter-btn.inactive {
          color: #374151;
          background: transparent;
        }

        .sq-filter-btn.inactive:hover {
          background-color: #a7f3d0;
        }

        .sq-participant-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          margin-bottom: 0.75rem;
          transition: box-shadow 0.2s;
        }

        .sq-participant-card:hover {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .sq-participant-name {
          font-weight: 600;
          color: #111827;
        }

        .sq-participant-class {
          font-size: 0.875rem;
          color: #6b7280;
        }

        .sq-empty-state {
          text-align: center;
          padding: 3rem 0;
        }

        .sq-empty-icon {
          width: 4rem;
          height: 4rem;
          color: #9ca3af;
          margin: 0 auto 1rem;
        }

        .sq-empty-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #111827;
          margin-bottom: 0.5rem;
        }

        .sq-empty-text {
          color: #6b7280;
        }

        .sq-modal-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 50;
          padding: 1rem;
        }

        .sq-modal {
          background-color: white;
          border-radius: 0.5rem;
          width: 100%;
          max-width: 42rem;
          max-height: 90vh;
          overflow-y: auto;
        }

        .sq-modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.5rem;
          border-bottom: 1px solid #e5e7eb;
          position: sticky;
          top: 0;
          background-color: white;
          z-index: 10;
        }

        .sq-modal-title {
          font-size: 1.5rem;
          font-weight: bold;
          color: #111827;
        }

        .sq-close-btn {
          padding: 0.5rem;
          border-radius: 0.5rem;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .sq-close-btn:hover {
          background-color: #f3f4f6;
        }

        .sq-modal-content {
          padding: 1.5rem;
        }

        .sq-form-section {
          margin-bottom: 1.5rem;
        }

        .sq-form-heading {
          font-size: 1.25rem;
          font-weight: bold;
          color: #111827;
          margin-bottom: 1rem;
        }

        .sq-form-group {
          margin-bottom: 1rem;
        }

        .sq-label {
          display: block;
          font-weight: 500;
          color: #374151;
          margin-bottom: 0.5rem;
        }

        .sq-input {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          outline: none;
          transition: all 0.2s;
        }

        .sq-input:focus {
          border-color: #10b981;
          ring: 2px;
          ring-color: #10b981;
        }

        .sq-input::placeholder {
          color: #9ca3af;
        }

        .sq-textarea {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          outline: none;
          min-height: 6rem;
          resize: vertical;
          transition: all 0.2s;
        }

        .sq-textarea:focus {
          border-color: #10b981;
          ring: 2px;
          ring-color: #10b981;
        }

        .sq-select {
          width: 100%;
          padding: 0.75rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          outline: none;
          background-color: white;
          cursor: pointer;
          transition: all 0.2s;
        }

        .sq-select:focus {
          border-color: #10b981;
          ring: 2px;
          ring-color: #10b981;
        }

        .sq-question-types {
          display: flex;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .sq-question-type-btn {
          flex: 1;
          padding: 0.75rem;
          border: 2px solid #e5e7eb;
          border-radius: 0.5rem;
          background-color: white;
          cursor: pointer;
          transition: all 0.2s;
          font-weight: 500;
        }

        .sq-question-type-btn.active {
          border-color: #10b981;
          background-color: #d1fae5;
          color: #059669;
        }

        .sq-question-type-btn:hover {
          border-color: #10b981;
        }

        .sq-toggle-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
        }

        .sq-toggle-label {
          font-weight: 500;
          color: #374151;
        }

        .sq-toggle {
          position: relative;
          width: 3rem;
          height: 1.5rem;
          background-color: #e5e7eb;
          border-radius: 9999px;
          cursor: pointer;
          transition: background-color 0.2s;
          border: none;
        }

        .sq-toggle.active {
          background-color: #10b981;
        }

        .sq-toggle-slider {
          position: absolute;
          top: 2px;
          left: 2px;
          width: 1.25rem;
          height: 1.25rem;
          background-color: white;
          border-radius: 50%;
          transition: transform 0.2s;
        }

        .sq-toggle.active .sq-toggle-slider {
          transform: translateX(1.5rem);
        }

        .sq-modal-footer {
          display: flex;
          gap: 0.75rem;
          padding-top: 1.5rem;
          flex-wrap: wrap;
        }

        .sq-btn-outline {
          flex: 1;
          padding: 0.75rem 1.5rem;
          border: 2px solid #d1d5db;
          border-radius: 0.5rem;
          background-color: white;
          color: #374151;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
        }

        .sq-btn-outline:hover {
          background-color: #f9fafb;
          border-color: #9ca3af;
        }

        .sq-btn-success {
          flex: 1;
          padding: 0.75rem 1.5rem;
          background-color: #10b981;
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.2s;
        }

        .sq-btn-success:hover {
          background-color: #059669;
        }

        .sq-btn-full {
          width: 100%;
          padding: 0.75rem 1.5rem;
          background-color: #10b981;
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.2s;
          margin-top: 0.5rem;
        }

        .sq-btn-full:hover {
          background-color: #059669;
        }

        .sq-upload-section {
          background-color: #f0fdf4;
          border-radius: 0.5rem;
          padding: 1rem;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .sq-upload-label {
          font-weight: 500;
          color: #374151;
        }

        .sq-upload-btn {
          padding: 0.5rem 1rem;
          background-color: #10b981;
          color: white;
          border: none;
          border-radius: 0.5rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: background-color 0.2s;
        }

        .sq-upload-btn:hover {
          background-color: #059669;
        }

        /* Quiz Details Modal Styles */
        .sq-details-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .sq-detail-item {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .sq-detail-label {
          font-weight: 600;
          color: #374151;
          font-size: 0.875rem;
        }

        .sq-detail-value {
          color: #111827;
          font-size: 1rem;
        }

        .sq-files-section {
          margin: 1.5rem 0;
        }

        .sq-file-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem;
          background-color: #f8fafc;
          border-radius: 0.5rem;
          margin-bottom: 0.5rem;
          border: 1px solid #e2e8f0;
        }

        .sq-file-name {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
          color: #374151;
        }

        .sq-download-btn {
          padding: 0.5rem 1rem;
          background-color: #10b981;
          color: white;
          border: none;
          border-radius: 0.25rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          transition: background-color 0.2s;
        }

        .sq-download-btn:hover {
          background-color: #059669;
        }

        .sq-grade-badge {
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          font-weight: 600;
          font-size: 0.875rem;
          display: inline-block;
        }

        .sq-grade-excellent {
          background-color: #d1fae5;
          color: #065f46;
        }

        .sq-grade-good {
          background-color: #fef3c7;
          color: #92400e;
        }

        .sq-grade-pending {
          background-color: #f3f4f6;
          color: #6b7280;
        }

        .sq-participant-actions {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
        }

        .sq-edit-btn {
          padding: 0.5rem 1rem;
          background-color: #f59e0b;
          color: white;
          border: none;
          border-radius: 0.25rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          transition: background-color 0.2s;
        }

        .sq-edit-btn:hover {
          background-color: #d97706;
        }

        .sq-delete-btn {
          padding: 0.5rem 1rem;
          background-color: #ef4444;
          color: white;
          border: none;
          border-radius: 0.25rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          transition: background-color 0.2s;
        }

        .sq-delete-btn:hover {
          background-color: #dc2626;
        }

        @media (min-width: 640px) {
          .sq-action-buttons {
            flex-direction: row;
          }

          .sq-quiz-card-content {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }

          .sq-header-content {
            padding: 0 1.5rem;
          }

          .sq-main-content {
            padding: 1.5rem 1.5rem;
          }

          .sq-details-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (min-width: 768px) {
          .sq-search-container {
            display: block;
          }
        }
@media (max-width:480px){
.sq-student-filter{
border-radius:0px;
flex-direction:column;

}
}
        @media (max-width: 767px) {
          .sq-search-container {
            display: none;
          }

          .sq-tab-btn {
            font-size: 0.875rem;
            padding: 0.75rem 0.5rem;
          }

          .sq-participant-actions {
            flex-direction: column;
          }
        }
      `}</style>

      <div className="sq-app-container">
        {/* Main Content */}
        <main className="sq-main-content">
          {/* Action Buttons */}
          <div className="sq-action-buttons">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowScheduleModal(true)}
              className="sq-btn-primary"
            >
              <Plus className="w-5 h-5" />
              Schedule New Quiz / Exam
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowUploadModal(true)}
              className="sq-btn-secondary"
            >
              Upload Results
            </motion.button>
          </div>

          {/* Tabs */}
          <div className="sq-tabs-container">
            <div className="sq-tabs-header">
              {['active', 'participants', 'result'].map((tab) => (
                <motion.button
                  key={tab}
                  variants={sqTabVariants}
                  animate={sqActiveTab === tab ? 'active' : 'inactive'}
                  onClick={() => setActiveTab(tab)}
                  className={`sq-tab-btn ${sqActiveTab === tab ? 'active' : 'inactive'}`}
                >
                  {tab === 'active' && 'Active quizes'}
                  {tab === 'participants' && 'Participants'}
                  {tab === 'result' && 'Result'}
                  {sqActiveTab === tab && (
                    <motion.div
                      layoutId="activeTab"
                      className="sq-tab-indicator"
                    />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="sq-tab-content">
              <AnimatePresence mode="wait">
                {sqActiveTab === 'active' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <h2 className="sq-section-title">Active Quizzes</h2>
                    {sqQuizzes.map((quiz) => (
                      <motion.div
                        key={quiz.id}
                        whileHover={{ scale: 1.01 }}
                        className="sq-quiz-card"
                      >
                        <div className="sq-quiz-card-content">
                          <div>
                            <h3 className="sq-quiz-title">{quiz.title}</h3>
                            <p className="sq-quiz-subtitle">{quiz.subject}</p>
                          </div>
                          <div className="sq-quiz-actions">
                            <span className="sq-quiz-date">{quiz.date}</span>
                            <button 
                              className="sq-action-icon-btn"
                              onClick={() => handleViewQuiz(quiz)}
                            >
                              <Eye className="w-5 h-5" style={{ color: '#6b7280' }} />
                            </button>
                            <button className="sq-action-icon-btn delete">
                              <Trash2 className="w-5 h-5" style={{ color: '#ef4444' }} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                )}

                {sqActiveTab === 'participants' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="sq-participants-header">
                      <h2 className="sq-section-title" style={{ marginBottom: 0 }}>Participants</h2>
                      <button className="sq-action-icon-btn">
                        <Calendar className="w-6 h-6" style={{ color: '#6b7280' }} />
                      </button>
                    </div>

                    <div className="sq-student-filter">
                      {['all', 'submitted', 'notsubmitted'].map((view) => (
                        <button
                          key={view}
                          onClick={() => setStudentView(view)}
                          className={`sq-filter-btn ${sqStudentView === view ? 'active' : 'inactive'}`}
                        >
                          {view === 'all' && 'All Students'}
                          {view === 'submitted' && 'Submitted'}
                          {view === 'notsubmitted' && 'Not Submitted'}
                        </button>
                      ))}
                    </div>

                    <div>
                      {sqParticipants.map((participant) => (
                        <motion.div
                          key={participant.rollNo}
                          whileHover={{ scale: 1.01 }}
                          className="sq-participant-card"
                        >
                          <div>
                            <h3 className="sq-participant-name">
                              Roll No. {participant.rollNo} - {participant.name}
                            </h3>
                            <p className="sq-participant-class">{participant.class}</p>
                          </div>
                          <button 
                            className="sq-action-icon-btn"
                            onClick={() => handleViewParticipant(participant)}
                          >
                            <Eye className="w-5 h-5" style={{ color: '#6b7280' }} />
                          </button>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {sqActiveTab === 'result' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="sq-empty-state"
                  >
                    <FileText className="sq-empty-icon" />
                    <h3 className="sq-empty-title">No Results Yet</h3>
                    <p className="sq-empty-text">Upload results to see them here</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </main>

        {/* Quiz Details Modal */}
        <AnimatePresence>
          {sqShowQuizModal && selectedQuiz && (
            <motion.div
              variants={sqOverlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="sq-modal-overlay"
              onClick={() => setShowQuizModal(false)}
            >
              <motion.div
                variants={sqModalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
                className="sq-modal"
              >
                <div className="sq-modal-header">
                  <h2 className="sq-modal-title">
                    <FileText className="w-6 h-6" style={{ marginRight: '0.5rem' }} />
                    {selectedQuiz.title}
                  </h2>
                  <button
                    onClick={() => setShowQuizModal(false)}
                    className="sq-close-btn"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="sq-modal-content">
                  <div className="sq-details-grid">
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Subject</span>
                      <span className="sq-detail-value">{selectedQuiz.subject}</span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Date</span>
                      <span className="sq-detail-value">{selectedQuiz.date}</span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Total Marks</span>
                      <span className="sq-detail-value">{selectedQuiz.totalMarks}</span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Time Limit</span>
                      <span className="sq-detail-value">{selectedQuiz.timeLimit} minutes</span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Number of Questions</span>
                      <span className="sq-detail-value">{selectedQuiz.questions}</span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Status</span>
                      <span className="sq-detail-value">
                        <span className="sq-grade-badge sq-grade-excellent">Active</span>
                      </span>
                    </div>
                  </div>

                  <div className="sq-form-section">
                    <h3 className="sq-form-heading">Description</h3>
                    <p className="sq-detail-value">{selectedQuiz.description}</p>
                  </div>

                  <div className="sq-form-section">
                    <h3 className="sq-form-heading">Instructions</h3>
                    <p className="sq-detail-value">{selectedQuiz.instructions}</p>
                  </div>

                  {selectedQuiz.files && selectedQuiz.files.length > 0 && (
                    <div className="sq-files-section">
                      <h3 className="sq-form-heading">Attached Files</h3>
                      {selectedQuiz.files.map((file, index) => (
                        <div key={index} className="sq-file-item">
                          <span className="sq-file-name">
                            <FileText className="w-4 h-4" />
                            {file}
                          </span>
                          <button 
                            className="sq-download-btn"
                            onClick={() => handleDownloadQuiz(selectedQuiz)}
                          >
                            <Download className="w-4 h-4" />
                            Download
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="sq-modal-footer">
                    <button className="sq-btn-outline" onClick={() => setShowQuizModal(false)}>
                      Close
                    </button>
                    <button 
                      className="sq-btn-success"
                      onClick={() => handleDownloadQuiz(selectedQuiz)}
                    >
                      <Download className="w-4 h-4" />
                      Download Quiz
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Participant Details Modal */}
        <AnimatePresence>
          {sqShowParticipantModal && selectedParticipant && (
            <motion.div
              variants={sqOverlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="sq-modal-overlay"
              onClick={() => setShowParticipantModal(false)}
            >
              <motion.div
                variants={sqModalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
                className="sq-modal"
              >
                <div className="sq-modal-header">
                  <h2 className="sq-modal-title">
                    <User className="w-6 h-6" style={{ marginRight: '0.5rem' }} />
                    {selectedParticipant.name}
                  </h2>
                  <button
                    onClick={() => setShowParticipantModal(false)}
                    className="sq-close-btn"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="sq-modal-content">
                  <div className="sq-details-grid">
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Roll Number</span>
                      <span className="sq-detail-value">{selectedParticipant.rollNo}</span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Class</span>
                      <span className="sq-detail-value">{selectedParticipant.class}</span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Status</span>
                      <span className="sq-detail-value">
                        <span className={`sq-grade-badge ${
                          selectedParticipant.status === 'Submitted' ? 'sq-grade-excellent' : 'sq-grade-pending'
                        }`}>
                          {selectedParticipant.status}
                        </span>
                      </span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Submission Date</span>
                      <span className="sq-detail-value">
                        {selectedParticipant.submissionDate || 'Not submitted'}
                      </span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Marks Obtained</span>
                      <span className="sq-detail-value">
                        {selectedParticipant.marks ? `${selectedParticipant.marks}/${selectedParticipant.totalMarks}` : 'Not graded'}
                      </span>
                    </div>
                    <div className="sq-detail-item">
                      <span className="sq-detail-label">Grade</span>
                      <span className="sq-detail-value">
                        {selectedParticipant.grade ? (
                          <span className="sq-grade-badge sq-grade-good">
                            {selectedParticipant.grade}
                          </span>
                        ) : (
                          'Not graded'
                        )}
                      </span>
                    </div>
                  </div>

                  {selectedParticipant.feedback && (
                    <div className="sq-form-section">
                      <h3 className="sq-form-heading">Teacher Feedback</h3>
                      <p className="sq-detail-value">{selectedParticipant.feedback}</p>
                    </div>
                  )}

                  <div className="sq-participant-actions">
                    <button 
                      className="sq-download-btn"
                      onClick={() => handleDownloadParticipant(selectedParticipant)}
                    >
                      <Download className="w-4 h-4" />
                      Download Result
                    </button>
                    <button 
                      className="sq-edit-btn"
                      onClick={() => handleEditParticipant(selectedParticipant)}
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit Grade
                    </button>
                    <button 
                      className="sq-delete-btn"
                      onClick={() => handleDeleteParticipant(selectedParticipant)}
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete Record
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Schedule Quiz Modal */}
        <AnimatePresence>
          {sqShowScheduleModal && (
            <motion.div
              variants={sqOverlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="sq-modal-overlay"
              onClick={() => setShowScheduleModal(false)}
            >
              <motion.div
                variants={sqModalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
                className="sq-modal"
              >
                {/* Modal Header */}
                <div className="sq-modal-header">
                  <h2 className="sq-modal-title">Schedule Quiz</h2>
                  <button
                    onClick={() => setShowScheduleModal(false)}
                    className="sq-close-btn"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="sq-modal-content">
                  <div className="sq-form-section">
                    <h3 className="sq-form-heading">Quiz Details</h3>
                    
                    <div className="sq-form-group">
                      <label className="sq-label">Quiz Title</label>
                      <input
                        type="text"
                        placeholder="Enter quiz title"
                        className="sq-input"
                      />
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Description/Instructions</label>
                      <textarea
                        placeholder="Enter description or instructions"
                        className="sq-textarea"
                      />
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Subject</label>
                      <select className="sq-select">
                        <option value="">Select subject</option>
                        <option value="math">Mathematics</option>
                        <option value="science">Science</option>
                        <option value="english">English</option>
                        <option value="history">History</option>
                      </select>
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Class & Section</label>
                      <select className="sq-select">
                        <option value="">Select class & section</option>
                        <option value="10a">Class 10A</option>
                        <option value="10b">Class 10B</option>
                        <option value="11a">Class 11A</option>
                        <option value="11b">Class 11B</option>
                      </select>
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Quiz Type</label>
                      <input
                        type="text"
                        placeholder="Enter quiz type"
                        className="sq-input"
                      />
                    </div>
                  </div>

                  <div className="sq-form-section">
                    <h3 className="sq-form-heading">Schedule Settings</h3>
                    
                    <div className="sq-form-group">
                      <label className="sq-label">Start Date & Time</label>
                      <input
                        type="datetime-local"
                        placeholder="Select date and time"
                        className="sq-input"
                      />
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">End Date & Time</label>
                      <input
                        type="datetime-local"
                        placeholder="Select date and time"
                        className="sq-input"
                      />
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Time Limit</label>
                      <input
                        type="number"
                        placeholder="Enter time limit (in minutes)"
                        className="sq-input"
                      />
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Quiz Mode</label>
                      <input
                        type="text"
                        placeholder="Enter quiz mode"
                        className="sq-input"
                      />
                    </div>
                  </div>

                  <div className="sq-form-section">
                    <h3 className="sq-form-heading">Add Questions</h3>
                    
                    <button className="sq-btn-outline" style={{ marginBottom: '1rem' }}>
                      Add Questions
                    </button>

                    <button className="sq-btn-success" style={{ marginBottom: '1rem' }}>
                      Import from Question Bank
                    </button>

                    <div className="sq-question-types">
                      <button
                        onClick={() => setQuizType('mcq')}
                        className={`sq-question-type-btn ${sqQuizType === 'mcq' ? 'active' : ''}`}
                      >
                        MCQ
                      </button>
                      <button
                        onClick={() => setQuizType('short')}
                        className={`sq-question-type-btn ${sqQuizType === 'short' ? 'active' : ''}`}
                      >
                        Short Answer
                      </button>
                      <button
                        onClick={() => setQuizType('truefalse')}
                        className={`sq-question-type-btn ${sqQuizType === 'truefalse' ? 'active' : ''}`}
                      >
                        True/False
                      </button>
                    </div>
                  </div>

                  <div className="sq-form-section">
                    <h3 className="sq-form-heading">Select Students</h3>
                    
                    <div className="sq-toggle-container">
                      <span className="sq-toggle-label">Assign to All Students</span>
                      <button
                        className={`sq-toggle ${sqInstantResult ? 'active' : ''}`}
                        onClick={() => setInstantResult(!sqInstantResult)}
                      >
                        <div className="sq-toggle-slider" />
                      </button>
                    </div>
                  </div>

                  <div className="sq-form-section">
                    <h3 className="sq-form-heading">Scoring & Result Options</h3>
                    
                    <div className="sq-form-group">
                      <label className="sq-label">Total Marks</label>
                      <input
                        type="number"
                        placeholder="Enter total marks"
                        className="sq-input"
                      />
                    </div>

                    <div className="sq-toggle-container">
                      <span className="sq-toggle-label">Instant Result Show</span>
                      <button
                        className={`sq-toggle ${sqInstantResult ? 'active' : ''}`}
                        onClick={() => setInstantResult(!sqInstantResult)}
                      >
                        <div className="sq-toggle-slider" />
                      </button>
                    </div>

                    <div className="sq-toggle-container">
                      <span className="sq-toggle-label">Allow Review After Submission</span>
                      <button
                        className={`sq-toggle ${sqAllowReview ? 'active' : ''}`}
                        onClick={() => setAllowReview(!sqAllowReview)}
                      >
                        <div className="sq-toggle-slider" />
                      </button>
                    </div>
                  </div>

                  <div className="sq-modal-footer">
                    <button className="sq-btn-outline">
                      Preview Quiz
                    </button>
                    <button className="sq-btn-success">
                      Save as Draft
                    </button>
                  </div>

                  <button className="sq-btn-full">
                    Publish & Schedule Quiz
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Upload Results Modal */}
        <AnimatePresence>
          {sqShowUploadModal && (
            <motion.div
              variants={sqOverlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="sq-modal-overlay"
              onClick={() => setShowUploadModal(false)}
            >
              <motion.div
                variants={sqModalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
                className="sq-modal"
                style={{ maxWidth: '32rem' }}
              >
                {/* Modal Header */}
                <div className="sq-modal-header">
                  <h2 className="sq-modal-title">Upload Results</h2>
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="sq-close-btn"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="sq-modal-content">
                  <div className="sq-form-section">
                    <div className="sq-form-group">
                      <label className="sq-label">Quiz Title</label>
                      <input
                        type="text"
                        placeholder="Enter quiz title"
                        className="sq-input"
                      />
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Description</label>
                      <textarea
                        placeholder="Enter description"
                        className="sq-textarea"
                        style={{ minHeight: '8rem' }}
                      />
                    </div>

                    <div className="sq-upload-section">
                      <span className="sq-upload-label">Attach Sheet</span>
                      <button className="sq-upload-btn">
                        <Upload className="w-4 h-4" />
                        Upload
                      </button>
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Marks</label>
                      <input
                        type="number"
                        placeholder="Enter marks"
                        className="sq-input"
                      />
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Select Class</label>
                      <select className="sq-select">
                        <option value="">Select class</option>
                        <option value="10a">Class 10A</option>
                        <option value="10b">Class 10B</option>
                        <option value="11a">Class 11A</option>
                        <option value="11b">Class 11B</option>
                      </select>
                    </div>

                    <div className="sq-form-group">
                      <label className="sq-label">Select Students</label>
                      <select className="sq-select">
                        <option value="">All students</option>
                        <option value="specific">Specific students</option>
                      </select>
                    </div>
                  </div>

                  <button className="sq-btn-full">
                    Upload Results
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default ExamApp;