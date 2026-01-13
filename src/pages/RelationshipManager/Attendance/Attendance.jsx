import React, { useState } from 'react';
import { Search, Filter, RefreshCw, Calendar, Users, BookOpen, X, Clock, MapPin, CheckCircle, XCircle, AlertCircle, Download, Eye, Edit } from 'lucide-react';

const Attendance = () => {
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    batch: 'All',
    course: 'All',
    teacher: 'All',
    mode: 'All',
    dateRange: 'Last 30 Days',
    status: 'All'
  });

  const [sessions, setSessions] = useState([
    {
      id: 1,
      batchName: 'UI/UX Design - Batch A',
      batchId: 'ID: UX-2024-001',
      teacher: 'Sarah Johnson',
      teacherId: 'TCH-001',
      mode: 'ONLINE',
      sessionDate: 'Oct 24, 2024 • 10:00 AM',
      stats: {
        present: 35,
        absent: 8,
        pending: 3
      },
      status: 'ACTIVE',
      totalStudents: 46,
      duration: '2 hours',
      courseCode: 'UX-101',
      courseName: 'UI/UX Design Fundamentals',
      attendance: [
        { id: 1, name: 'Alex Johnson', studentId: 'STU-001', status: 'present', joinTime: '10:02 AM', leaveTime: '11:58 AM', duration: '1h 56m' },
        { id: 2, name: 'Maria Garcia', studentId: 'STU-002', status: 'present', joinTime: '10:00 AM', leaveTime: '12:00 PM', duration: '2h 00m' },
        { id: 3, name: 'John Smith', studentId: 'STU-003', status: 'absent', joinTime: '-', leaveTime: '-', duration: '-' },
        { id: 4, name: 'Emily Chen', studentId: 'STU-004', status: 'present', joinTime: '10:05 AM', leaveTime: '11:55 AM', duration: '1h 50m' },
        { id: 5, name: 'Michael Brown', studentId: 'STU-005', status: 'pending', joinTime: '-', leaveTime: '-', duration: '-' },
        { id: 6, name: 'Sarah Williams', studentId: 'STU-006', status: 'present', joinTime: '10:01 AM', leaveTime: '12:00 PM', duration: '1h 59m' },
        { id: 7, name: 'David Lee', studentId: 'STU-007', status: 'absent', joinTime: '-', leaveTime: '-', duration: '-' },
        { id: 8, name: 'Jessica Taylor', studentId: 'STU-008', status: 'present', joinTime: '10:03 AM', leaveTime: '11:57 AM', duration: '1h 54m' }
      ]
    },
    {
      id: 2,
      batchName: 'Full Stack Dev - Batch B',
      batchId: 'ID: FS-2024-012',
      teacher: 'Michael Chen',
      teacherId: 'TCH-002',
      mode: 'OFFLINE',
      sessionDate: 'Oct 24, 2024 • 03:00 PM',
      stats: {
        present: 42,
        absent: 6,
        pending: 0
      },
      status: 'DRAFT',
      totalStudents: 48,
      duration: '3 hours',
      courseCode: 'FS-201',
      courseName: 'Full Stack Web Development',
      attendance: [
        { id: 9, name: 'Robert Wilson', studentId: 'STU-009', status: 'present', joinTime: '03:00 PM', leaveTime: '05:58 PM', duration: '2h 58m' },
        { id: 10, name: 'Lisa Anderson', studentId: 'STU-010', status: 'present', joinTime: '03:02 PM', leaveTime: '06:00 PM', duration: '2h 58m' },
        { id: 11, name: 'James Miller', studentId: 'STU-011', status: 'absent', joinTime: '-', leaveTime: '-', duration: '-' },
        { id: 12, name: 'Jennifer Davis', studentId: 'STU-012', status: 'present', joinTime: '03:01 PM', leaveTime: '06:00 PM', duration: '2h 59m' },
        { id: 13, name: 'Thomas Moore', studentId: 'STU-013', status: 'present', joinTime: '03:00 PM', leaveTime: '05:45 PM', duration: '2h 45m' }
      ]
    },
    {
      id: 3,
      batchName: 'Data Science - Evening',
      batchId: 'ID: DS-2024-006',
      teacher: 'Amena Chufor',
      teacherId: 'TCH-003',
      mode: 'ONLINE',
      sessionDate: 'Oct 25, 2024 • 06:30 PM',
      stats: {
        present: 18,
        absent: 3,
        pending: 1
      },
      status: 'ACTIVE',
      totalStudents: 22,
      duration: '2.5 hours',
      courseCode: 'DS-301',
      courseName: 'Advanced Data Science',
      attendance: [
        { id: 14, name: 'William Taylor', studentId: 'STU-014', status: 'present', joinTime: '06:30 PM', leaveTime: '08:58 PM', duration: '2h 28m' },
        { id: 15, name: 'Patricia Thomas', studentId: 'STU-015', status: 'present', joinTime: '06:32 PM', leaveTime: '09:00 PM', duration: '2h 28m' },
        { id: 16, name: 'Christopher Jackson', studentId: 'STU-016', status: 'absent', joinTime: '-', leaveTime: '-', duration: '-' },
        { id: 17, name: 'Barbara White', studentId: 'STU-017', status: 'pending', joinTime: '-', leaveTime: '-', duration: '-' },
        { id: 18, name: 'Daniel Harris', studentId: 'STU-018', status: 'present', joinTime: '06:29 PM', leaveTime: '09:00 PM', duration: '2h 31m' }
      ]
    },
    {
      id: 4,
      batchName: 'Business Analyst - Weekend',
      batchId: 'ID: BA-2024-022',
      teacher: 'David Smith',
      teacherId: 'TCH-004',
      mode: 'HYBRID',
      sessionDate: 'Oct 25, 2024 • 09:00 AM',
      stats: {
        present: 50,
        absent: 5,
        pending: 5
      },
      status: 'ACTIVE',
      totalStudents: 60,
      duration: '4 hours',
      courseCode: 'BA-401',
      courseName: 'Business Analytics',
      attendance: [
        { id: 19, name: 'Paul Martin', studentId: 'STU-019', status: 'present', joinTime: '09:00 AM', leaveTime: '12:58 PM', duration: '3h 58m' },
        { id: 20, name: 'Nancy Thompson', studentId: 'STU-020', status: 'present', joinTime: '09:02 AM', leaveTime: '01:00 PM', duration: '3h 58m' },
        { id: 21, name: 'Kevin Garcia', studentId: 'STU-021', status: 'absent', joinTime: '-', leaveTime: '-', duration: '-' },
        { id: 22, name: 'Linda Martinez', studentId: 'STU-022', status: 'pending', joinTime: '-', leaveTime: '-', duration: '-' },
        { id: 23, name: 'Brian Robinson', studentId: 'STU-023', status: 'present', joinTime: '09:05 AM', leaveTime: '01:00 PM', duration: '3h 55m' }
      ]
    }
  ]);

  const handleViewDetails = (session) => {
    setSelectedSession(session);
    setShowDetailsModal(true);
  };

  const handleEditSession = (session) => {
    setSelectedSession(session);
    setShowEditModal(true);
  };

  const handleMarkAttendance = (studentId, status) => {
    if (!selectedSession) return;
    
    const updatedAttendance = selectedSession.attendance.map(student => {
      if (student.studentId === studentId) {
        return { ...student, status };
      }
      return student;
    });

    const updatedSession = {
      ...selectedSession,
      attendance: updatedAttendance,
      stats: {
        present: updatedAttendance.filter(s => s.status === 'present').length,
        absent: updatedAttendance.filter(s => s.status === 'absent').length,
        pending: updatedAttendance.filter(s => s.status === 'pending').length
      }
    };

    setSelectedSession(updatedSession);
    
    // Update the sessions array
    setSessions(prev => prev.map(session => 
      session.id === selectedSession.id ? updatedSession : session
    ));
  };

  const handleExportAttendance = () => {
    console.log('Exporting attendance for:', selectedSession);
    // Add export logic here
  };

  const handleSaveChanges = () => {
    if (!selectedSession) return;
    
    setSessions(prev => prev.map(session => 
      session.id === selectedSession.id ? selectedSession : session
    ));
    
    setShowEditModal(false);
  };

  const getStatusBadge = (status) => {
    const styles = {
      'ACTIVE': { bg: 'bg-[#E8F5E9]', text: 'text-[#2E7D32]', icon: '●' },
      'DRAFT': { bg: 'bg-blue-100', text: 'text-blue-700', icon: '✎' },
      'INACTIVE': { bg: 'bg-gray-100', text: 'text-gray-700', icon: '◼' }
    };
    const style = styles[status] || styles.ACTIVE;
    return (
      <span className={`${style.bg} ${style.text} px-3 py-1.5 rounded-full text-xs font-semibold uppercase inline-flex items-center gap-1`}>
        <span className="text-[10px]">{style.icon}</span>
        {status}
      </span>
    );
  };

  const getModeBadge = (mode) => {
    const styles = {
      'ONLINE': { bg: 'bg-blue-50', text: 'text-blue-700', icon: '🌐' },
      'OFFLINE': { bg: 'bg-[#E8F5E9]', text: 'text-[#2E7D32]', icon: '📍' },
      'HYBRID': { bg: 'bg-purple-50', text: 'text-purple-700', icon: '🔄' }
    };
    const style = styles[mode] || styles.ONLINE;
    return (
      <span className={`${style.bg} ${style.text} px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1`}>
        <span>{style.icon}</span>
        {mode}
      </span>
    );
  };

  const getAttendanceStatusBadge = (status) => {
    if (status === 'present') {
      return (
        <span className="px-3 py-1 bg-[#E8F5E9] text-[#2E7D32] rounded-full text-xs font-semibold inline-flex items-center gap-1">
          <CheckCircle className="w-3 h-3" />
          Present
        </span>
      );
    }
    if (status === 'absent') {
      return (
        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold inline-flex items-center gap-1">
          <XCircle className="w-3 h-3" />
          Absent
        </span>
      );
    }
    return (
      <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold inline-flex items-center gap-1">
        <Clock className="w-3 h-3" />
        Pending
      </span>
    );
  };

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = session.batchName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.teacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.courseCode.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBatch = filters.batch === 'All' || session.batchName.includes(filters.batch);
    const matchesCourse = filters.course === 'All' || session.courseName.includes(filters.course);
    const matchesTeacher = filters.teacher === 'All' || session.teacher.includes(filters.teacher);
    const matchesMode = filters.mode === 'All' || session.mode === filters.mode.toUpperCase();
    const matchesStatus = filters.status === 'All' || session.status === filters.status.toUpperCase();
    
    return matchesSearch && matchesBatch && matchesCourse && matchesTeacher && matchesMode && matchesStatus;
  });

  const totalBatches = sessions.length;
  const todaySessions = sessions.filter(s => s.status === 'ACTIVE').length;
  const totalStudents = sessions.reduce((sum, s) => sum + s.totalStudents, 0);
  const avgAttendance = Math.round(
    (sessions.reduce((sum, s) => sum + s.stats.present, 0) / 
    sessions.reduce((sum, s) => sum + s.totalStudents, 0)) * 100
  );
  const onlineSessions = sessions.filter(s => s.mode === 'ONLINE').length;
  const offlineSessions = sessions.filter(s => s.mode === 'OFFLINE').length;
  const hybridSessions = sessions.filter(s => s.mode === 'HYBRID').length;

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Attendance Dashboard</h1>
          <p className="text-gray-600">Real-time engagement tracking for online and offline sessions</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition bg-white">
            <RefreshCw className="w-4 h-4" />
            <span className="text-sm font-medium">Refresh</span>
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] hover:from-[#7CB530] hover:to-[#3D5920] text-white rounded-lg transition font-medium">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm mb-6 p-4 border border-gray-200">
        <div className="flex flex-wrap gap-4 items-center mb-4">
          <div className="flex-1 min-w-[250px] relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by batch, teacher, or course..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <select
            value={filters.batch}
            onChange={(e) => setFilters({ ...filters, batch: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] text-sm bg-white"
          >
            <option value="All">Batch: All</option>
            <option value="Batch A">Batch A</option>
            <option value="Batch B">Batch B</option>
            <option value="Evening">Evening</option>
            <option value="Weekend">Weekend</option>
          </select>

          <select
            value={filters.course}
            onChange={(e) => setFilters({ ...filters, course: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] text-sm bg-white"
          >
            <option value="All">Course: All</option>
            <option value="UI/UX">UI/UX Design</option>
            <option value="Full Stack">Full Stack Dev</option>
            <option value="Data Science">Data Science</option>
            <option value="Business">Business Analyst</option>
          </select>

          <select
            value={filters.teacher}
            onChange={(e) => setFilters({ ...filters, teacher: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] text-sm bg-white"
          >
            <option value="All">Teacher: All</option>
            <option value="Sarah">Sarah Johnson</option>
            <option value="Michael">Michael Chen</option>
            <option value="Amena">Amena Chufor</option>
            <option value="David">David Smith</option>
          </select>

          <select
            value={filters.mode}
            onChange={(e) => setFilters({ ...filters, mode: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] text-sm bg-white"
          >
            <option value="All">Mode: All</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] text-sm bg-white"
          >
            <option value="All">Status: All</option>
            <option value="Active">Active</option>
            <option value="Draft">Draft</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button
            onClick={() => setFilters({
              batch: 'All',
              course: 'All',
              teacher: 'All',
              mode: 'All',
              dateRange: 'Last 30 Days',
              status: 'All'
            })}
            className="px-4 py-2 text-[#4A6A27] hover:text-[#8CC63F] font-medium text-sm"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#F0F7E6] rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-[#4A6A27]" />
            </div>
            <span className="text-sm font-medium text-[#4A6A27] bg-[#E8F5E9] px-3 py-1 rounded-full">
              {totalBatches} Active
            </span>
          </div>
          <div className="text-sm text-gray-600 mb-1">TOTAL BATCHES</div>
          <div className="text-3xl font-bold text-gray-900">{totalBatches}</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-sm font-medium text-purple-700 bg-purple-50 px-3 py-1 rounded-full">
              Today
            </span>
          </div>
          <div className="text-sm text-gray-600 mb-1">TODAY'S SESSIONS</div>
          <div className="text-3xl font-bold text-gray-900">{todaySessions}</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-sm font-medium text-orange-700 bg-orange-50 px-3 py-1 rounded-full">
              {avgAttendance}% Attended
            </span>
          </div>
          <div className="text-sm text-gray-600 mb-1">TOTAL STUDENTS</div>
          <div className="text-3xl font-bold text-gray-900">{totalStudents.toLocaleString()}</div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs text-gray-600">Mode Distribution</span>
          </div>
          <div className="text-sm text-gray-600 mb-2">SESSION MODES</div>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <div className="text-lg font-bold text-blue-600">{onlineSessions}</div>
              <div className="text-xs text-gray-600">Online</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-[#4A6A27]">{offlineSessions}</div>
              <div className="text-xs text-gray-600">Offline</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-bold text-purple-600">{hybridSessions}</div>
              <div className="text-xs text-gray-600">Hybrid</div>
            </div>
          </div>
        </div>
      </div>

      {/* Session Attendance List */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-[#F0F7E6]">
          <h2 className="text-lg font-bold text-[#4A6A27]">Session Attendance List</h2>
          <div className="flex gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#4A6A27] rounded-full"></div>
              <span className="text-gray-600">Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-gray-600">Draft</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
              <span className="text-gray-600">Inactive</span>
            </div>
          </div>
          <button className="text-[#4A6A27] hover:text-[#8CC63F] font-medium text-sm">
            View All Sessions
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Batch Name & ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Teacher & Course
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Mode & Duration
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Session Date
                </th>
                <th className="px-6 py-4 text-center text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Attendance Stats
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
              {filteredSessions.map((session) => (
                <tr key={session.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-gray-900">{session.batchName}</div>
                      <div className="text-sm text-gray-500">{session.batchId}</div>
                      <div className="text-xs text-gray-400 mt-1">{session.courseName}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{session.teacher}</div>
                    <div className="text-xs text-gray-500">{session.teacherId}</div>
                    <div className="text-xs text-[#4A6A27] font-medium mt-1">{session.courseCode}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-2">
                      {getModeBadge(session.mode)}
                      <div className="text-xs text-gray-600 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {session.duration}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{session.sessionDate.split('•')[0]}</div>
                    <div className="text-xs text-gray-500">{session.sessionDate.split('•')[1]}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-center">
                      <div className="flex justify-center gap-3 mb-2">
                        <div className="text-center">
                          <div className="text-xl font-bold text-[#4A6A27]">{session.stats.present}</div>
                          <div className="text-xs text-gray-600">Present</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-red-600">{session.stats.absent}</div>
                          <div className="text-xs text-gray-600">Absent</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-yellow-600">{session.stats.pending}</div>
                          <div className="text-xs text-gray-600">Pending</div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-500">
                        Total: {session.totalStudents} students
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(session.status)}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(session)}
                        className="bg-[#4A6A27] hover:bg-[#3D5920] text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                      <button
                        onClick={() => handleEditSession(session)}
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
            Showing {filteredSessions.length} of {sessions.length} sessions
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-[#8CC63F] text-white rounded hover:bg-[#7CB530] text-sm font-medium">1</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">2</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">3</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">Next</button>
          </div>
        </div>
      </div>

      {/* Details Modal - HIGHEST z-index */}
      {showDetailsModal && selectedSession && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] px-8 py-5 flex justify-between items-start rounded-t-2xl">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold text-white">Session Attendance Details</h2>
                  <span className="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-semibold uppercase">
                    {selectedSession.status}
                  </span>
                </div>
                <div className="text-sm text-white/90">
                  {selectedSession.batchName} • {selectedSession.batchId} • {selectedSession.courseName}
                </div>
              </div>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-white/80 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              {/* Session Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-[#F0F7E6] rounded-xl p-5 border border-[#C8E6C9]">
                  <div className="text-sm text-[#4A6A27] mb-1 font-medium">SESSION DATE & TIME</div>
                  <div className="font-semibold text-gray-900">{selectedSession.sessionDate}</div>
                </div>
                <div className="bg-[#F0F7E6] rounded-xl p-5 border border-[#C8E6C9]">
                  <div className="text-sm text-[#4A6A27] mb-1 font-medium">TEACHER</div>
                  <div className="font-semibold text-gray-900">{selectedSession.teacher}</div>
                  <div className="text-xs text-gray-600 mt-1">{selectedSession.teacherId}</div>
                </div>
                <div className="bg-[#F0F7E6] rounded-xl p-5 border border-[#C8E6C9]">
                  <div className="text-sm text-[#4A6A27] mb-1 font-medium">MODE & DURATION</div>
                  <div className="font-semibold text-gray-900">{selectedSession.mode} • {selectedSession.duration}</div>
                  <div className="text-xs text-gray-600 mt-1">{selectedSession.courseCode}</div>
                </div>
                <div className="bg-[#F0F7E6] rounded-xl p-5 border border-[#C8E6C9]">
                  <div className="text-sm text-[#4A6A27] mb-1 font-medium">TOTAL STUDENTS</div>
                  <div className="text-2xl font-bold text-[#4A6A27]">{selectedSession.totalStudents}</div>
                  <div className="text-xs text-gray-600 mt-1">Registered for this session</div>
                </div>
              </div>

              {/* Attendance Summary */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="bg-gradient-to-br from-[#E8F5E9] to-[#C8E6C9] border border-[#A5D6A7] rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold text-[#2E7D32] mb-2">{selectedSession.stats.present}</div>
                  <div className="text-sm text-[#2E7D32] font-medium">Present</div>
                  <div className="text-xs text-[#4A6A27] mt-1">
                    {Math.round((selectedSession.stats.present / selectedSession.totalStudents) * 100)}% attendance rate
                  </div>
                </div>
                <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold text-red-600 mb-2">{selectedSession.stats.absent}</div>
                  <div className="text-sm text-red-700 font-medium">Absent</div>
                  <div className="text-xs text-red-600 mt-1">
                    {Math.round((selectedSession.stats.absent / selectedSession.totalStudents) * 100)}% absence rate
                  </div>
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200 rounded-xl p-6 text-center">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">{selectedSession.stats.pending}</div>
                  <div className="text-sm text-yellow-700 font-medium">Pending</div>
                  <div className="text-xs text-yellow-600 mt-1">
                    {Math.round((selectedSession.stats.pending / selectedSession.totalStudents) * 100)}% pending review
                  </div>
                </div>
              </div>

              {/* Student Attendance List */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-gray-900">Student Attendance List</h3>
                  <div className="text-sm text-gray-600">
                    Showing {selectedSession.attendance.length} of {selectedSession.totalStudents} students
                  </div>
                </div>
                <div className="border border-gray-200 rounded-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-[#4A6A27] uppercase">#</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-[#4A6A27] uppercase">Student Name</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-[#4A6A27] uppercase">Student ID</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-[#4A6A27] uppercase">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-[#4A6A27] uppercase">Join Time</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-[#4A6A27] uppercase">Leave Time</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-[#4A6A27] uppercase">Duration</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-[#4A6A27] uppercase">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {selectedSession.attendance.map((student, index) => (
                          <tr key={student.id} className="hover:bg-gray-50 transition">
                            <td className="px-6 py-4 text-sm text-gray-600">{index + 1}</td>
                            <td className="px-6 py-4">
                              <div className="font-semibold text-gray-900">{student.name}</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-600">{student.studentId}</div>
                            </td>
                            <td className="px-6 py-4">
                              {getAttendanceStatusBadge(student.status)}
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-900">{student.joinTime}</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-900">{student.leaveTime}</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm font-semibold text-gray-900">{student.duration}</div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex gap-2">
                                {student.status === 'pending' && (
                                  <>
                                    <button
                                      onClick={() => handleMarkAttendance(student.studentId, 'present')}
                                      className="px-3 py-1 bg-[#8CC63F] hover:bg-[#7CB530] text-white rounded text-xs font-medium transition"
                                    >
                                      Mark Present
                                    </button>
                                    <button
                                      onClick={() => handleMarkAttendance(student.studentId, 'absent')}
                                      className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded text-xs font-medium transition"
                                    >
                                      Mark Absent
                                    </button>
                                  </>
                                )}
                                {(student.status === 'present' || student.status === 'absent') && (
                                  <button
                                    onClick={() => handleMarkAttendance(student.studentId, 'pending')}
                                    className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded text-xs font-medium transition"
                                  >
                                    Reset
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                >
                  Close
                </button>
                <button
                  onClick={handleExportAttendance}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] hover:from-[#7CB530] hover:to-[#3D5920] text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Export Attendance Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Session Modal - HIGHEST z-index */}
      {showEditModal && selectedSession && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] px-8 py-5 flex justify-between items-start rounded-t-2xl">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold text-white">Edit Session Details</h2>
                  <span className="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-semibold">
                    {selectedSession.batchId}
                  </span>
                </div>
                <div className="text-sm text-white/90">
                  Modify session information and attendance settings
                </div>
              </div>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-white/80 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              {/* Edit Form */}
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Batch Name</label>
                    <input
                      type="text"
                      value={selectedSession.batchName}
                      onChange={(e) => setSelectedSession({...selectedSession, batchName: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Course</label>
                    <select
                      value={selectedSession.courseName}
                      onChange={(e) => setSelectedSession({...selectedSession, courseName: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white"
                    >
                      <option value="UI/UX Design Fundamentals">UI/UX Design Fundamentals</option>
                      <option value="Full Stack Web Development">Full Stack Web Development</option>
                      <option value="Advanced Data Science">Advanced Data Science</option>
                      <option value="Business Analytics">Business Analytics</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Teacher</label>
                    <select
                      value={selectedSession.teacher}
                      onChange={(e) => setSelectedSession({...selectedSession, teacher: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white"
                    >
                      <option value="Sarah Johnson">Sarah Johnson</option>
                      <option value="Michael Chen">Michael Chen</option>
                      <option value="Amena Chufor">Amena Chufor</option>
                      <option value="David Smith">David Smith</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Session Mode</label>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSelectedSession({...selectedSession, mode: 'ONLINE'})}
                        className={`flex-1 px-4 py-3 rounded-lg border ${
                          selectedSession.mode === 'ONLINE' 
                            ? 'bg-blue-50 border-blue-200 text-blue-700' 
                            : 'bg-gray-50 border-gray-200 text-gray-700'
                        } hover:bg-blue-50 transition`}
                      >
                        Online
                      </button>
                      <button
                        onClick={() => setSelectedSession({...selectedSession, mode: 'OFFLINE'})}
                        className={`flex-1 px-4 py-3 rounded-lg border ${
                          selectedSession.mode === 'OFFLINE' 
                            ? 'bg-[#E8F5E9] border-[#C8E6C9] text-[#2E7D32]' 
                            : 'bg-gray-50 border-gray-200 text-gray-700'
                        } hover:bg-[#E8F5E9] transition`}
                      >
                        Offline
                      </button>
                      <button
                        onClick={() => setSelectedSession({...selectedSession, mode: 'HYBRID'})}
                        className={`flex-1 px-4 py-3 rounded-lg border ${
                          selectedSession.mode === 'HYBRID' 
                            ? 'bg-purple-50 border-purple-200 text-purple-700' 
                            : 'bg-gray-50 border-gray-200 text-gray-700'
                        } hover:bg-purple-50 transition`}
                      >
                        Hybrid
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Session Date</label>
                    <input
                      type="date"
                      value="2024-10-24"
                      onChange={(e) => setSelectedSession({...selectedSession, sessionDate: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Start Time</label>
                    <input
                      type="time"
                      value="10:00"
                      onChange={(e) => setSelectedSession({...selectedSession, sessionDate: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Session Status</label>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => setSelectedSession({...selectedSession, status: 'ACTIVE'})}
                      className={`px-4 py-3 rounded-lg border ${
                        selectedSession.status === 'ACTIVE' 
                          ? 'bg-[#E8F5E9] border-[#C8E6C9] text-[#2E7D32]' 
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      } hover:bg-[#E8F5E9] transition`}
                    >
                      Active
                    </button>
                    <button
                      onClick={() => setSelectedSession({...selectedSession, status: 'DRAFT'})}
                      className={`px-4 py-3 rounded-lg border ${
                        selectedSession.status === 'DRAFT' 
                          ? 'bg-blue-50 border-blue-200 text-blue-700' 
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      } hover:bg-blue-50 transition`}
                    >
                      Draft
                    </button>
                    <button
                      onClick={() => setSelectedSession({...selectedSession, status: 'INACTIVE'})}
                      className={`px-4 py-3 rounded-lg border ${
                        selectedSession.status === 'INACTIVE' 
                          ? 'bg-gray-100 border-gray-300 text-gray-700' 
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      } hover:bg-gray-100 transition`}
                    >
                      Inactive
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 mt-8 pt-6 border-t border-gray-200">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveChanges}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] hover:from-[#7CB530] hover:to-[#3D5920] text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendance;