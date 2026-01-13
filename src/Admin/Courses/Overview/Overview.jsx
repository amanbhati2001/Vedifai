import React, { useState } from 'react';
import { Search, Filter, ChevronDown, Eye, Edit, Trash2, Download, Upload, X, Save, MoreVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Overview = () => {
  const [filters, setFilters] = useState({
    category: '',
    status: '',
    instructor: '',
    language: '',
    mode: ''
  });

  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [mobileActionMenu, setMobileActionMenu] = useState(null);

  // Sample course data
  const courses = [
    {
      id: 1,
      name: 'Web Development Fundamentals',
      status: 'Active',
      instructor: 'Jamar Khan',
      mode: 'Online',
      studentsEnrolled: 45,
      progress: 75,
      lastUpdate: '2024-01-15',
      category: 'Programming',
      language: 'English',
      duration: '8 weeks',
      price: '₹199',
      description: 'Learn the basics of web development with HTML, CSS, and JavaScript.',
      modules: [
        { name: 'HTML Basics', progress: 90 },
        { name: 'CSS Styling', progress: 85 },
        { name: 'JavaScript Fundamentals', progress: 70 },
        { name: 'Responsive Design', progress: 60 }
      ]
    },
    {
      id: 2,
      name: 'Advanced Data Science',
      status: 'Draft',
      instructor: 'Jammeer ',
      mode: 'Hybrid',
      studentsEnrolled: 23,
      progress: 30,
      lastUpdate: '2024-01-10',
      category: 'Data Science',
      language: 'English',
      duration: '12 weeks',
      price: '₹299',
      description: 'Master data analysis and machine learning techniques.',
      modules: [
        { name: 'Python for Data Science', progress: 40 },
        { name: 'Data Visualization', progress: 25 },
        { name: 'Machine Learning', progress: 15 }
      ]
    },
    {
      id: 3,
      name: 'Digital Marketing Strategy',
      status: 'Active',
      instructor: 'Malik',
      mode: 'Online',
      studentsEnrolled: 67,
      progress: 90,
      lastUpdate: '2024-01-18',
      category: 'Marketing',
      language: 'Spanish',
      duration: '6 weeks',
      price: '₹149',
      description: 'Learn effective digital marketing strategies for business growth.',
      modules: [
        { name: 'SEO Fundamentals', progress: 95 },
        { name: 'Social Media Marketing', progress: 88 },
        { name: 'Content Strategy', progress: 92 }
      ]
    }
  ];

  const filterOptions = {
    category: ['All', 'Programming', 'Data Science', 'Marketing', 'Business', 'Design'],
    status: ['All', 'Active', 'Draft', 'Archived', 'Pending'],
    instructor: ['All', 'Johnny', 'Jannat', 'Ravi ', 'Khalleed ', 'Spidey '],
    language: ['All', 'English', 'Spanish', 'French', 'German', 'Hindi'],
    mode: ['All', 'Online', 'Offline', 'Hybrid']
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value === 'All' ? '' : value
    }));
  };

  const handleViewDetails = (course) => {
    setSelectedCourse(course);
    setIsDetailModalOpen(true);
    setMobileActionMenu(null);
  };

  const handleEdit = (course) => {
    setEditingCourse({...course});
    setIsEditModalOpen(true);
    setMobileActionMenu(null);
  };

  const handleSaveEdit = () => {
    console.log('Saving course:', editingCourse);
    // Implement save functionality
    setIsEditModalOpen(false);
    setEditingCourse(null);
  };

  const handleDelete = (course) => {
    console.log('Delete course:', course);
    // Implement delete functionality
    setMobileActionMenu(null);
  };

  const handleEditChange = (field, value) => {
    setEditingCourse(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Draft': return 'bg-yellow-100 text-yellow-800';
      case 'Archived': return 'bg-gray-100 text-gray-800';
      case 'Pending': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 75) return 'bg-green-500';
    if (progress >= 50) return 'bg-blue-500';
    if (progress >= 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  // Filter courses based on selected filters and search
  const filteredCourses = courses.filter(course => {
    const matchesFilters = (
      (filters.category === '' || course.category === filters.category) &&
      (filters.status === '' || course.status === filters.status) &&
      (filters.instructor === '' || course.instructor === filters.instructor) &&
      (filters.language === '' || course.language === filters.language) &&
      (filters.mode === '' || course.mode === filters.mode)
    );

    const matchesSearch = searchTerm === '' || 
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.category.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilters && matchesSearch;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  const tableRowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3
      }
    },
    hover: {
      scale: 1.01,
      backgroundColor: 'rgba(243, 244, 246, 0.5)',
      transition: {
        duration: 0.2
      }
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, scale: 0.8, y: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.2
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: -10,
      transition: {
        duration: 0.15
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-6 md:mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-2">
                Course Management
              </h1>
              <p className="text-gray-600">Manage and monitor all your courses in one place</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Upload size={18} />
                <span className="hidden sm:inline">Export</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
              >
                <Download size={18} />
                <span className="hidden sm:inline">New Course</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Search Bar */}
        <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search courses by name, instructor, or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
            {Object.keys(filterOptions).map((filterType) => (
              <div key={filterType} className="relative">
                <select
                  value={filters[filterType] || 'All'}
                  onChange={(e) => handleFilterChange(filterType, e.target.value)}
                  className="w-full appearance-none bg-gray-50 text-gray-700 px-4 py-3 pr-10 rounded-lg border border-gray-200 cursor-pointer hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="All">{filterType.charAt(0).toUpperCase() + filterType.slice(1)}</option>
                  {filterOptions[filterType].filter(opt => opt !== 'All').map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-500" size={16} />
              </div>
            ))}
          </div>
          
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-gray-600">
              Showing {filteredCourses.length} of {courses.length} courses
            </div>
            <div className="flex items-center gap-2">
              <Filter size={18} className="text-gray-500" />
              <span className="text-sm text-gray-600">Filters applied</span>
            </div>
          </div>
        </motion.div>

        {/* Courses Table */}
        <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-sm overflow-hidden">
          {/* Table Header - Hidden on mobile */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-700">
            <div className="col-span-4">Course Name</div>
            <div className="col-span-1 text-center">Status</div>
            <div className="col-span-2">Instructor</div>
            <div className="col-span-1">Mode</div>
            <div className="col-span-2">Progress</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {/* Mobile Header */}
          <div className="md:hidden px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700">Courses</h3>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-gray-200">
            <AnimatePresence>
              {filteredCourses.map((course) => (
                <motion.div
                  key={course.id}
                  variants={tableRowVariants}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 px-4 md:px-6 py-4 items-center"
                >
                  {/* Course Name - Full width on mobile */}
                  <div className="md:col-span-4">
                    <div className="flex items-center justify-between md:justify-start gap-3">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center text-white font-bold">
                          {course.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 text-base md:text-base">
                            {course.name}
                          </h3>
                          <div className="flex items-center gap-2 md:hidden">
                            <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
                              {course.status}
                            </span>
                            <span className="text-xs text-gray-500">
                              {course.studentsEnrolled} students
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 hidden md:block">
                            {course.category} • {course.duration}
                          </p>
                        </div>
                      </div>
                      
                      {/* Mobile Actions Menu */}
                      <div className="md:hidden relative">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setMobileActionMenu(mobileActionMenu === course.id ? null : course.id)}
                          className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
                        >
                          <MoreVertical size={20} />
                        </motion.button>

                        <AnimatePresence>
                          {mobileActionMenu === course.id && (
                            <motion.div
                              variants={mobileMenuVariants}
                              initial="hidden"
                              animate="visible"
                              exit="exit"
                              className="absolute right-0 top-10 bg-white rounded-lg shadow-lg border border-gray-200 z-10 min-w-32"
                            >
                              <button
                                onClick={() => handleViewDetails(course)}
                                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                              >
                                <Eye size={16} />
                                View
                              </button>
                              <button
                                onClick={() => handleEdit(course)}
                                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg"
                              >
                                <Edit size={16} />
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(course)}
                                className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 first:rounded-t-lg last:rounded-b-lg"
                              >
                                <Trash2 size={16} />
                                Delete
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* Desktop Only Columns */}
                  <div className="hidden md:block md:col-span-1">
                    <span className={`inline-flex items-center justify-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(course.status)}`}>
                      {course.status}
                    </span>
                  </div>

                  <div className="hidden md:block md:col-span-2">
                    <span className="text-sm text-gray-700">{course.instructor}</span>
                  </div>

                  <div className="hidden md:block md:col-span-1">
                    <span className="text-sm text-gray-700">{course.mode}</span>
                  </div>

                  <div className="hidden md:block md:col-span-2">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 1, delay: 0.2 }}
                          className={`h-2 rounded-full ${getProgressColor(course.progress)}`}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-700 w-8">
                        {course.progress}%
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {course.studentsEnrolled} students
                    </div>
                  </div>

                  {/* Desktop Actions */}
                  <div className="hidden md:flex md:col-span-2">
                    <div className="flex items-center justify-end gap-1 w-full">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleViewDetails(course)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleEdit(course)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Edit Course"
                      >
                        <Edit size={16} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleDelete(course)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Course"
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                    <div className="text-xs text-gray-500 text-right mt-1 hidden md:block">
                      Updated: {course.lastUpdate}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty State */}
          {filteredCourses.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="text-gray-400 mb-4">
                <Filter size={48} className="mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
              <p className="text-gray-500">Try adjusting your filters to find what you're looking for.</p>
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      {/* Course Detail Modal */}
      <AnimatePresence>
        {isDetailModalOpen && selectedCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[99999] p-4"
            onClick={() => setIsDetailModalOpen(false)}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">{selectedCourse.name}</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsDetailModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </motion.button>
              </div>

              <div className="p-6">
                {/* Course Overview */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Status</p>
                    <span className={`inline-flex mt-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedCourse.status)}`}>
                      {selectedCourse.status}
                    </span>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Instructor</p>
                    <p className="font-medium text-gray-800 text-sm">{selectedCourse.instructor}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Students</p>
                    <p className="font-medium text-gray-800">{selectedCourse.studentsEnrolled}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Progress</p>
                    <p className="font-medium text-gray-800">{selectedCourse.progress}%</p>
                  </div>
                </div>

                {/* Progress by Modules */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Module Progress</h3>
                  <div className="space-y-4">
                    {selectedCourse.modules.map((module, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-50 rounded-lg p-4"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-800 text-sm">{module.name}</span>
                          <span className="text-sm font-medium text-gray-700">{module.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${module.progress}%` }}
                            transition={{ duration: 1, delay: index * 0.2 }}
                            className={`h-2 rounded-full ${getProgressColor(module.progress)}`}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Course Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Course Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Category:</span>
                        <span className="text-gray-800">{selectedCourse.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Language:</span>
                        <span className="text-gray-800">{selectedCourse.language}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Mode:</span>
                        <span className="text-gray-800">{selectedCourse.mode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Duration:</span>
                        <span className="text-gray-800">{selectedCourse.duration}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Price:</span>
                        <span className="text-gray-800 font-medium">{selectedCourse.price}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Description</h3>
                    <p className="text-gray-600 text-sm">{selectedCourse.description}</p>
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 md:p-6 flex flex-col sm:flex-row justify-end gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsDetailModalOpen(false)}
                  className="px-4 md:px-6 py-2 md:py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors order-2 sm:order-1"
                >
                  Close
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    handleEdit(selectedCourse);
                  }}
                  className="px-4 md:px-6 py-2 md:py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors order-1 sm:order-2"
                >
                  Edit Course
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Course Modal */}
      <AnimatePresence>
        {isEditModalOpen && editingCourse && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-[99999] p-4"
            onClick={() => setIsEditModalOpen(false)}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">Edit Course</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsEditModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </motion.button>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Course Name</label>
                    <input
                      type="text"
                      value={editingCourse.name}
                      onChange={(e) => handleEditChange('name', e.target.value)}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={editingCourse.status}
                      onChange={(e) => handleEditChange('status', e.target.value)}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Draft">Draft</option>
                      <option value="Archived">Archived</option>
                      <option value="Pending">Pending</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Instructor</label>
                    <input
                      type="text"
                      value={editingCourse.instructor}
                      onChange={(e) => handleEditChange('instructor', e.target.value)}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                    <select
                      value={editingCourse.category}
                      onChange={(e) => handleEditChange('category', e.target.value)}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="Programming">Programming</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Marketing">Marketing</option>
                      <option value="Business">Business</option>
                      <option value="Design">Design</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Language</label>
                    <select
                      value={editingCourse.language}
                      onChange={(e) => handleEditChange('language', e.target.value)}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="English">English</option>
                      <option value="Spanish">Spanish</option>
                      <option value="French">French</option>
                      <option value="German">German</option>
                      <option value="Hindi">Hindi</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mode</label>
                    <select
                      value={editingCourse.mode}
                      onChange={(e) => handleEditChange('mode', e.target.value)}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="Online">Online</option>
                      <option value="Offline">Offline</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={editingCourse.description}
                      onChange={(e) => handleEditChange('description', e.target.value)}
                      rows="4"
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>
              </div>

              <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 md:p-6 flex flex-col sm:flex-row justify-end gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 md:px-6 py-2 md:py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors order-2 sm:order-1"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSaveEdit}
                  className="px-4 md:px-6 py-2 md:py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2 order-1 sm:order-2"
                >
                  <Save size={18} />
                  Save Changes
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Overview;