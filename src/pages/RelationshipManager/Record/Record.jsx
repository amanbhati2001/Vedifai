import React, { useState } from 'react';
import { Search, Filter, Download, X, Edit2, Trash2, Eye, User, Mail, Calendar, Shield } from 'lucide-react';

const StudentManagement = () => {
  const [activeTab, setActiveTab] = useState('students');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [viewMode, setViewMode] = useState(null); // 'view', 'edit', null
  
  const tabs = [
    { id: 'students', label: 'Students', count: 120 },
    { id: 'teachers', label: 'Teachers', count: 24 },
    { id: 'parents', label: 'Parents', count: 90 },
    { id: 'mentors', label: 'Mentors', count: 15 }
  ];

  const initialData = {
    students: [
      {
        id: 1,
        name: 'Nathan Fisher',
        email: 'nathan.f@example.com',
        avatar: '👨',
        linkedUsers: [
          { type: 'Parent', name: 'Sarah Fisher' },
          { type: 'Mentor', name: 'Mr. Anderson' }
        ],
        joinDate: 'Oct 24, 2023',
        status: 'Active',
        phone: '+1 234-567-8900',
        address: '123 Main St, City, State',
        grade: '10th Grade'
      },
      {
        id: 2,
        name: 'Emily Chen',
        email: 'emily.c@example.com',
        avatar: '👩',
        linkedUsers: [
          { type: 'Parent', name: 'David Chen' }
        ],
        joinDate: 'Sep 12, 2023',
        status: 'Pending',
        phone: '+1 234-567-8901',
        address: '456 Oak Ave, City, State',
        grade: '9th Grade'
      },
      {
        id: 3,
        name: 'Michael Torres',
        email: 'm.torres@example.com',
        avatar: '👨',
        linkedUsers: [
          { type: 'Parent', name: 'Maria Torres' },
          { type: 'Mentor', name: 'Mrs. Robinson' }
        ],
        joinDate: 'Aug 30, 2023',
        status: 'Suspended',
        phone: '+1 234-567-8902',
        address: '789 Pine Rd, City, State',
        grade: '11th Grade'
      },
      {
        id: 4,
        name: 'Sophia Liu',
        email: 's.liu@example.com',
        avatar: '👩',
        linkedUsers: [
          { type: 'Parent', name: 'Jim Liu' }
        ],
        joinDate: 'Nov 02, 2023',
        status: 'Active',
        phone: '+1 234-567-8903',
        address: '321 Elm St, City, State',
        grade: '12th Grade'
      },
      {
        id: 5,
        name: 'James Wilson',
        email: 'j.wilson@example.com',
        avatar: '👨',
        linkedUsers: [
          { type: 'Parent', name: 'Amy Wilson' },
          { type: 'Mentor', name: 'Mr. Anderson' }
        ],
        joinDate: 'Jan 15, 2024',
        status: 'Active',
        phone: '+1 234-567-8904',
        address: '654 Maple Dr, City, State',
        grade: '10th Grade'
      }
    ],
    teachers: [
      {
        id: 1,
        name: 'Mr. Anderson',
        email: 'anderson@example.com',
        avatar: '👨‍🏫',
        linkedUsers: [],
        joinDate: 'Jan 10, 2022',
        status: 'Active',
        phone: '+1 234-567-9000',
        address: '111 Teacher Lane, City, State',
        subject: 'Mathematics',
        classes: '10A, 10B, 11A'
      }
    ],
    parents: [
      {
        id: 1,
        name: 'Sarah Fisher',
        email: 'sarah.f@example.com',
        avatar: '👩',
        linkedUsers: [
          { type: 'Student', name: 'Nathan Fisher' }
        ],
        joinDate: 'Oct 24, 2023',
        status: 'Active',
        phone: '+1 234-567-7000',
        address: '123 Main St, City, State'
      }
    ],
    mentors: [
      {
        id: 1,
        name: 'Mr. Anderson',
        email: 'anderson@example.com',
        avatar: '👨‍🏫',
        linkedUsers: [
          { type: 'Student', name: 'Nathan Fisher' },
          { type: 'Student', name: 'James Wilson' }
        ],
        joinDate: 'Jan 10, 2022',
        status: 'Active',
        phone: '+1 234-567-9000',
        address: '111 Teacher Lane, City, State'
      }
    ]
  };

  const [data, setData] = useState(initialData);
  const [editFormData, setEditFormData] = useState({});

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'text-green-600 bg-green-50 border border-green-200';
      case 'Pending': return 'text-yellow-600 bg-yellow-50 border border-yellow-200';
      case 'Suspended': return 'text-red-600 bg-red-50 border border-red-200';
      default: return 'text-gray-600 bg-gray-50 border border-gray-200';
    }
  };

  const handleExport = () => {
    const currentData = data[activeTab];
    const csvContent = [
      ['Name', 'Email', 'Join Date', 'Status'],
      ...currentData.map(item => [item.name, item.email, item.joinDate, item.status])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeTab}_export.csv`;
    a.click();
  };

  const filteredData = data[activeTab].filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || item.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleView = (record) => {
    setSelectedRecord(record);
    setViewMode('view');
  };

  const handleEdit = (record) => {
    setSelectedRecord(record);
    setEditFormData(record);
    setViewMode('edit');
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      setData(prev => ({
        ...prev,
        [activeTab]: prev[activeTab].filter(item => item.id !== id)
      }));
      setViewMode(null);
      setSelectedRecord(null);
    }
  };

  const handleSaveEdit = () => {
    setData(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(item => 
        item.id === editFormData.id ? editFormData : item
      )
    }));
    setViewMode(null);
    setSelectedRecord(null);
  };

  const closeModal = () => {
    setViewMode(null);
    setSelectedRecord(null);
    setEditFormData({});
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">User Management</h1>
        <p className="text-gray-500 mt-1">Manage students, teachers, parents, and mentors</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 overflow-x-auto bg-white rounded-lg p-1 shadow-sm border border-gray-100">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-3 font-medium text-sm whitespace-nowrap transition-all rounded-md ${
              activeTab === tab.id 
                ? 'bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white shadow-sm' 
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            {tab.label} 
            <span className={`ml-2 ${activeTab === tab.id ? 'text-white/80' : 'text-gray-400'}`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Search and Actions */}
      <div className="flex flex-col lg:flex-row gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name, email, or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent transition-colors"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <button
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 bg-white transition-colors hover:border-gray-400"
            >
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="hidden sm:inline text-gray-700">Filter</span>
            </button>
            {showFilterMenu && (
              <>
                <div 
                  onClick={() => setShowFilterMenu(false)}
                  className="fixed inset-0 z-[9998]"
                />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-[9999]">
                  <button
                    onClick={() => { setFilterStatus('all'); setShowFilterMenu(false); }}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 first:rounded-t-lg transition-colors"
                  >
                    All Status
                  </button>
                  <button
                    onClick={() => { setFilterStatus('Active'); setShowFilterMenu(false); }}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors"
                  >
                    Active
                  </button>
                  <button
                    onClick={() => { setFilterStatus('Pending'); setShowFilterMenu(false); }}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors"
                  >
                    Pending
                  </button>
                  <button
                    onClick={() => { setFilterStatus('Suspended'); setShowFilterMenu(false); }}
                    className="w-full px-4 py-3 text-left hover:bg-gray-50 last:rounded-b-lg transition-colors"
                  >
                    Suspended
                  </button>
                </div>
              </>
            )}
          </div>
          <button
            onClick={handleExport}
            className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2 bg-white transition-colors hover:border-gray-400"
          >
            <Download className="w-5 h-5 text-gray-600" />
            <span className="hidden sm:inline text-gray-700">Export</span>
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-[#8CC63F]/10 to-[#4A6A27]/10">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Name & Email
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider hidden md:table-cell">
                  Linked Users
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider hidden sm:table-cell">
                  Join Date
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredData.map(record => (
                <tr key={record.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-r from-[#8CC63F]/20 to-[#4A6A27]/20 rounded-full text-xl">
                        {record.avatar}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{record.name}</div>
                        <div className="text-sm text-gray-500">{record.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <div className="space-y-1">
                      {record.linkedUsers.map((user, idx) => (
                        <div key={idx} className="text-sm">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full ${
                            user.type === 'Parent' ? 'text-blue-600 bg-blue-50' : 'text-purple-600 bg-purple-50'
                          }`}>
                            <User className="w-3 h-3" />
                            {user.type}: {user.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 hidden sm:table-cell">
                    {record.joinDate}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(record.status)}`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleView(record)}
                      className="px-3 py-1.5 text-sm bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-lg hover:opacity-90 transition-opacity font-medium"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing 1-{filteredData.length} of {data[activeTab].length} {activeTab}
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-white rounded-lg border border-gray-300 transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 text-sm bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-lg hover:opacity-90 transition-opacity">
              1
            </button>
            <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-white rounded-lg border border-gray-300 transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>

      {/* View/Edit Modal */}
      {viewMode && selectedRecord && (
        <>
          {/* Backdrop */}
          <div 
            onClick={closeModal}
            className="fixed inset-0 bg-black bg-opacity-50 z-[9998]"
          />
          
          {/* Modal */}
          <div className="fixed inset-4 flex items-center justify-center p-4 z-[9999]">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  {viewMode === 'view' ? 'User Details' : 'Edit User'}
                </h2>
                <button 
                  onClick={closeModal} 
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              <div className="p-6">
                {viewMode === 'view' ? (
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-20 h-20 flex items-center justify-center bg-gradient-to-r from-[#8CC63F]/20 to-[#4A6A27]/20 rounded-full text-4xl">
                        {selectedRecord.avatar}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{selectedRecord.name}</h3>
                        <p className="text-gray-500">{selectedRecord.email}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <Mail className="w-5 h-5 text-[#8CC63F]" />
                        <div>
                          <div className="text-sm text-gray-500">Email</div>
                          <div className="font-medium">{selectedRecord.email}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <Calendar className="w-5 h-5 text-[#8CC63F]" />
                        <div>
                          <div className="text-sm text-gray-500">Join Date</div>
                          <div className="font-medium">{selectedRecord.joinDate}</div>
                        </div>
                      </div>

                      <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                        <Shield className="w-5 h-5 text-[#8CC63F]" />
                        <div>
                          <div className="text-sm text-gray-500">Status</div>
                          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(selectedRecord.status)}`}>
                            {selectedRecord.status}
                          </span>
                        </div>
                      </div>

                      {selectedRecord.phone && (
                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                          <User className="w-5 h-5 text-[#8CC63F]" />
                          <div>
                            <div className="text-sm text-gray-500">Phone</div>
                            <div className="font-medium">{selectedRecord.phone}</div>
                          </div>
                        </div>
                      )}
                    </div>

                    {selectedRecord.address && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-500 mb-1">Address</div>
                        <div className="font-medium">{selectedRecord.address}</div>
                      </div>
                    )}

                    {selectedRecord.grade && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-500 mb-1">Grade</div>
                        <div className="font-medium">{selectedRecord.grade}</div>
                      </div>
                    )}

                    {selectedRecord.linkedUsers.length > 0 && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-500 mb-2">Linked Users</div>
                        <div className="space-y-2">
                          {selectedRecord.linkedUsers.map((user, idx) => (
                            <div key={idx} className="flex items-center gap-3 p-2 bg-white rounded-lg">
                              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                                user.type === 'Parent' ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'
                              }`}>
                                <User className="w-4 h-4" />
                              </div>
                              <div>
                                <div className="font-medium">{user.name}</div>
                                <div className="text-sm text-gray-500">{user.type}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-3 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => handleEdit(selectedRecord)}
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 font-medium"
                      >
                        <Edit2 className="w-4 h-4" />
                        Edit User
                      </button>
                      <button
                        onClick={() => handleDelete(selectedRecord.id)}
                        className="flex-1 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2 font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete User
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-r from-[#8CC63F]/20 to-[#4A6A27]/20 rounded-full text-2xl">
                        {editFormData.avatar}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Edit User Details</h3>
                        <p className="text-gray-500">Update user information below</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                        <input
                          type="text"
                          value={editFormData.name}
                          onChange={(e) => setEditFormData({...editFormData, name: e.target.value})}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                          placeholder="Enter name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          value={editFormData.email}
                          onChange={(e) => setEditFormData({...editFormData, email: e.target.value})}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                          placeholder="Enter email"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                        <input
                          type="text"
                          value={editFormData.phone || ''}
                          onChange={(e) => setEditFormData({...editFormData, phone: e.target.value})}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                          placeholder="Enter phone number"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                        <select
                          value={editFormData.status}
                          onChange={(e) => setEditFormData({...editFormData, status: e.target.value})}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white"
                        >
                          <option value="Active">Active</option>
                          <option value="Pending">Pending</option>
                          <option value="Suspended">Suspended</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                      <input
                        type="text"
                        value={editFormData.address || ''}
                        onChange={(e) => setEditFormData({...editFormData, address: e.target.value})}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                        placeholder="Enter address"
                      />
                    </div>

                    {editFormData.grade && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Grade</label>
                        <input
                          type="text"
                          value={editFormData.grade}
                          onChange={(e) => setEditFormData({...editFormData, grade: e.target.value})}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                          placeholder="Enter grade"
                        />
                      </div>
                    )}

                    <div className="flex gap-3 pt-6 border-t border-gray-200">
                      <button
                        onClick={handleSaveEdit}
                        className="flex-1 px-4 py-3 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white rounded-lg hover:opacity-90 transition-opacity font-medium"
                      >
                        Save Changes
                      </button>
                      <button
                        onClick={() => setViewMode('view')}
                        className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default StudentManagement;