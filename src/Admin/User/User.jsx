import React, { useState } from 'react';
import { Eye, Edit, Trash2, X, ChevronDown, Mail, Phone, MapPin, Calendar, User, BookOpen, GraduationCap, Building, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const UserManagement = () => {
  const [activeTab, setActiveTab] = useState('Students');
  const [selectedFilters, setSelectedFilters] = useState({
    subject: 'All',
    mode: 'All',
    status: 'All',
    activeInactive: 'All'
  });
  const [modalType, setModalType] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [editData, setEditData] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(null);

  const tabs = ['Students', 'Teachers', 'Parents', 'Relationship manager', 'Marketing'];
  
  // Sample data with Indian names and content
  const tabData = {
    Students: [
      { 
        id: 1, 
        name: 'Aarav Sharma', 
        class: 'Grade 5', 
        mode: 'Online', 
        parent: 'Priya Sharma', 
        phone: '+91 98765 43210', 
        email: 'aarav.sharma@student.edu',
        status: 'Active', 
        subject: 'Math',
        address: '123 MG Road, Bangalore, Karnataka',
        enrollmentDate: '2024-01-15',
        progress: 85,
        attendance: 92
      },
      { 
        id: 2, 
        name: 'Ananya Patel', 
        class: 'Grade 4', 
        mode: 'Offline', 
        parent: 'Rajesh Patel', 
        phone: '+91 87654 32109', 
        email: 'ananya.patel@student.edu',
        status: 'Active', 
        subject: 'Science',
        address: '456 Connaught Place, Delhi',
        enrollmentDate: '2024-02-10',
        progress: 78,
        attendance: 88
      },
      { 
        id: 3, 
        name: 'Vihaan Gupta', 
        class: 'Grade 6', 
        mode: 'Online', 
        parent: 'Sunita Gupta', 
        phone: '+91 76543 21098', 
        email: 'vihaan.gupta@student.edu',
        status: 'Inactive', 
        subject: 'English',
        address: '789 Marine Drive, Mumbai, Maharashtra',
        enrollmentDate: '2023-11-20',
        progress: 65,
        attendance: 75
      },
      { 
        id: 4, 
        name: 'Saanvi Reddy', 
        class: 'Grade 7', 
        mode: 'Offline', 
        parent: 'Kiran Reddy', 
        phone: '+91 65432 10987', 
        email: 'saanvi.reddy@student.edu',
        status: 'Active', 
        subject: 'Hindi',
        address: '321 Jubilee Hills, Hyderabad, Telangana',
        enrollmentDate: '2024-03-05',
        progress: 92,
        attendance: 95
      }
    ],
    Teachers: [
      {
        id: 1,
        name: 'Dr. Priya Singh',
        subject: 'Mathematics',
        experience: '8 years',
        qualification: 'PhD in Mathematics',
        email: 'priya.singh@school.edu',
        phone: '+91 91234 56789',
        status: 'Active',
        students: 45,
        rating: 4.8,
        joinDate: '2020-03-15'
      },
      {
        id: 2,
        name: 'Prof. Rohan Kumar',
        subject: 'Science',
        experience: '12 years',
        qualification: 'MSc in Physics',
        email: 'rohan.kumar@school.edu',
        phone: '+91 92345 67890',
        status: 'Active',
        students: 38,
        rating: 4.9,
        joinDate: '2018-08-22'
      },
      {
        id: 3,
        name: 'Ms. Meera Nair',
        subject: 'English Literature',
        experience: '6 years',
        qualification: 'MA in English',
        email: 'meera.nair@school.edu',
        phone: '+91 93456 78901',
        status: 'Active',
        students: 32,
        rating: 4.7,
        joinDate: '2021-01-10'
      }
    ],
    Parents: [
      {
        id: 1,
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 98765 43210',
        children: ['Aarav Sharma', 'Aditi Sharma'],
        status: 'Active',
        address: '123 MG Road, Bangalore, Karnataka',
        subscription: 'Premium'
      },
      {
        id: 2,
        name: 'Rajesh Patel',
        email: 'rajesh.patel@email.com',
        phone: '+91 87654 32109',
        children: ['Ananya Patel'],
        status: 'Active',
        address: '456 Connaught Place, Delhi',
        subscription: 'Basic'
      },
      {
        id: 3,
        name: 'Sunita Gupta',
        email: 'sunita.gupta@email.com',
        phone: '+91 76543 21098',
        children: ['Vihaan Gupta', 'Reyansh Gupta'],
        status: 'Active',
        address: '789 Marine Drive, Mumbai, Maharashtra',
        subscription: 'Premium'
      }
    ],
    'Relationship manager': [
      {
        id: 1,
        name: 'Arjun Mehta',
        region: 'North India',
        clients: 23,
        email: 'arjun.mehta@school.edu',
        phone: '+91 94567 89012',
        status: 'Active',
        performance: 94,
        joinDate: '2022-05-10'
      },
      {
        id: 2,
        name: 'Neha Joshi',
        region: 'South India',
        clients: 19,
        email: 'neha.joshi@school.edu',
        phone: '+91 95678 90123',
        status: 'Active',
        performance: 88,
        joinDate: '2023-02-15'
      }
    ],
    Marketing: [
      {
        id: 1,
        name: 'Rahul Verma',
        campaign: 'Digital Outreach',
        leads: 156,
        email: 'rahul.verma@school.edu',
        phone: '+91 96789 01234',
        status: 'Active',
        conversion: 12.5,
        joinDate: '2023-01-20'
      },
      {
        id: 2,
        name: 'Pooja Desai',
        campaign: 'Community Engagement',
        leads: 89,
        email: 'pooja.desai@school.edu',
        phone: '+91 97890 12345',
        status: 'Active',
        conversion: 15.2,
        joinDate: '2023-06-30'
      }
    ]
  };

  const [users, setUsers] = useState(tabData);

  const filterOptions = {
    subject: ['All', 'Math', 'Science', 'English', 'Hindi', 'Sanskrit'],
    mode: ['All', 'Online', 'Offline'],
    status: ['All', 'Active', 'Inactive'],
    activeInactive: ['All', 'Active', 'Inactive']
  };

  const currentUsers = users[activeTab] || [];
  const filteredUsers = currentUsers.filter(user => {
    return (
      (selectedFilters.subject === 'All' || user.subject === selectedFilters.subject) &&
      (selectedFilters.mode === 'All' || user.mode === selectedFilters.mode) &&
      (selectedFilters.status === 'All' || user.status === selectedFilters.status) &&
      (selectedFilters.activeInactive === 'All' || user.status === selectedFilters.activeInactive)
    );
  });

  const handleView = (user) => {
    setSelectedUser(user);
    setModalType('view');
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setEditData({...user});
    setModalType('edit');
  };

  const handleDelete = (user) => {
    setSelectedUser(user);
    setModalType('delete');
  };

  const confirmDelete = () => {
    setUsers({
      ...users,
      [activeTab]: users[activeTab].filter(u => u.id !== selectedUser.id)
    });
    setModalType(null);
    setSelectedUser(null);
  };

  const saveEdit = () => {
    setUsers({
      ...users,
      [activeTab]: users[activeTab].map(u => u.id === editData.id ? editData : u)
    });
    setModalType(null);
    setSelectedUser(null);
    setEditData(null);
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedUser(null);
    setEditData(null);
  };

  const toggleDropdown = (name) => {
    setDropdownOpen(dropdownOpen === name ? null : name);
  };

  const getStatusColor = (status) => {
    return status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-700';
  };

  const getModeColor = (mode) => {
    return mode === 'Online' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700';
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-700 mb-2">
            User Management
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Manage all users including students, teachers, and admins.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-2 sm:gap-4 min-w-max sm:min-w-0 border-b-2 border-gray-200">
            {tabs.map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-sm sm:text-base font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? 'text-green-600 border-b-4 border-green-600'
                    : 'text-gray-600 hover:text-green-600'
                }`}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Filters */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 flex flex-wrap gap-3"
        >
          {Object.keys(filterOptions).map((filterName) => (
            <div key={filterName} className="relative">
              <button
                onClick={() => toggleDropdown(filterName)}
                className="usr-filter-btn bg-green-500 hover:bg-green-600 text-white px-4 py-2.5 rounded-lg flex items-center gap-2 text-sm sm:text-base font-medium transition-all shadow-md hover:shadow-lg capitalize"
              >
                {filterName.replace(/([A-Z])/g, ' $1').trim()}
                <ChevronDown className={`w-4 h-4 transition-transform ${dropdownOpen === filterName ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {dropdownOpen === filterName && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="usr-dropdown absolute top-full mt-2 bg-white rounded-lg shadow-xl border border-gray-200 py-2 min-w-[160px] z-10"
                  >
                    {filterOptions[filterName].map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setSelectedFilters({...selectedFilters, [filterName]: option});
                          setDropdownOpen(null);
                        }}
                        className={`w-full px-4 py-2 text-left hover:bg-green-50 transition-colors text-sm ${
                          selectedFilters[filterName] === option ? 'bg-green-100 text-green-700 font-medium' : 'text-gray-700'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>

        {/* Users List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 p-4 sm:p-6 border-b">
            {activeTab} List
          </h2>

          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="usr-table w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                    {activeTab === 'Students' ? 'Class' : activeTab === 'Teachers' ? 'Subject' : activeTab === 'Parents' ? 'Children' : 'Region/Campaign'}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Mode</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Contact</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {filteredUsers.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-gray-700 font-medium">{user.name}</td>
                      <td className="px-6 py-4 text-gray-600">
                        {user.class || user.subject || (user.children && user.children.join(', ')) || user.region || user.campaign}
                      </td>
                      <td className="px-6 py-4">
                        {user.mode && (
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getModeColor(user.mode)}`}>
                            {user.mode}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-gray-600 text-sm">{user.phone}</span>
                          <span className="text-blue-600 text-sm">{user.email}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(user.status)}`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleView(user)}
                            className="usr-action-btn p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleEdit(user)}
                            className="usr-action-btn p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Edit"
                          >
                            <Edit className="w-4 h-4" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleDelete(user)}
                            className="usr-action-btn p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Mobile/Tablet Cards */}
          <div className="lg:hidden p-4 space-y-4">
            <AnimatePresence>
              {filteredUsers.map((user, index) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className="usr-card bg-gray-50 rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">{user.name}</h3>
                      <p className="text-sm text-gray-600">
                        {user.class || user.subject || (user.children && user.children.join(', ')) || user.region || user.campaign}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {user.mode && (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getModeColor(user.mode)}`}>
                          {user.mode}
                        </span>
                      )}
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.status)}`}>
                        {user.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Email:</span>
                      <span className="text-blue-600 font-medium truncate ml-2">{user.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Phone:</span>
                      <span className="text-gray-700">{user.phone}</span>
                    </div>
                    {activeTab === 'Students' && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Parent:</span>
                          <span className="text-gray-700">{user.parent}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Progress:</span>
                          <span className="text-green-600 font-medium">{user.progress}%</span>
                        </div>
                      </>
                    )}
                    {activeTab === 'Teachers' && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Rating:</span>
                        <span className="text-yellow-600 font-medium flex items-center gap-1">
                          <Star className="w-3 h-3 fill-current" />
                          {user.rating}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-gray-200">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleView(user)}
                      className="flex-1 usr-action-btn flex items-center justify-center gap-2 px-3 py-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-sm font-medium"
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEdit(user)}
                      className="flex-1 usr-action-btn flex items-center justify-center gap-2 px-3 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-sm font-medium"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDelete(user)}
                      className="flex-1 usr-action-btn flex items-center justify-center gap-2 px-3 py-2 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors text-sm font-medium"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Enhanced View Modal */}
        <AnimatePresence>
          {modalType === 'view' && selectedUser && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] bg-black/80 bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="usr-modal bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {selectedUser.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    {selectedUser.name}
                  </h2>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={closeModal}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>

                <div className="p-6">
                  {/* Header Info */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg p-4 text-center">
                      <User className="w-8 h-8 text-green-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-gray-800">{selectedUser.name.split(' ')[0]}</div>
                      <div className="text-sm text-gray-600">First Name</div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 text-center">
                      <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-lg font-bold text-gray-800 truncate">
                        {selectedUser.class || selectedUser.subject || selectedUser.region || selectedUser.campaign}
                      </div>
                      <div className="text-sm text-gray-600">
                        {activeTab === 'Students' ? 'Class' : activeTab === 'Teachers' ? 'Subject' : activeTab === 'Parents' ? 'Role' : 'Specialization'}
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 text-center">
                      <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                      <div className="text-lg font-bold text-gray-800">
                        {selectedUser.enrollmentDate || selectedUser.joinDate || 'N/A'}
                      </div>
                      <div className="text-sm text-gray-600">
                        {activeTab === 'Students' ? 'Enrollment Date' : 'Join Date'}
                      </div>
                    </div>
                  </div>

                  {/* Contact Information */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Mail className="w-5 h-5 text-green-600" />
                      Contact Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Mail className="w-4 h-4 text-gray-500" />
                        <div>
                          <div className="text-sm text-gray-600">Email Address</div>
                          <div className="text-gray-800 font-medium">{selectedUser.email}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Phone className="w-4 h-4 text-gray-500" />
                        <div>
                          <div className="text-sm text-gray-600">Phone Number</div>
                          <div className="text-gray-800 font-medium">{selectedUser.phone}</div>
                        </div>
                      </div>
                      {selectedUser.address && (
                        <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg md:col-span-2">
                          <MapPin className="w-4 h-4 text-gray-500" />
                          <div>
                            <div className="text-sm text-gray-600">Address</div>
                            <div className="text-gray-800 font-medium">{selectedUser.address}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Building className="w-5 h-5 text-green-600" />
                      Additional Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <div className="text-sm text-gray-600">Status</div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedUser.status)}`}>
                          {selectedUser.status}
                        </span>
                      </div>
                      {selectedUser.mode && (
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600">Mode</div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getModeColor(selectedUser.mode)}`}>
                            {selectedUser.mode}
                          </span>
                        </div>
                      )}
                      {selectedUser.parent && (
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600">Parent</div>
                          <div className="text-blue-600 font-medium">{selectedUser.parent}</div>
                        </div>
                      )}
                      {selectedUser.progress && (
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600">Progress</div>
                          <div className="text-green-600 font-bold text-lg">{selectedUser.progress}%</div>
                        </div>
                      )}
                      {selectedUser.attendance && (
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600">Attendance</div>
                          <div className="text-blue-600 font-bold text-lg">{selectedUser.attendance}%</div>
                        </div>
                      )}
                      {selectedUser.rating && (
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="text-sm text-gray-600">Rating</div>
                          <div className="text-yellow-600 font-bold text-lg flex items-center gap-1">
                            <Star className="w-4 h-4 fill-current" />
                            {selectedUser.rating}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Performance Metrics */}
                  {(selectedUser.progress || selectedUser.performance) && (
                    <div className="mb-6">
                      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-green-600" />
                        Performance Metrics
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedUser.progress && (
                          <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-4">
                            <div className="text-2xl font-bold">{selectedUser.progress}%</div>
                            <div className="text-sm opacity-90">Overall Progress</div>
                            <div className="w-full bg-green-400 rounded-full h-2 mt-2">
                              <div 
                                className="bg-white h-2 rounded-full" 
                                style={{ width: `${selectedUser.progress}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                        {selectedUser.performance && (
                          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-4">
                            <div className="text-2xl font-bold">{selectedUser.performance}%</div>
                            <div className="text-sm opacity-90">Performance Score</div>
                            <div className="w-full bg-blue-400 rounded-full h-2 mt-2">
                              <div 
                                className="bg-white h-2 rounded-full" 
                                style={{ width: `${selectedUser.performance}%` }}
                              ></div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="sticky bottom-0 bg-white border-t border-gray-200 p-6 flex justify-end gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={closeModal}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Close
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      closeModal();
                      handleEdit(selectedUser);
                    }}
                    className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Edit Information
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Edit and Delete Modals */}
        <AnimatePresence>
          {(modalType === 'edit' || modalType === 'delete') && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[9999] bg-black/80 bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="usr-modal bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
              >
                {modalType === 'edit' && editData && (
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-6">
                      <h2 className="text-2xl font-bold text-gray-800">Edit {activeTab.slice(0, -1)}</h2>
                      <motion.button 
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={closeModal}
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        <X className="w-6 h-6" />
                      </motion.button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.keys(editData).map((key) => (
                        key !== 'id' && (
                          <div key={key}>
                            <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                              {key.replace(/([A-Z])/g, ' $1')}
                            </label>
                            <input
                              type="text"
                              value={editData[key]}
                              onChange={(e) => setEditData({...editData, [key]: e.target.value})}
                              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                            />
                          </div>
                        )
                      ))}
                    </div>
                    <div className="flex gap-3 mt-6">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={closeModal}
                        className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={saveEdit}
                        className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl hover:shadow-lg transition-all"
                      >
                        Save Changes
                      </motion.button>
                    </div>
                  </div>
                )}

                {modalType === 'delete' && selectedUser && (
                  <div className="p-6 text-center">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Trash2 className="w-8 h-8 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-red-600 mb-2">Confirm Delete</h2>
                    <p className="text-gray-700 mb-6">
                      Are you sure you want to delete <strong>{selectedUser.name}</strong>? This action cannot be undone.
                    </p>
                    <div className="flex gap-3">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={closeModal}
                        className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={confirmDelete}
                        className="flex-1 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl hover:shadow-lg transition-all"
                      >
                        Delete
                      </motion.button>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default UserManagement;