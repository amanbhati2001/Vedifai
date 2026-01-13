import React, { useState } from 'react';
import { Search, Filter, RefreshCw, Clock, AlertCircle, X, Calendar, CheckCircle, XCircle } from 'lucide-react';

const Reschedule = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [rescheduleForm, setRescheduleForm] = useState({
    category: '',
    additionalDetails: '',
    preferredDate: '',
    preferredTime: ''
  });

  const requests = [
    {
      id: 'REQ-8825',
      sessionDate: 'Oct 24, 2023 • 10:00 AM',
      mode: 'Online',
      requestedBy: {
        name: 'John Doe',
        role: 'Instructor',
        avatar: '👨‍🏫'
      },
      reason: 'Medical emergency, need...',
      status: 'Pending',
      courseName: 'Advanced Web Development',
      currentSchedule: 'Monday, Oct 23 - 10:00 AM',
      teachingMode: 'Online',
      assignedTeacher: 'Prof. Sarah Jenkins'
    },
    {
      id: 'REQ-8819',
      sessionDate: 'Oct 25, 2023 • 09:30 PM',
      mode: 'Offline',
      requestedBy: {
        name: 'Sarah Jenkins',
        role: 'Student',
        avatar: '👩‍🎓'
      },
      reason: 'Conflict with reinforced con...',
      status: 'Approved',
      courseName: 'Data Visualization',
      currentSchedule: 'Tuesday, Oct 24 - 09:30 PM',
      teachingMode: 'Offline',
      assignedTeacher: 'Prof. Mark Thompson'
    },
    {
      id: 'REQ-8815',
      sessionDate: 'Oct 26, 2023 • 08:00 AM',
      mode: 'Online',
      requestedBy: {
        name: 'Mike Aria',
        role: 'Student / Faculty',
        avatar: '👨‍💼'
      },
      reason: 'Unstable internet connect...',
      status: 'Rejected',
      courseName: 'UX/UI Strategy',
      currentSchedule: 'Wednesday, Oct 25 - 08:00 AM',
      teachingMode: 'Online',
      assignedTeacher: 'Dr. Emily Chen'
    },
    {
      id: 'REQ-8812',
      sessionDate: 'Oct 25, 2023 • 03:00 PM',
      mode: 'Offline',
      requestedBy: {
        name: 'David Chen',
        role: 'Inst Specialist',
        avatar: '👨‍🏫'
      },
      reason: 'Family urgent matter...',
      status: 'Pending',
      courseName: 'Introduction to Python',
      currentSchedule: 'Tuesday, Oct 24 - 03:00 PM',
      teachingMode: 'Offline',
      assignedTeacher: 'Prof. James Wilson'
    }
  ];

  const stats = [
    { label: 'Total Pending', value: '24', trend: '+23% from last week', icon: '⏳', color: 'text-[#4A6A27]' },
    { label: 'Approved Today', value: '156', trend: '+8% above target', icon: '✅', color: 'text-[#8CC63F]' },
    { label: 'Urgent Requests', value: '5', trend: 'Active Req within 24h', icon: '⚠️', color: 'text-red-600' },
    { label: 'Avg. Response Time', value: '4.2h', trend: 'Responding instantly', icon: '⏱️', color: 'text-[#4A6A27]' }
  ];

  const filteredRequests = requests.filter(req => {
    const matchesSearch = req.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         req.requestedBy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         req.reason.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'pending') return matchesSearch && req.status === 'Pending';
    if (activeTab === 'approved') return matchesSearch && req.status === 'Approved';
    if (activeTab === 'rejected') return matchesSearch && req.status === 'Rejected';
    return matchesSearch;
  });

  const handleViewRequest = (request) => {
    setSelectedRequest(request);
    setRescheduleForm({
      category: '',
      additionalDetails: '',
      preferredDate: '',
      preferredTime: ''
    });
    setShowRequestModal(true);
  };

  const handleApprove = () => {
    console.log('Approving request:', selectedRequest);
    // Update status logic here
    setShowRequestModal(false);
  };

  const handleReject = () => {
    console.log('Rejecting request:', selectedRequest);
    // Update status logic here
    setShowRequestModal(false);
  };

  const handleSubmitReschedule = () => {
    console.log('Submitting reschedule:', { request: selectedRequest, form: rescheduleForm });
    setShowRequestModal(false);
  };

  const getStatusBadge = (status) => {
    const styles = {
      'Pending': { bg: 'bg-orange-100', text: 'text-orange-700', icon: '⏳' },
      'Approved': { bg: 'bg-[#E8F5E9]', text: 'text-[#2E7D32]', icon: '✓' },
      'Rejected': { bg: 'bg-red-100', text: 'text-red-700', icon: '✗' }
    };
    const style = styles[status] || styles.Pending;
    return (
      <span className={`${style.bg} ${style.text} px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1`}>
        <span>{style.icon}</span>
        {status}
      </span>
    );
  };

  const getModeIcon = (mode) => {
    return mode === 'Online' ? '🌐' : '📍';
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Request Class Reschedule</h1>
        <p className="text-gray-600">Manage class reschedule requests from instructors and students.</p>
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
            <div className={`text-xs ${stat.trend.includes('Urgent') || stat.trend.includes('Active') ? 'text-red-600' : 'text-[#8CC63F]'} flex items-center gap-1`}>
              {stat.trend.includes('%') && <span>↗</span>}
              {stat.trend}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs and Search */}
      <div className="bg-white rounded-xl shadow-sm mb-6 border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex gap-6 px-6">
            <button
              onClick={() => setActiveTab('all')}
              className={`py-4 border-b-2 font-medium text-sm transition ${
                activeTab === 'all'
                  ? 'border-[#8CC63F] text-[#4A6A27]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              All Requests
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`py-4 border-b-2 font-medium text-sm transition ${
                activeTab === 'pending'
                  ? 'border-[#8CC63F] text-[#4A6A27]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Pending <span className="ml-1 text-xs bg-orange-100 text-orange-700 px-2 py-0.5 rounded-full">2</span>
            </button>
            <button
              onClick={() => setActiveTab('approved')}
              className={`py-4 border-b-2 font-medium text-sm transition ${
                activeTab === 'approved'
                  ? 'border-[#8CC63F] text-[#4A6A27]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Approved
            </button>
            <button
              onClick={() => setActiveTab('rejected')}
              className={`py-4 border-b-2 font-medium text-sm transition ${
                activeTab === 'rejected'
                  ? 'border-[#8CC63F] text-[#4A6A27]'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Rejected
            </button>
          </div>
        </div>

        <div className="p-4">
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search Request ID, Session, Instructor..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
              <RefreshCw className="w-4 h-4" />
              <span className="text-sm font-medium">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F0F7E6] border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Request ID
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Session & Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Mode
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Requested By
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-[#4A6A27] uppercase tracking-wider">
                  Reason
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
              {filteredRequests.map((request) => (
                <tr key={request.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-gray-900">{request.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{request.sessionDate}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="text-lg">{getModeIcon(request.mode)}</span>
                      <span>{request.mode}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#8CC63F] to-[#4A6A27] rounded-full flex items-center justify-center text-xl text-white flex-shrink-0">
                        {request.requestedBy.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{request.requestedBy.name}</div>
                        <div className="text-xs text-gray-500">{request.requestedBy.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-700 max-w-xs truncate">{request.reason}</div>
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(request.status)}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleViewRequest(request)}
                      className="bg-[#8CC63F] hover:bg-[#7CB530] text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-gray-200 flex justify-between items-center bg-[#F0F7E6]">
          <div className="text-sm text-[#4A6A27]">
            Showing 1 to 4 of 24 results
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-[#8CC63F] text-white rounded hover:bg-[#7CB530] text-sm font-medium">1</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">2</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">3</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">...</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">6</button>
            <button className="px-3 py-1 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 text-sm font-medium">Next</button>
          </div>
        </div>
      </div>

      {/* Request Modal with HIGH z-index */}
      {showRequestModal && selectedRequest && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[9999] p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header with theme colors */}
            <div className="sticky top-0 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] px-8 py-5 flex justify-between items-start rounded-t-2xl">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold text-white">Request Class Reschedule</h2>
                  <span className="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-semibold">
                    DRAFT REQUEST
                  </span>
                  <span className="text-sm text-white/90">Session ID: {selectedRequest.id}</span>
                </div>
              </div>
              <button
                onClick={() => setShowRequestModal(false)}
                className="text-white/80 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-8">
              {/* Session Details */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-gray-900">Session Details (Read-only)</h3>
                  <button className="text-sm text-gray-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    Cannot be edited
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-6 bg-[#F0F7E6] rounded-xl p-6">
                  <div>
                    <div className="text-sm text-[#4A6A27] mb-1">COURSE NAME</div>
                    <div className="text-base font-semibold text-gray-900">{selectedRequest.courseName}</div>
                  </div>
                  <div>
                    <div className="text-sm text-[#4A6A27] mb-1">CURRENT SCHEDULE</div>
                    <div className="text-base font-semibold text-gray-900">{selectedRequest.currentSchedule}</div>
                  </div>
                  <div>
                    <div className="text-sm text-[#4A6A27] mb-1">TEACHING MODE</div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#8CC63F] rounded-full"></div>
                      <span className="text-base font-semibold text-gray-900">{selectedRequest.teachingMode}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-[#4A6A27] mb-1">ASSIGNED TEACHER</div>
                    <div className="text-base font-semibold text-gray-900">{selectedRequest.assignedTeacher}</div>
                  </div>
                </div>

                <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-blue-800">
                    <strong>Policy Notice:</strong> Session mode (Online/Offline) cannot be modified during a reschedule request. Please contact support if you need to change the delivery format.
                  </div>
                </div>
              </div>

              {/* Requested By */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span>👤</span>
                  Requested By
                </h3>
                <div className="flex items-center gap-4 bg-[#F0F7E6] rounded-xl p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#8CC63F] to-[#4A6A27] rounded-full flex items-center justify-center text-3xl text-white flex-shrink-0">
                    {selectedRequest.requestedBy.avatar}
                  </div>
                  <div>
                    <div className="text-xl font-bold text-gray-900 mb-1">{selectedRequest.requestedBy.name}</div>
                    <div className="text-sm text-gray-600">{selectedRequest.requestedBy.role}</div>
                    <span className="inline-block mt-2 px-3 py-1 bg-[#8CC63F]/20 text-[#4A6A27] rounded-full text-xs font-semibold">
                      AUTO-FILLED
                    </span>
                  </div>
                </div>
              </div>

              {/* Reason for Reschedule */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span>📋</span>
                  Reason for Reschedule
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={rescheduleForm.category}
                      onChange={(e) => setRescheduleForm({ ...rescheduleForm, category: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white"
                    >
                      <option value="">Select a reason...</option>
                      <option value="medical">Medical Emergency</option>
                      <option value="personal">Personal Reasons</option>
                      <option value="technical">Technical Issues</option>
                      <option value="conflict">Schedule Conflict</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Additional Details <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={rescheduleForm.additionalDetails}
                      onChange={(e) => setRescheduleForm({ ...rescheduleForm, additionalDetails: e.target.value })}
                      placeholder="Please provide more details about why you need to reschedule this class..."
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent resize-none"
                    ></textarea>
                  </div>
                </div>
              </div>

              {/* Preferred New Schedule */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#8CC63F]" />
                  Preferred New Schedule
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={rescheduleForm.preferredDate}
                      onChange={(e) => setRescheduleForm({ ...rescheduleForm, preferredDate: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Preferred Start Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      value={rescheduleForm.preferredTime}
                      onChange={(e) => setRescheduleForm({ ...rescheduleForm, preferredTime: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-yellow-800">
                    <strong>⚠️</strong> Teacher availability will be verified upon submission
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-6 border-t border-gray-200">
                {selectedRequest.status === 'Pending' && (
                  <>
                    <button
                      onClick={handleReject}
                      className="flex-1 px-6 py-3 border-2 border-red-300 text-red-600 rounded-lg font-medium hover:bg-red-50 transition flex items-center justify-center gap-2"
                    >
                      <XCircle className="w-5 h-5" />
                      Reject Request
                    </button>
                    <button
                      onClick={handleApprove}
                      className="flex-1 px-6 py-3 bg-[#8CC63F] hover:bg-[#7CB530] text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Approve Request
                    </button>
                  </>
                )}
                <button
                  onClick={() => setShowRequestModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitReschedule}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] hover:from-[#7CB530] hover:to-[#3D5920] text-white rounded-lg font-medium transition flex items-center justify-center gap-2"
                >
                  Submit Reschedule Request ➤
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reschedule;