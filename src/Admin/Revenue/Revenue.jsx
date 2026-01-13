import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  DollarSign, 
  Users, 
  Briefcase, 
  TrendingUp, 
  Download, 
  FileText,
  X,
  Eye,
  Plus,
  ChevronDown,
  Calendar,
  CreditCard,
  IndianRupee,
  Building,
  School,
  UserCheck
} from 'lucide-react';

const RevenueManagement = () => {
  const [activeTab, setActiveTab] = useState('student-recharge');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [filterOpen, setFilterOpen] = useState(false);

  // Dummy data for revenue report with Indian context
  const [revenueData, setRevenueData] = useState([
    { id: 1, date: '2024-01-05', type: 'Recharge', description: 'Student Monthly Package', amount: 5000 },
    { id: 2, date: '2024-01-12', type: 'Commission', description: 'Teacher Salary - Jan 2024', amount: 25000 },
    { id: 3, date: '2024-01-19', type: 'Collab', description: 'Byju\'s Partnership Program', amount: 150000 },
    { id: 4, date: '2024-01-26', type: 'Recharge', description: 'Student Quarterly Package', amount: 12000 },
    { id: 5, date: '2024-02-02', type: 'Commission', description: 'Teacher Bonus - Q4 2023', amount: 45000 },
  ]);

  // Dummy data for revenue management with Indian context
  const [managementData, setManagementData] = useState({
    'student-recharge': [
      { id: 1, student: 'Rahul Sharma', package: 'Premium Monthly', amount: 5000, date: '2024-01-15', mode: 'UPI' },
      { id: 2, student: 'Priya Patel', package: 'Basic Quarterly', amount: 12000, date: '2024-01-18', mode: 'Net Banking' },
      { id: 3, student: 'Amit Kumar', package: 'Premium Yearly', amount: 45000, date: '2024-01-22', mode: 'Credit Card' },
    ],
    'teacher-commission': [
      { id: 1, teacher: 'Dr. Anjali Mehta', subject: 'Mathematics', amount: 35000, date: '2024-01-30', mode: 'Bank Transfer' },
      { id: 2, teacher: 'Prof. Rajesh Singh', subject: 'Physics', amount: 42000, date: '2024-01-30', mode: 'Bank Transfer' },
      { id: 3, teacher: 'Ms. Sneha Reddy', subject: 'Chemistry', amount: 38000, date: '2024-01-30', mode: 'Bank Transfer' },
    ],
    'admin-profit': [
      { id: 1, source: 'Platform Fees', description: 'Monthly Platform Maintenance', amount: 75000, date: '2024-01-31', mode: 'Internal' },
      { id: 2, source: 'Service Charges', description: 'Student Service Charges', amount: 25000, date: '2024-01-31', mode: 'Internal' },
    ],
    'collaboration': [
      { id: 1, partner: 'Byju\'s', project: 'Joint Learning Program', amount: 150000, date: '2024-01-25', mode: 'Bank Transfer' },
      { id: 2, partner: 'Unacademy', project: 'Content Partnership', amount: 200000, date: '2024-01-28', mode: 'Online Payment' },
      { id: 3, partner: 'Vedantu', project: 'Technology Integration', amount: 175000, date: '2024-02-01', mode: 'Bank Transfer' },
    ]
  });

  const [formData, setFormData] = useState({
    partner: '',
    project: '',
    amount: '',
    date: '',
    mode: '',
    receiptNumber: '',
    adjustmentAmount: '',
    notes: ''
  });

  const revenueCards = [
    { 
      title: 'Total Revenue', 
      amount: '₹28,75,000', 
      icon: DollarSign, 
      color: 'bg-green-100', 
      textColor: 'text-green-700',
      description: 'Total revenue collected'
    },
    { 
      title: 'Student Recharge', 
      amount: '₹12,40,000', 
      icon: Users, 
      color: 'bg-blue-100', 
      textColor: 'text-blue-700',
      description: 'From student packages'
    },
    { 
      title: 'Teacher Commission', 
      amount: '₹8,65,000', 
      icon: Briefcase, 
      color: 'bg-purple-100', 
      textColor: 'text-purple-700',
      description: 'Paid to educators'
    },
    { 
      title: 'Admin Profit', 
      amount: '₹3,20,000', 
      icon: TrendingUp, 
      color: 'bg-yellow-100', 
      textColor: 'text-yellow-700',
      description: 'Platform earnings'
    },
    { 
      title: 'Collaboration Income', 
      amount: '₹4,50,000', 
      icon: Building, 
      color: 'bg-indigo-100', 
      textColor: 'text-indigo-700',
      description: 'Partnership revenue'
    },
  ];

  const tabs = [
    { id: 'student-recharge', label: 'Student Recharge', icon: Users },
    { id: 'teacher-commission', label: 'Teacher Commission', icon: UserCheck },
    { id: 'admin-profit', label: 'Admin Profit', icon: TrendingUp },
    { id: 'collaboration', label: 'Collaboration Income', icon: Building },
  ];

  const paymentModes = ['UPI', 'Net Banking', 'Credit Card', 'Debit Card', 'Bank Transfer', 'Cash', 'Check'];
  const indianPartners = ['Byju\'s', 'Unacademy', 'Vedantu', 'Toppr', 'Gradeup', 'Testbook', 'Adda247'];
  const studentPackages = ['Basic Monthly', 'Premium Monthly', 'Basic Quarterly', 'Premium Quarterly', 'Basic Yearly', 'Premium Yearly'];
  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science', 'English', 'History', 'Geography'];

  const handleAddRecord = () => {
    const newRecord = {
      id: Date.now(),
      ...formData,
      amount: parseFloat(formData.amount),
    };
    setManagementData(prev => ({
      ...prev,
      [activeTab]: [...prev[activeTab], newRecord]
    }));
    setShowAddModal(false);
    resetForm();
  };

  const handleEditRecord = () => {
    setManagementData(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].map(item => 
        item.id === selectedRecord.id ? { ...item, ...formData } : item
      )
    }));
    setShowEditModal(false);
    resetForm();
  };

  const handleDeleteRecord = () => {
    setManagementData(prev => ({
      ...prev,
      [activeTab]: prev[activeTab].filter(item => item.id !== selectedRecord.id)
    }));
    setShowDeleteModal(false);
    setSelectedRecord(null);
  };

  const resetForm = () => {
    setFormData({
      partner: '',
      project: '',
      amount: '',
      date: '',
      mode: '',
      receiptNumber: '',
      adjustmentAmount: '',
      notes: ''
    });
  };

  const openEditModal = (record) => {
    setSelectedRecord(record);
    setFormData(record);
    setShowEditModal(true);
  };

  const openDeleteModal = (record) => {
    setSelectedRecord(record);
    setShowDeleteModal(true);
  };

  const getTableHeaders = () => {
    switch (activeTab) {
      case 'student-recharge':
        return ['Student Name', 'Package', 'Amount', 'Date', 'Payment Mode', 'Actions'];
      case 'teacher-commission':
        return ['Teacher Name', 'Subject', 'Amount', 'Date', 'Payment Mode', 'Actions'];
      case 'admin-profit':
        return ['Source', 'Description', 'Amount', 'Date', 'Mode', 'Actions'];
      case 'collaboration':
        return ['Partner/Brand', 'Project/Plan', 'Amount', 'Date', 'Payment Mode', 'Actions'];
      default:
        return [];
    }
  };

  const renderTableRow = (item) => {
    switch (activeTab) {
      case 'student-recharge':
        return (
          <>
            <td className="py-4 px-2 text-gray-700 font-medium">{item.student}</td>
            <td className="py-4 px-2 text-blue-600">{item.package}</td>
            <td className="py-4 px-2 text-gray-700 font-semibold">₹{item.amount?.toLocaleString()}</td>
            <td className="py-4 px-2 text-gray-600">{item.date}</td>
            <td className="py-4 px-2 text-gray-600">{item.mode}</td>
          </>
        );
      case 'teacher-commission':
        return (
          <>
            <td className="py-4 px-2 text-gray-700 font-medium">{item.teacher}</td>
            <td className="py-4 px-2 text-purple-600">{item.subject}</td>
            <td className="py-4 px-2 text-gray-700 font-semibold">₹{item.amount?.toLocaleString()}</td>
            <td className="py-4 px-2 text-gray-600">{item.date}</td>
            <td className="py-4 px-2 text-gray-600">{item.mode}</td>
          </>
        );
      case 'admin-profit':
        return (
          <>
            <td className="py-4 px-2 text-gray-700 font-medium">{item.source}</td>
            <td className="py-4 px-2 text-yellow-600">{item.description}</td>
            <td className="py-4 px-2 text-gray-700 font-semibold">₹{item.amount?.toLocaleString()}</td>
            <td className="py-4 px-2 text-gray-600">{item.date}</td>
            <td className="py-4 px-2 text-gray-600">{item.mode}</td>
          </>
        );
      case 'collaboration':
        return (
          <>
            <td className="py-4 px-2 text-gray-700 font-medium">{item.partner}</td>
            <td className="py-4 px-2 text-indigo-600">{item.project}</td>
            <td className="py-4 px-2 text-gray-700 font-semibold">₹{item.amount?.toLocaleString()}</td>
            <td className="py-4 px-2 text-gray-600">{item.date}</td>
            <td className="py-4 px-2 text-gray-600">{item.mode}</td>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* Revenue Cards */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">Revenue Dashboard</h1>
            <p className="text-gray-500">Comprehensive overview of financial performance and revenue streams</p>
          </div>
          <div className="flex items-center gap-2 text-green-600">
            <IndianRupee className="w-6 h-6" />
            <span className="text-lg font-semibold">Indian Rupee (INR)</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
          {revenueCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className={`${card.color} rounded-xl p-6 shadow-sm ${card.textColor.replace('text', 'border')}`}
            >
              <div className="flex items-center justify-between mb-3">
                <card.icon className={`${card.textColor} w-8 h-8`} />
                <div className="text-right">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              <h3 className={`${card.textColor} text-sm font-medium mb-2`}>{card.title}</h3>
              <p className={`${card.textColor} text-2xl font-bold mb-1`}>{card.amount}</p>
              <p className="text-gray-500 text-xs">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Revenue Report */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-200"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-green-700 mb-2">Revenue Report</h2>
            <p className="text-gray-500">Detailed analysis of revenue trends and financial performance</p>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">Export Excel</span>
            </button>
          </div>
        </div>

        {/* Revenue Report Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Date</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Revenue Type</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Description</th>
                <th className="text-left py-3 px-4 text-gray-600 font-semibold">Amount</th>
              </tr>
            </thead>
            <tbody>
              {revenueData.map((item, index) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-4 px-4 text-gray-700">{item.date}</td>
                  <td className="py-4 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.type === 'Recharge' ? 'bg-blue-100 text-blue-700' :
                      item.type === 'Commission' ? 'bg-purple-100 text-purple-700' :
                      'bg-indigo-100 text-indigo-700'
                    }`}>
                      {item.type}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{item.description}</td>
                  <td className="py-4 px-4 text-gray-700 font-semibold">₹{item.amount.toLocaleString()}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Revenue Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-green-700 mb-2">Revenue Management</h2>
            <p className="text-gray-500">Manage and track all revenue streams in one place</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="w-full md:w-auto flex items-center justify-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Add Revenue Record</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-gray-200 pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 font-medium transition-colors relative rounded-lg ${
                activeTab === tab.id
                  ? 'text-green-600 bg-green-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
              <span className="sm:hidden">{tab.label.split(' ')[0]}</span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full"
                />
              )}
            </button>
          ))}
        </div>

        {/* Management Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                {getTableHeaders().map((header, index) => (
                  <th key={index} className="text-left py-3 px-2 text-gray-600 font-semibold text-sm">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {managementData[activeTab].length > 0 ? (
                managementData[activeTab].map((item, index) => (
                  <motion.tr
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    {renderTableRow(item)}
                    <td className="py-4 px-2">
                      <div className="flex flex-col gap-2 text-sm">
                        <button 
                          onClick={() => openEditModal(item)}
                          className="text-green-600 hover:text-green-700 flex items-center gap-1 px-3 py-1 rounded hover:bg-green-50 transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View Details</span>
                        </button>
                        <button className="text-blue-600 hover:text-blue-700 flex items-center gap-1 px-3 py-1 rounded hover:bg-blue-50 transition-colors">
                          <Download className="w-4 h-4" />
                          <span>Download Invoice</span>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-gray-500">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                        <FileText className="w-8 h-8 text-gray-400" />
                      </div>
                      <p className="text-lg font-medium">No records found</p>
                      <p className="text-sm">Add a new revenue record to get started</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Add Revenue Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center p-4 z-[999999]"
            onClick={() => setShowAddModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-green-700">Add Revenue Record</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeTab === 'collaboration' && (
                  <>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Partner/Brand</label>
                      <select
                        value={formData.partner}
                        onChange={(e) => setFormData({ ...formData, partner: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">Select Partner</option>
                        {indianPartners.map(partner => (
                          <option key={partner} value={partner}>{partner}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Project/Plan</label>
                      <input
                        type="text"
                        value={formData.project}
                        onChange={(e) => setFormData({ ...formData, project: e.target.value })}
                        placeholder="Enter project name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </>
                )}

                {activeTab === 'student-recharge' && (
                  <>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Student Name</label>
                      <input
                        type="text"
                        value={formData.student}
                        onChange={(e) => setFormData({ ...formData, student: e.target.value })}
                        placeholder="Enter student name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Package</label>
                      <select
                        value={formData.package}
                        onChange={(e) => setFormData({ ...formData, package: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">Select Package</option>
                        {studentPackages.map(pkg => (
                          <option key={pkg} value={pkg}>{pkg}</option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                {activeTab === 'teacher-commission' && (
                  <>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Teacher Name</label>
                      <input
                        type="text"
                        value={formData.teacher}
                        onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                        placeholder="Enter teacher name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Subject</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">Select Subject</option>
                        {subjects.map(subject => (
                          <option key={subject} value={subject}>{subject}</option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Amount (₹)</label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    placeholder="Enter amount"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Payment Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">Payment Mode</label>
                  <select
                    value={formData.mode}
                    onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Select Payment Mode</option>
                    {paymentModes.map(mode => (
                      <option key={mode} value={mode}>{mode}</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">Notes</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Enter additional notes"
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-6">
                <button
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddRecord}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                >
                  Add Record
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {showEditModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowEditModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-green-700">View Record Details</h3>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(selectedRecord || {}).map(([key, value]) => (
                    key !== 'id' && (
                      <div key={key}>
                        <label className="block text-gray-600 font-medium mb-1 capitalize">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </label>
                        <p className="text-gray-800 font-semibold">
                          {typeof value === 'number' ? `₹${value.toLocaleString()}` : value}
                        </p>
                      </div>
                    )
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowEditModal(false);
                    openDeleteModal(selectedRecord);
                  }}
                  className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium flex items-center gap-2"
                >
                  Delete Record
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setShowDeleteModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-xl p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mx-auto mb-4">
                <X className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 text-center mb-2">Delete Revenue Record</h3>
              <p className="text-gray-600 text-center mb-6">
                Are you sure you want to delete this record? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleDeleteRecord}
                  className="flex-1 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RevenueManagement;