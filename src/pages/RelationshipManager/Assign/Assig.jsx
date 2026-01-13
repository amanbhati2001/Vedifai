import React, { useState } from 'react';
import { Search, X, Check, Calendar, Clock, UserCheck, AlertCircle, Download, ChevronLeft, ChevronRight } from 'lucide-react';

const Assign = () => {
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [effectiveFrom, setEffectiveFrom] = useState('');
  const [notes, setNotes] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const currentTeacher = {
    name: 'Mrs. Sarah Jenkins',
    subject: 'Advanced Mathematics',
    studentId: '#8843',
    room: 'Room 304',
    avatar: '👩‍🏫',
    experience: '8 years',
    rating: '4.8/5.0',
    students: 32
  };

  const availableTeachers = [
    {
      id: 1,
      name: 'Mrs. Sarah Williams',
      subject: 'Mathematics',
      room: 'Room 104',
      time: 'Mon-Wed/Fri 10:00 AM',
      status: 'Available',
      avatar: '👩‍🏫',
      experience: '5 years',
      rating: '4.6/5.0',
      students: 28
    },
    {
      id: 2,
      name: 'Mr. Robert Chen',
      subject: 'Mathematics',
      room: 'Room 204',
      time: 'Tue/Thu 11:20 PM',
      status: 'Schedule Class',
      avatar: '👨‍🏫',
      experience: '12 years',
      rating: '4.9/5.0',
      students: 35
    },
    {
      id: 3,
      name: 'Dr. Emily Park',
      subject: 'Mathematics',
      room: 'Room 105',
      time: 'Mon/Thu 2:00 PM',
      status: 'Available',
      avatar: '👩‍🏫',
      experience: '7 years',
      rating: '4.7/5.0',
      students: 30
    },
    {
      id: 4,
      name: 'Mr. James Wilson',
      subject: 'Mathematics',
      room: 'Room 205',
      time: 'Wed/Fri 9:00 AM',
      status: 'Available',
      avatar: '👨‍🏫',
      experience: '6 years',
      rating: '4.5/5.0',
      students: 25
    }
  ];

  const historyData = [
    {
      id: 1,
      date: '2024-01-15',
      previousTeacher: 'Mr. David Miller',
      newTeacher: 'Mrs. Sarah Jenkins',
      status: 'Approved',
      approvedBy: 'Admin Smith',
      reason: 'Schedule conflict',
      effectiveDate: '2024-02-01'
    },
    {
      id: 2,
      date: '2023-11-20',
      previousTeacher: 'Ms. Jessica Brown',
      newTeacher: 'Mr. David Miller',
      status: 'Rejected',
      approvedBy: 'Admin Johnson',
      reason: 'No available slots',
      effectiveDate: '2023-12-01'
    },
    {
      id: 3,
      date: '2023-09-10',
      previousTeacher: 'Mr. Alex Turner',
      newTeacher: 'Ms. Jessica Brown',
      status: 'Approved',
      approvedBy: 'Admin Smith',
      reason: 'Preferred teaching style',
      effectiveDate: '2023-10-01'
    },
    {
      id: 4,
      date: '2023-07-05',
      previousTeacher: 'Mrs. Lisa Garcia',
      newTeacher: 'Mr. Alex Turner',
      status: 'Approved',
      approvedBy: 'Admin Wilson',
      reason: 'Student request',
      effectiveDate: '2023-08-01'
    },
    {
      id: 5,
      date: '2023-05-12',
      previousTeacher: 'Mr. Kevin Lee',
      newTeacher: 'Mrs. Lisa Garcia',
      status: 'Approved',
      approvedBy: 'Admin Smith',
      reason: 'Teacher relocation',
      effectiveDate: '2023-06-01'
    },
    {
      id: 6,
      date: '2023-03-20',
      previousTeacher: 'Ms. Amanda Scott',
      newTeacher: 'Mr. Kevin Lee',
      status: 'Pending',
      approvedBy: '',
      reason: 'Class size adjustment',
      effectiveDate: '2023-04-01'
    },
    {
      id: 7,
      date: '2023-01-08',
      previousTeacher: 'Mr. Brian Adams',
      newTeacher: 'Ms. Amanda Scott',
      status: 'Approved',
      approvedBy: 'Admin Johnson',
      reason: 'Curriculum specialization',
      effectiveDate: '2023-02-01'
    },
    {
      id: 8,
      date: '2022-11-25',
      previousTeacher: 'Dr. Emma Wilson',
      newTeacher: 'Mr. Brian Adams',
      status: 'Approved',
      approvedBy: 'Admin Smith',
      reason: 'Student performance',
      effectiveDate: '2022-12-01'
    }
  ];

  const filteredTeachers = availableTeachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return 'text-green-600 bg-green-50 border border-green-200';
      case 'Rejected': return 'text-red-600 bg-red-50 border border-red-200';
      case 'Pending': return 'text-yellow-600 bg-yellow-50 border border-yellow-200';
      default: return 'text-gray-600 bg-gray-50 border border-gray-200';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Approved': return <Check className="w-3 h-3" />;
      case 'Rejected': return <X className="w-3 h-3" />;
      case 'Pending': return <Clock className="w-3 h-3" />;
      default: return null;
    }
  };

  const handleConfirmRequest = () => {
    if (selectedTeacher && effectiveFrom) {
      const teacher = availableTeachers.find(t => t.id === selectedTeacher);
      alert(`Request submitted successfully for ${teacher?.name}!`);
      setShowRequestModal(false);
      setSelectedTeacher(null);
      setEffectiveFrom('');
      setNotes('');
      setSearchQuery('');
    } else {
      alert('Please select a teacher and effective date');
    }
  };

  const handleCancel = () => {
    setShowRequestModal(false);
    setSelectedTeacher(null);
    setEffectiveFrom('');
    setNotes('');
    setSearchQuery('');
  };

  const totalPages = Math.ceil(historyData.length / itemsPerPage);
  const paginatedHistory = historyData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleExportHistory = () => {
    const csvContent = [
      ['Date', 'Previous Teacher', 'New Teacher', 'Status', 'Approved By', 'Reason', 'Effective Date'],
      ...historyData.map(item => [
        item.date,
        item.previousTeacher,
        item.newTeacher,
        item.status,
        item.approvedBy,
        item.reason,
        item.effectiveDate
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'teacher_change_history.csv';
    a.click();
  };

  // Function to handle New Request button in history modal
  const handleNewRequestFromHistory = () => {
    setShowHistoryModal(false);
    // Small delay to ensure history modal is closed before opening request modal
    setTimeout(() => {
      setShowRequestModal(true);
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">My Assigned Teacher</h1>
          <p className="text-gray-600 text-lg">Manage your instructor details and track change requests</p>
        </div>

        {/* Current Teacher Card */}
        <div className="bg-gradient-to-r from-white to-gray-50 rounded-2xl shadow-xl p-6 mb-8 border border-gray-200">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-6">
            <div className="flex items-start gap-6 flex-1">
              <div className="w-24 h-24 flex items-center justify-center bg-gradient-to-r from-[#8CC63F]/20 to-[#4A6A27]/20 rounded-2xl text-5xl">
                {currentTeacher.avatar}
              </div>
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">{currentTeacher.name}</h2>
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-[#8CC63F]/20 to-[#4A6A27]/20 text-[#4A6A27] rounded-full text-sm font-medium mt-2 sm:mt-0">
                    <Check className="w-4 h-4" />
                    Current Teacher
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-500 mb-1">Subject</div>
                    <div className="font-semibold text-gray-900 flex items-center gap-2">
                      <span className="text-lg">📚</span>
                      {currentTeacher.subject}
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-500 mb-1">Experience</div>
                    <div className="font-semibold text-gray-900 flex items-center gap-2">
                      <span className="text-lg">⏳</span>
                      {currentTeacher.experience}
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-500 mb-1">Rating</div>
                    <div className="font-semibold text-gray-900 flex items-center gap-2">
                      <span className="text-lg">⭐</span>
                      {currentTeacher.rating}
                    </div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="text-sm text-gray-500 mb-1">Students</div>
                    <div className="font-semibold text-gray-900 flex items-center gap-2">
                      <span className="text-lg">👥</span>
                      {currentTeacher.students} students
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🆔</span>
                    <span className="font-medium">{currentTeacher.studentId}</span>
                  </div>
                  <div className="w-px h-6 bg-gray-300" />
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🚪</span>
                    <span className="font-medium">{currentTeacher.room}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto">
              <button
                onClick={() => setShowRequestModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all font-semibold flex items-center justify-center gap-2 shadow-md whitespace-nowrap"
              >
                <span className="text-lg">🔄</span>
                Request Teacher Change
              </button>
              <button
                onClick={() => setShowHistoryModal(true)}
                className="px-6 py-3 border-2 border-[#8CC63F] text-[#4A6A27] rounded-xl hover:bg-[#8CC63F]/10 transition-all font-semibold flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span className="text-lg">📜</span>
                View History
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">🔄</div>
              <div className="text-2xl font-bold text-gray-900">3</div>
            </div>
            <div className="text-sm text-gray-500">Total Requests</div>
            <div className="text-lg font-semibold text-gray-900">2 Approved, 1 Pending</div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">✅</div>
              <div className="text-2xl font-bold text-gray-900">67%</div>
            </div>
            <div className="text-sm text-gray-500">Approval Rate</div>
            <div className="text-lg font-semibold text-gray-900">High Success Rate</div>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">📅</div>
              <div className="text-2xl font-bold text-gray-900">3 mo</div>
            </div>
            <div className="text-sm text-gray-500">Last Change</div>
            <div className="text-lg font-semibold text-gray-900">January 15, 2024</div>
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-6 h-6 text-blue-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-blue-800 font-medium">
                <span className="font-bold">Important Note:</span> Teacher change requests are reviewed by administration and typically take 3-5 business days. Changes will take effect starting the following month.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Request Teacher Change Modal - FIXED HEADER */}
      {showRequestModal && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-60 z-[9998]" onClick={handleCancel} />
          <div className="fixed inset-0 flex items-center justify-center p-4 z-[9999]">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col">
              {/* Fixed Modal Header - Not sticky, part of flex layout */}
              <div className="bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white px-6 py-5 flex items-center justify-between rounded-t-2xl flex-shrink-0">
                <div>
                  <h2 className="text-2xl font-bold">Request Teacher Change</h2>
                  <p className="text-sm text-white/90 mt-1">Select a new teacher from available options</p>
                </div>
                <button 
                  onClick={handleCancel} 
                  className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Scrollable Content Area */}
              <div className="flex-1 overflow-y-auto p-6">
                {/* Select New Teacher Section */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <label className="block text-lg font-bold text-gray-900">
                      Select New Teacher <span className="text-red-500">*</span>
                    </label>
                    <span className="text-sm text-gray-500">{filteredTeachers.length} teachers available</span>
                  </div>
                  
                  {/* Search Input */}
                  <div className="relative mb-6">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input
                      type="text"
                      placeholder="Search by name, subject, or room..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent text-gray-700 placeholder-gray-400"
                    />
                  </div>

                  {/* Available Teachers Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredTeachers.map(teacher => (
                      <div
                        key={teacher.id}
                        onClick={() => setSelectedTeacher(teacher.id)}
                        className={`relative p-5 border-2 rounded-2xl cursor-pointer transition-all ${
                          selectedTeacher === teacher.id
                            ? 'border-[#8CC63F] bg-[#8CC63F]/5 shadow-lg scale-[1.02]'
                            : 'border-gray-200 hover:border-[#8CC63F]/50 hover:shadow-md'
                        }`}
                      >
                        {selectedTeacher === teacher.id && (
                          <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] rounded-full flex items-center justify-center text-white">
                            <Check className="w-4 h-4" />
                          </div>
                        )}
                        
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-r from-[#8CC63F]/10 to-[#4A6A27]/10 rounded-xl text-3xl">
                            {teacher.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-bold text-lg text-gray-900">{teacher.name}</h3>
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                teacher.status === 'Available' 
                                  ? 'bg-[#8CC63F]/20 text-[#4A6A27]' 
                                  : 'bg-red-50 text-red-600'
                              }`}>
                                {teacher.status}
                              </span>
                            </div>
                            
                            <div className="space-y-1.5">
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <span className="font-medium">📚 {teacher.subject}</span>
                                <span className="text-gray-400">•</span>
                                <span>🚪 {teacher.room}</span>
                              </div>
                              
                              <div className="flex items-center gap-4 text-xs text-gray-500">
                                <span className="flex items-center gap-1">
                                  ⏳ {teacher.experience}
                                </span>
                                <span className="flex items-center gap-1">
                                  ⭐ {teacher.rating}
                                </span>
                                <span className="flex items-center gap-1">
                                  👥 {teacher.students} students
                                </span>
                              </div>
                              
                              <div className="text-sm font-medium text-gray-700">
                                <span className="text-[#4A6A27]">📅</span> {teacher.time}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {filteredTeachers.length === 0 && (
                    <div className="text-center py-10 text-gray-500 bg-gray-50 rounded-2xl">
                      <Search className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                      <p className="text-lg font-medium">No teachers found</p>
                      <p className="text-sm">Try different search terms</p>
                    </div>
                  )}
                </div>

                {/* Form Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Effective From Date */}
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-3">
                      Effective From <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="date"
                        value={effectiveFrom}
                        onChange={(e) => setEffectiveFrom(e.target.value)}
                        className="w-full pl-12 pr-4 py-3.5 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Changes take effect starting the following month
                    </p>
                  </div>

                  {/* RM Internal Notes */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-sm font-bold text-gray-900">
                        Administrative Notes
                      </label>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <UserCheck className="w-3 h-3" />
                        Admin only
                      </span>
                    </div>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Add notes regarding this request..."
                      rows="4"
                      className="w-full px-4 py-3.5 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent resize-none"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 mt-6 border-t border-gray-200">
                  <button
                    onClick={handleCancel}
                    className="flex-1 px-6 py-3.5 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold transition-colors"
                  >
                    Cancel Request
                  </button>
                  <button
                    onClick={handleConfirmRequest}
                    disabled={!selectedTeacher || !effectiveFrom}
                    className={`flex-1 px-6 py-3.5 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                      selectedTeacher && effectiveFrom
                        ? 'bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white hover:shadow-lg'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    <Check className="w-5 h-5" />
                    Submit Change Request
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* History Modal - FIXED HEADER */}
      {showHistoryModal && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-60 z-[9998]" onClick={() => setShowHistoryModal(false)} />
          <div className="fixed inset-0 flex items-center justify-center p-4 z-[9999]">
            <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] flex flex-col">
              {/* Fixed Modal Header - Not sticky, part of flex layout */}
              <div className="bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white px-6 py-5 flex items-center justify-between rounded-t-2xl flex-shrink-0">
                <div>
                  <h2 className="text-2xl font-bold">Teacher Change History</h2>
                  <p className="text-sm text-white/90 mt-1">Previous teacher change requests and approvals</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleExportHistory}
                    className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium"
                  >
                    <Download className="w-4 h-4" />
                    Export
                  </button>
                  <button 
                    onClick={() => setShowHistoryModal(false)} 
                    className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Scrollable Content Area */}
              <div className="flex-1 overflow-y-auto p-6">
                {/* Statistics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-xl p-4">
                    <div className="text-sm text-gray-500 mb-1">Total Requests</div>
                    <div className="text-2xl font-bold text-gray-900">{historyData.length}</div>
                  </div>
                  <div className="bg-green-50 rounded-xl p-4">
                    <div className="text-sm text-green-600 mb-1">Approved</div>
                    <div className="text-2xl font-bold text-gray-900">
                      {historyData.filter(h => h.status === 'Approved').length}
                    </div>
                  </div>
                  <div className="bg-red-50 rounded-xl p-4">
                    <div className="text-sm text-red-600 mb-1">Rejected</div>
                    <div className="text-2xl font-bold text-gray-900">
                      {historyData.filter(h => h.status === 'Rejected').length}
                    </div>
                  </div>
                  <div className="bg-yellow-50 rounded-xl p-4">
                    <div className="text-sm text-yellow-600 mb-1">Pending</div>
                    <div className="text-2xl font-bold text-gray-900">
                      {historyData.filter(h => h.status === 'Pending').length}
                    </div>
                  </div>
                </div>

                {/* History Table */}
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Previous Teacher</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">New Teacher</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Approved By</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Reason</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">Effective Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {paginatedHistory.map((record) => (
                        <tr key={record.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm font-medium text-gray-900">{record.date}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">{record.previousTeacher}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">{record.newTeacher}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(record.status)}`}>
                              {getStatusIcon(record.status)}
                              {record.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">
                              {record.approvedBy || '-'}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600 max-w-xs">
                              {record.reason}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{record.effectiveDate}</div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between px-4 py-4 border-t border-gray-200">
                  <div className="text-sm text-gray-700">
                    Showing {((currentPage - 1) * itemsPerPage) + 1} to {Math.min(currentPage * itemsPerPage, historyData.length)} of {historyData.length} records
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      const pageNum = i + 1;
                      return (
                        <button
                          key={i}
                          onClick={() => setCurrentPage(pageNum)}
                          className={`px-3 py-1.5 rounded-lg transition-colors font-medium ${
                            currentPage === pageNum
                              ? 'bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white'
                              : 'border border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                    {totalPages > 5 && (
                      <span className="px-2 text-gray-500">...</span>
                    )}
                    <button
                      onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1.5 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Fixed Footer with New Request Button */}
              <div className="border-t border-gray-200 p-6 flex-shrink-0">
                <div className="flex gap-3">
                  <button
                    onClick={handleNewRequestFromHistory}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-xl hover:shadow-lg font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <span className="text-lg">🔄</span>
                    Request New Teacher Change
                  </button>
                  <button
                    onClick={() => setShowHistoryModal(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 font-semibold transition-colors"
                  >
                    Close History
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Assign;