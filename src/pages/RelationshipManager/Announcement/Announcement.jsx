import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  X, 
  Edit,
  Trash2,
  Eye,
  Calendar,
  Users,
  Clock,
  ChevronLeft,
  ChevronRight,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link as LinkIcon,
  Image as ImageIcon,
  Plus,
  Check
} from 'lucide-react';

// Mock Data
const mockAnnouncements = [
  {
    id: '1024',
    title: 'Exam Schedule Update - Fall Semester',
    targetAudience: 'All Students, Faculty',
    createdBy: { name: 'John Doe', avatar: '👨‍💼' },
    date: 'Oct 24, 2023',
    status: 'Active',
    messageBody: 'The final exam schedule for Fall 2023 has been updated. Please check your student portal for the latest information.',
    specificClasses: ['Grade 12 - Science', 'Grade 11 - Math'],
    publicVisibility: true,
    pinToTop: false,
    requireAcknowledgment: true,
    startDateTime: '2023-10-24T09:00',
    endDateTime: '2023-12-15T17:00'
  },
  {
    id: '1023',
    title: 'Holiday Closure Notice',
    targetAudience: 'All Users',
    createdBy: { name: 'Sarah Smith', avatar: '👩‍💼' },
    date: 'Nov 20, 2023',
    status: 'Scheduled',
    messageBody: 'The campus will be closed from December 20th to January 5th for winter holidays.',
    specificClasses: [],
    publicVisibility: true,
    pinToTop: true,
    requireAcknowledgment: false,
    startDateTime: '2023-11-20T08:00',
    endDateTime: '2023-12-20T23:59'
  },
  {
    id: '1022',
    title: 'New Course Materials Available',
    targetAudience: 'Faculty Only',
    createdBy: { name: 'Mike Ross', avatar: '👨‍🏫' },
    date: 'Sep 15, 2023',
    status: 'Expired',
    messageBody: 'Updated course materials for Spring 2024 are now available in the faculty portal.',
    specificClasses: ['Grade 10 - Physics'],
    publicVisibility: false,
    pinToTop: false,
    requireAcknowledgment: true,
    startDateTime: '2023-09-15T10:00',
    endDateTime: '2023-10-15T23:59'
  },
  {
    id: '1021',
    title: 'System Maintenance Warning',
    targetAudience: 'All Users',
    createdBy: { name: 'Anna Lee', avatar: '👩‍💻' },
    date: 'Oct 10, 2023',
    status: 'Disabled',
    messageBody: 'System will undergo maintenance on October 12th from 2 AM to 6 AM.',
    specificClasses: [],
    publicVisibility: true,
    pinToTop: false,
    requireAcknowledgment: false,
    startDateTime: '2023-10-10T14:00',
    endDateTime: '2023-10-12T06:00'
  },
  {
    id: '1020',
    title: 'Welcome Freshmen 2024',
    targetAudience: 'Students (Year 1)',
    createdBy: { name: 'David Kim', avatar: '👨‍🎓' },
    date: 'Sep 01, 2023',
    status: 'Active',
    messageBody: 'Welcome to our institution! Orientation starts on September 5th.',
    specificClasses: ['Grade 9 - All'],
    publicVisibility: true,
    pinToTop: true,
    requireAcknowledgment: true,
    startDateTime: '2023-09-01T09:00',
    endDateTime: '2024-06-30T23:59'
  }
];

