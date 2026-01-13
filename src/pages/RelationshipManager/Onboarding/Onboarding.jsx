import React, { useState } from 'react';
import { 
  Search, Filter, Download, Eye, X, Check, Clock, 
  AlertCircle, ChevronDown, MoreVertical, FileText, 
  UserCheck, Shield, Award, Edit2, Trash2, DollarSign,
  Calendar, BookOpen, GraduationCap, User, Mail, Phone, 
  MapPin, Globe, School, Bookmark, TrendingUp, BarChart3
} from 'lucide-react';

const TeacherOnboarding = () => {
  const [showCreateTestModal, setShowCreateTestModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTeachers, setSelectedTeachers] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  
  // Create Test Form State
  const [testForm, setTestForm] = useState({
    testName: '',
    duration: '',
    passingScore: '',
    targetTeachers: 'all',
    selectedIds: []
  });

  // Edit Form State
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    teacherId: '',
    department: '',
    joinDate: '',
    scholarship: '',
    scholarshipAmount: '',
    scholarshipDuration: '',
    scholarshipStatus: 'active'
  });

  const teachers = [
    {
      id: 1,
      name: 'Sarah Jenkins',
      email: 'sarah.j@example.com',
      teacherId: 'eT-88123',
      phone: '+1 (555) 123-4567',
      address: '123 Education St, Boston, MA',
      step1: 'completed',
      step2: 'completed',
      step3: 'completed',
      step4: 'completed',
      status: 'passed',
      testScore: 95,
      testDate: '2024-01-10',
      avatar: '👩‍🏫',
      department: 'Mathematics',
      joinDate: '2024-01-15',
      experience: '5 years',
      qualification: 'PhD in Mathematics',
      scholarship: {
        type: 'Research Grant',
        amount: '$15,000',
        duration: '12 months',
        status: 'active',
        startDate: '2024-01-15',
        endDate: '2024-12-15',
        description: 'Research grant for advanced mathematics curriculum development'
      }
    },
    {
      id: 2,
      name: 'Michael Chen',
      email: 'M.Chen@example.com',
      teacherId: 'eT-88624',
      phone: '+1 (555) 234-5678',
      address: '456 Science Ave, San Francisco, CA',
      step1: 'completed',
      step2: 'completed',
      step3: 'in-progress',
      step4: 'pending',
      status: 'step3',
      testScore: null,
      testDate: null,
      avatar: '👨‍🏫',
      department: 'Physics',
      joinDate: '2024-02-01',
      experience: '3 years',
      qualification: 'MSc in Physics',
      scholarship: {
        type: 'Teaching Fellowship',
        amount: '$10,000',
        duration: '6 months',
        status: 'pending',
        startDate: '2024-03-01',
        endDate: '2024-08-01',
        description: 'Fellowship for innovative physics teaching methods'
      }
    },
    {
      id: 3,
      name: 'Emily Davis',
      email: 'emily.d@example.com',
      teacherId: 'eT-87199',
      phone: '+1 (555) 345-6789',
      address: '789 Chemistry Rd, New York, NY',
      step1: 'rejected',
      step2: 'pending',
      step3: 'pending',
      step4: 'pending',
      status: 'rejected',
      testScore: null,
      testDate: null,
      avatar: '👩‍💼',
      department: 'Chemistry',
      joinDate: '2024-02-10',
      experience: '2 years',
      qualification: 'BSc in Chemistry',
      scholarship: null
    },
    {
      id: 4,
      name: 'James Wilson',
      email: 'james.w@example.com',
      teacherId: 'eT-89092',
      phone: '+1 (555) 456-7890',
      address: '101 Tech Blvd, Seattle, WA',
      step1: 'completed',
      step2: 'in-progress',
      step3: 'pending',
      step4: 'pending',
      status: 'step2',
      testScore: null,
      testDate: null,
      avatar: '👨‍💼',
      department: 'Computer Science',
      joinDate: '2024-02-15',
      experience: '4 years',
      qualification: 'MS in Computer Science',
      scholarship: {
        type: 'Innovation Grant',
        amount: '$20,000',
        duration: '18 months',
        status: 'active',
        startDate: '2024-02-15',
        endDate: '2025-08-15',
        description: 'Grant for developing AI curriculum and tools'
      }
    },
    {
      id: 5,
      name: 'Anita Lopez',
      email: 'anita.l@example.com',
      teacherId: 'eT-89318',
      phone: '+1 (555) 567-8901',
      address: '202 Biology Ln, Austin, TX',
      step1: 'in-progress',
      step2: 'pending',
      step3: 'pending',
      step4: 'pending',
      status: 'step1',
      testScore: null,
      testDate: null,
      avatar: '👩‍🏫',
      department: 'Biology',
      joinDate: '2024-03-01',
      experience: '1 year',
      qualification: 'PhD in Biology',
      scholarship: {
        type: 'Research Scholarship',
        amount: '$12,000',
        duration: '9 months',
        status: 'active',
        startDate: '2024-03-01',
        endDate: '2024-11-01',
        description: 'Scholarship for biology research and curriculum development'
      }
    }
  ];

  const stats = [
    { label: 'Total Onboarding', value: 142, trend: '+12% from last month', color: 'text-[#8CC63F]', icon: '📊', bg: 'bg-gradient-to-br from-[#8CC63F]/20 to-[#4A6A27]/20' },
    { label: 'Passed', value: 88, trend: '', color: 'text-green-500', icon: '✅', progress: 62, bg: 'bg-gradient-to-br from-green-500/20 to-green-600/20' },
    { label: 'Failed', value: 12, trend: '', color: 'text-red-500', icon: '❌', progress: 8, bg: 'bg-gradient-to-br from-red-500/20 to-red-600/20' },
    { label: 'In Progress', value: 42, trend: '', color: 'text-[#4A6A27]', icon: '⏳', progress: 30, bg: 'bg-gradient-to-br from-[#4A6A27]/20 to-[#3a551f]/20' }
  ];

  const steps = [
    { number: 1, title: 'Profile & Documents', icon: <UserCheck className="w-4 h-4" /> },
    { number: 2, title: 'Training', icon: <FileText className="w-4 h-4" /> },
    { number: 3, title: 'Test', icon: <Award className="w-4 h-4" /> },
    { number: 4, title: 'Final Approval', icon: <Shield className="w-4 h-4" /> }
  ];

  const filteredTeachers = teachers.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         t.teacherId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         t.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeFilter === 'all') return matchesSearch;
    if (activeFilter === 'passed') return matchesSearch && t.status === 'passed';
    if (activeFilter === 'in-progress') return matchesSearch && t.status.includes('step');
    if (activeFilter === 'rejected') return matchesSearch && t.status === 'rejected';
    if (activeFilter === 'scholarship') return matchesSearch && t.scholarship;
    return matchesSearch;
  });

  const handleCreateTest = () => {
    console.log('Creating test:', testForm);
    setShowCreateTestModal(false);
    setTestForm({
      testName: '',
      duration: '',
      passingScore: '',
      targetTeachers: 'all',
      selectedIds: []
    });
  };

  const handleViewTeacher = (teacher) => {
    setSelectedTeacher(teacher);
    setShowViewModal(true);
  };

  const handleEditTeacher = (teacher) => {
    setSelectedTeacher(teacher);
    setEditForm({
      name: teacher.name,
      email: teacher.email,
      teacherId: teacher.teacherId,
      department: teacher.department,
      joinDate: teacher.joinDate,
      scholarship: teacher.scholarship?.type || '',
      scholarshipAmount: teacher.scholarship?.amount || '',
      scholarshipDuration: teacher.scholarship?.duration || '',
      scholarshipStatus: teacher.scholarship?.status || 'active'
    });
    setShowEditModal(true);
  };

  const handleDeleteTeacher = (teacher) => {
    setSelectedTeacher(teacher);
    setShowDeleteModal(true);
  };

  const handleEditSubmit = () => {
    console.log('Updating teacher:', editForm);
    setShowEditModal(false);
  };

  const handleDeleteConfirm = () => {
    console.log('Deleting teacher:', selectedTeacher);
    setShowDeleteModal(false);
  };

  const toggleTeacherSelection = (id) => {
    setSelectedTeachers(prev =>
      prev.includes(id) ? prev.filter(tid => tid !== id) : [...prev, id]
    );
  };

  const getStepIcon = (status) => {
    if (status === 'completed') return <Check className="w-4 h-4 text-white" />;
    if (status === 'in-progress') return <Clock className="w-4 h-4 text-white" />;
    if (status === 'rejected') return <X className="w-4 h-4 text-white" />;
    return null;
  };

  const getStepBg = (status) => {
    if (status === 'completed') return 'bg-gradient-to-br from-green-500 to-green-600';
    if (status === 'in-progress') return 'bg-gradient-to-br from-[#8CC63F] to-[#4A6A27]';
    if (status === 'rejected') return 'bg-gradient-to-br from-red-500 to-red-600';
    return 'bg-gray-200';
  };

  const getStatusBadge = (status) => {
    const badges = {
      passed: { bg: 'bg-gradient-to-r from-green-100 to-green-50', text: 'text-green-700', label: '✓ Passed', icon: '✅' },
      rejected: { bg: 'bg-gradient-to-r from-red-100 to-red-50', text: 'text-red-700', label: '✗ Rejected', icon: '❌' },
      step1: { bg: 'bg-gradient-to-r from-[#8CC63F]/20 to-[#4A6A27]/20', text: 'text-[#4A6A27]', label: 'Step 1', icon: '1️⃣' },
      step2: { bg: 'bg-gradient-to-r from-[#8CC63F]/20 to-[#4A6A27]/20', text: 'text-[#4A6A27]', label: 'Step 2', icon: '2️⃣' },
      step3: { bg: 'bg-gradient-to-r from-[#8CC63F]/20 to-[#4A6A27]/20', text: 'text-[#4A6A27]', label: 'Step 3', icon: '3️⃣' }
    };
    const badge = badges[status] || badges.step1;
    return (
      <span className={`${badge.bg} ${badge.text} px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1.5 border border-current/20`}>
        <span>{badge.icon}</span>
        {badge.label}
      </span>
    );
  };

  const getScholarshipStatusBadge = (status) => {
    const badges = {
      active: { bg: 'bg-gradient-to-r from-green-100 to-green-50', text: 'text-green-700', label: 'Active' },
      pending: { bg: 'bg-gradient-to-r from-[#8CC63F]/20 to-[#4A6A27]/20', text: 'text-[#4A6A27]', label: 'Pending' },
      expired: { bg: 'bg-gradient-to-r from-gray-100 to-gray-50', text: 'text-gray-700', label: 'Expired' }
    };
    const badge = badges[status] || badges.pending;
    return (
      <span className={`${badge.bg} ${badge.text} px-3 py-1 rounded-full text-xs font-medium`}>
        {badge.label}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Teacher Onboarding</h1>
              <p className="text-gray-600 mt-1">Manage and verify new teacher applications and progress</p>
            </div>
            <button
              onClick={() => setShowCreateTestModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-xl font-medium hover:opacity-90 transition-opacity shadow-md"
            >
              <FileText className="w-5 h-5" />
              Create Test
            </button>
          </div>

          {/* Stats Cards with Color Updates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <div key={idx} className={`${stat.bg} rounded-2xl p-6 border border-current/20`}>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-gray-600 text-sm font-medium mb-1">{stat.label}</div>
                    <div className={`text-3xl font-bold ${stat.color}`}>{stat.value}</div>
                  </div>
                  <div className="text-2xl">{stat.icon}</div>
                </div>
                {stat.trend && (
                  <div className="text-xs text-green-600 flex items-center gap-1">
                    <span>↗</span> {stat.trend}
                  </div>
                )}
                {stat.progress !== undefined && (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{stat.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${stat.color.replace('text-', 'bg-')}`}
                        style={{ width: `${stat.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-sm mb-6 p-6 border border-gray-200">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by Teacher Name, ID or Email"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
              />
            </div>
            
            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-gray-100 rounded-xl p-1">
                <button
                  onClick={() => setActiveFilter('all')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === 'all' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setActiveFilter('passed')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === 'passed' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Passed
                </button>
                <button
                  onClick={() => setActiveFilter('in-progress')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === 'in-progress' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  In Progress
                </button>
                <button
                  onClick={() => setActiveFilter('rejected')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === 'rejected' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Rejected
                </button>
                <button
                  onClick={() => setActiveFilter('scholarship')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeFilter === 'scholarship' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Scholarship
                </button>
              </div>
              
              <button className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                <Filter className="w-4 h-4" />
                More Filters
              </button>
              
              <button className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Teachers Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Table Header */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Onboarding Progress</h3>
              <div className="text-sm text-gray-600 mt-1 sm:mt-0">
                Showing {filteredTeachers.length} of {teachers.length} teachers
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Teacher
                  </th>
                  {steps.map(step => (
                    <th key={step.number} className="px-4 py-4 text-center text-xs font-semibold text-gray-600 uppercase tracking-wider whitespace-nowrap">
                      <div className="flex flex-col items-center justify-center">
                        <div className="flex items-center gap-1 mb-1">
                          {step.icon}
                          <span>Step {step.number}</span>
                        </div>
                        <div className="text-[10px] font-normal text-gray-400 mt-1">{step.title}</div>
                      </div>
                    </th>
                  ))}
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredTeachers.map((teacher) => (
                  <tr key={teacher.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8CC63F] to-[#4A6A27] flex items-center justify-center text-white text-lg flex-shrink-0">
                          {teacher.avatar}
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-gray-900 truncate">{teacher.name}</div>
                          <div className="text-sm text-gray-500 truncate">{teacher.email}</div>
                          <div className="text-xs text-gray-400 mt-1">{teacher.teacherId}</div>
                          {teacher.scholarship && (
                            <div className="flex items-center gap-1 mt-1">
                              <DollarSign className="w-3 h-3 text-green-500" />
                              <span className="text-xs text-green-600 font-medium">Scholarship Active</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    {[teacher.step1, teacher.step2, teacher.step3, teacher.step4].map((step, index) => (
                      <td key={index} className="px-4 py-4">
                        <div className="flex justify-center">
                          <div className={`w-10 h-10 rounded-full ${getStepBg(step)} flex items-center justify-center shadow-sm`}>
                            {getStepIcon(step)}
                          </div>
                        </div>
                      </td>
                    ))}

                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-2">
                        {getStatusBadge(teacher.status)}
                        {teacher.testScore && (
                          <div className="text-xs text-gray-600">
                            Score: <span className="font-semibold text-[#4A6A27]">{teacher.testScore}%</span>
                          </div>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewTeacher(teacher)}
                          className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>
                        <button
                          onClick={() => handleEditTeacher(teacher)}
                          className="p-2 hover:bg-green-50 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="w-4 h-4 text-gray-600" />
                        </button>
                        <button
                          onClick={() => handleDeleteTeacher(teacher)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
            <div className="flex flex-col sm:flex-row items-center justify-between text-sm text-gray-600">
              <div>
                Showing {filteredTeachers.length} of {teachers.length} results
              </div>
              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <button className="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
                  ← Previous
                </button>
                <span className="px-3 py-1.5 bg-white border border-gray-300 rounded-lg font-medium">
                  1
                </span>
                <button className="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors">
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Test Modal */}
      {showCreateTestModal && (
        <div className="fixed inset-0 z-[9999]">
          <div 
            className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
            onClick={() => setShowCreateTestModal(false)}
          />
          
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div 
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Create New Test</h2>
                <button
                  onClick={() => setShowCreateTestModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              <div className="p-8 space-y-8">
                {/* Modal content remains same */}
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowCreateTestModal(false)}
                    className="flex-1 px-6 py-3.5 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCreateTest}
                    className="flex-1 px-6 py-3.5 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                  >
                    Create Test
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Teacher Modal with Scholarship Info */}
      {showViewModal && selectedTeacher && (
        <div className="fixed inset-0 z-[9999]">
          <div 
            className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
            onClick={() => setShowViewModal(false)}
          />
          
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div 
              className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8CC63F] to-[#4A6A27] flex items-center justify-center text-white text-2xl">
                    {selectedTeacher.avatar}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedTeacher.name}</h2>
                    <p className="text-gray-600">{selectedTeacher.department} Department</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowViewModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              <div className="p-8 space-y-8">
                {/* Teacher Info */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Full Name</div>
                          <div className="font-medium text-gray-900">{selectedTeacher.name}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                          <Mail className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Email</div>
                          <div className="font-medium text-gray-900">{selectedTeacher.email}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                          <Phone className="w-5 h-5 text-purple-600" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Phone</div>
                          <div className="font-medium text-gray-900">{selectedTeacher.phone}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-amber-50 flex items-center justify-center">
                          <MapPin className="w-5 h-5 text-amber-600" />
                        </div>
                        <div>
                          <div className="text-sm text-gray-600">Address</div>
                          <div className="font-medium text-gray-900">{selectedTeacher.address}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-4">Professional Details</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="text-sm text-gray-600">Teacher ID</div>
                        <div className="font-medium text-gray-900">{selectedTeacher.teacherId}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Department</div>
                        <div className="font-medium text-gray-900">{selectedTeacher.department}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Join Date</div>
                        <div className="font-medium text-gray-900">{selectedTeacher.joinDate}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Experience</div>
                        <div className="font-medium text-gray-900">{selectedTeacher.experience}</div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Qualification</div>
                        <div className="font-medium text-gray-900">{selectedTeacher.qualification}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scholarship Information */}
                {selectedTeacher.scholarship && (
                  <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-2xl p-8 border border-green-200">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                        <DollarSign className="w-6 h-6 text-green-600" />
                        Scholarship Information
                      </h3>
                      {getScholarshipStatusBadge(selectedTeacher.scholarship.status)}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      <div className="bg-white rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Type</div>
                        <div className="font-bold text-gray-900 text-lg">{selectedTeacher.scholarship.type}</div>
                      </div>
                      <div className="bg-white rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Amount</div>
                        <div className="font-bold text-green-600 text-lg">{selectedTeacher.scholarship.amount}</div>
                      </div>
                      <div className="bg-white rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Duration</div>
                        <div className="font-bold text-gray-900 text-lg">{selectedTeacher.scholarship.duration}</div>
                      </div>
                      <div className="bg-white rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Status</div>
                        <div className="font-bold text-gray-900 text-lg">{selectedTeacher.scholarship.status}</div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="text-sm text-gray-600 mb-2">Description</div>
                      <div className="text-gray-700">{selectedTeacher.scholarship.description}</div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                      <div className="bg-white rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">Start Date</div>
                        <div className="font-medium text-gray-900">{selectedTeacher.scholarship.startDate}</div>
                      </div>
                      <div className="bg-white rounded-xl p-4">
                        <div className="text-sm text-gray-600 mb-1">End Date</div>
                        <div className="font-medium text-gray-900">{selectedTeacher.scholarship.endDate}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Progress Steps */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-6">Onboarding Progress</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { step: 1, title: 'Profile & Documents', status: selectedTeacher.step1 },
                      { step: 2, title: 'Training', status: selectedTeacher.step2 },
                      { step: 3, title: 'Test', status: selectedTeacher.step3 },
                      { step: 4, title: 'Final Approval', status: selectedTeacher.step4 }
                    ].map((item) => (
                      <div key={item.step} className="flex items-center gap-4 p-4 border border-gray-200 rounded-xl hover:shadow-sm transition-shadow">
                        <div className={`w-12 h-12 rounded-full ${getStepBg(item.status)} flex items-center justify-center flex-shrink-0 shadow-sm`}>
                          {getStepIcon(item.status)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">Step {item.step}</div>
                          <div className="text-sm text-gray-600">{item.title}</div>
                          <div className="text-xs font-medium text-gray-500 capitalize mt-1">
                            {item.status.replace('-', ' ')}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Test Results */}
                {selectedTeacher.testScore && (
                  <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8">
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Test Results</h3>
                    <div className="flex flex-col md:flex-row items-center justify-between">
                      <div className="text-center md:text-left">
                        <div className="text-5xl font-bold text-blue-700 mb-2">{selectedTeacher.testScore}%</div>
                        <div className="text-lg font-medium text-blue-600">Excellent Score</div>
                      </div>
                      <div className="mt-4 md:mt-0">
                        <div className="text-xl font-semibold text-gray-900">{selectedTeacher.testDate}</div>
                        <div className="text-sm text-gray-600">Test Completion Date</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <button className="flex items-center gap-2 px-6 py-3.5 border border-red-300 text-red-600 rounded-xl font-medium hover:bg-red-50 transition-colors">
                    <Trash2 className="w-5 h-5" />
                    Delete Teacher
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3.5 border border-[#4A6A27] text-[#4A6A27] rounded-xl font-medium hover:bg-[#4A6A27]/10 transition-colors">
                    <Edit2 className="w-5 h-5" />
                    Edit Information
                  </button>
                  <button className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-xl font-medium hover:opacity-90 transition-opacity">
                    <Check className="w-5 h-5" />
                    Approve Application
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Teacher Modal */}
      {showEditModal && selectedTeacher && (
        <div className="fixed inset-0 z-[9999]">
          <div 
            className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
            onClick={() => setShowEditModal(false)}
          />
          
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div 
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-6 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">Edit Teacher Information</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              <div className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Teacher ID</label>
                    <input
                      type="text"
                      value={editForm.teacherId}
                      onChange={(e) => setEditForm({ ...editForm, teacherId: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Department</label>
                    <select
                      value={editForm.department}
                      onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    >
                      <option value="Mathematics">Mathematics</option>
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Biology">Biology</option>
                    </select>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Scholarship Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Scholarship Type</label>
                      <input
                        type="text"
                        value={editForm.scholarship}
                        onChange={(e) => setEditForm({ ...editForm, scholarship: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Amount</label>
                      <input
                        type="text"
                        value={editForm.scholarshipAmount}
                        onChange={(e) => setEditForm({ ...editForm, scholarshipAmount: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Duration</label>
                      <input
                        type="text"
                        value={editForm.scholarshipDuration}
                        onChange={(e) => setEditForm({ ...editForm, scholarshipDuration: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                      <select
                        value={editForm.scholarshipStatus}
                        onChange={(e) => setEditForm({ ...editForm, scholarshipStatus: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                      >
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="expired">Expired</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowEditModal(false)}
                    className="flex-1 px-6 py-3.5 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleEditSubmit}
                    className="flex-1 px-6 py-3.5 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedTeacher && (
        <div className="fixed inset-0 z-[9999]">
          <div 
            className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
            onClick={() => setShowDeleteModal(false)}
          />
          
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <div 
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8 text-center">
                <div className="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center mb-6">
                  <Trash2 className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Teacher</h3>
                <p className="text-gray-600 mb-6">
                  Are you sure you want to delete <span className="font-semibold">{selectedTeacher.name}</span>? 
                  This action cannot be undone.
                </p>
                <div className="flex gap-4">
                  <button
                    onClick={() => setShowDeleteModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDeleteConfirm}
                    className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherOnboarding;