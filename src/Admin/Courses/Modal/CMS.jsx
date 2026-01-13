import React, { useState } from 'react';
import { Search, ChevronDown, X, Upload } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CourseManagementSystem = () => {
  const [activeView, setActiveView] = useState('overview');
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    category: '',
    classGrade: '',
    language: '',
    teacher: '',
    level: ''
  });
  
  const [assignmentData, setAssignmentData] = useState({
    class: '',
    section: '',
    subject: '',
    teacherName: '',
    syllabus: '',
    duration: ''
  });

  const courses = [
    { id: 1, title: 'Web Development Basics', category: 'Programming', level: 'Beginner', teacher: 'Ashish', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop' },
    { id: 2, title: 'Advanced Mathematics', category: 'Mathematics', level: 'Advanced', teacher: 'Ravi', image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=300&fit=crop' },
    { id: 3, title: 'Creative Writing', category: 'Language Arts', level: 'Intermediate', teacher: 'Malik', image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop' },
    { id: 4, title: 'Digital Art Design', category: 'Arts', level: 'Beginner', teacher: 'Sarah', image: 'https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=400&h=300&fit=crop' },
    { id: 5, title: 'Physics Fundamentals', category: 'Science', level: 'Intermediate', teacher: 'Raman ', image: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?w=400&h=300&fit=crop' },
    { id: 6, title: 'Business Management', category: 'Business', level: 'Advanced', teacher: 'Emily', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop' }
  ];

  const metrics = [
    { label: 'Ongoing Courses', value: '23', color: 'bg-white' },
    { label: 'Completed Courses', value: '48', color: 'bg-white' },
    { label: 'Pending Courses', value: '7', color: 'bg-white' },
    { label: 'Total Enrollments', value: '4,320', color: 'bg-white' },
    { label: 'Revenue from Courses', value: '$45,890', color: 'bg-white' }
  ];

  const filterOptions = {
    category: ['Programming', 'Mathematics', 'Science', 'Arts', 'Language Arts', 'Business'],
    classGrade: ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'],
    language: ['English', 'Spanish', 'French', 'German', 'Hindi'],
    teacher: ['Johnny ', 'Akshay ', 'Malik', 'Sameer ', 'Ravi '],
    level: ['Beginner', 'Intermediate', 'Advanced']
  };

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: prev[filterType] === value ? '' : value
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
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
        duration: 0.4
      }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 0.3
      }
    },
    hover: {
      scale: 1.02,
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

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 lg:p-8">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        <motion.h1 
          variants={itemVariants}
          className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 md:mb-6"
        >
          Courses
        </motion.h1>

        <AnimatePresence mode="wait">
          {activeView === 'overview' && (
            <motion.div
              key="overview"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={containerVariants}
            >
              {/* Search and Filter */}
              <motion.div
                variants={itemVariants}
                className="bg-white rounded-lg shadow-sm p-4 md:p-6 mb-6"
              >
                <div className="relative mb-4">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Search by course name, instructor, or category..."
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveView('courses')}
                  className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors shadow-md"
                >
                  All courses
                </motion.button>
              </motion.div>

              {/* Assign Syllabus Section */}
              <motion.div
                variants={itemVariants}
                className="bg-white rounded-lg shadow-sm p-6 mb-6"
              >
                <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
                  Assign Weekly Syllabus to Teachers
                </h2>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsAssignModalOpen(true)}
                  className="bg-green-500 text-white px-6 md:px-8 py-3 rounded-lg hover:bg-green-600 transition-colors shadow-md"
                >
                  Assign
                </motion.button>
              </motion.div>

              {/* Metrics Overview */}
              <motion.div variants={itemVariants} className="mb-6">
                <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">
                  Metrics Overview
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {metrics.map((metric, index) => (
                    <motion.div
                      key={index}
                      variants={cardVariants}
                      whileHover="hover"
                      className="bg-white rounded-lg shadow-sm p-4 md:p-6 border border-gray-100"
                    >
                      <p className="text-gray-600 text-sm mb-2">{metric.label}</p>
                      <p className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">
                        {metric.value}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeView === 'courses' && (
            <motion.div
              key="courses"
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={containerVariants}
            >
              <motion.button
                variants={itemVariants}
                onClick={() => setActiveView('overview')}
                className="mb-4 text-green-600 hover:text-green-700 flex items-center font-medium"
              >
                ← Back to Overview
              </motion.button>

              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors shadow-md mb-6"
              >
                All courses
              </motion.button>

              {/* Filters */}
              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-2 md:gap-3 mb-6"
              >
                {Object.keys(filterOptions).map((filterType) => (
                  <div key={filterType} className="relative">
                    <select
                      value={selectedFilters[filterType]}
                      onChange={(e) => handleFilterChange(filterType, e.target.value)}
                      className="appearance-none bg-gray-100 text-gray-700 px-3 md:px-4 py-2 pr-8 md:pr-10 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 text-sm md:text-base"
                    >
                      <option value="">
                        {filterType.charAt(0).toUpperCase() + filterType.slice(1).replace(/([A-Z])/g, ' $1')}
                      </option>
                      {filterOptions[filterType].map((option) => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-2 md:right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-500" size={16} />
                  </div>
                ))}
              </motion.div>

              {/* Course Grid */}
              <motion.div
                variants={containerVariants}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
              >
                {courses.map((course) => (
                  <motion.div
                    key={course.id}
                    variants={cardVariants}
                    whileHover="hover"
                    className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow border border-gray-100"
                  >
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-40 sm:h-48 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-base md:text-lg text-gray-800 mb-2 line-clamp-2">
                        {course.title}
                      </h3>
                      <div className="flex flex-wrap gap-2 text-sm text-gray-600 mb-2">
                        <span className="bg-green-100 text-green-700 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm">
                          {course.category}
                        </span>
                        <span className="bg-blue-100 text-blue-700 px-2 md:px-3 py-1 rounded-full text-xs md:text-sm">
                          {course.level}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">Instructor: {course.teacher}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Assignment Modal */}
      <AnimatePresence>
        {isAssignModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed   z-[999999999]  inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 p-4 md:p-6 flex items-center justify-between">
                <h2 className="text-xl md:text-2xl font-bold text-gray-800">Assign Syllabus</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsAssignModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={24} />
                </motion.button>
              </div>

              <div className="p-4 md:p-6 padding-bottom pb-[100px]">
                <p className="text-gray-600 mb-4 md:mb-6">Manage syllabus assignments to teachers</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Class</label>
                    <select
                      value={assignmentData.class}
                      onChange={(e) => setAssignmentData({...assignmentData, class: e.target.value})}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select</option>
                      <option value="grade1">Grade 1</option>
                      <option value="grade2">Grade 2</option>
                      <option value="grade3">Grade 3</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Teacher Name</label>
                    <input
                      type="text"
                      placeholder="Search"
                      value={assignmentData.teacherName}
                      onChange={(e) => setAssignmentData({...assignmentData, teacherName: e.target.value})}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Section</label>
                    <select
                      value={assignmentData.section}
                      onChange={(e) => setAssignmentData({...assignmentData, section: e.target.value})}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select</option>
                      <option value="a">Section A</option>
                      <option value="b">Section B</option>
                      <option value="c">Section C</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Select Syllabus</label>
                    <select
                      value={assignmentData.syllabus}
                      onChange={(e) => setAssignmentData({...assignmentData, syllabus: e.target.value})}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Choose</option>
                      <option value="math">Mathematics Syllabus</option>
                      <option value="science">Science Syllabus</option>
                      <option value="english">English Syllabus</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <select
                      value={assignmentData.subject}
                      onChange={(e) => setAssignmentData({...assignmentData, subject: e.target.value})}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select</option>
                      <option value="math">Mathematics</option>
                      <option value="science">Science</option>
                      <option value="english">English</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Syllabus Duration</label>
                    <input
                      type="text"
                      placeholder="Enter duration"
                      value={assignmentData.duration}
                      onChange={(e) => setAssignmentData({...assignmentData, duration: e.target.value})}
                      className="w-full px-3 md:px-4 py-2 md:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                {/* File Upload Area */}
                <div className="mt-4 md:mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Upload Syllabus Document</label>
                  <motion.div
                    whileHover={{ borderColor: "#10B981" }}
                    className="border-2 border-dashed border-gray-300 rounded-lg p-4 md:p-8 text-center hover:border-green-500 transition-colors cursor-pointer"
                  >
                    <Upload className="mx-auto mb-2 md:mb-4 text-gray-400" size={32} />
                    <p className="text-gray-600 mb-2 text-sm md:text-base">Drag and drop files here or click to browse</p>
                    <p className="text-xs md:text-sm text-gray-500">Supported formats: PDF, DOC, DOCX (Max 10MB)</p>
                  </motion.div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 mt-4 md:mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsAssignModalOpen(false)}
                    className="px-4 md:px-6 py-2 md:py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors order-2 sm:order-1"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-4 md:px-6 py-2 md:py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors order-1 sm:order-2"
                  >
                    Assign Syllabus
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CourseManagementSystem;