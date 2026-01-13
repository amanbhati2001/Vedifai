import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Eye, Edit2, Trash2, Plus, Calendar, Phone, Mail, Users, ChevronLeft, ChevronRight } from 'lucide-react';

const RelationshipManager = () => {
  const [managers, setManagers] = useState([
    { id: 1, name: 'Liam Clark', role: 'Junior Manager', students: 30, teachers: 5, institutions: 1, status: 'Active' },
    { id: 2, name: 'Emma Wilson', role: 'Senior Manager', students: 45, teachers: 8, institutions: 2, status: 'Active' },
    { id: 3, name: 'Noah Brown', role: 'Manager', students: 38, teachers: 6, institutions: 1, status: 'Inactive' },
  ]);

  const [interactions, setInteractions] = useState([
    { id: 1, date: '2024-07-26', time: '10:00 AM', type: 'Call', participant: 'Parent: Sarah Johnson', summary: 'Discussed student progress in mathematics.' },
    { id: 2, date: '2024-07-25', time: '02:30 PM', type: 'Email', participant: 'Teacher: Mr. Davis', summary: "Inquired about student's behavior in class." },
    { id: 3, date: '2024-07-24', time: '11:15 AM', type: 'Meeting', participant: 'Student: Alex Turner', summary: 'Reviewed academic goals for the semester.' },
    { id: 4, date: '2024-07-23', time: '09:45 AM', type: 'Call', participant: 'Parent: Emily White', summary: "Followed up on student's attendance issues." },
    { id: 5, date: '2024-07-22', time: '04:00 PM', type: 'Email', participant: 'Teacher: Ms. Green', summary: "Provided feedback on student's project submission." },
  ]);

  const [upcomingEvents] = useState([
    { id: 1, title: 'Meeting with Sarah Johnson', time: '10:00 AM - 11:00 AM' },
    { id: 2, title: 'Call with Mr. Davis', time: '1:00 PM - 2:00 PM' },
    { id: 3, title: 'Follow-up with Emily Clark', time: '3:00 PM - 4:00 PM' },
  ]);

  const [activeModal, setActiveModal] = useState(null);
  const [selectedManager, setSelectedManager] = useState(null);
  const [formData, setFormData] = useState({});
  const [statusFilter, setStatusFilter] = useState('All');
  const [modeFilter, setModeFilter] = useState('All');

  const stats = [
    { label: 'Total Students', value: '1,250', change: '+10%', color: 'bg-green-50 border-green-200' },
    { label: 'Parents', value: '2,500', change: '+5%', color: 'bg-blue-50 border-blue-200' },
    { label: 'Teachers', value: '120', change: '+2%', color: 'bg-yellow-50 border-yellow-200' },
    { label: 'Community & Collabration', value: '5', change: '+1%', color: 'bg-purple-50 border-purple-200' },
  ];

  const openModal = (type, manager = null) => {
    setActiveModal(type);
    setSelectedManager(manager);
    if (manager) {
      setFormData(manager);
    } else {
      setFormData({ name: '', role: '', students: '', teachers: '', institutions: '', status: 'Active' });
    }
  };

  const closeModal = () => {
    setActiveModal(null);
    setSelectedManager(null);
    setFormData({});
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    const newManager = {
      id: managers.length + 1,
      ...formData,
      students: parseInt(formData.students),
      teachers: parseInt(formData.teachers),
      institutions: parseInt(formData.institutions),
    };
    setManagers([...managers, newManager]);
    closeModal();
  };

  const handleEdit = () => {
    setManagers(managers.map(m => m.id === selectedManager.id ? { ...formData, id: selectedManager.id } : m));
    closeModal();
  };

  const handleDelete = (id) => {
    setManagers(managers.filter(m => m.id !== id));
    closeModal();
  };

  const filteredManagers = managers.filter(m => {
    if (statusFilter !== 'All' && m.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl sm:text-3xl font-bold text-green-700">Relationship Manager</h1>
           
          </div>
        </div>
      </motion.header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-700 mb-6">Overview</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`${stat.color} border-2 rounded-2xl p-6 shadow-sm`}
              >
                <h3 className="text-sm font-medium text-gray-600 mb-2">{stat.label}</h3>
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                <p className="text-sm font-semibold text-green-600 mt-2">{stat.change}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Relationship Managers Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-green-700">Relationship Managers</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openModal('add')}
              className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold shadow-lg hover:bg-green-700 transition"
            >
              <Plus size={20} />
              Add New
            </motion.button>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            <select
              value={modeFilter}
              onChange={(e) => setModeFilter(e.target.value)}
              className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500 transition"
            >
              <option value="All">All Modes</option>
              <option value="Remote">Remote</option>
              <option value="Onsite">Onsite</option>
            </select>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">RM Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Role</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Assigned Students</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Assigned Teachers</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Assigned Institutions</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {filteredManagers.map((manager, idx) => (
                      <motion.tr
                        key={manager.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: idx * 0.05 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                      >
                        <td className="px-6 py-4 text-gray-800 font-medium">{manager.name}</td>
                        <td className="px-6 py-4 text-gray-600">{manager.role}</td>
                        <td className="px-6 py-4 text-gray-600">{manager.students}</td>
                        <td className="px-6 py-4 text-gray-600">{manager.teachers}</td>
                        <td className="px-6 py-4 text-gray-600">{manager.institutions}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            manager.status === 'Active' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {manager.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => openModal('view', manager)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            >
                              <Eye size={18} />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => openModal('edit', manager)}
                              className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                            >
                              <Edit2 size={18} />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => openModal('delete', manager)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                            >
                              <Trash2 size={18} />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
            <div className="flex justify-center items-center gap-4 py-4 border-t border-gray-200">
              <button className="p-2 rounded-lg hover:bg-gray-100 transition">
                <ChevronLeft size={20} />
              </button>
              <span className="text-sm text-gray-600">Page 1 of 1</span>
              <button className="p-2 rounded-lg hover:bg-gray-100 transition">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.section>

        {/* Recent Interactions */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-green-700 mb-6">Recent Interactions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <select className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500">
              <option>All Interactions</option>
            </select>
            <select className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500">
              <option>Date Range</option>
            </select>
            <select className="px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500">
              <option>Interaction Type</option>
            </select>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Time</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Type</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Participants</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Summary</th>
                  </tr>
                </thead>
                <tbody>
                  {interactions.map((interaction, idx) => (
                    <motion.tr
                      key={interaction.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      className="border-b border-gray-100 hover:bg-gray-50 transition"
                    >
                      <td className="px-6 py-4 text-gray-600">{interaction.date}</td>
                      <td className="px-6 py-4 text-gray-600">{interaction.time}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          interaction.type === 'Call' ? 'bg-blue-100 text-blue-700' :
                          interaction.type === 'Email' ? 'bg-purple-100 text-purple-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {interaction.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-800 font-medium">{interaction.participant}</td>
                      <td className="px-6 py-4 text-gray-600">{interaction.summary}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.section>

        {/* Upcoming Events */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-green-700 mb-6">Upcoming Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {upcomingEvents.map((event, idx) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + idx * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green-50 rounded-xl">
                    <Calendar className="text-green-600" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800 mb-2">{event.title}</h3>
                    <p className="text-sm text-gray-600">{event.time}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[99999]"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* View Modal */}
              {activeModal === 'view' && selectedManager && (
                <div className="p-6 sm:p-8">
                  <div className="flex justify-between items-start mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Manager Profile</h2>
                    <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <X size={24} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-semibold text-gray-600">Name</label>
                        <p className="text-lg text-gray-800">{selectedManager.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-600">Role</label>
                        <p className="text-lg text-gray-800">{selectedManager.role}</p>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-600">Assigned Students</label>
                        <p className="text-lg text-gray-800">{selectedManager.students}</p>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-600">Assigned Teachers</label>
                        <p className="text-lg text-gray-800">{selectedManager.teachers}</p>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-600">Assigned Institutions</label>
                        <p className="text-lg text-gray-800">{selectedManager.institutions}</p>
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-gray-600">Status</label>
                        <p className="text-lg text-gray-800">{selectedManager.status}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Add/Edit Modal */}
              {(activeModal === 'add' || activeModal === 'edit') && (
                <div className="p-6 sm:p-8">
                  <div className="flex justify-between items-start mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                      {activeModal === 'add' ? 'Add New Manager' : 'Edit Manager'}
                    </h2>
                    <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <X size={24} />
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name || ''}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500"
                        placeholder="Enter name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Role</label>
                      <input
                        type="text"
                        name="role"
                        value={formData.role || ''}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500"
                        placeholder="Enter role"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Students</label>
                        <input
                          type="number"
                          name="students"
                          value={formData.students || ''}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Teachers</label>
                        <input
                          type="number"
                          name="teachers"
                          value={formData.teachers || ''}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Institutions</label>
                        <input
                          type="number"
                          name="institutions"
                          value={formData.institutions || ''}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Status</label>
                      <select
                        name="status"
                        value={formData.status || 'Active'}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-green-500"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                    <div className="flex gap-3 pt-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={activeModal === 'add' ? handleAdd : handleEdit}
                        className="flex-1 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition"
                      >
                        {activeModal === 'add' ? 'Add Manager' : 'Save Changes'}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={closeModal}
                        className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition"
                      >
                        Cancel
                      </motion.button>
                    </div>
                  </div>
                </div>
              )}

              {/* Delete Modal */}
              {activeModal === 'delete' && selectedManager && (
                <div className="p-6 sm:p-8">
                  <div className="flex justify-between items-start mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Confirm Delete</h2>
                    <button onClick={closeModal} className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <X size={24} />
                    </button>
                  </div>
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to delete <strong>{selectedManager.name}</strong>? This action cannot be undone.
                  </p>
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleDelete(selectedManager.id)}
                      className="flex-1 px-6 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition"
                    >
                      Delete
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={closeModal}
                      className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition"
                    >
                      Cancel
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RelationshipManager;