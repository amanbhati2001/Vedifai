import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, FileText, Calendar, Clock, User, BookOpen } from 'lucide-react';

export default function AssignmentSubmit() {
  const [activeTab, setActiveTab] = useState('submission');
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [notes, setNotes] = useState('');

  const assignments = [
    {
      id: 1,
      title: 'Algebra Assignment 3',
      dueDate: 'Oct 26, 2024, 11:59 PM',
      daysLeft: 2,
      subject: 'Math 101',
      teacher: 'Mr. Harrison',
      status: 'pending'
    },
    {
      id: 2,
      title: 'The Renaissance Essay',
      dueDate: 'Oct 27, 2024, 5:00 PM',
      daysLeft: 3,
      subject: 'History 202',
      teacher: 'Ms. Carter',
      status: 'pending'
    },
    {
      id: 3,
      title: 'Biology Assignment 3',
      dueDate: 'Oct 26, 2024, 11:59 PM',
      daysLeft: 2,
      subject: 'Math 101',
      teacher: 'Mr. Harrison',
      status: 'pending'
    }
  ];

  const [assignmentStatuses, setAssignmentStatuses] = useState(
    assignments.reduce((acc, assignment) => {
      acc[assignment.id] = 'pending';
      return acc;
    }, {})
  );

  const handleFileUpload = (e, assignmentId) => {
    const file = e.target.files[0];
    if (file) {
      setIsUploading(true);
      setUploadProgress(0);
      setUploadedFile(file);

      const interval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsUploading(false);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleSubmit = (assignmentId) => {
    setAssignmentStatuses(prev => ({
      ...prev,
      [assignmentId]: 'submitted'
    }));
    setSelectedAssignment(null);
    setUploadProgress(0);
    setUploadedFile(null);
    setIsUploading(false);
    setNotes('');
  };

  const openModal = (assignment) => {
    setSelectedAssignment(assignment);
    setUploadProgress(0);
    setUploadedFile(null);
    setIsUploading(false);
    setNotes('');
  };

  const closeModal = () => {
    setSelectedAssignment(null);
    setUploadProgress(0);
    setUploadedFile(null);
    setIsUploading(false);
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 sm:mb-8"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-500 rounded-full flex items-center justify-center">
              <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Assignment</h1>
          </div>
        </motion.div>

        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('submission')}
                className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-medium transition-all relative ${
                  activeTab === 'submission'
                    ? 'text-gray-900'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Submission
                {activeTab === 'submission' && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500"
                  />
                )}
              </button>
              <button
                onClick={() => setActiveTab('status')}
                className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base font-medium transition-all relative ${
                  activeTab === 'status'
                    ? 'text-gray-900'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Status
                {activeTab === 'status' && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500"
                  />
                )}
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <AnimatePresence mode="wait">
              {activeTab === 'submission' ? (
                <motion.div
                  key="submission"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-4 sm:space-y-6"
                >
                  {assignments.map((assignment, index) => (
                    <motion.div
                      key={assignment.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                            {assignment.title}
                          </h3>
                          
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-green-500" />
                              <span>{assignment.dueDate}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4 text-green-500" />
                              <span>{assignment.daysLeft} days left</span>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm">
                            <div className="flex items-center gap-2 text-gray-700">
                              <BookOpen className="w-4 h-4 text-green-500" />
                              <span className="font-medium">{assignment.subject}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-700">
                              <User className="w-4 h-4 text-green-500" />
                              <span>{assignment.teacher}</span>
                            </div>
                          </div>
                        </div>

                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => openModal(assignment)}
                          className="w-full sm:w-auto px-6 py-2.5 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors shadow-sm"
                        >
                          Submit Now
                        </motion.button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="status"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-4 sm:space-y-6"
                >
                  {assignments.map((assignment, index) => (
                    <motion.div
                      key={assignment.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6"
                    >
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
                            {assignment.title}
                          </h3>
                          
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-600 mb-3">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-green-500" />
                              <span>{assignment.dueDate}</span>
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs sm:text-sm">
                            <div className="flex items-center gap-2 text-gray-700">
                              <BookOpen className="w-4 h-4 text-green-500" />
                              <span className="font-medium">{assignment.subject}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-700">
                              <User className="w-4 h-4 text-green-500" />
                              <span>{assignment.teacher}</span>
                            </div>
                          </div>
                        </div>

                        <div className="w-full sm:w-auto">
                          <span
                            className={`inline-block px-6 py-2.5 rounded-lg font-medium text-sm sm:text-base ${
                              assignmentStatuses[assignment.id] === 'submitted'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-yellow-100 text-yellow-700'
                            }`}
                          >
                            {assignmentStatuses[assignment.id] === 'submitted'
                              ? 'Submitted'
                              : 'Not Submitted'}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence>
          {selectedAssignment && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="sticky top-0 bg-white border-b border-gray-200 px-4 sm:px-6 py-4 flex items-center justify-between z-10 rounded-t-xl">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 pr-4">
                    {selectedAssignment.title}
                  </h2>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={closeModal}
                    className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-gray-100 hover:bg-red-100 rounded-full transition-all duration-200 group"
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 group-hover:text-red-600 transition-colors" />
                  </motion.button>
                </div>

                <div className="p-4 sm:p-6">
                  <div className="mb-6">
                    <p className="text-sm sm:text-base text-gray-600 mb-4">
                      Please submit your assignment before the deadline. Allowed formats: PDF, DOCX, ZIP.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Calendar className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="text-xs text-gray-500">Due Date</p>
                          <p className="text-sm font-medium text-gray-900">{selectedAssignment.dueDate}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <BookOpen className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="text-xs text-gray-500">Subject</p>
                          <p className="text-sm font-medium text-gray-900">{selectedAssignment.subject}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <User className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="text-xs text-gray-500">Teacher</p>
                          <p className="text-sm font-medium text-gray-900">{selectedAssignment.teacher}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Clock className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="text-xs text-gray-500">Time Left</p>
                          <p className="text-sm font-medium text-gray-900">{selectedAssignment.daysLeft} days</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">Assignment Upload</h3>
                    
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 sm:p-8 text-center hover:border-green-500 transition-colors">
                      <input
                        type="file"
                        id={`file-upload-${selectedAssignment.id}`}
                        className="hidden"
                        accept=".pdf,.docx,.zip"
                        onChange={(e) => handleFileUpload(e, selectedAssignment.id)}
                      />
                      <label
                        htmlFor={`file-upload-${selectedAssignment.id}`}
                        className="cursor-pointer"
                      >
                        <Upload className="w-10 h-10 sm:w-12 sm:h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-sm sm:text-base text-gray-700 font-medium mb-2">
                          Drag and drop your file here or click to upload
                        </p>
                        <p className="text-xs sm:text-sm text-gray-500 mb-4">
                          Allowed formats: PDF, DOCX, ZIP.
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          type="button"
                          className="px-6 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-sm sm:text-base"
                        >
                          Choose File
                        </motion.button>
                      </label>
                    </div>

                    {uploadedFile && (
                      <div className="mt-4 p-3 bg-green-50 rounded-lg flex items-center gap-3">
                        <FileText className="w-5 h-5 text-green-600" />
                        <span className="text-sm text-green-700 flex-1 truncate">{uploadedFile.name}</span>
                      </div>
                    )}
                  </div>

                  {(isUploading || uploadProgress > 0) && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">
                          {isUploading ? 'Uploading...' : 'Upload Complete'}
                        </span>
                        <span className="text-sm font-medium text-gray-700">{uploadProgress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${uploadProgress}%` }}
                          className="h-full bg-green-500"
                        />
                      </div>
                    </div>
                  )}

                  <div className="mb-6">
                    <label className="block text-base sm:text-lg font-semibold text-gray-900 mb-2">
                      Notes
                    </label>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none text-sm sm:text-base"
                      rows="4"
                      placeholder="Add any additional notes or comments..."
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={closeModal}
                      className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSubmit(selectedAssignment.id)}
                      disabled={uploadProgress < 100}
                      className="flex-1 px-6 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Submit Assignment
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
