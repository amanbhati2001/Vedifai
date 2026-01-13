import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { TrendingUp, Users, GraduationCap, BookOpen, Award, Target } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend, Filler);

const Counter = ({ end, duration = 2, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / (duration * 1000), 1);
      
      const easeOutQuart = 1 - Math.pow(1 - percentage, 4);
      setCount(Math.floor(end * easeOutQuart));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

const AnalyticsReports = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  // User Growth Chart Data
  const userGrowthData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        label: 'New Users',
        data: [450, 520, 380, 470, 590, 820, 650],
        fill: true,
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 400);
          gradient.addColorStop(0, 'rgba(34, 197, 94, 0.5)');
          gradient.addColorStop(1, 'rgba(34, 197, 94, 0.05)');
          return gradient;
        },
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 3,
        tension: 0.4,
        pointBackgroundColor: 'rgb(34, 197, 94)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
      },
    ],
  };

  // Teacher Performance Chart Data
  const teacherPerformanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Performance Score',
        data: [78, 82, 85, 88, 90, 92],
        backgroundColor: 'rgba(59, 130, 246, 0.8)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  // Student Enrollment Chart Data
  const enrollmentData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Student Enrollment',
        data: [850, 920, 980, 1050, 1120, 1180],
        backgroundColor: 'rgba(168, 85, 247, 0.8)',
        borderColor: 'rgb(168, 85, 247)',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        borderRadius: 8,
        titleFont: {
          size: 14,
          weight: 'bold',
        },
        bodyFont: {
          size: 13,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
          drawBorder: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 11,
          },
        },
      },
    },
  };

  const lineChartOptions = {
    ...chartOptions,
    plugins: {
      ...chartOptions.plugins,
      legend: {
        display: false,
      },
    },
  };

  const statCards = [
    {
      icon: Users,
      title: 'Total Teachers',
      value: 150,
      color: 'bg-blue-500',
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600'
    },
    {
      icon: GraduationCap,
      title: 'Active Teachers',
      value: 140,
      color: 'bg-green-500',
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600'
    },
    {
      icon: Award,
      title: 'Average Rating',
      value: 4.8,
      suffix: '/5',
      color: 'bg-yellow-500',
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600'
    },
  ];

  const studentStats = [
    {
      icon: Users,
      title: 'Total Students',
      value: 1250,
      color: 'bg-purple-500',
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600'
    },
    {
      icon: TrendingUp,
      title: 'Active Students',
      value: 1100,
      color: 'bg-indigo-500',
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-600'
    },
    {
      icon: Target,
      title: 'Average Attendance',
      value: 85,
      suffix: '%',
      color: 'bg-pink-500',
      iconBg: 'bg-pink-100',
      iconColor: 'text-pink-600'
    },
  ];

  const courseStats = [
    {
      icon: BookOpen,
      title: 'Total Courses',
      value: 200,
      color: 'bg-orange-500',
      iconBg: 'bg-orange-100',
      iconColor: 'text-orange-600'
    },
    {
      icon: Users,
      title: 'Enrolled Students',
      value: 10000,
      color: 'bg-teal-500',
      iconBg: 'bg-teal-100',
      iconColor: 'text-teal-600'
    },
    {
      icon: Award,
      title: 'Completion Rate',
      value: 90,
      suffix: '%',
      color: 'bg-emerald-500',
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-600'
    },
  ];

  return (
    <div className="rpt-container min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="rpt-title text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-2">
            Analytics & Reports
          </h1>
          <p className="rpt-subtitle text-gray-600 text-sm sm:text-base">
            Track and report key metrics to understand platform performance.
          </p>
        </motion.div>

        {/* User Growth Section */}
        <motion.div variants={itemVariants} className="mb-8">
          <div className="rpt-card bg-white rounded-2xl shadow-lg p-6 lg:p-8">
            <div className="mb-6">
              <h2 className="rpt-section-title text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
                User Growth
              </h2>
              <div className="rpt-growth-header flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div className="rpt-growth-stat">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-green-600">
                    +15%
                  </span>
                </div>
                <div className="rpt-growth-detail text-gray-600 text-sm sm:text-base">
                  Last 30 Days <span className="text-green-600 font-semibold">+15%</span>
                </div>
              </div>
            </div>
            <div className="rpt-chart-wrapper" style={{ height: '300px', position: 'relative' }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{ height: '100%' }}
              >
                <Line data={userGrowthData} options={lineChartOptions} />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Teacher Analytics Section */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="rpt-section-title text-2xl sm:text-3xl font-bold text-green-700 mb-6">
            Teacher Analytics
          </h2>
          <div className="rpt-stats-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6">
            {statCards.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="rpt-stat-card bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <div className={`${stat.color} h-1 w-16 rounded-full`}></div>
                </div>
                <h3 className="rpt-stat-title text-gray-600 text-sm font-medium mb-2">
                  {stat.title}
                </h3>
                <p className="rpt-stat-value text-3xl lg:text-4xl font-bold text-gray-800">
                  <Counter end={stat.value} suffix={stat.suffix || ''} />
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemVariants}
            className="rpt-card bg-white rounded-2xl shadow-lg p-6 lg:p-8"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-4">
              Teacher Performance
            </h3>
            <div className="rpt-chart-wrapper" style={{ height: '300px', position: 'relative' }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                style={{ height: '100%' }}
              >
                <Bar data={teacherPerformanceData} options={chartOptions} />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Student Analytics Section */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="rpt-section-title text-2xl sm:text-3xl font-bold text-green-700 mb-6">
            Student Analytics
          </h2>
          <div className="rpt-stats-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-6">
            {studentStats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="rpt-stat-card bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <div className={`${stat.color} h-1 w-16 rounded-full`}></div>
                </div>
                <h3 className="rpt-stat-title text-gray-600 text-sm font-medium mb-2">
                  {stat.title}
                </h3>
                <p className="rpt-stat-value text-3xl lg:text-4xl font-bold text-gray-800">
                  <Counter end={stat.value} suffix={stat.suffix || ''} />
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            variants={itemVariants}
            className="rpt-card bg-white rounded-2xl shadow-lg p-6 lg:p-8"
          >
            <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-4">
              Student Enrollment
            </h3>
            <div className="rpt-chart-wrapper" style={{ height: '300px', position: 'relative' }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                style={{ height: '100%' }}
              >
                <Bar data={enrollmentData} options={chartOptions} />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Course Analytics Section */}
        <motion.div variants={itemVariants} className="mb-8">
          <h2 className="rpt-section-title text-2xl sm:text-3xl font-bold text-green-700 mb-6">
            Course Analytics
          </h2>
          <div className="rpt-stats-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {courseStats.map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02, y: -5 }}
                className="rpt-stat-card bg-white rounded-xl shadow-md hover:shadow-xl transition-all p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                  </div>
                  <div className={`${stat.color} h-1 w-16 rounded-full`}></div>
                </div>
                <h3 className="rpt-stat-title text-gray-600 text-sm font-medium mb-2">
                  {stat.title}
                </h3>
                <p className="rpt-stat-value text-3xl lg:text-4xl font-bold text-gray-800">
                  <Counter end={stat.value} suffix={stat.suffix || ''} />
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Spacing */}
        <div className="h-8"></div>
      </motion.div>
    </div>
  );
};

export default AnalyticsReports;