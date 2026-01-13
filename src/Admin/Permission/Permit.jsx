import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Permit = () => {
  const [activeTab, setActiveTab] = useState('teacher');
  const [teacherRequests, setTeacherRequests] = useState([
    {
      id: 1,
      teacher: 'Mrs. Sharma',
      class: 'Mathematics 101',
      currentSchedule: 'Mon/Wed 9:00 AM',
      newSchedule: 'Mon/Wed 10:00 AM',
      reason: 'Classroom conflict with Physics lab',
      status: 'pending'
    },
    {
      id: 2,
      teacher: 'Mr. Patel',
      class: 'Science 202',
      currentSchedule: 'Tue/Thu 11:00 AM',
      newSchedule: 'Tue/Thu 1:00 PM',
      reason: 'Personal appointment',
      status: 'approved'
    },
    {
      id: 3,
      teacher: 'Dr. Gupta',
      class: 'History 301',
      currentSchedule: 'Mon/Wed 2:00 PM',
      newSchedule: 'Mon/Wed 3:00 PM',
      reason: 'Guest speaker availability',
      status: 'pending'
    },
    {
      id: 4,
      teacher: 'Ms. Reddy',
      class: 'Computer Science',
      currentSchedule: 'Fri 10:00 AM',
      newSchedule: 'Fri 2:00 PM',
      reason: 'Faculty meeting conflict',
      status: 'pending'
    }
  ]);

  const [studentRequests, setStudentRequests] = useState([
    {
      id: 1,
      studentName: 'Priya Singh',
      className: 'Mathematics 101',
      currentTeacher: 'Mr. Kumar',
      requestedTeacher: 'Mrs. Sharma',
      reason: 'Difficulty understanding current teaching style.'
    },
    {
      id: 2,
      studentName: 'Rahul Verma',
      className: 'English Literature',
      currentTeacher: 'Ms. Joshi',
      requestedTeacher: 'Mr. Das',
      reason: 'Prefers a different teaching approach.'
    },
    {
      id: 3,
      studentName: 'Ananya Iyer',
      className: 'Physics',
      currentTeacher: 'Dr. Menon',
      requestedTeacher: 'N/A',
      reason: 'Personal reasons.'
    },
    {
      id: 4,
      studentName: 'Arjun Kapoor',
      className: 'Chemistry',
      currentTeacher: 'Mrs. Choudhary',
      requestedTeacher: 'Mr. Rao',
      reason: 'Need more practical examples in class.'
    }
  ]);

  const handleTeacherAction = (id, action) => {
    setTeacherRequests(prev => 
      prev.map(req => 
        req.id === id 
          ? { ...req, status: action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'pending' }
          : req
      )
    );
  };

  const handleStudentReassign = (id) => {
    alert(`Reassigning student request ID: ${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Class Rescheduling Requests
          </h1>
          <p className="text-gray-600">
            {activeTab === 'teacher' 
              ? 'Manage and respond to class rescheduling requests from teachers.'
              : 'Manage student requests for teacher reassignments. Review reasons, reassign teachers, or escalate issues as needed.'}
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex space-x-1 border-b border-gray-300">
            <button
              onClick={() => setActiveTab('teacher')}
              className={`px-6 py-3 font-medium transition-all relative ${
                activeTab === 'teacher'
                  ? 'text-green-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Teacher Request
              {activeTab === 'teacher' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-green-600"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
            <button
              onClick={() => setActiveTab('student')}
              className={`px-6 py-3 font-medium transition-all relative ${
                activeTab === 'student'
                  ? 'text-green-700'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Student Request
              {activeTab === 'student' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-green-600"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          </div>
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'teacher' ? (
            <motion.div
              key="teacher"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-lg shadow-sm overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Teacher</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Class</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Current Schedule</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Requested New Schedule</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Reason</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Status</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teacherRequests.map((request, index) => (
                      <motion.tr
                        key={request.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 text-gray-800">{request.teacher}</td>
                        <td className="px-6 py-4 text-gray-600">{request.class}</td>
                        <td className="px-6 py-4 text-gray-600">{request.currentSchedule}</td>
                        <td className="px-6 py-4 text-gray-600">{request.newSchedule}</td>
                        <td className="px-6 py-4 text-gray-600">{request.reason}</td>
                        <td className="px-6 py-4">
                          {request.status === 'pending' ? (
                            <span className="inline-flex px-3 py-1 text-sm font-medium rounded-full bg-red-500 text-white">
                              Pending
                            </span>
                          ) : request.status === 'approved' ? (
                            <span className="inline-flex px-3 py-1 text-sm font-medium rounded-full bg-green-500 text-white">
                              Approved
                            </span>
                          ) : (
                            <span className="inline-flex px-3 py-1 text-sm font-medium rounded-full bg-gray-500 text-white">
                              Rejected
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          {request.status === 'pending' ? (
                            <div className="flex flex-col space-y-1 text-sm">
                              <button
                                onClick={() => handleTeacherAction(request.id, 'approve')}
                                className="text-green-600 hover:text-green-800 font-medium transition-colors"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleTeacherAction(request.id, 'reject')}
                                className="text-red-600 hover:text-red-800 font-medium transition-colors"
                              >
                                Reject
                              </button>
                              <button
                                onClick={() => handleTeacherAction(request.id, 'reassign')}
                                className="text-gray-600 hover:text-gray-800 font-medium transition-colors"
                              >
                                Reassign
                              </button>
                            </div>
                          ) : (
                            <button className="text-gray-600 hover:text-gray-800 font-medium transition-colors">
                              View
                            </button>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="student"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-lg shadow-sm overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Student Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Class Name</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Current Teacher</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Requested Teacher</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Reason</th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentRequests.map((request, index) => (
                      <motion.tr
                        key={request.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="px-6 py-4 text-gray-800">{request.studentName}</td>
                        <td className="px-6 py-4 text-gray-600">{request.className}</td>
                        <td className="px-6 py-4 text-gray-600">{request.currentTeacher}</td>
                        <td className="px-6 py-4 text-gray-600">{request.requestedTeacher}</td>
                        <td className="px-6 py-4 text-gray-600">{request.reason}</td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => handleStudentReassign(request.id)}
                            className="text-red-600 hover:text-red-800 font-medium transition-colors"
                          >
                            Reassign
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Permit;