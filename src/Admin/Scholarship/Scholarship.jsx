import React, { useState } from 'react';
import { Plus, Edit2, Trash2, X, ChevronLeft, ChevronRight, Search, Filter, Eye, Download, Upload, Users, DollarSign, Calendar, Award, Bell, Mail, MessageSquare, Clock, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ScholarshipAdmin = () => {
  const [activeTab, setActiveTab] = useState('scholarships');
  const [scholarships, setScholarships] = useState([
    { 
      id: 1, 
      name: 'Academic Excellence Scholarship', 
      type: 'Merit-based', 
      status: 'Active', 
      lastDate: '2024-08-15', 
      description: 'For high-performing students with outstanding academic records',
      eligibility: 'Minimum 3.5 GPA, Full-time enrollment',
      amount: '$5,000',
      documents: 'Transcript, Recommendation Letters, Essay',
      applicants: 45,
      awarded: 12,
      createdDate: '2024-01-15',
      notification: { email: true, sms: false, push: true }
    },
    { 
      id: 2, 
      name: 'Financial Aid Scholarship', 
      type: 'Need-based', 
      status: 'Active', 
      lastDate: '2024-07-30', 
      description: 'For financially disadvantaged students demonstrating need',
      eligibility: 'Family income below $50,000, Minimum 2.5 GPA',
      amount: 'Full Tuition',
      documents: 'Tax Returns, Financial Aid Form, Essay',
      applicants: 89,
      awarded: 25,
      createdDate: '2024-02-01',
      notification: { email: true, sms: true, push: false }
    }
  ]);

  const [tests, setTests] = useState([
    {
      id: 1,
      name: 'Scholarship Entrance Test - Spring 2024',
      type: 'Written',
      scholarshipId: 1,
      scholarshipName: 'Academic Excellence Scholarship',
      date: '2024-09-15',
      time: '10:00 AM',
      duration: '3 hours',
      totalMarks: 100,
      passingMarks: 60,
      status: 'Scheduled',
      description: 'Comprehensive test covering Mathematics, English, and General Knowledge',
      instructions: 'Bring your own calculator and valid ID proof',
      createdDate: '2024-08-01'
    },
    {
      id: 2,
      name: 'Financial Need Assessment',
      type: 'Interview',
      scholarshipId: 2,
      scholarshipName: 'Financial Aid Scholarship',
      date: '2024-08-20',
      time: '02:00 PM',
      duration: '1 hour',
      totalMarks: 50,
      passingMarks: 25,
      status: 'Completed',
      description: 'Personal interview to assess financial need and circumstances',
      instructions: 'Bring all financial documents and tax returns',
      createdDate: '2024-07-15'
    }
  ]);

  const [showScholarshipModal, setShowScholarshipModal] = useState(false);
  const [showTestModal, setShowTestModal] = useState(false);
  const [viewScholarshipModal, setViewScholarshipModal] = useState(false);
  const [viewTestModal, setViewTestModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    type: 'All',
    status: 'All'
  });

  const [selectedScholarship, setSelectedScholarship] = useState(null);
  const [selectedTest, setSelectedTest] = useState(null);

  const itemsPerPage = 5;

  const [scholarshipForm, setScholarshipForm] = useState({
    name: '',
    type: 'Merit-based',
    status: 'Active',
    lastDate: '',
    description: '',
    eligibility: '',
    amount: '',
    documents: '',
    notification: { email: false, sms: false, push: false }
  });

  const [testForm, setTestForm] = useState({
    name: '',
    type: 'Written',
    scholarshipId: '',
    date: '',
    time: '',
    duration: '',
    totalMarks: '',
    passingMarks: '',
    status: 'Scheduled',
    description: '',
    instructions: ''
  });

  // Filter data based on active tab
  const filteredData = activeTab === 'scholarships' 
    ? scholarships.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = selectedFilters.type === 'All' || item.type === selectedFilters.type;
        const matchesStatus = selectedFilters.status === 'All' || item.status === selectedFilters.status;
        
        return matchesSearch && matchesType && matchesStatus;
      })
    : tests.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             item.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesType = selectedFilters.type === 'All' || item.type === selectedFilters.type;
        const matchesStatus = selectedFilters.status === 'All' || item.status === selectedFilters.status;
        
        return matchesSearch && matchesType && matchesStatus;
      });

  const handleOpenScholarshipModal = (scholarship = null) => {
    if (scholarship) {
      setScholarshipForm(scholarship);
      setEditingId(scholarship.id);
    } else {
      setScholarshipForm({
        name: '',
        type: 'Merit-based',
        status: 'Active',
        lastDate: '',
        description: '',
        eligibility: '',
        amount: '',
        documents: '',
        notification: { email: false, sms: false, push: false }
      });
      setEditingId(null);
    }
    setShowScholarshipModal(true);
  };

  const handleOpenTestModal = (test = null) => {
    if (test) {
      setTestForm(test);
      setEditingId(test.id);
    } else {
      setTestForm({
        name: '',
        type: 'Written',
        scholarshipId: '',
        date: '',
        time: '',
        duration: '',
        totalMarks: '',
        passingMarks: '',
        status: 'Scheduled',
        description: '',
        instructions: ''
      });
      setEditingId(null);
    }
    setShowTestModal(true);
  };

  const handleViewScholarship = (scholarship) => {
    setSelectedScholarship(scholarship);
    setViewScholarshipModal(true);
  };

  const handleViewTest = (test) => {
    setSelectedTest(test);
    setViewTestModal(true);
  };

  const handleCloseModal = () => {
    setShowScholarshipModal(false);
    setShowTestModal(false);
    setViewScholarshipModal(false);
    setViewTestModal(false);
    setEditingId(null);
    setSelectedScholarship(null);
    setSelectedTest(null);
  };

  const handleScholarshipInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('notification.')) {
      const notificationType = name.split('.')[1];
      setScholarshipForm(prev => ({
        ...prev,
        notification: {
          ...prev.notification,
          [notificationType]: checked
        }
      }));
    } else {
      setScholarshipForm(prev => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleTestInputChange = (e) => {
    const { name, value } = e.target;
    setTestForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSaveScholarship = () => {
    if (!scholarshipForm.name || !scholarshipForm.lastDate) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingId) {
      setScholarships(scholarships.map(s => s.id === editingId ? { ...scholarshipForm, id: editingId } : s));
    } else {
      const newScholarship = {
        ...scholarshipForm,
        id: Date.now(),
        createdDate: new Date().toISOString().split('T')[0],
        applicants: 0,
        awarded: 0
      };
      setScholarships([...scholarships, newScholarship]);
    }
    handleCloseModal();
  };

  const handleSaveTest = () => {
    if (!testForm.name || !testForm.date || !testForm.scholarshipId) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingId) {
      setTests(tests.map(t => t.id === editingId ? { 
        ...testForm, 
        id: editingId,
        scholarshipName: scholarships.find(s => s.id === parseInt(testForm.scholarshipId))?.name || 'Unknown'
      } : t));
    } else {
      const newTest = {
        ...testForm,
        id: Date.now(),
        createdDate: new Date().toISOString().split('T')[0],
        scholarshipName: scholarships.find(s => s.id === parseInt(testForm.scholarshipId))?.name || 'Unknown'
      };
      setTests([...tests, newTest]);
    }
    handleCloseModal();
  };

  const handleDelete = (id) => {
    const message = activeTab === 'scholarships' 
      ? 'Are you sure you want to delete this scholarship? This action cannot be undone.'
      : 'Are you sure you want to delete this test? This action cannot be undone.';

    if (window.confirm(message)) {
      if (activeTab === 'scholarships') {
        setScholarships(scholarships.filter(s => s.id !== id));
        // Also remove associated tests
        setTests(tests.filter(t => t.scholarshipId !== id));
      } else {
        setTests(tests.filter(t => t.id !== id));
      }
    }
  };

  const handleFilterChange = (filterType, value) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
    setCurrentPage(1);
  };

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIdx, startIdx + itemsPerPage);

  // Generate page numbers for pagination
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      const startPage = Math.max(1, currentPage - 2);
      const endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
      
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
    }
    
    return pages;
  };

  const getStatusColor = (status) => {
    return status === 'Active' || status === 'Scheduled' ? 'bg-green-100 text-green-800' : 
           status === 'Completed' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800';
  };

  const getTypeColor = (type) => {
    return type === 'Merit-based' || type === 'Written' ? 'bg-blue-100 text-blue-800' : 
           type === 'Need-based' ? 'bg-purple-100 text-purple-800' : 'bg-orange-100 text-orange-800';
  };

  const StatCard = ({ icon: Icon, label, value, color, subtext }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-lg p-6 border border-gray-100"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium mb-1">{label}</p>
          <p className={`text-3xl font-bold ${color}`}>{value}</p>
          {subtext && <p className="text-gray-500 text-xs mt-1">{subtext}</p>}
        </div>
        <div className={`p-3 rounded-xl ${color.replace('text-', 'bg-').replace('-600', '-100')}`}>
          <Icon className={color} size={24} />
        </div>
      </div>
    </motion.div>
  );

  const fadeIn = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-center md:justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Scholarship & Test Management</h1>
            <p className="text-gray-600">Manage scholarships and associated tests effectively</p>
          </div>
          <div className="flex gap-3 mt-4 md:mt-0">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white text-gray-700 px-4 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg border border-gray-200"
            >
              <Download size={20} />
              Export
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => activeTab === 'scholarships' ? handleOpenScholarshipModal() : handleOpenTestModal()}
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Plus size={20} />
              Add {activeTab === 'scholarships' ? 'Scholarship' : 'Test'}
            </motion.button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard 
            icon={Award} 
            label="Total Scholarships" 
            value={scholarships.length} 
            color="text-blue-600"
            subtext="All time"
          />
          <StatCard 
            icon={BookOpen} 
            label="Scheduled Tests" 
            value={tests.filter(t => t.status === 'Scheduled').length} 
            color="text-green-600"
            subtext="Upcoming tests"
          />
          <StatCard 
            icon={Users} 
            label="Total Applicants" 
            value={scholarships.reduce((sum, s) => sum + s.applicants, 0)} 
            color="text-purple-600"
            subtext="All scholarships"
          />
          <StatCard 
            icon={Calendar} 
            label="Expiring Soon" 
            value={scholarships.filter(s => {
              const daysUntilDeadline = Math.ceil((new Date(s.lastDate) - new Date()) / (1000 * 60 * 60 * 24));
              return daysUntilDeadline <= 30 && s.status === 'Active';
            }).length} 
            color="text-orange-600"
            subtext="Within 30 days"
          />
        </div>

        {/* Tabs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-2 mb-6 flex gap-2"
        >
          <button
            onClick={() => setActiveTab('scholarships')}
            className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'scholarships'
                ? 'bg-green-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Scholarships
          </button>
          <button
            onClick={() => setActiveTab('tests')}
            className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'tests'
                ? 'bg-green-500 text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Tests
          </button>
        </motion.div>

        {/* Search and Filters */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            <div className="lg:col-span-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder={`Search ${activeTab}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                />
              </div>
            </div>
            
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select 
                value={selectedFilters.type}
                onChange={(e) => handleFilterChange('type', e.target.value)}
                className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 cursor-pointer transition focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="All">All Types</option>
                {activeTab === 'scholarships' ? (
                  <>
                    <option value="Merit-based">Merit-based</option>
                    <option value="Need-based">Need-based</option>
                  </>
                ) : (
                  <>
                    <option value="Written">Written</option>
                    <option value="Interview">Interview</option>
                    <option value="Practical">Practical</option>
                  </>
                )}
              </select>
              
              <select 
                value={selectedFilters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 cursor-pointer transition focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="All">All Status</option>
                {activeTab === 'scholarships' ? (
                  <>
                    <option value="Active">Active</option>
                    <option value="Expired">Expired</option>
                  </>
                ) : (
                  <>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </>
                )}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden mb-6"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r bg-green-500 text-white">
                  {activeTab === 'scholarships' ? (
                    <>
                      <th className="px-4 py-4 text-left text-white font-semibold">Scholarship Name</th>
                      <th className="px-4 py-4 text-left text-white font-semibold hidden lg:table-cell">Type</th>
                      <th className="px-4 py-4 text-left text-white font-semibold hidden md:table-cell">Status</th>
                      <th className="px-4 py-4 text-left text-white font-semibold hidden xl:table-cell">Last Date</th>
                      <th className="px-4 py-4 text-left text-white font-semibold hidden 2xl:table-cell">Applicants</th>
                      <th className="px-4 py-4 text-center text-white font-semibold">Actions</th>
                    </>
                  ) : (
                    <>
                      <th className="px-4 py-4 text-left text-white font-semibold">Test Name</th>
                      <th className="px-4 py-4 text-left text-white font-semibold hidden lg:table-cell">Type</th>
                      <th className="px-4 py-4 text-left text-white font-semibold hidden md:table-cell">Status</th>
                      <th className="px-4 py-4 text-left text-white font-semibold hidden xl:table-cell">Date & Time</th>
                      <th className="px-4 py-4 text-left text-white font-semibold hidden 2xl:table-cell">Scholarship</th>
                      <th className="px-4 py-4 text-center text-white font-semibold">Actions</th>
                    </>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <AnimatePresence>
                  {paginatedData.length > 0 ? (
                    paginatedData.map((item, idx) => (
                      <motion.tr
                        key={item.id}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        variants={fadeIn}
                        transition={{ duration: 0.3, delay: idx * 0.1 }}
                        className="hover:bg-gray-50 transition group"
                      >
                        {activeTab === 'scholarships' ? (
                          <>
                            <td className="px-4 py-4">
                              <div>
                                <p className="font-semibold text-gray-900 group-hover:text-green-600 transition">{item.name}</p>
                                <p className="text-sm text-gray-500 truncate max-w-xs">{item.description}</p>
                              </div>
                            </td>
                            <td className="px-4 py-4 hidden lg:table-cell">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(item.type)}`}>
                                {item.type}
                              </span>
                            </td>
                            <td className="px-4 py-4 hidden md:table-cell">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.status)}`}>
                                {item.status}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-gray-700 font-medium hidden xl:table-cell">
                              {item.lastDate}
                            </td>
                            <td className="px-4 py-4 hidden 2xl:table-cell">
                              <div className="flex items-center gap-2">
                                <Users size={16} className="text-gray-400" />
                                <span className="text-sm font-medium text-gray-700">
                                  {item.applicants} applied
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex justify-center gap-2">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleViewScholarship(item)}
                                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                  title="View Details"
                                >
                                  <Eye size={18} />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleOpenScholarshipModal(item)}
                                  className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                                  title="Edit"
                                >
                                  <Edit2 size={18} />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleDelete(item.id)}
                                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                  title="Delete"
                                >
                                  <Trash2 size={18} />
                                </motion.button>
                              </div>
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="px-4 py-4">
                              <div>
                                <p className="font-semibold text-gray-900 group-hover:text-green-600 transition">{item.name}</p>
                                <p className="text-sm text-gray-500 truncate max-w-xs">{item.description}</p>
                              </div>
                            </td>
                            <td className="px-4 py-4 hidden lg:table-cell">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(item.type)}`}>
                                {item.type}
                              </span>
                            </td>
                            <td className="px-4 py-4 hidden md:table-cell">
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(item.status)}`}>
                                {item.status}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-gray-700 font-medium hidden xl:table-cell">
                              <div>
                                <p>{item.date}</p>
                                <p className="text-sm text-gray-500">{item.time}</p>
                              </div>
                            </td>
                            <td className="px-4 py-4 hidden 2xl:table-cell">
                              <span className="text-sm font-medium text-gray-700 bg-gray-100 px-3 py-1 rounded-full">
                                {item.scholarshipName}
                              </span>
                            </td>
                            <td className="px-4 py-4">
                              <div className="flex justify-center gap-2">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleViewTest(item)}
                                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                  title="View Details"
                                >
                                  <Eye size={18} />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleOpenTestModal(item)}
                                  className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                                  title="Edit"
                                >
                                  <Edit2 size={18} />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={() => handleDelete(item.id)}
                                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                  title="Delete"
                                >
                                  <Trash2 size={18} />
                                </motion.button>
                              </div>
                            </td>
                          </>
                        )}
                      </motion.tr>
                    ))
                  ) : (
                    <motion.tr
                      initial="initial"
                      animate="animate"
                      variants={fadeIn}
                    >
                      <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                        <div className="flex flex-col items-center justify-center">
                          {activeTab === 'scholarships' ? <Award size={48} /> : <BookOpen size={48} />}
                          <p className="text-lg font-medium mt-2">No {activeTab} found</p>
                          <p className="text-sm">Try adjusting your search or filters</p>
                        </div>
                      </td>
                    </motion.tr>
                  )}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {paginatedData.length > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-4 bg-gray-50 border-t border-gray-200 gap-4">
              <p className="text-sm text-gray-600">
                Showing {startIdx + 1} to {Math.min(startIdx + itemsPerPage, filteredData.length)} of {filteredData.length} {activeTab}
              </p>
              <div className="flex items-center gap-1">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className="p-2 hover:bg-gray-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft size={20} />
                </motion.button>
                
                {/* Page Numbers */}
                {getPageNumbers().map(page => (
                  <motion.button
                    key={page}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-full font-medium transition ${
                      currentPage === page
                        ? 'bg-green-500 text-white shadow-md'
                        : 'text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {page}
                  </motion.button>
                ))}
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className="p-2 hover:bg-gray-200 rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <ChevronRight size={20} />
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Add/Edit Scholarship Modal */}
      <AnimatePresence>
        {showScholarshipModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black bg-opacity-50 flex items-center justify-center p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-gradient-to-r bg-green-500 text-white px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                  {editingId ? 'Edit Scholarship' : 'Add New Scholarship'}
                </h2>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  onClick={handleCloseModal}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-1 rounded transition"
                >
                  <X size={24} />
                </motion.button>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Scholarship Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={scholarshipForm.name}
                      onChange={handleScholarshipInputChange}
                      placeholder="Enter scholarship name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Type
                    </label>
                    <select
                      name="type"
                      value={scholarshipForm.type}
                      onChange={handleScholarshipInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition cursor-pointer"
                    >
                      <option value="Merit-based">Merit-based</option>
                      <option value="Need-based">Need-based</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      name="status"
                      value={scholarshipForm.status}
                      onChange={handleScholarshipInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition cursor-pointer"
                    >
                      <option value="Active">Active</option>
                      <option value="Expired">Expired</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Last Date *
                    </label>
                    <input
                      type="date"
                      name="lastDate"
                      value={scholarshipForm.lastDate}
                      onChange={handleScholarshipInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Scholarship Amount
                    </label>
                    <input
                      type="text"
                      name="amount"
                      value={scholarshipForm.amount}
                      onChange={handleScholarshipInputChange}
                      placeholder="e.g., $5,000 or Full Tuition"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Required Documents
                    </label>
                    <input
                      type="text"
                      name="documents"
                      value={scholarshipForm.documents}
                      onChange={handleScholarshipInputChange}
                      placeholder="e.g., Transcript, Essay, Recommendation"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={scholarshipForm.description}
                    onChange={handleScholarshipInputChange}
                    placeholder="Enter detailed scholarship description"
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition resize-none"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Eligibility Criteria
                  </label>
                  <textarea
                    name="eligibility"
                    value={scholarshipForm.eligibility}
                    onChange={handleScholarshipInputChange}
                    placeholder="Enter detailed eligibility criteria"
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition resize-none"
                  />
                </div>

                {/* Notification Settings */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Notification Settings
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                      <input
                        type="checkbox"
                        name="notification.email"
                        checked={scholarshipForm.notification.email}
                        onChange={handleScholarshipInputChange}
                        className="w-4 h-4 text-green-500 rounded focus:ring-green-500"
                      />
                      <Mail size={20} className="text-gray-600" />
                      <span className="text-gray-700 font-medium">Email</span>
                    </label>
                    <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                      <input
                        type="checkbox"
                        name="notification.sms"
                        checked={scholarshipForm.notification.sms}
                        onChange={handleScholarshipInputChange}
                        className="w-4 h-4 text-green-500 rounded focus:ring-green-500"
                      />
                      <MessageSquare size={20} className="text-gray-600" />
                      <span className="text-gray-700 font-medium">SMS</span>
                    </label>
                    <label className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                      <input
                        type="checkbox"
                        name="notification.push"
                        checked={scholarshipForm.notification.push}
                        onChange={handleScholarshipInputChange}
                        className="w-4 h-4 text-green-500 rounded focus:ring-green-500"
                      />
                      <Bell size={20} className="text-gray-600" />
                      <span className="text-gray-700 font-medium">Push</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCloseModal}
                    className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSaveScholarship}
                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg transition shadow-lg"
                  >
                    {editingId ? 'Update' : 'Create'} Scholarship
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add/Edit Test Modal */}
      <AnimatePresence>
        {showTestModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[99999] bg-black bg-opacity-50 flex items-center justify-center p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-gradient-to-r bg-green-500 text-white px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">
                  {editingId ? 'Edit Test' : 'Add New Test'}
                </h2>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  onClick={handleCloseModal}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-1 rounded transition"
                >
                  <X size={24} />
                </motion.button>
              </div>

              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Test Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={testForm.name}
                      onChange={handleTestInputChange}
                      placeholder="Enter test name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Test Type
                    </label>
                    <select
                      name="type"
                      value={testForm.type}
                      onChange={handleTestInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition cursor-pointer"
                    >
                      <option value="Written">Written</option>
                      <option value="Interview">Interview</option>
                      <option value="Practical">Practical</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Associated Scholarship *
                    </label>
                    <select
                      name="scholarshipId"
                      value={testForm.scholarshipId}
                      onChange={handleTestInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition cursor-pointer"
                    >
                      <option value="">Select Scholarship</option>
                      {scholarships.map(scholarship => (
                        <option key={scholarship.id} value={scholarship.id}>
                          {scholarship.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Status
                    </label>
                    <select
                      name="status"
                      value={testForm.status}
                      onChange={handleTestInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition cursor-pointer"
                    >
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={testForm.date}
                      onChange={handleTestInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Time *
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={testForm.time}
                      onChange={handleTestInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Duration
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={testForm.duration}
                      onChange={handleTestInputChange}
                      placeholder="e.g., 3 hours"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Total Marks
                    </label>
                    <input
                      type="number"
                      name="totalMarks"
                      value={testForm.totalMarks}
                      onChange={handleTestInputChange}
                      placeholder="e.g., 100"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Passing Marks
                    </label>
                    <input
                      type="number"
                      name="passingMarks"
                      value={testForm.passingMarks}
                      onChange={handleTestInputChange}
                      placeholder="e.g., 60"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition"
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Test Description
                  </label>
                  <textarea
                    name="description"
                    value={testForm.description}
                    onChange={handleTestInputChange}
                    placeholder="Enter detailed test description"
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition resize-none"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Instructions
                  </label>
                  <textarea
                    name="instructions"
                    value={testForm.instructions}
                    onChange={handleTestInputChange}
                    placeholder="Enter test instructions for candidates"
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition resize-none"
                  />
                </div>

                <div className="flex gap-3 justify-end">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCloseModal}
                    className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSaveTest}
                    className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-lg transition shadow-lg"
                  >
                    {editingId ? 'Update' : 'Create'} Test
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Scholarship Details Modal */}
      <AnimatePresence>
        {viewScholarshipModal && selectedScholarship && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[9999999]"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-xl shadow-2xl max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-gradient-to-r bg-green-500 text-white px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Scholarship Details</h2>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  onClick={handleCloseModal}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-1 rounded transition"
                >
                  <X size={24} />
                </motion.button>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">{selectedScholarship.name}</h3>
                    <p className="text-gray-600">{selectedScholarship.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Type</p>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(selectedScholarship.type)}`}>
                        {selectedScholarship.type}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedScholarship.status)}`}>
                        {selectedScholarship.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Last Date</p>
                      <p className="font-medium text-gray-800">{selectedScholarship.lastDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Amount</p>
                      <p className="font-medium text-green-600">{selectedScholarship.amount}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Eligibility Criteria</p>
                    <p className="text-gray-800">{selectedScholarship.eligibility}</p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Required Documents</p>
                    <p className="text-gray-800">{selectedScholarship.documents}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{selectedScholarship.applicants}</p>
                      <p className="text-sm text-gray-500">Total Applicants</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{selectedScholarship.awarded}</p>
                      <p className="text-sm text-gray-500">Awarded</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleCloseModal();
                      handleOpenScholarshipModal(selectedScholarship);
                    }}
                    className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition"
                  >
                    Edit Scholarship
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCloseModal}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* View Test Details Modal */}
      <AnimatePresence>
        {viewTestModal && selectedTest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[9999999]"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-xl shadow-2xl max-w-2xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-gradient-to-r bg-green-500 text-white px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Test Details</h2>
                <motion.button
                  whileHover={{ rotate: 90 }}
                  onClick={handleCloseModal}
                  className="text-white hover:bg-white hover:bg-opacity-20 p-1 rounded transition"
                >
                  <X size={24} />
                </motion.button>
              </div>

              <div className="p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">{selectedTest.name}</h3>
                    <p className="text-gray-600">{selectedTest.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-500">Type</p>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(selectedTest.type)}`}>
                        {selectedTest.type}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Status</p>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedTest.status)}`}>
                        {selectedTest.status}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Date</p>
                      <p className="font-medium text-gray-800">{selectedTest.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Time</p>
                      <p className="font-medium text-gray-800">{selectedTest.time}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Duration</p>
                      <p className="font-medium text-gray-800">{selectedTest.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Scholarship</p>
                      <p className="font-medium text-green-600">{selectedTest.scholarshipName}</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500 mb-1">Instructions</p>
                    <p className="text-gray-800">{selectedTest.instructions}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-blue-600">{selectedTest.totalMarks}</p>
                      <p className="text-sm text-gray-500">Total Marks</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-green-600">{selectedTest.passingMarks}</p>
                      <p className="text-sm text-gray-500">Passing Marks</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 mt-6">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      handleCloseModal();
                      handleOpenTestModal(selectedTest);
                    }}
                    className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-medium transition"
                  >
                    Edit Test
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCloseModal}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
                  >
                    Close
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

export default ScholarshipAdmin;