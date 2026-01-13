import React, { useState } from 'react';
import { Search, Download, RefreshCw, Eye, Info, Trash2, Flag, Clock, X } from 'lucide-react';

const ReelsManagement = () => {
  const [userRole, setUserRole] = useState('All');
  const [status, setStatus] = useState('All');

  const stats = [
    { label: 'Total Reels', value: '12,840', change: '+12%', icon: '📹', positive: true },
    { label: 'Active Reels', value: '11,200', change: '+5%', icon: '✓', positive: true },
    { label: 'Reported Reels', value: '145', change: '-2.4%', icon: '⚠', positive: false },
    { label: 'Blocked Users', value: '32', change: '+1%', icon: '🚫', positive: true }
  ];

  const reels = [
    {
      id: 1,
      user: 'Sarah Mitchell',
      userId: '@sarah_m',
      role: 'TEACHER',
      status: 'REPORTED',
      date: 'Oct 24, 2023',
      time: '02:45 PM',
      thumbnail: 'phone-setup',
      reports: 3
    },
    {
      id: 2,
      user: 'Alex Rivera',
      userId: '@alex_r',
      role: 'STUDENT',
      status: 'ACTIVE',
      date: 'Oct 25, 2023',
      time: '08:12 AM',
      thumbnail: 'coding'
    },
    {
      id: 3,
      user: 'Jessica Chen',
      userId: '@jess_chen',
      role: 'TEACHER',
      status: 'ACTIVE',
      date: 'Oct 25, 2023',
      time: '11:30 AM',
      thumbnail: 'portrait'
    },
    {
      id: 4,
      user: 'Unknown User',
      userId: '@u_1092',
      role: 'STUDENT',
      status: 'REMOVED',
      date: 'Oct 22, 2023',
      time: '04:20 PM',
      thumbnail: 'removed'
    }
  ];

  const renderThumbnail = (type, status) => {
    if (status === 'REMOVED') {
      return (
        <div className="w-full h-full bg-gray-700 flex flex-col items-center justify-center text-white">
          <X className="w-8 h-8 mb-2" />
          <p className="text-xs font-medium">CONTENT REMOVED</p>
        </div>
      );
    }

    if (type === 'phone-setup') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-green-100 to-green-200 p-6 flex items-center justify-center">
          <div className="relative">
            <div className="w-16 h-24 bg-white rounded-lg shadow-lg border-2 border-gray-300 flex items-center justify-center">
              <div className="w-10 h-10 bg-blue-400 rounded-full"></div>
            </div>
            <div className="absolute -right-8 top-8 w-2 h-16 bg-gray-800 rounded-full"></div>
            <div className="absolute -right-12 top-4 w-3 h-20 bg-gray-700 rounded-sm"></div>
          </div>
        </div>
      );
    }

    if (type === 'coding') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 p-4">
          <div className="space-y-2">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex space-x-2">
                <div className="w-12 h-3 bg-purple-500 rounded"></div>
                <div className="w-16 h-3 bg-blue-400 rounded"></div>
                <div className="w-8 h-3 bg-green-400 rounded"></div>
              </div>
            ))}
          </div>
          <div className="absolute bottom-4 right-4 w-12 h-12 bg-orange-100 rounded-full"></div>
        </div>
      );
    }

    if (type === 'portrait') {
      return (
        <div className="w-full h-full bg-gradient-to-br from-teal-100 to-teal-200 flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-orange-300 to-orange-400 rounded-full mx-auto mb-2"></div>
            <div className="w-16 h-12 bg-blue-900 rounded-lg mx-auto"></div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <div className="text-gray-400 text-sm">RM Dashboard</div>
            <div className="text-gray-400 text-sm">Community</div>
            <div className="text-gray-900 font-semibold text-sm pb-3" style={{ borderBottom: '2px solid oklch(0.73 0.21 147.82)' }}>
              Reels Management
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <div className="w-5 h-5 bg-gray-300 rounded"></div>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <div className="w-8 h-8 bg-orange-300 rounded-full"></div>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Title Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-gray-900">Reels Management</h1>
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Export CSV</span>
              </button>
              <button className="px-4 py-2 text-white rounded-lg text-sm font-medium hover:opacity-90 flex items-center space-x-2" style={{ backgroundColor: 'oklch(0.73 0.21 147.82)' }}>
                <RefreshCw className="w-4 h-4" />
                <span>Refresh Data</span>
              </button>
            </div>
          </div>
          <p className="text-gray-500 text-sm">Review and moderate user-generated reels content across the platform.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${
                  index === 0 ? 'bg-blue-100' : 
                  index === 1 ? 'bg-green-100' : 
                  index === 2 ? 'bg-orange-100' : 'bg-red-100'
                }`}>
                  {stat.icon}
                </div>
                <span className={`text-sm font-semibold ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </span>
              </div>
              <div className="text-sm text-gray-500 mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by creator name, ID, or content tags..."
                                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2" 
                  style={{ '--tw-ring-color': 'oklch(0.73 0.21 147.82)' }}
                  onFocus={(e) => e.target.style.borderColor = 'oklch(0.73 0.21 147.82)'}
                  onBlur={(e) => e.target.style.borderColor = ''}
              />
            </div>
            <div className="flex items-center space-x-4 ml-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">User Role:</span>
                <select
                  value={userRole}
                  onChange={(e) => setUserRole(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2"
                  onFocus={(e) => e.target.style.borderColor = 'oklch(0.73 0.21 147.82)'}
                  onBlur={(e) => e.target.style.borderColor = ''}
                >
                  <option>All</option>
                  <option>Teacher</option>
                  <option>Student</option>
                </select>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Status:</span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option>All</option>
                  <option>Active</option>
                  <option>Reported</option>
                  <option>Removed</option>
                </select>
              </div>
              <button className="px-3 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 flex items-center space-x-2">
                <span>📅</span>
                <span>Date Range</span>
              </button>
            </div>
          </div>
        </div>

        {/* Reels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {reels.map((reel) => (
            <div key={reel.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100">
              {/* Thumbnail */}
              <div className="relative h-64 bg-gray-100">
                {renderThumbnail(reel.thumbnail, reel.status)}
                {reel.status === 'REPORTED' && reel.reports && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold flex items-center space-x-1">
                    <Flag className="w-3 h-3" />
                    <span>{reel.reports} REPORTS</span>
                  </div>
                )}
                {reel.status === 'ACTIVE' && (
                  <div className="absolute top-3 left-3 bg-green-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    ACTIVE
                  </div>
                )}
                {reel.status === 'REMOVED' && (
                  <div className="absolute top-3 left-3 bg-gray-600 text-white px-2 py-1 rounded text-xs font-semibold flex items-center space-x-1">
                    <X className="w-3 h-3" />
                    <span>REMOVED</span>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-sm">{reel.user}</h3>
                    <p className="text-xs text-gray-500">{reel.userId}</p>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    reel.role === 'TEACHER' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                  }`}>
                    {reel.role}
                  </span>
                </div>

                <div className="flex items-center text-xs text-gray-500 mb-4">
                  <Clock className="w-3 h-3 mr-1" />
                  <span>{reel.date}, {reel.time}</span>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="View">
                    <Eye className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Info">
                    <Info className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Flag">
                    <Flag className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                    <Trash2 className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600">Showing 1 to 12 of 12,840 reels</p>
          <div className="flex items-center space-x-2">
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
              <span className="text-sm">‹</span>
            </button>
            <button className="px-3 py-2 text-white rounded-lg text-sm font-medium" style={{ backgroundColor: 'oklch(0.73 0.21 147.82)' }}>1</button>
            <button className="px-3 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">2</button>
            <button className="px-3 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">3</button>
            <span className="px-2 text-gray-400">...</span>
            <button className="px-3 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">1070</button>
            <button className="p-2 border border-gray-200 rounded-lg hover:bg-gray-50">
              <span className="text-sm">›</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReelsManagement;