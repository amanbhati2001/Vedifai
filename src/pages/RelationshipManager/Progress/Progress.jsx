import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Clock, Circle } from 'lucide-react';

const OnboardingProgress = () => {
  const [progressItems] = useState([
    {
      id: 1,
      title: 'Document Verification',
      status: 'passed',
      completedBy: 'Alex Morgan',
      completedDate: 'Oct 14, 2023',
      remarks: 'All educational certificates verified. Background check consent form signed.',
      avatar: 'AM'
    },
    {
      id: 2,
      title: 'Demo Class Evaluation',
      status: 'failed',
      reason: 'Candidate faced significant technical difficulties with audio equipment. Lighting was poor, making the whiteboard illegible during the trigonometry explanation.',
      retryText: 'Candidate will be verified to book a new slot',
      avatar: null
    },
    {
      id: 3,
      title: 'Background Check',
      status: 'pending',
      note: 'Waiting for external vendor report. Expected by Oct 20.',
      avatar: null
    },
    {
      id: 4,
      title: 'Contract Signing',
      status: 'not_started',
      avatar: null
    }
  ]);

  const teacher = {
    name: 'Sarah Jenkins',
    id: 'T-88291',
    subject: 'Mathematics (High School)',
    appliedDate: 'Oct 12, 2023'
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'passed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-yellow-500" />;
      default:
        return <Circle className="w-5 h-5 text-gray-300" />;
    }
  };

  const getStatusBadge = (status) => {
    const badges = {
      passed: 'bg-green-100 text-green-700',
      failed: 'bg-red-100 text-red-700',
      pending: 'bg-yellow-100 text-yellow-700',
      not_started: 'bg-gray-100 text-gray-500'
    };
    const labels = {
      passed: 'Passed',
      failed: 'Failed',
      pending: 'Pending',
      not_started: 'Not Started'
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${badges[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-xl flex-shrink-0">
                {teacher.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{teacher.name}</h1>
                <p className="text-sm text-gray-500">Teacher ID: {teacher.id}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className="text-sm text-gray-700">
                    <span className="font-medium">SUBJECT:</span> {teacher.subject}
                  </span>
                </div>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 uppercase">Applied Date</p>
              <p className="text-sm font-semibold text-gray-900">{teacher.appliedDate}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                UNDER REVIEW
              </span>
            </div>
          </div>
        </motion.div>

        {/* Onboarding Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-sm p-6"
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6">Onboarding Progress</h2>

          <div className="space-y-4">
            {progressItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className={`border rounded-lg p-4 transition-all hover:shadow-md ${
                  item.status === 'passed' ? 'border-green-200 bg-green-50' :
                  item.status === 'failed' ? 'border-red-200 bg-red-50' :
                  item.status === 'pending' ? 'border-yellow-200 bg-yellow-50' :
                  'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 flex-shrink-0">
                    {getStatusIcon(item.status)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h3 className="font-semibold text-gray-900">{item.title}</h3>
                      {getStatusBadge(item.status)}
                    </div>

                    {item.status === 'passed' && (
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          {item.avatar && (
                            <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-medium">
                              {item.avatar}
                            </div>
                          )}
                          <span className="text-gray-700">
                            <span className="font-medium">Verified by:</span> {item.completedBy}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700">
                          <span className="font-medium">Completion Date:</span> {item.completedDate}
                        </p>
                        <div className="mt-2 p-3 bg-white rounded border border-green-200">
                          <p className="text-xs text-gray-500 uppercase font-medium mb-1">Remarks</p>
                          <p className="text-sm text-gray-700">{item.remarks}</p>
                        </div>
                      </div>
                    )}

                    {item.status === 'failed' && (
                      <div className="mt-3 space-y-2">
                        <div className="p-3 bg-white rounded border border-red-200">
                          <p className="text-xs text-red-600 uppercase font-medium mb-1">Reason for Failure</p>
                          <p className="text-sm text-gray-700">{item.reason}</p>
                        </div>
                        {item.retryText && (
                          <div className="p-3 bg-blue-50 rounded border border-blue-200">
                            <p className="text-xs text-blue-600 uppercase font-medium mb-1">Allow Reattempt</p>
                            <p className="text-sm text-gray-700">{item.retryText}</p>
                          </div>
                        )}
                      </div>
                    )}

                    {item.status === 'pending' && (
                      <div className="mt-3">
                        <p className="text-sm text-gray-600">{item.note}</p>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-6 flex flex-col sm:flex-row gap-3 justify-end"
        >
          <button className="px-6 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Send Reminder
          </button>
          <button className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Review Application
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default OnboardingProgress;