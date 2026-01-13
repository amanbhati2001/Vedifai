import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  Search, 
  Download, 
  X, 
  Plus,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Edit,
  Trash2,
  Eye,
  BarChart3,
  Video,
  MapPin,
  BookOpen,
  User,
  Check,
  AlertCircle
} from 'lucide-react';

// Mock Data
const mockSessions = [
  {
    id: 'SES-2649',
    date: 'Oct 24, 2023',
    time: '10:30 AM - 12:30 PM',
    course: 'Adv. Math',
    teacher: 'Sarah Jenkins',
    teacherAvatar: '👩‍🏫',
    batch: 'Batch-A-22',
    students: 24,
    status: 'Upcoming'
  },
  {
    id: 'SES-2648',
    date: 'Oct 23, 2023',
    time: '02:00 PM - 03:30 PM',
    course: 'Physics 101',
    teacher: 'Mike Ross',
    teacherAvatar: '👨‍🏫',
    batch: 'Batch-B-18',
    students: 18,
    status: 'Completed'
  },
  {
    id: 'SES-2647',
    date: 'Oct 23, 2023',
    time: '11:00 AM - 12:30 PM',
    course: 'Chemistry',
    teacher: 'Emily Blunt',
    teacherAvatar: '👩‍🔬',
    batch: 'Batch-C-05',
    students: 20,
    status: 'Completed'
  },
  {
    id: 'SES-2646',
    date: 'Oct 22, 2023',
    time: '09:00 AM - 10:30 AM',
    course: 'Biology',
    teacher: 'John Doe',
    teacherAvatar: '👨‍🔬',
    batch: 'Batch-A-22',
    students: 22,
    status: 'Cancelled'
  },
  {
    id: 'SES-2645',
    date: 'Oct 21, 2023',
    time: '04:00 PM - 05:30 PM',
    course: 'English Lit',
    teacher: 'Jane Smith',
    teacherAvatar: '👩‍💼',
    batch: 'Batch-D-01',
    students: 15,
    status: 'Completed'
  }
];

