import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  Award, 
  TrendingUp, 
  BarChart3, 
  FileText,
  Calendar,
  Clock,
  User,
  Star,
  Target,
  CheckCircle,
  X,
  Filter,
  Bookmark,
  Eye,
  BarChart2
} from 'lucide-react';
import { Pie, Bar, Line } from 'react-chartjs-2';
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
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const MyGrades = () => {
  const [selectedSemester, setSelectedSemester] = useState('semester1');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [expandedSubject, setExpandedSubject] = useState(null);
  const [expandedReport, setExpandedReport] = useState(null);
  const [showGradeModal, setShowGradeModal] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [activeView, setActiveView] = useState('overview');

  // Color constants
  const colors = {
    primary: '#4a6a27',
    secondary: '#8bc34a',
    light: '#f8faf7',
    dark: '#1a1a1a',
    white: '#ffffff'
  };

  // Sample data
  const studentData = {
    name: "Alex Johnson",
    grade: "Grade 10",
    studentId: "STU2024001",
    cgpa: 3.8,
    totalSubjects: 8,
    gradePoints: 30.4,
    classRank: 5,
    totalStudents: 150,
    attendance: 92
  };

  const semesters = {
    semester1: {
      name: "Semester 1 - 2024",
      subjects: [
        {
          id: 1,
          name: "Mathematics",
          code: "MATH101",
          teacher: "Mr. Rajesh Kumar",
          grade: "A",
          points: 4.0,
          credits: 4,
          attendance: 94,
          assignments: [
            { name: "Algebra Basics", score: 45, total: 50, grade: "A", date: "2024-01-15" },
            { name: "Geometry Quiz", score: 42, total: 50, grade: "A-", date: "2024-02-10" }
          ],
          tests: [
            { name: "Mid-Term Exam", score: 88, total: 100, grade: "B+", date: "2024-03-01" },
            { name: "Final Exam", score: 92, total: 100, grade: "A-", date: "2024-04-15" }
          ],
          performance: {
            homework: 95,
            quizzes: 88,
            projects: 92,
            participation: 90
          }
        },
        {
          id: 2,
          name: "Science",
          code: "SCI101",
          teacher: "Ms. Priya Sharma",
          grade: "A-",
          points: 3.7,
          credits: 4,
          attendance: 89,
          assignments: [
            { name: "Physics Lab Report", score: 48, total: 50, grade: "A", date: "2024-01-20" },
            { name: "Chemistry Experiment", score: 46, total: 50, grade: "A-", date: "2024-02-15" }
          ],
          tests: [
            { name: "Science Mid-Term", score: 85, total: 100, grade: "B+", date: "2024-03-05" },
            { name: "Final Science Exam", score: 90, total: 100, grade: "A-", date: "2024-04-20" }
          ],
          performance: {
            homework: 92,
            quizzes: 85,
            projects: 88,
            participation: 87
          }
        },
        {
          id: 3,
          name: "English Literature",
          code: "ENG201",
          teacher: "Dr. Sarah Wilson",
          grade: "B+",
          points: 3.3,
          credits: 3,
          attendance: 96,
          assignments: [
            { name: "Shakespeare Essay", score: 43, total: 50, grade: "B+", date: "2024-01-25" },
            { name: "Poetry Analysis", score: 41, total: 50, grade: "B", date: "2024-02-20" }
          ],
          tests: [
            { name: "Literature Mid-Term", score: 82, total: 100, grade: "B", date: "2024-03-10" },
            { name: "Final Literature Exam", score: 86, total: 100, grade: "B+", date: "2024-04-25" }
          ],
          performance: {
            homework: 88,
            quizzes: 82,
            projects: 85,
            participation: 94
          }
        },
        {
          id: 4,
          name: "Computer Science",
          code: "CS101",
          teacher: "Mr. David Chen",
          grade: "A",
          points: 4.0,
          credits: 4,
          attendance: 91,
          assignments: [
            { name: "Python Programming", score: 49, total: 50, grade: "A+", date: "2024-01-30" },
            { name: "Web Development", score: 47, total: 50, grade: "A", date: "2024-02-25" }
          ],
          tests: [
            { name: "CS Mid-Term", score: 94, total: 100, grade: "A", date: "2024-03-15" },
            { name: "Final CS Exam", score: 96, total: 100, grade: "A+", date: "2024-04-30" }
          ],
          performance: {
            homework: 98,
            quizzes: 94,
            projects: 96,
            participation: 89
          }
        }
      ]
    },
    semester2: {
      name: "Semester 2 - 2024",
      subjects: [
        {
          id: 5,
          name: "Physics",
          code: "PHY201",
          teacher: "Dr. Robert Brown",
          grade: "A-",
          points: 3.7,
          credits: 4,
          attendance: 88,
          assignments: [],
          tests: [],
          performance: {
            homework: 90,
            quizzes: 86,
            projects: 88,
            participation: 85
          }
        },
        {
          id: 6,
          name: "Chemistry",
          code: "CHEM201",
          teacher: "Ms. Anjali Patel",
          grade: "B+",
          points: 3.3,
          credits: 4,
          attendance: 90,
          assignments: [],
          tests: [],
          performance: {
            homework: 87,
            quizzes: 83,
            projects: 85,
            participation: 88
          }
        }
      ]
    }
  };

  const performanceReports = [
    {
      id: 1,
      subject: "Mathematics",
      title: "Mid-Term Progress Report",
      date: "2024-03-01",
      type: "Progress Report",
      summary: "Strong performance in algebra, needs improvement in geometry",
      details: {
        strengths: ["Algebra concepts", "Problem solving", "Logical reasoning"],
        improvements: ["Geometry proofs", "Time management"],
        recommendations: ["Practice geometry daily", "Focus on proof techniques"]
      }
    },
    {
      id: 2,
      subject: "Science",
      title: "Science Fair Evaluation",
      date: "2024-02-15",
      type: "Project Evaluation",
      summary: "Excellent project execution and presentation skills",
      details: {
        strengths: ["Experimental design", "Data analysis", "Presentation"],
        improvements: ["Theoretical background", "Citation format"],
        recommendations: ["Read additional research papers", "Improve citation style"]
      }
    }
  ];

  // Chart data with green theme
  const performanceChartData = {
    labels: ['Mathematics', 'Science', 'English', 'Computer Science', 'Physics', 'Chemistry'],
    datasets: [
      {
        data: [95, 88, 82, 96, 86, 83],
        backgroundColor: [
          colors.primary,
          colors.secondary,
          '#6b8c42',
          '#9ccc65',
          '#aed581',
          '#c5e1a5'
        ],
        borderColor: colors.white,
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          boxWidth: 12,
          font: {
            size: 11
          },
          color: colors.dark
        }
      },
    },
    maintainAspectRatio: false,
  };

  const filteredSubjects = semesters[selectedSemester].subjects.filter(
    subject => selectedSubject === 'all' || subject.id === parseInt(selectedSubject)
  );

  const handleViewGrade = (subject) => {
    setSelectedGrade(subject);
    setShowGradeModal(true);
  };

  const handleDownloadReport = () => {
    alert('Downloading report...');
  };

  const getGradeColor = (grade) => {
    switch(grade) {
      case 'A+': case 'A': return `text-[${colors.primary}] bg-[#f0f7e9] border-[${colors.secondary}]`;
      case 'A-': case 'B+': return 'text-[#689f38] bg-[#f1f8e9] border-[#aed581]';
      case 'B': case 'B-': return 'text-[#ffa000] bg-[#fff8e1] border-[#ffd54f]';
      case 'C+': case 'C': return 'text-[#f57c00] bg-[#fff3e0] border-[#ffb74d]';
      default: return 'text-[#d32f2f] bg-[#ffebee] border-[#ef9a9a]';
    }
  };

  const navigationItems = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'subjects', label: 'Subjects', icon: BookOpen },
    { id: 'reports', label: 'Reports', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white border-b border-gray-100 sticky top-0 z-40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#4a6a27] rounded-xl flex items-center justify-center">
                <Award className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-[#1a1a1a]">MyGrades</h1>
                <p className="text-gray-600 text-sm">Academic Performance Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="font-semibold text-[#1a1a1a]">{studentData.name}</p>
                <p className="text-gray-600 text-sm">{studentData.studentId}</p>
              </div>
              <div className="w-10 h-10 bg-[#f8faf7] rounded-lg flex items-center justify-center border">
                <User className="text-[#4a6a27]" size={20} />
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Navigation Tabs */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap  gap-1 bg-[#f8faf7] rounded-2xl p-1 mb-8"
        >
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all flex-1 justify-center ${
                  activeView === item.id
                    ? 'bg-white text-[#4a6a27] shadow-sm'
                    : 'text-gray-600 hover:text-[#4a6a27]'
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-gray-100 p-6 mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex items-center gap-3">
              <Filter size={20} className="text-[#4a6a27]" />
              <span className="font-semibold text-[#1a1a1a]">Filters</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 flex-1 lg:flex-auto lg:justify-end">
              <select
                value={selectedSemester}
                onChange={(e) => setSelectedSemester(e.target.value)}
                className="px-4 py-3 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4a6a27] focus:border-transparent bg-white flex-1"
              >
                <option value="semester1">Semester 1 - 2024</option>
                <option value="semester2">Semester 2 - 2024</option>
              </select>

              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-4 py-3 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#4a6a27] focus:border-transparent bg-white flex-1"
              >
                <option value="all">All Subjects</option>
                {semesters[selectedSemester].subjects.map(subject => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleDownloadReport}
              className="px-6 py-3 bg-[#4a6a27] text-white rounded-xl hover:bg-[#3a5520] transition-colors flex items-center gap-2 justify-center font-medium"
            >
              <Download size={18} />
              <span>Export Report</span>
            </button>
          </div>
        </motion.div>

        {/* Overview Section */}
        <AnimatePresence mode="wait">
          {activeView === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: Award,
                    label: "CGPA",
                    value: studentData.cgpa,
                    description: "Cumulative Grade Point Average"
                  },
                  {
                    icon: BookOpen,
                    label: "Total Subjects",
                    value: studentData.totalSubjects,
                    description: "Enrolled this semester"
                  },
                  {
                    icon: TrendingUp,
                    label: "Class Rank",
                    value: `#${studentData.classRank}`,
                    description: `Out of ${studentData.totalStudents} students`
                  },
                  {
                    icon: User,
                    label: "Attendance",
                    value: `${studentData.attendance}%`,
                    description: "Overall attendance rate"
                  }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <stat.icon className="text-[#4a6a27]" size={24} />
                      <div className="w-8 h-8 bg-[#f8faf7] rounded-lg flex items-center justify-center">
                        <Bookmark className="text-[#8bc34a]" size={16} />
                      </div>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-[#1a1a1a] mb-1">{stat.value}</p>
                      <p className="font-semibold text-[#1a1a1a] mb-2">{stat.label}</p>
                      <p className="text-sm text-gray-600">{stat.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Chart Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-2xl border border-gray-100 p-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <BarChart3 className="text-[#4a6a27]" size={24} />
                    <h2 className="text-xl font-bold text-[#1a1a1a]">Subject Performance</h2>
                  </div>
                  <div className="h-80">
                    <Pie data={performanceChartData} options={chartOptions} />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white rounded-2xl border border-gray-100 "
                >
                  <div className="flex items-center gap-3 mb-6">
                    <TrendingUp className="text-[#4a6a27]" size={24} />
                    <h2 className="text-xl font-bold text-[#1a1a1a]">Quick Overview</h2>
                  </div>
                  <div className="space-y-4">
                    {filteredSubjects.slice(0, 4).map((subject, index) => (
                      <div key={subject.id} className="flex items-center justify-between p-4 bg-[#f8faf7] rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#4a6a27] rounded-lg flex items-center justify-center">
                            <BookOpen className="text-white" size={18} />
                          </div>
                          <div>
                            <p className="font-semibold text-[#1a1a1a]">{subject.name}</p>
                            <p className="text-sm text-gray-600">{subject.teacher}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-[#1a1a1a] text-lg">{subject.grade}</p>
                          <p className="text-sm text-gray-600">{subject.points} GP</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subjects Section */}
        <AnimatePresence>
          {activeView === 'subjects' && (
            <motion.div
              key="subjects"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-[#1a1a1a]">Subject Details</h2>
                <span className="text-sm text-gray-600 bg-[#f8faf7] px-3 py-1 rounded-full">
                  {filteredSubjects.length} subjects
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredSubjects.map((subject, index) => (
                  <motion.div
                    key={subject.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#4a6a27] rounded-xl flex items-center justify-center">
                          <BookOpen className="text-white" size={20} />
                        </div>
                        <div>
                          <h3 className="font-bold text-[#1a1a1a] text-lg">{subject.name}</h3>
                          <p className="text-sm text-gray-600">{subject.code}</p>
                        </div>
                      </div>
                      <div className={`px-3 py-1 rounded-full border-2 text-sm font-bold ${getGradeColor(subject.grade)}`}>
                        {subject.grade}
                      </div>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Teacher:</span>
                        <span className="font-medium text-[#1a1a1a]">{subject.teacher}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Credits:</span>
                        <span className="font-medium text-[#1a1a1a]">{subject.credits}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Attendance:</span>
                        <span className="font-medium text-[#1a1a1a]">{subject.attendance}%</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleViewGrade(subject)}
                        className="flex-1 bg-[#f8faf7] text-[#4a6a27] py-2 px-3 rounded-lg hover:bg-[#4a6a27] hover:text-white transition-colors flex items-center gap-2 justify-center text-sm font-medium"
                      >
                        <Eye size={16} />
                        View
                      </button>
                      <button
                        onClick={handleDownloadReport}
                        className="flex-1 bg-[#4a6a27] text-white py-2 px-3 rounded-lg hover:bg-[#3a5520] transition-colors flex items-center gap-2 justify-center text-sm font-medium"
                      >
                        <Download size={16} />
                        Report
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reports Section */}
        <AnimatePresence>
          {activeView === 'reports' && (
            <motion.div
              key="reports"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-[#1a1a1a]">Performance Reports</h2>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {performanceReports.map((report, index) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl border border-gray-100   hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-[#8bc34a] rounded-xl flex items-center justify-center">
                          <FileText className="text-white" size={20} />
                        </div>
                        <div>
                          <h3 className="font-bold text-[#1a1a1a] text-lg">{report.title}</h3>
                          <p className="text-sm text-gray-600">{report.subject} • {report.date}</p>
                        </div>
                      </div>
                      <div className="bg-[#f8faf7] text-[#4a6a27] px-2 py-1 rounded-full text-xs font-medium">
                        {report.type}
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4">{report.summary}</p>

                    <div className="space-y-3 mb-4">
                      <div>
                        <h4 className="font-semibold text-[#1a1a1a] text-sm mb-2">Strengths</h4>
                        <div className="flex flex-wrap gap-1">
                          {report.details.strengths.map((strength, idx) => (
                            <span key={idx} className="bg-[#f0f7e9] text-[#4a6a27] px-2 py-1 rounded text-xs">
                              {strength}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={handleDownloadReport}
                      className="w-full bg-[#4a6a27] text-white py-3 rounded-lg hover:bg-[#3a5520] transition-colors flex items-center gap-2 justify-center font-medium"
                    >
                      <Download size={18} />
                      Download Full Report
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Grade Detail Modal */}
      <AnimatePresence>
        {showGradeModal && selectedGrade && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowGradeModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#4a6a27] rounded-xl flex items-center justify-center">
                      <BookOpen className="text-white" size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#1a1a1a]">{selectedGrade.name}</h2>
                      <p className="text-gray-600">{selectedGrade.code} • {selectedGrade.teacher}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowGradeModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-[#f8faf7] rounded-xl">
                    <p className="text-2xl font-bold text-[#4a6a27]">{selectedGrade.grade}</p>
                    <p className="text-sm text-gray-600">Final Grade</p>
                  </div>
                  <div className="text-center p-4 bg-[#f8faf7] rounded-xl">
                    <p className="text-2xl font-bold text-[#4a6a27]">{selectedGrade.points}</p>
                    <p className="text-sm text-gray-600">Grade Points</p>
                  </div>
                  <div className="text-center p-4 bg-[#f8faf7] rounded-xl">
                    <p className="text-2xl font-bold text-[#4a6a27]">{selectedGrade.credits}</p>
                    <p className="text-sm text-gray-600">Credits</p>
                  </div>
                  <div className="text-center p-4 bg-[#f8faf7] rounded-xl">
                    <p className="text-2xl font-bold text-[#4a6a27]">{selectedGrade.attendance}%</p>
                    <p className="text-sm text-gray-600">Attendance</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-[#1a1a1a] text-lg">Performance Breakdown</h3>
                  {Object.entries(selectedGrade.performance).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between p-4 bg-[#f8faf7] rounded-xl">
                      <span className="capitalize text-gray-700 font-medium">{key}</span>
                      <div className="flex items-center gap-3">
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-[#4a6a27] h-2 rounded-full"
                            style={{ width: `${value}%` }}
                          ></div>
                        </div>
                        <span className="font-bold text-[#1a1a1a] w-12 text-right">{value}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 border-t border-gray-100 flex justify-end gap-3">
                <button
                  onClick={() => setShowGradeModal(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                >
                  Close
                </button>
                <button
                  onClick={handleDownloadReport}
                  className="px-6 py-3 bg-[#4a6a27] text-white rounded-xl hover:bg-[#3a5520] transition-colors flex items-center gap-2 font-medium"
                >
                  <Download size={18} />
                  Download Report
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyGrades;