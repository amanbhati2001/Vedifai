import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, DollarSign, MousePointer, Eye, Calendar, ChevronLeft, ChevronRight, Plus, Filter, Edit, Trash2, Save } from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement);

const AdsDashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [currentView, setCurrentView] = useState('overview');
  const [selectedAd, setSelectedAd] = useState(null);
  const [editingAd, setEditingAd] = useState(null);
  const [deletingAd, setDeletingAd] = useState(null);
  const [selectedFilters, setSelectedFilters] = useState({
    status: '',
    platform: '',
    campaignType: ''
  });

  const [adsData, setAdsData] = useState([
    { 
      id: 1,
      name: 'Back to School', 
      platform: 'Facebook', 
      type: 'Image', 
      status: 'Active', 
      budget: '₹500', 
      impressions: '10,000', 
      clicks: '500', 
      ctr: '5%', 
      startDate: '2023-08-01', 
      endDate: '2023-08-31',
      audience: 'Students (18-24)',
      performance: 'Good',
      description: 'Back to school promotion targeting students and parents',
      adTitle: 'BacktoSchoolPromo',
      adLink: 'https://example.com/back-to-school',
      adPosition: 'Feed'
    },
    { 
      id: 2,
      name: 'Winter Collection', 
      platform: 'Instagram', 
      type: 'Video', 
      status: 'Paused', 
      budget: '₹750', 
      impressions: '15,000', 
      clicks: '750', 
      ctr: '5%', 
      startDate: '2023-11-01', 
      endDate: '2023-11-30',
      audience: 'Young Professionals (25-34)',
      performance: 'Excellent',
      description: 'Winter fashion collection launch campaign',
      adTitle: 'WinterCollection2023',
      adLink: 'https://example.com/winter-collection',
      adPosition: 'Story'
    },
    { 
      id: 3,
      name: 'Year-End Clearance', 
      platform: 'Google', 
      type: 'Carousel', 
      status: 'Completed', 
      budget: '₹1,000', 
      impressions: '20,000', 
      clicks: '1,000', 
      ctr: '5%', 
      startDate: '2023-12-01', 
      endDate: '2023-12-31',
      audience: 'General Audience',
      performance: 'Good',
      description: 'Year-end clearance sale promotion',
      adTitle: 'YearEndClearance',
      adLink: 'https://example.com/clearance',
      adPosition: 'Sidebar'
    },
    { 
      id: 4,
      name: 'Mobile Game Launch', 
      platform: 'In-App', 
      type: 'Video', 
      status: 'Active', 
      budget: '₹1,250', 
      impressions: '25,000', 
      clicks: '1,250', 
      ctr: '5%', 
      startDate: '2024-01-01', 
      endDate: '2024-01-31',
      audience: 'Gamers (18-35)',
      performance: 'Excellent',
      description: 'New mobile game launch campaign',
      adTitle: 'GameLaunch2024',
      adLink: 'https://example.com/game-download',
      adPosition: 'Banner'
    },
    { 
      id: 5,
      name: 'Spring Sale', 
      platform: 'Facebook', 
      type: 'Image', 
      status: 'Scheduled', 
      budget: '₹1,500', 
      impressions: '30,000', 
      clicks: '1,500', 
      ctr: '5%', 
      startDate: '2024-03-01', 
      endDate: '2024-03-31',
      audience: 'General Audience',
      performance: 'Expected',
      description: 'Spring season sale promotion',
      adTitle: 'SpringSale2024',
      adLink: 'https://example.com/spring-sale',
      adPosition: 'Feed'
    }
  ]);

  const campaigns = [
    { id: 1, name: 'Summer Sale Ad', platform: 'Facebook', status: 'Active', color: 'bg-blue-100', icon: '📘', iconColor: 'text-blue-600' },
    { id: 2, name: 'New Product Launch', platform: 'Instagram', status: 'Paused', color: 'bg-pink-100', icon: '📷', iconColor: 'text-pink-600' },
    { id: 3, name: 'Holiday Promotion', platform: 'Google', status: 'Completed', color: 'bg-teal-700', icon: '🔍', iconColor: 'text-teal-600' },
    { id: 4, name: 'App Download Campaign', platform: 'In-App', status: 'Active', color: 'bg-slate-700', icon: '📱', iconColor: 'text-slate-600' }
  ];

  const recentActivity = [
    { name: 'Summer Sale Ad', date: '2024-02-29 10:00 AM' },
    { name: 'New Product Launch', date: '2024-02-28 02:30 PM' },
    { name: 'Holiday Promotion', date: '2024-02-27 09:15 AM' },
    { name: 'App Download Campaign', date: '2024-02-26 04:45 PM' }
  ];

  const lineChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Ad Spend vs Revenue',
      data: [8500, 11200, 9800, 10500, 8200, 12500],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true
    }]
  };

  const barChartData = {
    labels: ['Facebook', 'Instagram', 'Google', 'In-App'],
    datasets: [{
      label: 'Platform Distribution',
      data: [35, 28, 22, 15],
      backgroundColor: ['#3b82f6', '#ec4899', '#14b8a6', '#64748b']
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderRadius: 8
      }
    },
    scales: {
      y: { 
        beginAtZero: true,
        grid: { color: 'rgba(0, 0, 0, 0.05)' }
      },
      x: {
        grid: { display: false }
      }
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      Active: 'bg-green-500',
      Paused: 'bg-yellow-500',
      Completed: 'bg-gray-500',
      Scheduled: 'bg-blue-500'
    };
    return colors[status] || 'bg-gray-500';
  };

  const getPerformanceColor = (performance) => {
    const colors = {
      Excellent: 'bg-green-100 text-green-800',
      Good: 'bg-blue-100 text-blue-800',
      Expected: 'bg-yellow-100 text-yellow-800',
      Poor: 'bg-red-100 text-red-800'
    };
    return colors[performance] || 'bg-gray-100 text-gray-800';
  };

  const handleViewAd = (ad) => {
    setSelectedAd(ad);
  };

  const handleEditAd = (ad) => {
    setEditingAd({...ad});
    setSelectedAd(null);
  };

  const handleDeleteAd = (ad) => {
    setDeletingAd(ad);
  };

  const confirmDelete = () => {
    setAdsData(adsData.filter(ad => ad.id !== deletingAd.id));
    setDeletingAd(null);
  };

  const saveEdit = () => {
    setAdsData(adsData.map(ad => ad.id === editingAd.id ? editingAd : ad));
    setEditingAd(null);
  };

  const handleCreateAd = (newAdData) => {
    const newAd = {
      id: Math.max(...adsData.map(ad => ad.id)) + 1,
      ...newAdData,
      impressions: '0',
      clicks: '0',
      ctr: '0%',
      performance: 'Expected'
    };
    setAdsData([...adsData, newAd]);
    setShowModal(false);
  };

  const handleEditChange = (field, value) => {
    setEditingAd(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto lg:p-8 p-2">
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Ad Campaign Overview</h1>
            <p className="text-gray-600">Monitor and manage your advertising campaigns</p>
          </motion.div>

          {/* Campaign Cards */}
          {currentView === 'overview' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {campaigns.map((campaign, idx) => (
                  <motion.div
                    key={campaign.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    whileHover={{ y: -5, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                    className={`${campaign.color} rounded-2xl p-6 shadow-lg cursor-pointer`}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="w-20 h-20 bg-white/50 backdrop-blur-sm rounded-2xl flex items-center justify-center text-4xl shadow-inner">
                        {campaign.icon}
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-2">{campaign.name}</h3>
                    <p className="text-sm text-gray-600 mb-1">{campaign.platform}</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      campaign.status === 'Active' ? 'bg-green-500 text-white' :
                      campaign.status === 'Paused' ? 'bg-yellow-500 text-white' :
                      'bg-gray-500 text-white'
                    }`}>
                      {campaign.status}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Analytics Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Chart Card */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-lg"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Ad Spend vs Revenue</h3>
                      <div className="flex items-center gap-4">
                        <span className="text-3xl font-bold text-green-600">₹12,500</span>
                        <span className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
                          Last 30 Days +15%
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="h-64">
                    <Line data={lineChartData} options={chartOptions} />
                  </div>
                </motion.div>

                {/* Recent Activity */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-2xl p-6 shadow-lg"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Ads Activity</h3>
                  <div className="space-y-4">
                    {recentActivity.map((activity, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="border-l-4 border-green-500 pl-4 py-2"
                      >
                        <p className="font-semibold text-gray-800 text-sm">{activity.name}</p>
                        <p className="text-xs text-gray-500">{activity.date}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Platform Distribution */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 shadow-lg mb-8"
              >
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Platform-wise Ad Distribution</h3>
                    <div className="flex items-center gap-4">
                      <span className="text-3xl font-bold text-gray-800">40%</span>
                      <span className="text-sm text-red-600 bg-red-50 px-3 py-1 rounded-full">
                        Current Campaign -5%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="h-64">
                  <Bar data={barChartData} options={chartOptions} />
                </div>
                <div className="flex justify-center gap-8 mt-6">
                  {['Facebook', 'Instagram', 'Google', 'In-App'].map((platform, idx) => (
                    <div key={idx} className="text-center">
                      <div className={`w-3 h-3 rounded-full mx-auto mb-2 ${
                        ['bg-blue-500', 'bg-pink-500', 'bg-teal-500', 'bg-slate-500'][idx]
                      }`}></div>
                      <span className="text-sm text-gray-600">{platform}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4 justify-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setCurrentView('table')}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-medium flex items-center gap-2"
                >
                  <Filter size={20} />
                  View Detailed 
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowModal(true)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-medium flex items-center gap-2"
                >
                  <Plus size={20} />
                  Create New Ad
                </motion.button>
              </motion.div>
            </>
          )}

          {/* Table View */}
          {currentView === 'table' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {/* Filters */}
              <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Filters</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option value="">All Statuses</option>
                      <option>Active</option>
                      <option>Paused</option>
                      <option>Completed</option>
                      <option>Scheduled</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option value="">All Platforms</option>
                      <option>Facebook</option>
                      <option>Instagram</option>
                      <option>Google</option>
                      <option>In-App</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Type</label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option value="">All Types</option>
                      <option>Image</option>
                      <option>Video</option>
                      <option>Carousel</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Desktop Table */}
              <div className="hidden lg:block bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Ad Name</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Platform</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Type</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Budget</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Impressions</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Clicks</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">CTR</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Start Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">End Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {adsData.map((ad, idx) => (
                        <motion.tr
                          key={ad.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4 text-sm text-gray-800 font-medium">{ad.name}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{ad.platform}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{ad.type}</td>
                          <td className="px-6 py-4">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ad.status)} text-white`}>
                              {ad.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-800 font-medium">{ad.budget}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{ad.impressions}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{ad.clicks}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{ad.ctr}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{ad.startDate}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{ad.endDate}</td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleViewAd(ad)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="View Details"
                              >
                                <Eye className="w-4 h-4" />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleEditAd(ad)}
                                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                title="Edit"
                              >
                                <Edit className="w-4 h-4" />
                              </motion.button>
                              <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => handleDeleteAd(ad)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-4 h-4" />
                              </motion.button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Mobile Table Cards */}
              <div className="lg:hidden space-y-4">
                {adsData.map((ad, idx) => (
                  <motion.div
                    key={ad.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-bold text-lg text-gray-800 mb-1">{ad.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm text-gray-600">{ad.platform}</span>
                          <span className="text-sm text-gray-400">•</span>
                          <span className="text-sm text-gray-600">{ad.type}</span>
                        </div>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(ad.status)} text-white`}>
                          {ad.status}
                        </span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleViewAd(ad)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="View Details"
                      >
                        <Eye className="w-5 h-5" />
                      </motion.button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <span className="text-gray-600">Budget:</span>
                        <span className="text-gray-800 font-medium ml-2">{ad.budget}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Impressions:</span>
                        <span className="text-gray-800 font-medium ml-2">{ad.impressions}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Clicks:</span>
                        <span className="text-gray-800 font-medium ml-2">{ad.clicks}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">CTR:</span>
                        <span className="text-gray-800 font-medium ml-2">{ad.ctr}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                      <span>Start: {ad.startDate}</span>
                      <span>End: {ad.endDate}</span>
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-gray-200">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleEditAd(ad)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-sm font-medium"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDeleteAd(ad)}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-sm font-medium"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentView('overview')}
                className="mt-6 px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-medium"
              >
                Back to Overview
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>

      {/* View Ad Modal */}
      <AnimatePresence>
        {selectedAd && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedAd(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 lg:p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold text-gray-800">{selectedAd.name}</h2>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    onClick={() => setSelectedAd(null)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X size={24} />
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Basic Information */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Basic Information</h3>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Platform:</span>
                          <span className="font-medium text-gray-800">{selectedAd.platform}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Ad Type:</span>
                          <span className="font-medium text-gray-800">{selectedAd.type}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Status:</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedAd.status)} text-white`}>
                            {selectedAd.status}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Performance:</span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPerformanceColor(selectedAd.performance)}`}>
                            {selectedAd.performance}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Budget & Dates */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Budget & Timeline</h3>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Budget:</span>
                          <span className="font-bold text-green-600">{selectedAd.budget}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Start Date:</span>
                          <span className="font-medium text-gray-800">{selectedAd.startDate}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">End Date:</span>
                          <span className="font-medium text-gray-800">{selectedAd.endDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Performance & Details */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Performance Metrics</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-4 text-center">
                          <div className="text-2xl font-bold">{selectedAd.impressions}</div>
                          <div className="text-sm opacity-90">Impressions</div>
                        </div>
                        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-4 text-center">
                          <div className="text-2xl font-bold">{selectedAd.clicks}</div>
                          <div className="text-sm opacity-90">Clicks</div>
                        </div>
                        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-4 text-center">
                          <div className="text-2xl font-bold">{selectedAd.ctr}</div>
                          <div className="text-sm opacity-90">CTR</div>
                        </div>
                        <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-4 text-center">
                          <div className="text-2xl font-bold">{selectedAd.budget}</div>
                          <div className="text-sm opacity-90">Budget</div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-4">Additional Details</h3>
                      <div className="space-y-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600 mb-1">Target Audience</div>
                          <div className="font-medium text-gray-800">{selectedAd.audience}</div>
                        </div>
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600 mb-1">Description</div>
                          <div className="text-gray-800">{selectedAd.description}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedAd(null);
                      handleEditAd(selectedAd);
                    }}
                    className="flex-1 px-3 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-medium"
                  >
                    Edit Campaign
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedAd(null)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all font-medium"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Ad Modal */}
      <AnimatePresence>
        {editingAd && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setEditingAd(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 lg:p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold text-gray-800">Edit Ad Campaign</h2>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    onClick={() => setEditingAd(null)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X size={24} />
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ad Name</label>
                    <input
                      type="text"
                      value={editingAd.name}
                      onChange={(e) => handleEditChange('name', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
                    <select
                      value={editingAd.platform}
                      onChange={(e) => handleEditChange('platform', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option>Facebook</option>
                      <option>Instagram</option>
                      <option>Google</option>
                      <option>In-App</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Ad Type</label>
                    <select
                      value={editingAd.type}
                      onChange={(e) => handleEditChange('type', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option>Image</option>
                      <option>Video</option>
                      <option>Carousel</option>
                      <option>Story</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={editingAd.status}
                      onChange={(e) => handleEditChange('status', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option>Active</option>
                      <option>Paused</option>
                      <option>Completed</option>
                      <option>Scheduled</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Budget</label>
                    <input
                      type="text"
                      value={editingAd.budget}
                      onChange={(e) => handleEditChange('budget', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Target Audience</label>
                    <select
                      value={editingAd.audience}
                      onChange={(e) => handleEditChange('audience', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    >
                      <option>Students (18-24)</option>
                      <option>Young Professionals (25-34)</option>
                      <option>Parents</option>
                      <option>Teachers</option>
                      <option>General Audience</option>
                      <option>Gamers (18-35)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Start Date</label>
                    <input
                      type="date"
                      value={editingAd.startDate}
                      onChange={(e) => handleEditChange('startDate', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">End Date</label>
                    <input
                      type="date"
                      value={editingAd.endDate}
                      onChange={(e) => handleEditChange('endDate', e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={editingAd.description}
                      onChange={(e) => handleEditChange('description', e.target.value)}
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={saveEdit}
                    className="flex-1 px-3 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-medium flex items-center justify-center gap-2"
                  >
                    Save Changes
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setEditingAd(null)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all font-medium"
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deletingAd && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setDeletingAd(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trash2 className="w-8 h-8 text-red-600" />
                </div>
                <h2 className="text-2xl font-bold text-red-600 mb-2">Confirm Delete</h2>
                <p className="text-gray-700 mb-6">
                  Are you sure you want to delete the ad campaign <strong>"{deletingAd.name}"</strong>? This action cannot be undone.
                </p>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setDeletingAd(null)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={confirmDelete}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:shadow-xl transition-all"
                  >
                    Delete
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Ad Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999999] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 lg:p-8">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold text-gray-800">Create New Ad</h2>
                  <motion.button
                    whileHover={{ rotate: 90 }}
                    onClick={() => setShowModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <X size={24} />
                  </motion.button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ad Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 'Back to School Campaign'"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ad Title (Internal Use)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., 'BacktoSchoolPromo'"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ad Link (CTA URL)
                    </label>
                    <input
                      type="text"
                      placeholder="Where the ad redirects"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target Audience
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>Select</option>
                      <option>Students (18-24)</option>
                      <option>Young Professionals (25-34)</option>
                      <option>Parents</option>
                      <option>Teachers</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ad Type
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>Select</option>
                      <option>Image</option>
                      <option>Video</option>
                      <option>Carousel</option>
                      <option>Story</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Ad Position
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>Select</option>
                      <option>Feed</option>
                      <option>Story</option>
                      <option>Sidebar</option>
                      <option>Banner</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Platform
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>Select</option>
                      <option>Facebook</option>
                      <option>Instagram</option>
                      <option>Google</option>
                      <option>In-App</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Status
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
                      <option>Select</option>
                      <option>Active</option>
                      <option>Paused</option>
                      <option>Scheduled</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Budget
                    </label>
                    <input
                      type="number"
                      placeholder="Enter budget amount"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      placeholder="Describe your ad campaign"
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleCreateAd({
                      name: 'New Campaign',
                      platform: 'Facebook',
                      type: 'Image',
                      status: 'Active',
                      budget: '$500',
                      startDate: '2024-03-01',
                      endDate: '2024-03-31',
                      audience: 'General Audience',
                      description: 'New campaign description'
                    })}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all font-medium"
                  >
                    Create Ad Campaign
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowModal(false)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all font-medium"
                  >
                    Cancel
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

export default AdsDashboard;