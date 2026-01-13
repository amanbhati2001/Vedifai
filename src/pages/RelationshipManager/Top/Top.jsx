import React, { useState } from 'react';
import { 
  Search, Filter, Calendar, ChevronDown, ChevronRight,
  Star, Users, BookOpen, Target, TrendingUp, Award,
  Clock, Eye, Edit2, MoreVertical, Download, BarChart3,
  CheckCircle, XCircle, AlertCircle, Zap, User, GraduationCap
} from 'lucide-react';

const PerformanceDashboard = () => {
  const [showAllTeachers, setShowAllTeachers] = useState(false);
  const [showAllStudents, setShowAllStudents] = useState(false);
  const [showAllCourses, setShowAllCourses] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All Categories');
  const [filterLevel, setFilterLevel] = useState('All Levels');
  const [filterStatus, setFilterStatus] = useState('Status');
  const [selectedMonth, setSelectedMonth] = useState('October 2023');

  // Top Teachers Data with ranking, rating, sessions
  const teachers = [
    { id: 1, name: 'St. Eaton Sackligest', score: 1.0, rank: 1, rating: 4.9, sessions: 48, students: 156, subject: 'Mathematics', trend: 'up' },
    { id: 2, name: 'Prof. Mark Thompson', score: 1.0, rank: 2, rating: 4.8, sessions: 45, students: 142, subject: 'Physics', trend: 'up' },
    { id: 3, name: 'Sarah Farklin', score: 1.0, rank: 3, rating: 4.7, sessions: 42, students: 138, subject: 'Chemistry', trend: 'stable' },
    { id: 4, name: 'James Villum', score: 1.0, rank: 4, rating: 4.9, sessions: 50, students: 165, subject: 'Computer Science', trend: 'up' },
    { id: 5, name: 'Dr. Emily Chen', score: 0.98, rank: 5, rating: 4.6, sessions: 40, students: 128, subject: 'Biology', trend: 'down' },
    { id: 6, name: 'Prof. Robert Kim', score: 0.96, rank: 6, rating: 4.5, sessions: 38, students: 119, subject: 'Engineering', trend: 'up' },
    { id: 7, name: 'Lisa Wang', score: 0.95, rank: 7, rating: 4.4, sessions: 35, students: 112, subject: 'Economics', trend: 'stable' },
    { id: 8, name: 'David Brown', score: 0.94, rank: 8, rating: 4.3, sessions: 32, students: 98, subject: 'History', trend: 'down' },
    { id: 9, name: 'Maria Garcia', score: 0.93, rank: 9, rating: 4.2, sessions: 30, students: 95, subject: 'Literature', trend: 'up' },
    { id: 10, name: 'Thomas Lee', score: 0.92, rank: 10, rating: 4.1, sessions: 28, students: 88, subject: 'Art', trend: 'stable' }
  ];

  // Top Students Data with rankings and performance metrics
  const students = [
    { id: 1, name: 'Earl Driving', score: '14 vs.', rank: 1, attendance: 98, avgScore: 96, grade: '12th', trend: 'up' },
    { id: 2, name: 'Laura Niles', score: '100%', rank: 2, attendance: 99, avgScore: 98, grade: '11th', trend: 'up' },
    { id: 3, name: 'Annie Kumar', score: '15 vs.', rank: 3, attendance: 95, avgScore: 94, grade: '12th', trend: 'stable' },
    { id: 4, name: 'David Oka', score: '10%', rank: 4, attendance: 96, avgScore: 92, grade: '10th', trend: 'up' },
    { id: 5, name: 'Sophia Williams', score: '13 vs.', rank: 5, attendance: 97, avgScore: 95, grade: '11th', trend: 'up' },
    { id: 6, name: 'Michael Chen', score: '98%', rank: 6, attendance: 96, avgScore: 97, grade: '12th', trend: 'down' },
    { id: 7, name: 'Emma Wilson', score: '12 vs.', rank: 7, attendance: 94, avgScore: 93, grade: '10th', trend: 'stable' },
    { id: 8, name: 'Alex Johnson', score: '95%', rank: 8, attendance: 93, avgScore: 91, grade: '11th', trend: 'up' },
    { id: 9, name: 'Olivia Davis', score: '11 vs.', rank: 9, attendance: 92, avgScore: 90, grade: '12th', trend: 'down' },
    { id: 10, name: 'Noah Martinez', score: '92%', rank: 10, attendance: 91, avgScore: 89, grade: '10th', trend: 'stable' }
  ];

  // Course Management Data - EXACT FROM IMAGE
  const courses = [
    { id: 1, name: 'Frontend with React Development', category: 'Development', level: 'Intermediate', duration: '12 Weeks', batches: 4, status: 'Active', students: 128, code: 'CS-101' },
    { id: 2, name: 'Advanced UI Design', category: 'Design', level: 'Advanced', duration: '8 Weeks', batches: 3, status: 'Active', students: 94, code: 'DSGN-102' },
    { id: 3, name: 'Digital Marketing', category: 'Marketing', level: 'Intermediate', duration: '6 Weeks', batches: 2, status: 'Inactive', students: 12, code: 'MKT-103' },
    { id: 4, name: 'Data Science Bootcamp', category: 'Development', level: 'Intermediate', duration: '24 Weeks', batches: 3, status: 'Active', students: 45, code: 'DS-104' }
  ];

  // Stats - EXACT FROM IMAGE
  const stats = [
    { value: '12.8K', label: 'Total Students', icon: <Users className="w-5 h-5" />, color: 'from-blue-500 to-blue-600' },
    { value: '94', label: 'Active Courses', icon: <BookOpen className="w-5 h-5" />, color: 'from-green-500 to-green-600' },
    { value: '12', label: 'Ongoing Batches', icon: <Target className="w-5 h-5" />, color: 'from-purple-500 to-purple-600' },
    { value: '92%', label: 'Completion Rate', icon: <TrendingUp className="w-5 h-5" />, color: 'from-amber-500 to-amber-600' },
    { value: '$45K', label: 'Revenue', icon: <Award className="w-5 h-5" />, color: 'from-red-500 to-red-600' },
    { value: '4.7', label: 'Avg Rating', icon: <Star className="w-5 h-5" />, color: 'from-indigo-500 to-indigo-600' }
  ];

  const categories = ['All Categories', 'Development', 'Design', 'Marketing', 'Business'];
  const levels = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];

  const months = ['October 2023', 'November 2023', 'December 2023', 'January 2024'];

  const displayedTeachers = showAllTeachers ? teachers : teachers.slice(0, 4);
  const displayedStudents = showAllStudents ? students : students.slice(0, 4);
  const displayedCourses = showAllCourses ? courses : courses.slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Performance Dashboard</h1>
              <p className="text-gray-600 mt-1">Monitor and manage educational performance metrics</p>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
                >
                  {months.map(month => (
                    <option key={month} value={month}>{month}</option>
                  ))}
                </select>
              </div>
              
              <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4" />
                Export Report
              </button>
            </div>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column - Top Performers */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Top Teachers Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Card Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 flex items-center justify-center">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Top Teachers of the Month</h2>
                      <p className="text-gray-600 text-sm">Continuing experience and educational workshops</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAllTeachers(!showAllTeachers)}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    {showAllTeachers ? 'Show Less' : 'View All'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Teachers Grid */}
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {displayedTeachers.map((teacher) => (
                    <div key={teacher.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all duration-300">
                      {/* Rank Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                          teacher.rank === 1 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                          teacher.rank === 2 ? 'bg-gradient-to-r from-gray-400 to-gray-500' :
                          teacher.rank === 3 ? 'bg-gradient-to-r from-amber-700 to-amber-800' :
                          'bg-gradient-to-r from-gray-300 to-gray-400'
                        }`}>
                          #{teacher.rank}
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold text-gray-900">{teacher.score}</div>
                          <div className="text-xs text-gray-500">Score</div>
                        </div>
                      </div>

                      {/* Teacher Info */}
                      <div className="mb-4">
                        <h3 className="font-bold text-gray-900 text-lg mb-1">{teacher.name}</h3>
                        <p className="text-sm text-gray-600">{teacher.subject}</p>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                            <span className="font-bold text-gray-900">{teacher.rating}</span>
                          </div>
                          <div className="text-xs text-gray-500">Rating</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Clock className="w-4 h-4 text-blue-500" />
                            <span className="font-bold text-gray-900">{teacher.sessions}</span>
                          </div>
                          <div className="text-xs text-gray-500">Sessions</div>
                        </div>
                        
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Users className="w-4 h-4 text-green-500" />
                            <span className="font-bold text-gray-900">{teacher.students}</span>
                          </div>
                          <div className="text-xs text-gray-500">Students</div>
                        </div>
                      </div>

                      {/* Trend Indicator */}
                      <div className="mt-4 pt-3 border-t border-gray-100">
                        <div className={`flex items-center gap-1 text-xs font-medium ${
                          teacher.trend === 'up' ? 'text-green-600' :
                          teacher.trend === 'down' ? 'text-red-600' : 'text-amber-600'
                        }`}>
                          {teacher.trend === 'up' ? '↗️ Upward Trend' :
                           teacher.trend === 'down' ? '↘️ Downward Trend' : '➡️ Stable'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Students Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Card Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Top Students of the Month</h2>
                      <p className="text-gray-600 text-sm">Academic excellence and consistent performance</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAllStudents(!showAllStudents)}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    {showAllStudents ? 'Show Less' : 'View All'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Students Grid */}
              <div className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {displayedStudents.map((student) => (
                    <div key={student.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-all duration-300">
                      {/* Rank Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                          student.rank <= 3 ? 'text-white' : 'text-gray-800'
                        } ${
                          student.rank === 1 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                          student.rank === 2 ? 'bg-gradient-to-r from-gray-400 to-gray-500' :
                          student.rank === 3 ? 'bg-gradient-to-r from-amber-700 to-amber-800' :
                          'bg-gradient-to-r from-gray-200 to-gray-300'
                        }`}>
                          #{student.rank}
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-gray-900">{student.score}</div>
                          <div className="text-xs text-gray-500">Performance</div>
                        </div>
                      </div>

                      {/* Student Info */}
                      <div className="mb-4">
                        <h3 className="font-bold text-gray-900 text-lg mb-1">{student.name}</h3>
                        <p className="text-sm text-gray-600">{student.grade} Grade</p>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Attendance</div>
                          <div className="flex items-center gap-2">
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-green-500 rounded-full"
                                style={{ width: `${student.attendance}%` }}
                              />
                            </div>
                            <span className="font-bold text-gray-900 text-sm">{student.attendance}%</span>
                          </div>
                        </div>
                        
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Avg Score</div>
                          <div className="flex items-center gap-2">
                            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-blue-500 rounded-full"
                                style={{ width: `${student.avgScore}%` }}
                              />
                            </div>
                            <span className="font-bold text-gray-900 text-sm">{student.avgScore}%</span>
                          </div>
                        </div>
                      </div>

                      {/* Trend Indicator */}
                      <div className="mt-4 pt-3 border-t border-gray-100">
                        <div className={`flex items-center gap-1 text-xs font-medium ${
                          student.trend === 'up' ? 'text-green-600' :
                          student.trend === 'down' ? 'text-red-600' : 'text-amber-600'
                        }`}>
                          {student.trend === 'up' ? '↗️ Consistent Improvement' :
                           student.trend === 'down' ? '↘️ Needs Attention' : '➡️ Stable Performance'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Course Management */}
          <div className="space-y-6">
            {/* Course Management Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              {/* Card Header */}
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Course Management</h2>
                      <p className="text-gray-600 text-sm">Manage your educational curriculum</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAllCourses(!showAllCourses)}
                    className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    {showAllCourses ? 'Show Less' : 'View All'}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Stats Section */}
              <div className="p-6 border-b border-gray-200">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="bg-gray-50 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${stat.color} text-white`}>
                          {stat.icon}
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      </div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Filter Section */}
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5 text-gray-500" />
                  Filter & Search
                </h3>

                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search course name or code"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    <select
                      value={filterCategory}
                      onChange={(e) => setFilterCategory(e.target.value)}
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {categories.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>

                    <select
                      value={filterLevel}
                      onChange={(e) => setFilterLevel(e.target.value)}
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {levels.map(level => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>

                    <select
                      value={filterStatus}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Status">Status</option>
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Draft">Draft</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Courses List */}
              <div className="p-6">
                <div className="space-y-4">
                  {displayedCourses.map((course) => (
                    <div key={course.id} className="border border-gray-200 rounded-xl p-4 hover:shadow-sm transition-all">
                      {/* Course Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900 text-sm">{course.name}</h4>
                          <p className="text-xs text-gray-500">Code: {course.code}</p>
                        </div>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                          course.status === 'Active' ? 'bg-green-100 text-green-700' :
                          course.status === 'Inactive' ? 'bg-red-100 text-red-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${
                            course.status === 'Active' ? 'bg-green-500' :
                            course.status === 'Inactive' ? 'bg-red-500' :
                            'bg-gray-500'
                          }`} />
                          {course.status}
                        </span>
                      </div>

                      {/* Course Details */}
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="text-gray-500 mb-1">Category</div>
                          <div className="font-medium text-gray-900">{course.category}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 mb-1">Level</div>
                          <div className="font-medium text-gray-900">{course.level}</div>
                        </div>
                        <div>
                          <div className="text-gray-500 mb-1">Duration</div>
                          <div className="font-medium text-gray-900 flex items-center gap-1">
                            <Clock className="w-3 h-3 text-gray-400" />
                            {course.duration}
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-500 mb-1">Batches</div>
                          <div className="font-medium text-gray-900">{course.batches}</div>
                        </div>
                      </div>

                      {/* Students Count */}
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Users className="w-4 h-4 text-gray-400" />
                            {course.students} students enrolled
                          </div>
                          <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div>
                      Showing {displayedCourses.length} of {courses.length} courses
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      Manage All Courses →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceDashboard;