import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Eye, Edit2, Trash2, Search, Filter, Calendar, Users, Clock, BookOpen, Download, MoreVertical, ChevronDown, Star, TrendingUp, BarChart3 } from 'lucide-react';

const CourseManagement = () => {
  const [courses, setCourses] = useState([
    {
      id: 1,
      name: 'Fullstack Web Development',
      code: 'CS-101',
      category: 'Development',
      level: 'Beginner',
      mode: 'Online',
      duration: 12,
      sessions: 48,
      students: 463,
      batches: 5,
      seats: 30,
      status: 'ACTIVE',
      rating: 4.8,
      revenue: 18520,
      description: 'Comprehensive full-stack development course covering frontend and backend technologies.',
      createdDate: '2024-01-15',
      instructor: 'John Smith',
      lastUpdated: '2024-03-15'
    },
    {
      id: 2,
      name: 'Advanced UI/UX Design',
      code: 'DSGN-102',
      category: 'Design',
      level: 'Advanced',
      mode: 'Hybrid',
      duration: 8,
      sessions: 32,
      students: 85,
      batches: 2,
      seats: 25,
      status: 'READY',
      rating: 4.6,
      revenue: 4250,
      description: 'Advanced UI/UX design principles and modern design tools.',
      createdDate: '2024-02-10',
      instructor: 'Emma Wilson',
      lastUpdated: '2024-03-10'
    },
    {
      id: 3,
      name: 'Digital Marketing Mastery',
      code: 'MKT-103',
      category: 'Marketing',
      level: 'Intermediate',
      mode: 'Online',
      duration: 6,
      sessions: 24,
      students: 0,
      batches: 1,
      seats: 40,
      status: 'INACTIVE',
      rating: 0,
      revenue: 0,
      description: 'Learn digital marketing strategies and tools for modern businesses.',
      createdDate: '2024-03-05',
      instructor: 'Michael Brown',
      lastUpdated: '2024-03-05'
    },
    {
      id: 4,
      name: 'Data Science Bootcamp',
      code: 'DS-104',
      category: 'Development',
      level: 'Beginner',
      mode: 'Offline',
      duration: 24,
      sessions: 96,
      students: 1,
      batches: 3,
      seats: 20,
      status: 'ACTIVE',
      rating: 4.9,
      revenue: 7200,
      description: 'Intensive data science bootcamp covering Python, ML, and data analysis.',
      createdDate: '2024-01-20',
      instructor: 'Sarah Johnson',
      lastUpdated: '2024-03-18'
    },
    {
      id: 5,
      name: 'Mobile App Development',
      code: 'MOB-105',
      category: 'Development',
      level: 'Intermediate',
      mode: 'Hybrid',
      duration: 10,
      sessions: 40,
      students: 152,
      batches: 4,
      seats: 25,
      status: 'ACTIVE',
      rating: 4.7,
      revenue: 9120,
      description: 'Build native and cross-platform mobile applications.',
      createdDate: '2024-02-28',
      instructor: 'Robert Chen',
      lastUpdated: '2024-03-20'
    },
    {
      id: 6,
      name: 'Business Analytics',
      code: 'BA-106',
      category: 'Business',
      level: 'Advanced',
      mode: 'Online',
      duration: 8,
      sessions: 32,
      students: 67,
      batches: 2,
      seats: 35,
      status: 'READY',
      rating: 4.5,
      revenue: 4020,
      description: 'Data-driven decision making and business intelligence.',
      createdDate: '2024-03-12',
      instructor: 'Lisa Wang',
      lastUpdated: '2024-03-19'
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterLevel, setFilterLevel] = useState('All');
  const [filterMode, setFilterMode] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [expandedRow, setExpandedRow] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    category: '',
    level: '',
    description: '',
    duration: '',
    sessions: '',
    mode: '',
    batchSize: '',
    seatCapacity: '',
    instructor: '',
    rating: '',
    revenue: ''
  });

  const categories = ['Development', 'Design', 'Marketing', 'Business', 'Technology'];
  const levels = ['Beginner', 'Intermediate', 'Advanced'];
  const modes = ['Online', 'Offline', 'Hybrid'];
  const instructors = ['John Smith', 'Emma Wilson', 'Michael Brown', 'Sarah Johnson', 'Robert Chen', 'Lisa Wang'];
  const statuses = ['ACTIVE', 'INACTIVE', 'READY'];

  const handleOpenModal = (mode, course = null) => {
    setModalMode(mode);
    setSelectedCourse(course);
    if (course) {
      setFormData({
        name: course.name,
        code: course.code,
        category: course.category,
        level: course.level,
        description: course.description,
        duration: course.duration.toString(),
        sessions: course.sessions.toString(),
        mode: course.mode,
        batchSize: course.batches.toString(),
        seatCapacity: course.seats.toString(),
        instructor: course.instructor || '',
        rating: course.rating?.toString() || '',
        revenue: course.revenue?.toString() || ''
      });
    } else {
      setFormData({
        name: '',
        code: '',
        category: '',
        level: '',
        description: '',
        duration: '',
        sessions: '',
        mode: '',
        batchSize: '',
        seatCapacity: '',
        instructor: '',
        rating: '',
        revenue: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCourse(null);
    setFormData({
      name: '',
      code: '',
      category: '',
      level: '',
      description: '',
      duration: '',
      sessions: '',
      mode: '',
      batchSize: '',
      seatCapacity: '',
      instructor: '',
      rating: '',
      revenue: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (modalMode === 'edit' && selectedCourse) {
      setCourses(prev => prev.map(course => 
        course.id === selectedCourse.id 
          ? { 
              ...course, 
              name: formData.name,
              code: formData.code,
              category: formData.category,
              level: formData.level,
              description: formData.description,
              duration: parseInt(formData.duration),
              sessions: parseInt(formData.sessions),
              mode: formData.mode,
              batches: parseInt(formData.batchSize),
              seats: parseInt(formData.seatCapacity),
              instructor: formData.instructor,
              rating: parseFloat(formData.rating) || 0,
              revenue: parseFloat(formData.revenue) || 0,
              lastUpdated: new Date().toISOString().split('T')[0]
            }
          : course
      ));
    } else {
      const newCourse = {
        id: courses.length + 1,
        name: formData.name,
        code: formData.code,
        category: formData.category,
        level: formData.level,
        description: formData.description,
        duration: parseInt(formData.duration),
        sessions: parseInt(formData.sessions),
        mode: formData.mode,
        batches: parseInt(formData.batchSize),
        seats: parseInt(formData.seatCapacity),
        students: 0,
        status: 'INACTIVE',
        rating: parseFloat(formData.rating) || 0,
        revenue: parseFloat(formData.revenue) || 0,
        createdDate: new Date().toISOString().split('T')[0],
        lastUpdated: new Date().toISOString().split('T')[0],
        instructor: formData.instructor
      };
      setCourses(prev => [...prev, newCourse]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      setCourses(prev => prev.filter(course => course.id !== id));
      if (selectedCourse?.id === id) {
        handleCloseModal();
      }
    }
  };

  const handleToggleStatus = (id) => {
    setCourses(prev => prev.map(course => {
      if (course.id === id) {
        const newStatus = course.status === 'ACTIVE' ? 'INACTIVE' : 
                         course.status === 'INACTIVE' ? 'READY' : 'ACTIVE';
        return { ...course, status: newStatus };
      }
      return course;
    }));
  };

  const handleSaveAsDraft = () => {
    const draftCourse = {
      id: courses.length + 1,
      name: formData.name,
      code: formData.code,
      category: formData.category,
      level: formData.level,
      description: formData.description,
      duration: parseInt(formData.duration),
      sessions: parseInt(formData.sessions),
      mode: formData.mode,
      batches: parseInt(formData.batchSize),
      seats: parseInt(formData.seatCapacity),
      students: 0,
      status: 'INACTIVE',
      rating: 0,
      revenue: 0,
      createdDate: new Date().toISOString().split('T')[0],
      lastUpdated: new Date().toISOString().split('T')[0],
      instructor: formData.instructor
    };
    setCourses(prev => [...prev, draftCourse]);
    handleCloseModal();
  };

  const handlePublishCourse = () => {
    if (selectedCourse) {
      setCourses(prev => prev.map(course => 
        course.id === selectedCourse.id 
          ? { ...course, status: 'ACTIVE' }
          : course
      ));
      handleCloseModal();
    }
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.instructor?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || course.category === filterCategory;
    const matchesLevel = filterLevel === 'All' || course.level === filterLevel;
    const matchesMode = filterMode === 'All' || course.mode === filterMode;
    const matchesStatus = filterStatus === 'All' || course.status === filterStatus;
    return matchesSearch && matchesCategory && matchesLevel && matchesMode && matchesStatus;
  });

  const stats = {
    total: courses.length,
    active: courses.filter(c => c.status === 'ACTIVE').length,
    ready: courses.filter(c => c.status === 'READY').length,
    drafts: courses.filter(c => c.status === 'INACTIVE').length,
    totalStudents: courses.reduce((sum, course) => sum + course.students, 0),
    totalRevenue: courses.reduce((sum, course) => sum + course.revenue, 0),
    avgRating: courses.filter(c => c.rating > 0).reduce((sum, course) => sum + course.rating, 0) / 
               courses.filter(c => c.rating > 0).length || 0
  };

  const getEnrollmentPercentage = (course) => {
    if (course.batches === 0 || course.seats === 0) return 0;
    return Math.round((course.students / (course.batches * course.seats)) * 100);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'ACTIVE': return { bg: '#e8f5e9', text: '#4A6A27', border: '#c8e6c9' };
      case 'INACTIVE': return { bg: '#f5f5f5', text: '#757575', border: '#e0e0e0' };
      case 'READY': return { bg: '#e3f2fd', text: '#1565c0', border: '#bbdefb' };
      default: return { bg: '#f5f5f5', text: '#424242', border: '#e0e0e0' };
    }
  };

  const getLevelColor = (level) => {
    switch(level) {
      case 'Beginner': return { bg: '#e8f5e9', text: '#4A6A27' };
      case 'Intermediate': return { bg: '#fff3e0', text: '#ef6c00' };
      case 'Advanced': return { bg: '#f3e5f5', text: '#7b1fa2' };
      default: return { bg: '#f5f5f5', text: '#424242' };
    }
  };

  const getModeColor = (mode) => {
    switch(mode) {
      case 'Online': return { bg: '#e3f2fd', text: '#1565c0' };
      case 'Offline': return { bg: '#fce4ec', text: '#c2185b' };
      case 'Hybrid': return { bg: '#f3e5f5', text: '#7b1fa2' };
      default: return { bg: '#f5f5f5', text: '#424242' };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Course Management</h1>
              <p className="text-gray-600 mt-1">Manage and monitor all educational courses in the system</p>
            </div>
            <div className="flex items-center gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Download className="w-4 h-4" />
                Export
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOpenModal('add')}
                className="flex items-center gap-2 px-6 py-2.5 bg-[#4A6A27] text-white rounded-lg hover:bg-[#3a551f] transition-colors font-medium shadow-md"
                style={{ backgroundColor: '#4A6A27' }}
              >
                <Plus className="w-5 h-5" />
                Add Course
              </motion.button>
            </div>
          </div>

          {/* Stats Cards with Enhanced Design */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">Total Courses</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full rounded-full"
                        style={{ backgroundColor: '#4A6A27' }}
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-[#8CC63F]/10">
                  <BookOpen className="w-6 h-6" style={{ color: '#4A6A27' }} />
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">Active Students</p>
                  <p className="text-3xl font-bold text-gray-900">{stats.totalStudents}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-green-600 font-medium">+12% this month</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-blue-50">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">Total Revenue</p>
                  <p className="text-3xl font-bold text-gray-900">${stats.totalRevenue.toLocaleString()}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <BarChart3 className="w-4 h-4 text-purple-500" />
                    <span className="text-sm text-purple-600 font-medium">+18% growth</span>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-purple-50">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium mb-2">Avg. Rating</p>
                  <div className="flex items-center gap-2">
                    <p className="text-3xl font-bold text-gray-900">{stats.avgRating.toFixed(1)}</p>
                    <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    {[1,2,3,4,5].map((star) => (
                      <Star 
                        key={star} 
                        className={`w-3 h-3 ${star <= Math.round(stats.avgRating) ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-amber-50">
                  <Star className="w-6 h-6 text-amber-600 fill-amber-600" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Filters Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl shadow-sm mb-6 border border-gray-200 overflow-hidden"
        >
          <div className="p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Course Filters</h3>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilterCategory('All');
                    setFilterLevel('All');
                    setFilterMode('All');
                    setFilterStatus('All');
                  }}
                  className="text-sm font-medium px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                >
                  Clear All
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium text-white transition-colors"
                  style={{ backgroundColor: '#4A6A27' }}
                >
                  <Filter className="w-4 h-4" />
                  Apply Filters
                </motion.button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Search Course</label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by name, code, instructor..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white appearance-none"
                >
                  <option value="All">All Categories</option>
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white appearance-none"
                >
                  <option value="All">All Status</option>
                  {statuses.map(status => <option key={status} value={status}>{status}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Mode</label>
                <select
                  value={filterMode}
                  onChange={(e) => setFilterMode(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white appearance-none"
                >
                  <option value="All">All Modes</option>
                  {modes.map(mode => <option key={mode} value={mode}>{mode}</option>)}
                </select>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Enhanced Courses Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-200"
        >
          {/* Table Header */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">All Courses ({filteredCourses.length})</h3>
              <div className="flex items-center gap-3 mt-2 sm:mt-0">
                <span className="text-sm text-gray-500">Sorted by: </span>
                <select className="text-sm border-0 bg-transparent font-medium text-gray-700 focus:ring-0">
                  <option>Recent</option>
                  <option>Name (A-Z)</option>
                  <option>Rating</option>
                  <option>Students</option>
                </select>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Course Details
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Performance
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Enrollment
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredCourses.map((course, index) => {
                  const statusColor = getStatusColor(course.status);
                  const levelColor = getLevelColor(course.level);
                  const modeColor = getModeColor(course.mode);
                  const enrollmentPercent = getEnrollmentPercentage(course);

                  return (
                    <motion.tr
                      key={course.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50/50 transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8CC63F] to-[#4A6A27] flex items-center justify-center">
                              <BookOpen className="w-6 h-6 text-white" />
                            </div>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-semibold text-gray-900 group-hover:text-[#4A6A27] transition-colors">
                                  {course.name}
                                </h4>
                                <p className="text-sm text-gray-500 mt-1">ID: {course.code} • {course.category}</p>
                                <div className="flex items-center gap-2 mt-2">
                                  <span 
                                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                    style={{ backgroundColor: levelColor.bg, color: levelColor.text }}
                                  >
                                    {course.level}
                                  </span>
                                  <span 
                                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                                    style={{ backgroundColor: modeColor.bg, color: modeColor.text }}
                                  >
                                    {course.mode}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">
                              Instructor: {course.instructor} • Updated: {course.lastUpdated}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                            <span className="font-medium text-gray-900">{course.rating || 'N/A'}</span>
                            <span className="text-xs text-gray-500">({course.students} reviews)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-green-500" />
                            <span className="font-medium text-gray-900">${course.revenue.toLocaleString()}</span>
                            <span className="text-xs text-gray-500">revenue</span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-gray-700">{course.students} enrolled</span>
                            <span className="text-sm font-medium text-gray-900">{enrollmentPercent}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full rounded-full"
                              style={{ backgroundColor: enrollmentPercent >= 80 ? '#4A6A27' : enrollmentPercent >= 50 ? '#8CC63F' : '#FFC107' }}
                              initial={{ width: 0 }}
                              animate={{ width: `${enrollmentPercent}%` }}
                              transition={{ duration: 1, delay: index * 0.1 }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-xs text-gray-500">
                            <span>{course.batches} batches</span>
                            <span>{course.batches * course.seats} total seats</span>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="space-y-2">
                          <div 
                            className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium border transition-all hover:shadow-sm cursor-pointer"
                            style={{ 
                              backgroundColor: statusColor.bg, 
                              color: statusColor.text,
                              borderColor: statusColor.border 
                            }}
                            onClick={() => handleToggleStatus(course.id)}
                          >
                            {course.status}
                          </div>
                          <div className="text-xs text-gray-500">
                            {course.duration} weeks • {course.sessions} sessions
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleOpenModal('view', course)}
                            className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                            title="View Details"
                          >
                            <Eye className="w-4 h-4 text-gray-600 group-hover:text-blue-600" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleOpenModal('edit', course)}
                            className="p-2 hover:bg-green-50 rounded-lg transition-colors group"
                            title="Edit Course"
                          >
                            <Edit2 className="w-4 h-4 text-gray-600 group-hover:text-green-600" />
                          </motion.button>
                          <div className="relative">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                              onClick={() => setExpandedRow(expandedRow === course.id ? null : course.id)}
                            >
                              <MoreVertical className="w-4 h-4 text-gray-600" />
                            </motion.button>
                            {expandedRow === course.id && (
                              <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100">
                                  Duplicate Course
                                </button>
                                <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100">
                                  View Students
                                </button>
                                <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                                  onClick={() => handleDelete(course.id)}
                                >
                                  Delete Course
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
              <div>
                Showing <span className="font-semibold">{filteredCourses.length}</span> of{' '}
                <span className="font-semibold">{courses.length}</span> courses
              </div>
              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <button className="px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors">
                  ← Previous
                </button>
                <span className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg font-medium">
                  1
                </span>
                <button className="px-3 py-1.5 rounded-lg border border-gray-300 hover:bg-gray-100 transition-colors">
                  Next →
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modal - Always on top with z-index */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[9999]">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
              onClick={handleCloseModal}
            />
            
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto"
              >
                {/* Modal Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex items-center justify-between z-10">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {modalMode === 'add' ? 'Create New Course' : 
                       modalMode === 'edit' ? 'Edit Course' : 
                       courseDetails?.name || 'Course Details'}
                    </h2>
                    <p className="text-gray-600 mt-1">
                      {modalMode === 'add' ? 'Add a new course to the curriculum' :
                       modalMode === 'edit' ? 'Update course information and settings' :
                       'View detailed course information'}
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCloseModal}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-600" />
                  </motion.button>
                </div>

                {/* Modal Content - Multi-section Form */}
                <form onSubmit={handleSubmit} className="p-8">
                  {/* Basic Information Section */}
                  <div className="mb-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Course Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Course Code <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="code"
                          value={formData.code}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Category <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        >
                          <option value="">Select Category</option>
                          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Difficulty Level <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="level"
                          value={formData.level}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        >
                          <option value="">Select Level</option>
                          {levels.map(level => <option key={level} value={level}>{level}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Course Details Section */}
                  <div className="mb-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Clock className="w-4 h-4 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Course Schedule</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Duration (Weeks) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          name="duration"
                          value={formData.duration}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          required
                          min="1"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Total Sessions <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          name="sessions"
                          value={formData.sessions}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          required
                          min="0"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Delivery Mode <span className="text-red-500">*</span>
                        </label>
                        <select
                          name="mode"
                          value={formData.mode}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        >
                          <option value="">Select Mode</option>
                          {modes.map(mode => <option key={mode} value={mode}>{mode}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Instructor & Batch Section */}
                  <div className="mb-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                        <Users className="w-4 h-4 text-purple-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Batch & Instructor</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Number of Batches <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          name="batchSize"
                          value={formData.batchSize}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          required
                          min="1"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Seats per Batch <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          name="seatCapacity"
                          value={formData.seatCapacity}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          required
                          min="1"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Lead Instructor
                        </label>
                        <select
                          name="instructor"
                          value={formData.instructor}
                          onChange={handleInputChange}
                          disabled={modalMode === 'view'}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                        >
                          <option value="">Select Instructor</option>
                          {instructors.map(instructor => <option key={instructor} value={instructor}>{instructor}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Description Section */}
                  <div className="mb-10">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-amber-600" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900">Course Description</h3>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Course Overview
                      </label>
                      <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleInputChange}
                        disabled={modalMode === 'view'}
                        rows="5"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed resize-none"
                      />
                    </div>
                  </div>

                  {/* Modal Footer */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-200">
                    {modalMode === 'view' ? (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={handleCloseModal}
                          className="flex-1 px-6 py-3.5 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          Close
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={() => setModalMode('edit')}
                          className="flex-1 px-6 py-3.5 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                        >
                          Edit Course
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={() => selectedCourse && handleDelete(selectedCourse.id)}
                          className="flex-1 px-6 py-3.5 bg-red-50 text-red-600 border border-red-200 rounded-xl font-medium hover:bg-red-100 transition-colors"
                        >
                          Delete Course
                        </motion.button>
                      </>
                    ) : (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={handleCloseModal}
                          className="flex-1 px-6 py-3.5 border border-gray-300 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          Cancel
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="button"
                          onClick={handleSaveAsDraft}
                          className="flex-1 px-6 py-3.5 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                        >
                          Save as Draft
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          type="submit"
                          className="flex-1 px-6 py-3.5 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                        >
                          {modalMode === 'add' ? 'Create Course' : 'Update Course'}
                        </motion.button>
                      </>
                    )}
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CourseManagement;