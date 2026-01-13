import React from 'react';
import { UserPlus, Calendar, Megaphone, Clock, Briefcase, School, Award, Trophy, ClipboardCheck, Layers, BookMarked, Users } from 'lucide-react';
import { motion } from 'framer-motion';

// ==================== QuickActionCard.jsx ====================
const QuickActionCard = ({ title, icon: Icon, onClick }) => {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ 
        scale: 1.05, 
        y: -8,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="bg-gray-50 hover:bg-gray-100 rounded-2xl p-6 sm:p-8 transition-all duration-300 flex flex-col items-center justify-center gap-4 shadow-sm hover:shadow-xl border border-gray-200 w-full group"
    >
      <motion.div 
        className="p-4 sm:p-5 bg-white rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300"
        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <Icon className="w-7 h-7 sm:w-9 sm:h-9 text-[#4A6A27] group-hover:text-[#8CC63F] transition-colors duration-300" />
      </motion.div>
      <span className="text-sm sm:text-base font-semibold text-gray-700 text-center leading-tight">
        {title}
      </span>
    </motion.button>
  );
};

// ==================== NotificationCard.jsx ====================
const NotificationCard = ({ 
  type = 'info', 
  title, 
  description, 
  time, 
  status, 
  avatarUrl 
}) => {
  const getStatusColor = () => {
    const statusMap = {
      'Reply': 'bg-blue-500 hover:bg-blue-600',
      'Review': 'bg-gray-800 hover:bg-gray-900',
      'Submitted': 'bg-blue-500 hover:bg-blue-600',
      'Contact': 'bg-gray-800 hover:bg-gray-900'
    };
    return statusMap[status] || 'bg-gray-500 hover:bg-gray-600';
  };

  const getTypeStyle = () => {
    const typeMap = {
      'alert': { bg: 'bg-red-50', border: 'border-red-200', icon: '⚠️' },
      'success': { bg: 'bg-green-50', border: 'border-green-200', icon: '✓' },
      'info': { bg: 'bg-blue-50', border: 'border-blue-200', icon: '📄' }
    };
    return typeMap[type] || typeMap.info;
  };

  const typeStyle = getTypeStyle();

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ 
        scale: 1.02, 
        x: 8,
        transition: { duration: 0.2 }
      }}
      className={`bg-white rounded-2xl p-4 sm:p-5 shadow-md hover:shadow-xl border-l-4 ${typeStyle.border} transition-all duration-300`}
    >
      <div className="flex items-start gap-3 sm:gap-4">
        {/* Avatar/Icon */}
        <motion.div 
          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full ${typeStyle.bg} flex items-center justify-center flex-shrink-0 overflow-hidden border-2 ${typeStyle.border}`}
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.2 }}
        >
          {avatarUrl ? (
            <img src={avatarUrl} alt={title} className="w-full h-full object-cover" />
          ) : (
            <span className="text-lg font-bold">{typeStyle.icon}</span>
          )}
        </motion.div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h4 className="font-bold text-sm sm:text-base text-gray-900 line-clamp-1">
              {title}
            </h4>
            <span className="text-xs text-gray-500 whitespace-nowrap font-medium">
              {time}
            </span>
          </div>
          
          <p className="text-xs sm:text-sm text-gray-600 mb-3 line-clamp-2 leading-relaxed">
            {description}
          </p>
          
          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              className={`${getStatusColor()} text-white px-4 sm:px-5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-200 shadow-md hover:shadow-lg`}
            >
              {status}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// ==================== DEMO USAGE COMPONENT ====================
const DashboardComponents = () => {
  // Backend-ready data structure for Quick Actions
  const quickActionsData = [
    { id: 1, title: 'Assign Teachers', icon: UserPlus },
    { id: 2, title: 'Create Sessions', icon: Calendar },
    { id: 3, title: 'Announcements', icon: Megaphone },
    { id: 4, title: 'Class Reshdule', icon: Clock },
    { id: 5, title: 'Teacher On boarding', icon: Briefcase },
    { id: 6, title: 'Reel Managment', icon: School },
    { id: 7, title: 'Scholarship students', icon: Award },
    { id: 8, title: 'Add New Course', icon: BookMarked },
    { id: 9, title: 'Top Performer', icon: Trophy },
    { id: 10, title: 'Attendance', icon: ClipboardCheck },
    { id: 11, title: 'Create Batches', icon: Users },
    { id: 12, title: 'Course Managment', icon: Layers },
  ];

  // Backend-ready data structure for Notifications
  const notificationsData = [
    {
      id: 1,
      type: 'info',
      title: 'Reschedule Request: Physics 101',
      description: 'Mrs Doe requested a change in EDS PM today',
      time: '10 min',
      status: 'Reply',
      avatarUrl: null
    },
    {
      id: 2,
      type: 'alert',
      title: 'Refund Request #4092',
      description: 'John Smith • Reason - Teacher unavailable for 2 weeks',
      time: '15 min',
      status: 'Contact',
      avatarUrl: null
    },
    {
      id: 3,
      type: 'success',
      title: 'Teacher Absent: Math 040',
      description: 'Sarah Connor marked absent for session starting in 30 mins',
      time: '20 min',
      status: 'Submitted',
      avatarUrl: null
    }
  ];

  const handleQuickAction = (title) => {
    console.log(`Quick action clicked: ${title}`);
    // Backend integration here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Quick Actions Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 sm:gap-5">
            {quickActionsData.map((action, index) => (
              <motion.div
                key={action.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <QuickActionCard
                  title={action.title}
                  icon={action.icon}
                  onClick={() => handleQuickAction(action.title)}
                />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Smart Alerts/Notifications Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="text-blue-500 text-xl">⚡</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Smart Alerts</h2>
            </div>
            <a href="#" className="text-sm sm:text-base text-blue-500 hover:text-blue-600 font-semibold hover:underline transition-colors">
              View All
            </a>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {notificationsData.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <NotificationCard {...notification} />
              </motion.div>
            ))}
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default DashboardComponents;
