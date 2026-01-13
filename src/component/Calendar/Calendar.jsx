import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Filter,
  Star,
  Gift,
  Users,
  BookOpen,
} from "lucide-react";
import "./Calendar.css";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Holidays and occasions data with different background colors
  const holidays = {
    '2024-12-25': { 
      title: "Christmas Day", 
      type: "holiday",
      bgColor: "#fee2e2", // Light red
      borderColor: "#ef4444",
      textColor: "#dc2626"
    },
    '2024-12-31': { 
      title: "New Year's Eve", 
      type: "holiday",
      bgColor: "#f3e8ff", // Light purple
      borderColor: "#8b5cf6",
      textColor: "#7c3aed"
    },
    '2024-12-20': { 
      title: "Winter Break Starts", 
      type: "academic",
      bgColor: "#dbeafe", // Light blue
      borderColor: "#3b82f6",
      textColor: "#1d4ed8"
    },
    '2024-12-15': { 
      title: "Final Exams", 
      type: "academic",
      bgColor: "#fef3c7", // Light yellow
      borderColor: "#f59e0b",
      textColor: "#d97706"
    },
    '2024-12-10': { 
      title: "Parent-Teacher Meeting", 
      type: "event",
      bgColor: "#d1fae5", // Light green
      borderColor: "#10b981",
      textColor: "#047857"
    },
    '2024-12-05': { 
      title: "Sports Day", 
      type: "event",
      bgColor: "#ffedd5", // Light orange
      borderColor: "#f97316",
      textColor: "#ea580c"
    },
    '2024-12-01': { 
      title: "Monthly Assessment", 
      type: "academic",
      bgColor: "#e0e7ff", // Light indigo
      borderColor: "#6366f1",
      textColor: "#4338ca"
    },
    '2024-12-08': { 
      title: "Cultural Festival", 
      type: "event",
      bgColor: "#fce7f3", // Light pink
      borderColor: "#ec4899",
      textColor: "#db2777"
    }
  };

  const filters = [
    { id: "all", label: "All Events", icon: CalendarIcon },
    { id: "holiday", label: "Holidays", icon: Gift },
    { id: "academic", label: "Academic", icon: BookOpen },
    { id: "event", label: "Events", icon: Users }
  ];

  const handleBack = () => {
    console.log("Navigate back");
  };

  const handlePreviousMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const getMonthName = (date) => {
    return date.toLocaleString('default', { month: 'long' });
  };

  const getYear = (date) => {
    return date.getFullYear();
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const generateCalendar = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const calendar = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      calendar.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
      const dateString = date.toISOString().split('T')[0];
      const holiday = holidays[dateString];
      calendar.push({
        day,
        date: dateString,
        holiday,
        isToday: isToday(date)
      });
    }

    return calendar;
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const getFilteredOccasions = () => {
    return Object.entries(holidays)
      .filter(([date, occasion]) => {
        if (selectedFilter === "all") return true;
        return occasion.type === selectedFilter;
      })
      .sort(([dateA], [dateB]) => new Date(dateA) - new Date(dateB))
      .slice(0, 5); // Show only 5 occasions
  };

  const calendarDays = generateCalendar();
  const monthName = getMonthName(currentDate);
  const year = getYear(currentDate);
  const filteredOccasions = getFilteredOccasions();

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
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const calendarVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0
    })
  };

  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection) => {
    setPage([page + newDirection, newDirection]);
    if (newDirection > 0) {
      handleNextMonth();
    } else {
      handlePreviousMonth();
    }
  };

  return (
    <motion.div
      className="cal-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="cal-header">
        <div className="cal-header-content">
          <motion.button
            className="cal-back-btn"
            onClick={handleBack}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft className="cal-back-icon" />
          </motion.button>
          <h1 className="cal-title">Calendar</h1>
          <div className="cal-header-placeholder"></div>
        </div>
      </div>

      {/* Calendar Section */}
      <div className="cal-content">
        {/* Month Navigation */}
        <motion.div className="cal-month-nav" variants={itemVariants}>
          <motion.button
            className="cal-nav-btn"
            onClick={() => paginate(-1)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="cal-nav-icon" />
          </motion.button>
          
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              className="cal-month-year"
              custom={direction}
              variants={calendarVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3 }}
            >
              <span className="cal-month">{monthName}</span>
              <span className="cal-year">{year}</span>
            </motion.div>
          </AnimatePresence>

          <motion.button
            className="cal-nav-btn"
            onClick={() => paginate(1)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="cal-nav-icon" />
          </motion.button>
        </motion.div>

        {/* Filters */}
        <motion.div className="cal-filters" variants={itemVariants}>
          {filters.map((filter) => {
            const IconComponent = filter.icon;
            return (
              <motion.button
                key={filter.id}
                className={`cal-filter-btn ${selectedFilter === filter.id ? 'active' : ''}`}
                onClick={() => setSelectedFilter(filter.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <IconComponent className="cal-filter-icon" />
                <span>{filter.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Calendar Grid */}
        <motion.div className="cal-grid-container" variants={itemVariants}>
          {/* Weekday Headers */}
          <div className="cal-weekdays">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="cal-weekday">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              className="cal-grid"
              custom={direction}
              variants={calendarVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, staggerChildren: 0.02 }}
            >
              {calendarDays.map((dayInfo, index) => (
                <motion.div
                  key={index}
                  className={`cal-day ${!dayInfo ? 'cal-day-empty' : ''} ${
                    dayInfo?.isToday ? 'cal-day-today' : ''
                  } ${dayInfo?.holiday ? 'cal-day-holiday' : ''}`}
                  style={{
                    backgroundColor: dayInfo?.holiday ? dayInfo.holiday.bgColor : '',
                    borderColor: dayInfo?.holiday ? dayInfo.holiday.borderColor : '',
                    borderLeftColor: dayInfo?.holiday ? dayInfo.holiday.borderColor : '',
                    color: dayInfo?.holiday ? dayInfo.holiday.textColor : ''
                  }}
                  whileHover={{ scale: dayInfo ? 1.1 : 1 }}
                >
                  {dayInfo && (
                    <>
                      <span 
                        className="cal-day-number"
                        style={{ 
                          color: dayInfo.holiday ? dayInfo.holiday.textColor : '',
                          fontWeight: dayInfo.holiday ? '600' : '500'
                        }}
                      >
                        {dayInfo.day}
                      </span>
                      {dayInfo.holiday && (
                        <motion.div
                          className="cal-event-indicator"
                          style={{ backgroundColor: dayInfo.holiday.textColor }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: index * 0.01 }}
                        />
                      )}
                    </>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* This Month's Occasions */}
        <motion.div className="cal-occasions" variants={itemVariants}>
          <h3 className="cal-occasions-title">
            <Star className="cal-occasions-icon" />
            This Month's Occasions
          </h3>
          
          <div className="cal-occasions-list">
            {filteredOccasions.length > 0 ? (
              filteredOccasions.map(([date, occasion]) => (
                <motion.div
                  key={date}
                  className="cal-occasion-item"
                  style={{
                    backgroundColor: occasion.bgColor,
                    borderLeftColor: occasion.borderColor
                  }}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div 
                    className="cal-occasion-color"
                    style={{ backgroundColor: occasion.borderColor }}
                  />
                  <div className="cal-occasion-content">
                    <div 
                      className="cal-occasion-date"
                      style={{ color: occasion.textColor }}
                    >
                      {new Date(date).getDate()} {monthName}
                    </div>
                    <h4 
                      className="cal-occasion-title"
                      style={{ color: occasion.textColor }}
                    >
                      {occasion.title}
                    </h4>
                    <span 
                      className={`cal-occasion-type ${occasion.type}`}
                      style={{
                        backgroundColor: occasion.borderColor + '20',
                        color: occasion.textColor
                      }}
                    >
                      {occasion.type}
                    </span>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="cal-no-occasions">
                No occasions found for selected filter
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Calendar;