// Create/Edit Announcement Modal
const AnnouncementModal = ({ isOpen, onClose, announcement, onSave, onDelete }) => {
  const isEditMode = !!announcement;
  
  const [formData, setFormData] = useState(announcement || {
    title: '',
    messageBody: '',
    targetAudience: {
      allStudents: false,
      teachersStaff: false,
      parents: false
    },
    specificClasses: [],
    publicVisibility: false,
    pinToTop: false,
    requireAcknowledgment: false,
    startDateTime: '',
    endDateTime: ''
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [newClass, setNewClass] = useState('');

  const handleSubmit = () => {
    console.log('Saving announcement:', formData);
    onSave(formData);
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this announcement?')) {
      onDelete(announcement);
      onClose();
    }
  };

  const addSpecificClass = () => {
    if (newClass.trim()) {
      setFormData({
        ...formData,
        specificClasses: [...formData.specificClasses, newClass.trim()]
      });
      setNewClass('');
    }
  };

  const removeSpecificClass = (className) => {
    setFormData({
      ...formData,
      specificClasses: formData.specificClasses.filter(c => c !== className)
    });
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
            className="fixed inset-0 bg-black bg-opacity-50 z-[9999]"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 lg:inset-auto lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-5xl bg-white rounded-2xl shadow-2xl z-[10000] overflow-hidden"
          >
            <div className="h-full max-h-[90vh] flex flex-col">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white px-6 py-4 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">
                    {isEditMode ? 'Edit Announcement' : 'Create New Announcement'}
                  </h2>
                  <p className="text-sm text-white text-opacity-90">
                    {isEditMode ? 'Update announcement details' : 'Draft and schedule updates for students, teachers, and parents'}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {isEditMode && currentStep === 1 && (
                    <button
                      onClick={handleDelete}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-lg transition-colors flex items-center gap-2 font-semibold"
                    >
                      <Trash2 size={18} />
                      Delete
                    </button>
                  )}
                  <button 
                    onClick={onClose} 
                    className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {currentStep === 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6"
                  >
                    {/* Announcement Details */}
                    <div>
                      <h3 className="text-lg font-semibold text-[#4A6A27] mb-4 flex items-center gap-2">
                        📢 Announcement Details
                      </h3>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Announcement Title *
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. End of Term Exam Schedule"
                            value={formData.title}
                            onChange={(e) => setFormData({...formData, title: e.target.value})}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Message Body *
                          </label>
                          
                          {/* Text Editor Toolbar */}
                          <div className="flex items-center gap-1 p-2 border border-gray-300 border-b-0 rounded-t-lg bg-gray-50">
                            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Bold">
                              <Bold size={18} />
                            </button>
                            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Italic">
                              <Italic size={18} />
                            </button>
                            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Underline">
                              <Underline size={18} />
                            </button>
                            <div className="w-px h-6 bg-gray-300 mx-1" />
                            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Bullet List">
                              <List size={18} />
                            </button>
                            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Numbered List">
                              <ListOrdered size={18} />
                            </button>
                            <div className="w-px h-6 bg-gray-300 mx-1" />
                            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Insert Link">
                              <LinkIcon size={18} />
                            </button>
                            <button className="p-2 hover:bg-gray-200 rounded transition-colors" title="Insert Image">
                              <ImageIcon size={18} />
                            </button>
                          </div>
                          
                          <textarea
                            placeholder="Type your message here..."
                            value={formData.messageBody}
                            onChange={(e) => setFormData({...formData, messageBody: e.target.value})}
                            rows={6}
                            className="w-full px-4 py-3 border border-gray-300 rounded-b-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent resize-none"
                            required
                          />
                        </div>

                        {/* Attachments */}
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Attachments
                          </label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#8CC63F] transition-colors cursor-pointer">
                            <ImageIcon size={32} className="mx-auto text-gray-400 mb-2" />
                            <p className="text-sm text-gray-600">
                              Click to upload or drag and drop files here
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              PDF, DOC, Images (Max 10MB)
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-6"
                  >
                    {/* Left Column */}
                    <div className="space-y-6">
                      {/* Target Audience */}
                      <div>
                        <h3 className="text-lg font-bold text-[#4A6A27] mb-4 flex items-center gap-2">
                          👥 Target Audience
                        </h3>
                        
                        <div className="space-y-3 mb-4">
                          <p className="text-sm text-gray-600 mb-3">Who should receive this announcement?</p>
                          
                          <label className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-[#8CC63F] cursor-pointer transition-all bg-white">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={formData.targetAudience?.allStudents}
                                onChange={(e) => setFormData({
                                  ...formData,
                                  targetAudience: { ...formData.targetAudience, allStudents: e.target.checked }
                                })}
                                className="w-5 h-5 text-[#8CC63F] rounded focus:ring-[#8CC63F] border-2 border-gray-300"
                              />
                              <span className="font-medium text-gray-800">All Students</span>
                            </div>
                            <span className="text-sm text-gray-500 font-semibold bg-gray-100 px-3 py-1 rounded-full">1,240</span>
                          </label>

                          <label className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-[#8CC63F] cursor-pointer transition-all bg-white">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={formData.targetAudience?.teachersStaff}
                                onChange={(e) => setFormData({
                                  ...formData,
                                  targetAudience: { ...formData.targetAudience, teachersStaff: e.target.checked }
                                })}
                                className="w-5 h-5 text-[#8CC63F] rounded focus:ring-[#8CC63F] border-2 border-gray-300"
                              />
                              <span className="font-medium text-gray-800">Teachers & Staff</span>
                            </div>
                            <span className="text-sm text-gray-500 font-semibold bg-gray-100 px-3 py-1 rounded-full">150</span>
                          </label>

                          <label className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-[#8CC63F] cursor-pointer transition-all bg-white">
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={formData.targetAudience?.parents}
                                onChange={(e) => setFormData({
                                  ...formData,
                                  targetAudience: { ...formData.targetAudience, parents: e.target.checked }
                                })}
                                className="w-5 h-5 text-[#8CC63F] rounded focus:ring-[#8CC63F] border-2 border-gray-300"
                              />
                              <span className="font-medium text-gray-800">Parents</span>
                            </div>
                            <span className="text-sm text-gray-500 font-semibold bg-gray-100 px-3 py-1 rounded-full">2,100</span>
                          </label>
                        </div>

                        {/* Specific Classes */}
                        <div className="mt-5">
                          <label className="block text-sm font-bold text-gray-700 mb-3">
                            Specific Classes
                          </label>
                          
                          <div className="flex gap-2 mb-3">
                            <input
                              type="text"
                              placeholder="Grade 12 - Science"
                              value={newClass}
                              onChange={(e) => setNewClass(e.target.value)}
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  addSpecificClass();
                                }
                              }}
                              className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent text-sm"
                            />
                            <button
                              type="button"
                              onClick={addSpecificClass}
                              className="px-4 py-2.5 text-sm bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium whitespace-nowrap"
                            >
                              + Add Class
                            </button>
                          </div>

                          {formData.specificClasses && formData.specificClasses.length > 0 && (
                            <div className="flex flex-wrap gap-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
                              {formData.specificClasses.map((className, index) => (
                                <span
                                  key={index}
                                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500 text-white rounded-md text-sm font-medium shadow-sm"
                                >
                                  {className}
                                  <button
                                    type="button"
                                    onClick={() => removeSpecificClass(className)}
                                    className="hover:bg-blue-600 rounded-full p-0.5 transition-colors"
                                  >
                                    <X size={14} />
                                  </button>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Schedule */}
                      <div>
                        <h3 className="text-lg font-bold text-[#4A6A27] mb-4 flex items-center gap-2">
                          📅 Schedule
                        </h3>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                              Start Date & Time
                            </label>
                            <input
                              type="datetime-local"
                              value={formData.startDateTime}
                              onChange={(e) => setFormData({...formData, startDateTime: e.target.value})}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent text-gray-700 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">
                              End Date & Time
                            </label>
                            <input
                              type="datetime-local"
                              value={formData.endDateTime}
                              onChange={(e) => setFormData({...formData, endDateTime: e.target.value})}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent text-gray-700 text-sm"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                      {/* Delivery Settings */}
                      <div>
                        <h3 className="text-lg font-bold text-[#4A6A27] mb-4 flex items-center gap-2">
                          📬 Delivery Settings
                        </h3>
                        
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-3">
                              Announcement Type
                            </label>
                          </div>
                          
                          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-300 rounded-xl p-5 shadow-sm">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-md">
                                  <Users size={24} className="text-white" />
                                </div>
                                <div>
                                  <p className="font-bold text-gray-800 text-base">Public Visibility</p>
                                  <p className="text-sm text-gray-600 mt-0.5">Visible on public dashboard</p>
                                </div>
                              </div>
                              <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={formData.publicVisibility}
                                  onChange={(e) => setFormData({...formData, publicVisibility: e.target.checked})}
                                  className="sr-only peer"
                                />
                                <div className="w-14 h-7 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-500 shadow-inner"></div>
                              </label>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Additional Options */}
                      <div>
                        <h3 className="text-lg font-bold text-[#4A6A27] mb-4 flex items-center gap-2">
                          ⚙️ Additional Options
                        </h3>
                        
                        <div className="space-y-3">
                          <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#8CC63F] cursor-pointer transition-all bg-white shadow-sm hover:shadow-md">
                            <input
                              type="checkbox"
                              checked={formData.pinToTop}
                              onChange={(e) => setFormData({...formData, pinToTop: e.target.checked})}
                              className="w-5 h-5 text-[#8CC63F] rounded focus:ring-[#8CC63F] border-2 border-gray-300 mt-0.5"
                            />
                            <div>
                              <p className="font-bold text-gray-800">Pin to top</p>
                              <p className="text-sm text-gray-600 mt-1">Keep this announcement at the top of the feed for 24 hours</p>
                            </div>
                          </label>

                          <label className="flex items-start gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-[#8CC63F] cursor-pointer transition-all bg-white shadow-sm hover:shadow-md">
                            <input
                              type="checkbox"
                              checked={formData.requireAcknowledgment}
                              onChange={(e) => setFormData({...formData, requireAcknowledgment: e.target.checked})}
                              className="w-5 h-5 text-[#8CC63F] rounded focus:ring-[#8CC63F] border-2 border-gray-300 mt-0.5"
                            />
                            <div>
                              <p className="font-bold text-gray-800">Request Acknowledgment</p>
                              <p className="text-sm text-gray-600 mt-1">Require recipients to click "I have read this" button</p>
                            </div>
                          </label>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {currentStep === 2 && (
                      <button
                        onClick={() => setCurrentStep(1)}
                        className="px-4 py-2 text-gray-700 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2"
                      >
                        <ChevronLeft size={18} />
                        Previous
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={onClose}
                      className="px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
                    >
                      Cancel
                    </button>
                    
                    {currentStep === 1 && (
                      <button
                        onClick={() => setCurrentStep(2)}
                        className="px-6 py-2 bg-[#8CC63F] text-white rounded-lg hover:bg-[#4A6A27] transition-colors font-semibold flex items-center gap-2"
                      >
                        Next
                        <ChevronRight size={18} />
                      </button>
                    )}
                    
                    {currentStep === 2 && (
                      <>
                        {!isEditMode && (
                          <button
                            className="px-6 py-2 border-2 border-[#8CC63F] text-[#8CC63F] rounded-lg hover:bg-[#8CC63F] hover:text-white transition-colors font-semibold"
                          >
                            Save Draft
                          </button>
                        )}
                        <button
                          onClick={handleSubmit}
                          className="px-6 py-2 bg-[#8CC63F] text-white rounded-lg hover:bg-[#4A6A27] transition-colors font-semibold flex items-center gap-2"
                        >
                          {isEditMode ? (
                            <>
                              <Check size={18} />
                              Update Now
                            </>
                          ) : (
                            <>
                              Publish Now
                              <ChevronRight size={18} />
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// View Details Modal
const ViewAnnouncementModal = ({ isOpen, onClose, announcement, onEdit, onDelete }) => {
  if (!announcement) return null;

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-700';
      case 'Scheduled':
        return 'bg-blue-100 text-blue-700';
      case 'Expired':
        return 'bg-gray-100 text-gray-700';
      case 'Disabled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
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
            className="fixed inset-0 bg-black bg-opacity-50 z-[9999]"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 lg:inset-auto lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-full lg:max-w-3xl bg-white rounded-2xl shadow-2xl z-[10000] overflow-hidden"
          >
            <div className="h-full max-h-[90vh] flex flex-col">
              {/* Header */}
              <div className="bg-gradient-to-r from-[#8CC63F] to-[#4A6A27] text-white px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Eye size={24} />
                  <div>
                    <h2 className="text-xl font-bold">Announcement Details</h2>
                    <p className="text-sm text-white text-opacity-90">ID: #{announcement.id}</p>
                  </div>
                </div>
                <button 
                  onClick={onClose} 
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {/* Status Badge */}
                <div className="flex items-center justify-between">
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(announcement.status)}`}>
                    {announcement.status}
                  </span>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Title
                  </label>
                  <h3 className="text-2xl font-bold text-gray-800">{announcement.title}</h3>
                </div>

                {/* Message Body */}
                <div>
                  <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Message
                  </label>
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                    <p className="text-gray-700 leading-relaxed">{announcement.messageBody}</p>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Target Audience
                    </label>
                    <div className="flex items-center gap-2">
                      <Users size={18} className="text-[#8CC63F]" />
                      <p className="text-gray-800 font-medium">{announcement.targetAudience}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Created By
                    </label>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{announcement.createdBy.avatar}</span>
                      <p className="text-gray-800 font-medium">{announcement.createdBy.name}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Date Created
                    </label>
                    <div className="flex items-center gap-2">
                      <Calendar size={18} className="text-[#8CC63F]" />
                      <p className="text-gray-800 font-medium">{announcement.date}</p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Schedule
                    </label>
                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-[#8CC63F]" />
                      <p className="text-gray-800 font-medium text-sm">
                        {new Date(announcement.startDateTime).toLocaleString()} - {new Date(announcement.endDateTime).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Specific Classes */}
                {announcement.specificClasses && announcement.specificClasses.length > 0 && (
                  <div>
                    <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Specific Classes
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {announcement.specificClasses.map((className, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                        >
                          {className}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Settings */}
                <div>
                  <label className="block text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Settings
                  </label>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-sm">
                      <Check size={16} className={announcement.publicVisibility ? "text-green-600" : "text-gray-400"} />
                      <span className={announcement.publicVisibility ? "text-gray-800 font-medium" : "text-gray-400"}>
                        Public Visibility
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Check size={16} className={announcement.pinToTop ? "text-green-600" : "text-gray-400"} />
                      <span className={announcement.pinToTop ? "text-gray-800 font-medium" : "text-gray-400"}>
                        Pinned to Top
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <Check size={16} className={announcement.requireAcknowledgment ? "text-green-600" : "text-gray-400"} />
                      <span className={announcement.requireAcknowledgment ? "text-gray-800 font-medium" : "text-gray-400"}>
                        Requires Acknowledgment
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer Actions */}
              <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onClose();
                    onEdit(announcement);
                  }}
                  className="flex-1 px-6 py-3 bg-[#8CC63F] text-white rounded-lg hover:bg-[#4A6A27] transition-colors flex items-center justify-center gap-2 font-semibold"
                >
                  <Edit size={18} />
                  Edit Announcement
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onClose();
                    onDelete(announcement);
                  }}
                  className="flex-1 px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2 font-semibold"
                >
                  <Trash2 size={18} />
                  Delete Announcement
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// Main Component
const AnnouncementsManagement = () => {
  const [announcements, setAnnouncements] = useState(mockAnnouncements);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [currentPage, setCurrentPage] = useState(1);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [viewModalOpen, setViewModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const itemsPerPage = 10;

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesSearch = 
      announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      statusFilter === 'All Statuses' || announcement.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredAnnouncements.length / itemsPerPage);
  const displayedAnnouncements = filteredAnnouncements.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleView = (announcement) => {
    setSelectedAnnouncement(announcement);
    setViewModalOpen(true);
  };

  const handleEdit = (announcement) => {
    setSelectedAnnouncement(announcement);
    setEditModalOpen(true);
  };

  const handleDelete = (announcement) => {
    if (window.confirm(`Are you sure you want to delete "${announcement.title}"?`)) {
      setAnnouncements(announcements.filter(a => a.id !== announcement.id));
      alert('Announcement deleted successfully!');
    }
  };

  const handleSave = (formData) => {
    console.log('Saving announcement:', formData);
    if (selectedAnnouncement) {
      // Update existing
      setAnnouncements(announcements.map(a => 
        a.id === selectedAnnouncement.id ? { ...a, ...formData } : a
      ));
      alert('Announcement updated successfully!');
    } else {
      // Create new
      const newAnnouncement = {
        id: String(Date.now()),
        ...formData,
        createdBy: { name: 'Current User', avatar: '👤' },
        date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' }),
        status: 'Active'
      };
      setAnnouncements([newAnnouncement, ...announcements]);
      alert('Announcement created successfully!');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-700';
      case 'Scheduled':
        return 'bg-blue-100 text-blue-700';
      case 'Expired':
        return 'bg-gray-100 text-gray-700';
      case 'Disabled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">Announcements</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and track all institutional communications</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setSelectedAnnouncement(null);
            setCreateModalOpen(true);
          }}
          className="w-full sm:w-auto px-6 py-3 bg-[#8CC63F] text-white rounded-lg hover:bg-[#4A6A27] transition-colors flex items-center justify-center gap-2 shadow-lg font-semibold"
        >
          <Plus size={20} />
          Create Announcement
        </motion.button>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-xl p-4 shadow-md border border-gray-100"
      >
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by title"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8CC63F] focus:border-transparent bg-white"
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Scheduled</option>
            <option>Expired</option>
            <option>Disabled</option>
          </select>
        </div>
        
        <div className="mt-2 text-sm text-gray-600">
          Showing 1-10 of {filteredAnnouncements.length}
        </div>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden"
      >
        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#8CC63F] text-white">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">ID</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Title</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Target Audience</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Created By</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <AnimatePresence>
                {displayedAnnouncements.map((announcement, index) => (
                  <motion.tr
                    key={announcement.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ delay: index * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">
                      #{announcement.id}
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-semibold text-gray-800">{announcement.title}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {announcement.targetAudience}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{announcement.createdBy.avatar}</span>
                        <span className="text-sm text-gray-800">{announcement.createdBy.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {announcement.date}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(announcement.status)}`}>
                        {announcement.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleView(announcement)}
                          className="p-2 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors"
                          title="View"
                        >
                          <Eye size={18} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEdit(announcement)}
                          className="p-2 hover:bg-[#8CC63F] hover:bg-opacity-20 text-[#4A6A27] rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit size={18} />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDelete(announcement)}
                          className="p-2 hover:bg-red-100 text-red-600 rounded-lg transition-colors"
                          title="Delete"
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

        {/* Mobile Cards */}
        <div className="lg:hidden divide-y divide-gray-200">
          <AnimatePresence>
            {displayedAnnouncements.map((announcement, index) => (
              <motion.div
                key={announcement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: index * 0.05 }}
                className="p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">#{announcement.id}</div>
                    <div className="font-semibold text-gray-800">{announcement.title}</div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(announcement.status)}`}>
                    {announcement.status}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm mb-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users size={16} />
                    <span>{announcement.targetAudience}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600">
                    <span className="text-lg">{announcement.createdBy.avatar}</span>
                    <span>{announcement.createdBy.name}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar size={16} />
                    <span>{announcement.date}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleView(announcement)}
                    className="flex-1 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors flex items-center justify-center gap-2 font-medium"
                  >
                    <Eye size={16} />
                    View
                  </button>
                  <button
                    onClick={() => handleEdit(announcement)}
                    className="flex-1 px-4 py-2 bg-[#8CC63F] bg-opacity-20 text-[#4A6A27] rounded-lg hover:bg-opacity-30 transition-colors flex items-center justify-center gap-2 font-medium"
                  >
                    <Edit size={16} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(announcement)}
                    className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between bg-gray-50">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 text-gray-700 hover:bg-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
          >
            <ChevronLeft size={18} />
            <span className="hidden sm:inline">Previous</span>
          </button>
          
          <div className="flex items-center gap-2">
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
          </div>

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 text-gray-700 hover:bg-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>

      {/* Modals */}
      <AnnouncementModal
        isOpen={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSave={handleSave}
      />

      <ViewAnnouncementModal
        isOpen={viewModalOpen}
        onClose={() => setViewModalOpen(false)}
        announcement={selectedAnnouncement}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <AnnouncementModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        announcement={selectedAnnouncement}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default AnnouncementsManagement;