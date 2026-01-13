import React, { useState } from 'react';
import { Search, Filter, X, FileText, Calendar, Users, AlertCircle, ChevronDown, Edit, Trash2, Eye, CheckCircle, UserCheck } from 'lucide-react';

const Scholarship = () => {
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [selectedForEdit, setSelectedForEdit] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    testName: '',
    dateRange: '',
    courseEligible: '',
    status: ''
  });

  // Enrollment form state
  const [enrollmentForm, setEnrollmentForm] = useState({
    course: '',
    batch: '',
    feePayable: '',
    notes: ''
  });

  // Edit form state
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    phone: '',
    testName: '',
    score: '',
    courseEligible: '',
    status: ''
  });

  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Alex Johnson',
      studentId: 'ID: SCH-2024-001',
      email: 'alex@email.com',
      phone: '+1 (555) 012-3456',
      testName: 'Merit Test 2024',
      score: '92 / 100',
      result: 'Pass',
      courseEligible: 'B.Tech CS (Full)',
      status: 'Pending',
      avatar: '👨‍🎓',
      marks: '94.5 / 100',
      rank: 'Top 5% (Global)',
      scholarship: 'National Aptitude 43X',
      examDate: 'Oct 14, 2023',
      quartPercentage: '98.3%',
      scholarshipEligible: '40% WAIVER',
      enrollmentDate: '',
      batchEnrolled: '',
      feePaid: ''
    },
    {
      id: 2,
      name: 'Sarah Williams',
      studentId: 'ID: SCH-2024-345',
      email: 'sarah@email.com',
      phone: '+1 (555) 234-5678',
      testName: 'Entrance Exam A',
      score: '88 / 100',
      result: 'Pass',
      courseEligible: 'B.Sc Physics (Partial)',
      status: 'Enrolled',
      avatar: '👩‍🎓',
      marks: '88.0 / 100',
      rank: 'Top 8% (Global)',
      scholarship: 'Science Excellence',
      examDate: 'Oct 12, 2023',
      quartPercentage: '95.5%',
      scholarshipEligible: '30% WAIVER',
      enrollmentDate: 'Oct 20, 2023',
      batchEnrolled: 'Fall 2024 - Batch A',
      feePaid: '$8,400.00'
    },
    {
      id: 3,
      name: 'Marcus Chen',
      studentId: 'ID: SCH-2024-089',
      email: 'marcus@email.com',
      phone: '+1 (555) 456-7890',
      testName: 'Merit Test 2024',
      score: '45 / 100',
      result: 'Fail',
      courseEligible: 'N/A',
      status: 'Disqualified',
      avatar: '👨‍💼',
      marks: '45.0 / 100',
      rank: 'N/A',
      scholarship: 'N/A',
      examDate: 'Oct 10, 2023',
      quartPercentage: '52.0%',
      scholarshipEligible: 'NOT ELIGIBLE',
      enrollmentDate: '',
      batchEnrolled: '',
      feePaid: ''
    },
    {
      id: 4,
      name: 'Elena Rodriguez',
      studentId: 'ID: SCH-2024-512',
      email: 'elena@email.com',
      phone: '+1 (555) 567-8901',
      testName: 'Arts Scholarship B',
      score: '95 / 100',
      result: 'Pass',
      courseEligible: 'Fine Arts (Full)',
      status: 'Pending',
      avatar: '👩‍🎨',
      marks: '95.0 / 100',
      rank: 'Top 3% (Global)',
      scholarship: 'Arts Excellence',
      examDate: 'Oct 15, 2023',
      quartPercentage: '97.8%',
      scholarshipEligible: '50% WAIVER',
      enrollmentDate: '',
      batchEnrolled: '',
      feePaid: ''
    }
  ]);

  const stats = [
    { label: 'Total Appeared', value: '1,240', trend: '+12% from last month', icon: '👥', color: 'text-[#4A6A27]' },
    { label: 'Passed', value: '980', trend: '+8% success rate', icon: '✅', color: 'text-[#8CC63F]' },
    { label: 'Enrolled', value: '750', trend: '+15% intake', icon: '📚', color: 'text-[#4A6A27]' },
    { label: 'Pending Approval', value: '230', trend: '! Needs Action', icon: '⚠️', color: 'text-orange-600' }
  ];

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !filters.status || student.status === filters.status;
    const matchesTest = !filters.testName || student.testName === filters.testName;
    const matchesCourse = !filters.courseEligible || student.courseEligible.includes(filters.courseEligible);
    
    return matchesSearch && matchesStatus && matchesTest && matchesCourse;
  });

  const handleEnroll = (student) => {
    setSelectedStudent(student);
    setEnrollmentForm({
      course: student.courseEligible,
      batch: 'Fall 2024 - Batch A (Weekday)',
      feePayable: '7,200.00',
      notes: ''
    });
    setShowEnrollModal(true);
  };

  const handleApprove = (student) => {
    setSelectedStudent(student);
    setEnrollmentForm({
      course: student.courseEligible,
      batch: 'Fall 2024 - Batch A (Weekday)',
      feePayable: '7,200.00',
      notes: ''
    });
    setShowEnrollModal(true);
  };

  const handleView = (student) => {
    setSelectedStudent(student);
    setShowViewModal(true);
  };

  const handleEdit = (student) => {
    setSelectedForEdit(student);
    setEditForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      testName: student.testName,
      score: student.score,
      courseEligible: student.courseEligible,
      status: student.status
    });
    setShowEditModal(true);
  };

  const handleConfirmEnrollment = () => {
    // Update student status to Enrolled
    setStudents(prev => prev.map(student => 
      student.id === selectedStudent.id 
        ? { 
            ...student, 
            status: 'Enrolled',
            enrollmentDate: 'Today',
            batchEnrolled: enrollmentForm.batch,
            feePaid: enrollmentForm.feePayable
          }
        : student
    ));
    
    console.log('Enrollment confirmed:', { student: selectedStudent, form: enrollmentForm });
    setShowEnrollModal(false);
    setSelectedStudent(null);
  };

  const handleSaveEdit = () => {
    setStudents(prev => prev.map(student => 
      student.id === selectedForEdit.id 
        ? { ...student, ...editForm }
        : student
    ));
    
    console.log('Student updated:', { student: selectedForEdit, form: editForm });
    setShowEditModal(false);
    setSelectedForEdit(null);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${selectedForEdit?.name}?`)) {
      setStudents(prev => prev.filter(student => student.id !== selectedForEdit.id));
      console.log('Student deleted:', selectedForEdit);
      setShowEditModal(false);
      setSelectedForEdit(null);
    }
  };

  const getResultBadge = (result) => {
    if (result === 'Pass') {
      return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">Pass</span>;
    }
    return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium">Fail</span>;
  };

  const getStatusBadge = (status) => {
    const styles = {
      'Pending': 'bg-orange-100 text-orange-700',
      'Enrolled': 'bg-[#E8F5E9] text-[#2E7D32]',
      'Disqualified': 'bg-gray-100 text-gray-700'
    };
    return (
      <span className={`px-3 py-1 ${styles[status]} rounded-full text-xs font-medium`}>
        {status}
      </span>
    );
  };

  const clearFilters = () => {
    setFilters({
      testName: '',
      dateRange: '',
      courseEligible: '',
      status: ''
    });
    setSearchTerm('');
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen relative">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Student Scholarship Enrollment</h1>
        <p className="text-gray-600">Track student test results and manage scholarship enrollments.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <span className={`text-2xl ${stat.color}`}>{stat.icon}</span>
              <span className="text-sm text-gray-500">{stat.label}</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className={`text-xs ${stat.trend.includes('Needs Action') ? 'text-red-600' : 'text-[#8CC63F]'} flex items-center gap-1`}>
              {stat.trend.includes('%') && <span>↗</span>}
              {stat.trend}
            </div>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm mb-6 p-4 border border-gray-200">
        <div className="flex flex-wrap gap-4 items-center mb-4">
          <div className="flex-1 min-w-[250px] relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by student name, ID or test..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <select
            value={filters.testName}
            onChange={(e) => setFilters({ ...filters, testName: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] text-sm bg-white"
          >
            <option value="">Test Name</option>
            <option value="Merit Test 2024">Merit Test 2024</option>
            <option value="Entrance Exam A">Entrance Exam A</option>
            <option value="Arts Scholarship B">Arts Scholarship B</option>
          </select>

          <select
            value={filters.dateRange}
            onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] text-sm bg-white"
          >
            <option value="">Date Range</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
          </select>

          <select
            value={filters.courseEligible}
            onChange={(e) => setFilters({ ...filters, courseEligible: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] text-sm bg-white"
          >
            <option value="">Course Eligible</option>
            <option value="B.Tech">B.Tech</option>
            <option value="B.Sc">B.Sc</option>
            <option value="Fine Arts">Fine Arts</option>
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] text-sm bg-white"
          >
            <option value="">Status</option>
            <option value="Pending">Pending</option>
            <option value="Enrolled">Enrolled</option>
            <option value="Disqualified">Disqualified</option>
          </select>

          <button
            onClick={clearFilters}
            className="px-4 py-2 text-[#4A6A27] hover:text-[#8CC63F] font-medium text-sm"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F0F7E6] border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Student Name & ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Test Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Score
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Result
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Course Eligible
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#8CC63F] to-[#4A6A27] rounded-full flex items-center justify-center text-xl text-white flex-shrink-0">
                        {student.avatar}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{student.name}</div>
                        <div className="text-sm text-gray-500">{student.studentId}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{student.testName}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-semibold text-gray-900">{student.score}</div>
                  </td>
                  <td className="px-6 py-4">
                    {getResultBadge(student.result)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{student.courseEligible}</div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(student.status)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {student.status === 'Pending' ? (
                        <button
                          onClick={() => handleApprove(student)}
                          className="bg-[#8CC63F] hover:bg-[#7CB530] text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </button>
                      ) : (
                        <button
                          onClick={() => handleView(student)}
                          className="bg-[#4A6A27] hover:bg-[#3D5920] text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </button>
                      )}
                      <button
                        onClick={() => handleEdit(student)}
                        className="p-2 text-gray-600 hover:text-[#4A6A27] hover:bg-[#F0F7E6] rounded-lg transition"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center bg-[#F0F7E6]">
          <div className="text-sm text-[#4A6A27]">
            Showing 1 to 4 of 230 participants
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-[#8CC63F] text-white rounded hover:bg-[#7CB530] text-sm font-medium">1</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">2</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">3</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">›</button>
          </div>
        </div>
      </div>

      {/* View Modal - HIGHEST z-index */}
      {showViewModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] px-8 py-5 flex justify-between items-center rounded-t-2xl z-10">
              <div>
                <h2 className="text-2xl font-bold text-white">Student Details</h2>
                <p className="text-sm text-white/90 mt-1">View complete student information and enrollment details</p>
              </div>
              <button
                onClick={() => setShowViewModal(false)}
                className="text-white/80 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              {/* Student Card */}
              <div className="bg-[#F0F7E6] rounded-xl p-6 mb-6">
                <div className="flex items-start gap-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#8CC63F] to-[#4A6A27] rounded-xl flex items-center justify-center text-3xl text-white flex-shrink-0">
                    {selectedStudent.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-xs text-[#4A6A27] font-semibold mb-1 uppercase tracking-wider">ENROLLED STUDENT</div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-1">{selectedStudent.name}</h3>
                        <div className="text-sm text-gray-600 mb-4">{selectedStudent.studentId}</div>
                      </div>
                      <div className="flex gap-2">
                        {getResultBadge(selectedStudent.result)}
                        {getStatusBadge(selectedStudent.status)}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 text-sm">
                      <div>
                        <div className="text-gray-500 font-medium">EMAIL</div>
                        <div className="font-semibold text-gray-900">{selectedStudent.email}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 font-medium">PHONE</div>
                        <div className="font-semibold text-gray-900">{selectedStudent.phone}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 font-medium">ENROLLMENT DATE</div>
                        <div className="font-semibold text-[#4A6A27]">{selectedStudent.enrollmentDate || 'Not Enrolled'}</div>
                      </div>
                      <div>
                        <div className="text-gray-500 font-medium">BATCH</div>
                        <div className="font-semibold text-gray-900">{selectedStudent.batchEnrolled || 'Not Assigned'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left Column - Test Results */}
                <div className="space-y-6">
                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#8CC63F]" />
                      Test Assessment Results
                    </h4>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <div className="text-sm text-gray-500">Test Name</div>
                          <div className="font-semibold text-gray-900">{selectedStudent.testName}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Exam Date</div>
                          <div className="font-semibold text-gray-900">{selectedStudent.examDate}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Score</div>
                          <div className="font-semibold text-gray-900">{selectedStudent.score}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Quart Percentage</div>
                          <div className="font-semibold text-gray-900">{selectedStudent.quartPercentage}</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <UserCheck className="w-5 h-5 text-[#8CC63F]" />
                      Scholarship Information
                    </h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Scholarship Name</span>
                        <span className="font-semibold text-gray-900">{selectedStudent.scholarship}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Eligibility</span>
                        <span className="font-bold text-[#8CC63F]">{selectedStudent.scholarshipEligible}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Global Rank</span>
                        <span className="font-semibold text-blue-600">{selectedStudent.rank}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Enrollment Details */}
                <div className="space-y-6">
                  <div className="bg-white border border-gray-200 rounded-xl p-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#8CC63F]" />
                      Enrollment Details
                    </h4>
                    <div className="space-y-4">
                      <div>
                        <div className="text-sm font-semibold text-gray-700 mb-2">Course Enrolled</div>
                        <div className="text-lg font-bold text-gray-900">{selectedStudent.courseEligible}</div>
                      </div>
                      
                      {selectedStudent.status === 'Enrolled' && (
                        <>
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <div className="text-sm text-gray-500">Batch</div>
                              <div className="font-semibold text-gray-900">{selectedStudent.batchEnrolled}</div>
                            </div>
                            <div>
                              <div className="text-sm text-gray-500">Enrollment Date</div>
                              <div className="font-semibold text-[#4A6A27]">{selectedStudent.enrollmentDate}</div>
                            </div>
                          </div>
                          
                          <div className="pt-4 border-t border-gray-200">
                            <div className="text-sm font-semibold text-gray-700 mb-2">Fee Information</div>
                            <div className="flex justify-between items-center">
                              <div>
                                <div className="text-sm text-gray-500">Original Fee</div>
                                <div className="line-through text-gray-400">$12,000.00</div>
                              </div>
                              <div className="text-center">
                                <div className="text-sm text-gray-500">Scholarship</div>
                                <div className="font-bold text-green-600">40% Waiver</div>
                              </div>
                              <div className="text-right">
                                <div className="text-sm text-gray-500">Fee Paid</div>
                                <div className="text-2xl font-bold text-[#4A6A27]">{selectedStudent.feePaid}</div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="bg-[#E8F5E9] border-2 border-[#C8E6C9] rounded-xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-semibold text-[#2E7D32]">CURRENT STATUS</div>
                        <div className="text-2xl font-bold text-[#2E7D32]">{selectedStudent.status}</div>
                      </div>
                      <div className="text-4xl">
                        {selectedStudent.status === 'Enrolled' ? '🎓' : '📋'}
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowViewModal(false)}
                      className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                    >
                      Close
                    </button>
                    <button
                      onClick={() => {
                        setShowViewModal(false);
                        handleEdit(selectedStudent);
                      }}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] hover:from-[#7CB530] hover:to-[#3D5920] text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
                    >
                      <Edit className="w-4 h-4" />
                      Edit Student
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enrollment/Approval Modal - HIGH z-index */}
      {showEnrollModal && selectedStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[9998] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] px-8 py-5 flex justify-between items-center rounded-t-2xl z-10">
              <div>
                <h2 className="text-2xl font-bold text-white">Approve Scholarship Enrollment</h2>
                <p className="text-sm text-white/90 mt-1">Finalize enrollment and verify scholarship details for the candidate.</p>
              </div>
              <button
                onClick={() => setShowEnrollModal(false)}
                className="text-white/80 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column - Student Info */}
                <div>
                  {/* Student Card */}
                  <div className="bg-[#F0F7E6] rounded-xl p-6 mb-6">
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-24 bg-gradient-to-br from-[#8CC63F] to-[#4A6A27] rounded-lg flex items-center justify-center text-2xl text-white flex-shrink-0">
                        {selectedStudent.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-[#4A6A27] font-semibold mb-1">PENDING APPROVAL</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{selectedStudent.name}</h3>
                        <div className="text-sm text-gray-600 mb-1">{selectedStudent.studentId}</div>
                        
                        <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                          <div>
                            <div className="text-gray-500">EMAIL</div>
                            <div className="font-medium text-gray-900">{selectedStudent.email}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">PHONE</div>
                            <div className="font-medium text-gray-900">{selectedStudent.phone}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">ENTRANCE SCORE</div>
                            <div className="font-medium text-gray-900">{selectedStudent.marks}</div>
                          </div>
                          <div>
                            <div className="text-gray-500">RANK</div>
                            <div className="font-medium text-blue-600">{selectedStudent.rank}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Test Results */}
                  <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-[#8CC63F]" />
                      Test Assessment Results
                    </h4>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Scholarship Test</span>
                        <span className="font-semibold text-gray-900">{selectedStudent.scholarship}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Exam Date</span>
                        <span className="font-semibold text-gray-900">{selectedStudent.examDate}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Quart Percentage</span>
                        <span className="font-semibold text-gray-900">{selectedStudent.quartPercentage}</span>
                      </div>
                    </div>
                  </div>

                  {/* Scholarship Eligibility */}
                  <div className="bg-[#E8F5E9] border-2 border-[#C8E6C9] rounded-xl p-6">
                    <div className="flex justify-between items-center">
                      <div className="text-sm font-semibold text-[#2E7D32]">SCHOLARSHIP ELIGIBLE</div>
                      <div className="text-2xl font-bold text-[#2E7D32]">{selectedStudent.scholarshipEligible}</div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Enrollment Form */}
                <div>
                  {/* Enrollment Configuration */}
                  <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
                    <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <Users className="w-5 h-5 text-[#8CC63F]" />
                      Enrollment Configuration
                    </h4>
                    
                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Select Course</label>
                        <select
                          value={enrollmentForm.course}
                          onChange={(e) => setEnrollmentForm({ ...enrollmentForm, course: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white"
                        >
                          <option value="">Select Course</option>
                          <option value="B.Tech Computer Science & Engineering">B.Tech Computer Science & Engineering</option>
                          <option value="B.Sc Physics">B.Sc Physics</option>
                          <option value="Fine Arts">Fine Arts</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Select Batch</label>
                        <select
                          value={enrollmentForm.batch}
                          onChange={(e) => setEnrollmentForm({ ...enrollmentForm, batch: e.target.value })}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white"
                        >
                          <option value="">Select Batch</option>
                          <option value="Fall 2024 - Batch A (Weekday)">Fall 2024 - Batch A (Weekday)</option>
                          <option value="Fall 2024 - Batch B (Weekend)">Fall 2024 - Batch B (Weekend)</option>
                          <option value="Spring 2025 - Batch A">Spring 2025 - Batch A</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Fee Payable (Post Scholarship)</label>
                        <div className="relative">
                          <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#4A6A27] font-bold text-lg">$</span>
                          <input
                            type="text"
                            value={enrollmentForm.feePayable}
                            onChange={(e) => setEnrollmentForm({ ...enrollmentForm, feePayable: e.target.value })}
                            className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent text-lg font-bold text-[#4A6A27]"
                          />
                        </div>
                        <div className="text-xs text-gray-500 mt-2">
                          <span className="line-through">Original: $12,000.00</span>
                          <span className="ml-2 text-green-600 font-semibold">40% Waiver</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">RM Remarks & Documentation Notes</label>
                        <textarea
                          value={enrollmentForm.notes}
                          onChange={(e) => setEnrollmentForm({ ...enrollmentForm, notes: e.target.value })}
                          placeholder="Enter internal notes, verification details, or special conditions..."
                          rows="4"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent resize-none"
                        ></textarea>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 mb-4">
                    Last updated by RM: Sarah Jenkins (Today 08:45 AM)
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowEnrollModal(false)}
                      className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirmEnrollment}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] hover:from-[#7CB530] hover:to-[#3D5920] text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve & Enroll
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit/Delete Modal - HIGHEST z-index */}
      {showEditModal && selectedForEdit && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header with custom colors */}
            <div className="sticky top-0 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] px-8 py-5 flex justify-between items-center rounded-t-2xl z-10">
              <div>
                <h2 className="text-2xl font-bold text-white">Edit Student Details</h2>
                <p className="text-sm text-white/90 mt-1">Update student information and scholarship status</p>
              </div>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-white/80 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              {/* Student Quick Info */}
              <div className="flex items-center gap-4 mb-6 p-4 bg-[#F0F7E6] rounded-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-[#8CC63F] to-[#4A6A27] rounded-full flex items-center justify-center text-2xl text-white flex-shrink-0">
                  {selectedForEdit.avatar}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{selectedForEdit.name}</h3>
                  <div className="text-sm text-gray-600">{selectedForEdit.studentId}</div>
                  <div className="flex gap-2 mt-2">
                    {getResultBadge(selectedForEdit.result)}
                    {getStatusBadge(selectedForEdit.status)}
                  </div>
                </div>
              </div>

              {/* Edit Form */}
              <div className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Student Name</label>
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="text"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Test Name</label>
                    <select
                      value={editForm.testName}
                      onChange={(e) => setEditForm({ ...editForm, testName: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white"
                    >
                      <option value="Merit Test 2024">Merit Test 2024</option>
                      <option value="Entrance Exam A">Entrance Exam A</option>
                      <option value="Arts Scholarship B">Arts Scholarship B</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Test Score</label>
                    <input
                      type="text"
                      value={editForm.score}
                      onChange={(e) => setEditForm({ ...editForm, score: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                      placeholder="e.g., 92 / 100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Course Eligible</label>
                    <select
                      value={editForm.courseEligible}
                      onChange={(e) => setEditForm({ ...editForm, courseEligible: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white"
                    >
                      <option value="B.Tech CS (Full)">B.Tech CS (Full)</option>
                      <option value="B.Sc Physics (Partial)">B.Sc Physics (Partial)</option>
                      <option value="Fine Arts (Full)">Fine Arts (Full)</option>
                      <option value="N/A">N/A</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setEditForm({ ...editForm, status: 'Pending' })}
                      className={`px-4 py-3 rounded-lg border ${editForm.status === 'Pending' ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-gray-50 border-gray-200 text-gray-700'} hover:bg-orange-50 transition`}
                    >
                      Pending
                    </button>
                    <button
                      onClick={() => setEditForm({ ...editForm, status: 'Enrolled' })}
                      className={`px-4 py-3 rounded-lg border ${editForm.status === 'Enrolled' ? 'bg-[#E8F5E9] border-[#C8E6C9] text-[#2E7D32]' : 'bg-gray-50 border-gray-200 text-gray-700'} hover:bg-[#E8F5E9] transition`}
                    >
                      Enrolled
                    </button>
                    <button
                      onClick={() => setEditForm({ ...editForm, status: 'Disqualified' })}
                      className={`px-4 py-3 rounded-lg border ${editForm.status === 'Disqualified' ? 'bg-gray-100 border-gray-300 text-gray-700' : 'bg-gray-50 border-gray-200 text-gray-700'} hover:bg-gray-100 transition`}
                    >
                      Disqualified
                    </button>
                  </div>
                </div>

                {/* Warning for disqualified status */}
                {editForm.status === 'Disqualified' && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                      <div className="text-sm text-red-700">
                        <div className="font-semibold mb-1">Warning: Disqualifying Student</div>
                        <p>This action will remove the student from scholarship consideration. They will need to reapply for future opportunities.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-6 border-t border-gray-200">
                  <button
                    onClick={handleDelete}
                    className="flex-1 px-6 py-3 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 border border-red-200 rounded-lg font-medium transition flex items-center justify-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    Delete Student
                  </button>
                  <div className="flex gap-3 flex-1">
                    <button
                      onClick={() => setShowEditModal(false)}
                      className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveEdit}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] hover:from-[#7CB530] hover:to-[#3D5920] text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
                    >
                      <span>✓</span>
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Scholarship;