// Stats Card Component
const StatsCard = ({ icon, label, value, color, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm mb-1">{label}</p>
          <h3 className="text-2xl lg:text-3xl font-bold text-gray-800">{value}</h3>
        </div>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${color}`}>
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

// Delete Confirmation Modal
const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm, session }) => {
  if (!session) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-[999]"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 lg:inset-auto lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-md bg-white rounded-2xl shadow-2xl z-[1000] overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
                  <AlertCircle size={32} className="text-red-600" />
                </div>
              </div>
              
              <h3 className="text-xl font-bold text-gray-800 text-center mb-2">Delete Session</h3>
              <p className="text-gray-600 text-center mb-6">
                Are you sure you want to delete session <span className="font-bold">{session.id}</span>? This action cannot be undone.
              </p>
              
              <div className="space-y-4 mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Course:</span>
                  <span className="font-semibold">{session.course}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Date:</span>
                  <span className="font-semibold">{session.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Teacher:</span>
                  <span className="font-semibold">{session.teacher}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    onConfirm(session);
                    onClose();
                  }}
                  className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 font-semibold"
                >
                  <Trash2 size={18} />
                  Delete Session
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Session Details Modal with Edit/Delete inside
const SessionDetailsModal = ({ isOpen, onClose, session, onEdit, onDelete, onSaveEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    if (session) {
      setEditData(session);
    }
  }, [session]);

  if (!session) return null;

  const handleSave = () => {
    onSaveEdit(editData);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditData(session);
    setIsEditing(false);
  };

  const renderContent = () => {
    if (isEditing) {
      return (
        <div className="space-y-6">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
            <div className="flex items-center gap-2 text-blue-700">
              <Edit size={18} />
              <span className="font-semibold">Editing Session: {session.id}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Course</label>
                <input
                  type="text"
                  value={editData.course}
                  onChange={(e) => setEditData({...editData, course: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Date</label>
                <input
                  type="text"
                  value={editData.date}
                  onChange={(e) => setEditData({...editData, date: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Time</label>
                <input
                  type="text"
                  value={editData.time}
                  onChange={(e) => setEditData({...editData, time: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Teacher</label>
                <input
                  type="text"
                  value={editData.teacher}
                  onChange={(e) => setEditData({...editData, teacher: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Batch</label>
                <input
                  type="text"
                  value={editData.batch}
                  onChange={(e) => setEditData({...editData, batch: e.target.value})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-2 block">Students</label>
                <input
                  type="number"
                  value={editData.students}
                  onChange={(e) => setEditData({...editData, students: parseInt(e.target.value) || 0})}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 mb-2 block">Status</label>
            <select
              value={editData.status}
              onChange={(e) => setEditData({...editData, status: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
            >
              <option value="Upcoming">Upcoming</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleCancelEdit}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 px-6 py-3 bg-[#8CC63F] text-white rounded-lg hover:bg-[#4A6A27] transition-colors flex items-center justify-center gap-2 font-semibold"
            >
              <Check size={18} />
              Save Changes
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {/* Status Badge */}
        <div className="flex items-center justify-between">
          <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
            session.status === 'Upcoming' ? 'bg-blue-100 text-blue-700' :
            session.status === 'Completed' ? 'bg-green-100 text-green-700' :
            'bg-red-100 text-red-700'
          }`}>
            {session.status}
          </span>
        </div>

        {/* Session Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Course</label>
              <p className="text-lg font-bold text-gray-800 mt-1">{session.course}</p>
            </div>
            
            <div>
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Date</label>
              <div className="flex items-center gap-2 mt-1">
                <Calendar size={18} className="text-[#8CC63F]" />
                <p className="text-gray-800 font-medium">{session.date}</p>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Time</label>
              <div className="flex items-center gap-2 mt-1">
                <Clock size={18} className="text-[#8CC63F]" />
                <p className="text-gray-800 font-medium">{session.time}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Teacher</label>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-3xl">{session.teacherAvatar}</span>
                <p className="text-gray-800 font-medium">{session.teacher}</p>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Batch</label>
              <div className="flex items-center gap-2 mt-1">
                <BarChart3 size={18} className="text-[#8CC63F]" />
                <p className="text-gray-800 font-medium">{session.batch}</p>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Students</label>
              <div className="flex items-center gap-2 mt-1">
                <Users size={18} className="text-[#8CC63F]" />
                <p className="text-gray-800 font-medium">{session.students} Students</p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
          <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Description</label>
          <p className="text-gray-700 mt-2">
            This session covers fundamental concepts and advanced topics in {session.course}. 
            Students are expected to participate actively and complete assigned tasks.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t border-gray-200">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsEditing(true)}
            className="flex-1 px-6 py-3 bg-[#8CC63F] text-white rounded-lg hover:bg-[#4A6A27] transition-colors flex items-center justify-center gap-2 font-semibold"
          >
            <Edit size={18} />
            Edit Session
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowDeleteConfirm(true)}
            className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 font-semibold"
          >
            <Trash2 size={18} />
            Delete Session
          </motion.button>
        </div>
      </div>
    );
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black bg-opacity-50 z-[999]"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed inset-4 lg:inset-auto lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-2xl bg-white rounded-2xl shadow-2xl z-[1000] overflow-hidden"
            >
              <div className="h-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Eye size={24} />
                    <div>
                      <h2 className="text-xl font-bold">
                        {isEditing ? 'Edit Session' : 'Session Details'}
                      </h2>
                      <p className="text-sm text-white text-opacity-90">{session.id}</p>
                    </div>
                  </div>
                  <button onClick={onClose} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors">
                    <X size={24} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-6">
                  {renderContent()}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <DeleteConfirmationModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={onDelete}
        session={session}
      />
    </>
  );
};

// Create Session Modal
const CreateSessionModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    type: 'Regular Lecture',
    mode: 'Online',
    course: '',
    batch: '',
    teacher: 'Dr. Sarah Connor',
    date: '',
    startTime: '10:00',
    endTime: '11:30',
    meetingLink: 'https://zoom.us/j/...',
    meetingId: '000-000-0000',
    passcode: '******',
    description: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Creating session:', formData);
    alert('Session created successfully!');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-[999]"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 lg:inset-auto lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-3xl bg-white rounded-2xl shadow-2xl z-[1000] overflow-hidden"
          >
            <div className="h-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white px-6 py-4 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Create New Session</h2>
                  <p className="text-sm text-white text-opacity-90">
                    Schedule a new class or meeting for your batch
                  </p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Session Details */}
                <div>
                  <h3 className="text-lg font-semibold text-[#4A6A27] mb-4 flex items-center gap-2">
                    📋 Session Details
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Session Title *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Introduction to Calculus"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Session Type
                        </label>
                        <select
                          value={formData.type}
                          onChange={(e) => setFormData({...formData, type: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                        >
                          <option>Regular Lecture</option>
                          <option>Lab Session</option>
                          <option>Tutorial</option>
                          <option>Workshop</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Mode
                        </label>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => setFormData({...formData, mode: 'Online'})}
                            className={`flex-1 py-2 rounded-lg transition-all font-medium ${
                              formData.mode === 'Online' 
                                ? 'bg-[#8CC63F] text-white' 
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            Online
                          </button>
                          <button
                            type="button"
                            onClick={() => setFormData({...formData, mode: 'Offline'})}
                            className={`flex-1 py-2 rounded-lg transition-all font-medium ${
                              formData.mode === 'Offline' 
                                ? 'bg-[#8CC63F] text-white' 
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                          >
                            Offline
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Context */}
                <div>
                  <h3 className="text-lg font-semibold text-[#4A6A27] mb-4 flex items-center gap-2">
                    🎓 Context
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Course
                      </label>
                      <select
                        value={formData.course}
                        onChange={(e) => setFormData({...formData, course: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                        required
                      >
                        <option value="">Select a course</option>
                        <option>Adv. Math</option>
                        <option>Physics 101</option>
                        <option>Chemistry</option>
                        <option>Biology</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Batch / Cohort
                      </label>
                      <select
                        value={formData.batch}
                        onChange={(e) => setFormData({...formData, batch: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                        required
                      >
                        <option value="">Select a batch</option>
                        <option>Batch-A-22</option>
                        <option>Batch-B-18</option>
                        <option>Batch-C-05</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Facilitator */}
                <div>
                  <h3 className="text-lg font-semibold text-[#4A6A27] mb-4 flex items-center gap-2">
                    👥 Facilitator
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Assign Teacher
                    </label>
                    <select
                      value={formData.teacher}
                      onChange={(e) => setFormData({...formData, teacher: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                    >
                      <option>Dr. Sarah Connor</option>
                      <option>Sarah Jenkins</option>
                      <option>Mike Ross</option>
                      <option>Emily Blunt</option>
                    </select>
                  </div>
                </div>
                  {/* Scheduling */}
                <div>
                  <h3 className="text-lg font-semibold text-[#4A6A27] mb-4 flex items-center gap-2">
                    📅 Scheduling
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Time
                      </label>
                      <input
                        type="time"
                        value={formData.startTime}
                        onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Time
                      </label>
                      <input
                        type="time"
                        value={formData.endTime}
                        onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                  <p className="text-sm text-[#8CC63F] font-medium mt-2">Duration: 1h 30m</p>
                </div>

                {/* Online Details */}
                {formData.mode === 'Online' && (
                  <div>
                    <h3 className="text-lg font-semibold text-[#4A6A27] mb-4 flex items-center gap-2">
                      💻 Online Details
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Meeting Link
                        </label>
                        <input
                          type="url"
                          value={formData.meetingLink}
                          onChange={(e) => setFormData({...formData, meetingLink: e.target.value})}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Meeting ID
                          </label>
                          <input
                            type="text"
                            value={formData.meetingId}
                            onChange={(e) => setFormData({...formData, meetingId: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Passcode
                          </label>
                          <input
                            type="password"
                            value={formData.passcode}
                            onChange={(e) => setFormData({...formData, passcode: e.target.value})}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Agenda & Notes */}
                <div>
                  <h3 className="text-lg font-semibold text-[#4A6A27] mb-4 flex items-center gap-2">
                    📝 Agenda & Notes
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      placeholder="Enter session agenda, topics to cover, or instructions for students..."
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent resize-none"
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-[#8CC63F] text-white rounded-lg hover:bg-[#4A6A27] transition-colors flex items-center justify-center gap-2 font-semibold"
                  >
                    ✓ Create Session
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Main App Component
const Session = () => {
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [sessions, setSessions] = useState(mockSessions);
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState({ start: '', end: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const handleViewDetails = (session) => {
    setSelectedSession(session);
    setDetailsModalOpen(true);
  };

  const handleDelete = (session) => {
    setSessions(sessions.filter(s => s.id !== session.id));
    setDetailsModalOpen(false);
    alert(`Session ${session.id} deleted successfully!`);
  };

  const handleEdit = (updatedSession) => {
    setSessions(sessions.map(s => 
      s.id === updatedSession.id ? updatedSession : s
    ));
    alert(`Session ${updatedSession.id} updated successfully!`);
  };

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = 
      session.course.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.teacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
      session.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesDateRange = 
      (!dateRange.start || new Date(session.date) >= new Date(dateRange.start)) &&
      (!dateRange.end || new Date(session.date) <= new Date(dateRange.end));
    
    return matchesSearch && matchesDateRange;
  });

  const totalPages = Math.ceil(filteredSessions.length / itemsPerPage);
  const displayedSessions = filteredSessions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleExport = () => {
    console.log('Exporting data...');
    alert('Export functionality triggered! Data will be exported as CSV.');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Upcoming':
        return 'bg-blue-100 text-blue-700';
      case 'Completed':
        return 'bg-green-100 text-green-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const stats = {
    total: 1240,
    upcoming: 45,
    completed: 1150,
    cancelled: 45
  };

  const clearFilters = () => {
    setSearchQuery('');
    setDateRange({ start: '', end: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Session Management</h1>
        <p className="text-gray-600 mt-1">Manage and monitor all educational sessions</p>
      </div>

      {/* Page Content */}
      <div className="space-y-6">
        {/* Action Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCreateModalOpen(true)}
              className="px-6 py-3 bg-[#8CC63F] text-white rounded-lg hover:bg-[#4A6A27] transition-colors flex items-center justify-center gap-2 shadow-lg font-semibold"
            >
              <Plus size={20} />
              Create Session
            </motion.button>
            
            {(searchQuery || dateRange.start || dateRange.end) && (
              <button
                onClick={clearFilters}
                className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
              >
                Clear Filters
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:block text-sm text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg">
              <span className="font-semibold text-[#8CC63F]">63%</span> Engagement Rate
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            icon={<Calendar className="text-[#8CC63F]" size={24} />}
            label="Total Sessions"
            value={stats.total}
            color="bg-green-100"
            delay={0}
          />
          <StatsCard
            icon={<Clock className="text-blue-500" size={24} />}
            label="Upcoming"
            value={stats.upcoming}
            color="bg-blue-100"
            delay={0.1}
          />
          <StatsCard
            icon={<CheckCircle className="text-green-500" size={24} />}
            label="Completed"
            value={stats.completed}
            color="bg-green-100"
            delay={0.2}
          />
          <StatsCard
            icon={<XCircle className="text-red-500" size={24} />}
            label="Cancelled/Missed"
            value={stats.cancelled}
            color="bg-red-100"
            delay={0.3}
          />
        </div>

        {/* Search and Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl p-4 shadow-md border border-gray-100"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search sessions by ID, course, or teacher"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
              />
            </div>

            {/* Date Range Filters */}
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="flex gap-2">
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({...dateRange, start: e.target.value})}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent text-sm"
                  placeholder="Start Date"
                />
                <input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({...dateRange, end: e.target.value})}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent text-sm"
                  placeholder="End Date"
                />
              </div>
              
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-[#8CC63F] text-white rounded-lg hover:bg-[#4A6A27] transition-colors flex items-center justify-center gap-2 font-semibold"
              >
                <Download size={18} />
                <span className="hidden sm:inline">Export</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Sessions Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
        >
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#8CC63F] text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                    Session ID
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                    Date & Time
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                    Teacher
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                    Batch
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                    Students
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <AnimatePresence>
                  {displayedSessions.map((session, index) => (
                    <motion.tr
                      key={session.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-gray-600 font-medium">
                        {session.id}
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-800 font-medium">{session.date}</div>
                        <div className="text-xs text-gray-500">{session.time}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800 font-semibold">
                        {session.course}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{session.teacherAvatar}</span>
                          <span className="text-sm text-gray-800">{session.teacher}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {session.batch}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Users size={16} />
                          {session.students}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(session.status)}`}>
                          {session.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleViewDetails(session)}
                          className="p-2 hover:bg-[#8CC63F] hover:text-white rounded-lg transition-colors"
                        >
                          <MoreVertical size={20} />
                        </motion.button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden divide-y divide-gray-200">
            <AnimatePresence>
              {displayedSessions.map((session, index) => (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">{session.id}</div>
                      <div className="font-semibold text-gray-800">{session.course}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(session.status)}`}>
                        {session.status}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleViewDetails(session)}
                        className="p-2 hover:bg-[#8CC63F] hover:text-white rounded-lg transition-colors"
                      >
                        <MoreVertical size={20} />
                      </motion.button>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar size={16} />
                      <span>{session.date} • {session.time}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-gray-600">
                      <span className="text-lg">{session.teacherAvatar}</span>
                      <span>{session.teacher}</span>
                    </div>
                    
                    <div className="flex items-center justify-between text-gray-600">
                      <div className="flex items-center gap-2">
                        <BarChart3 size={16} />
                        <span>{session.batch}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{session.students}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
            <div className="text-sm text-gray-600">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredSessions.length)} of {filteredSessions.length} results
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-2 border border-gray-300 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={18} />
              </button>
              
              {[...Array(Math.min(totalPages, 5))].map((_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`px-3 py-1 rounded-lg transition-colors font-medium ${
                      currentPage === pageNum
                        ? 'bg-[#8CC63F] text-white'
                        : 'border border-gray-300 hover:bg-white'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-2 border border-gray-300 rounded-lg hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Modals */}
      <CreateSessionModal 
        isOpen={createModalOpen} 
        onClose={() => setCreateModalOpen(false)} 
      />
      
      <SessionDetailsModal
        isOpen={detailsModalOpen}
        onClose={() => setDetailsModalOpen(false)}
        session={selectedSession}
        onDelete={handleDelete}
        onSaveEdit={handleEdit}
      />
    </div>
  );
};

export default Session;