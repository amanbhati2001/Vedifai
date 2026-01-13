import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  BookOpen,
  MapPin,
  X,
  Check,
} from "lucide-react";
import "./Timing.css";

const TimingAdjustment = () => {
  const [formData, setFormData] = useState({
    teacherName: "",
    startDate: "",
    description: ""
  });

  // Current week schedule
  const currentSchedule = [
    {
      day: "Monday",
      date: "16 Dec",
      classes: [
        { time: "09:00 AM", subject: "Mathematics", student: "Rahul Sharma" },
        { time: "02:00 PM", subject: "Physics", student: "Priya Singh" }
      ]
    },
    {
      day: "Tuesday",
      date: "17 Dec",
      classes: [
        { time: "10:00 AM", subject: "Chemistry", student: "Neha Patel" },
        { time: "03:00 PM", subject: "Mathematics", student: "Rajesh Kumar" }
      ]
    },
    {
      day: "Wednesday",
      date: "18 Dec",
      classes: [
        { time: "09:30 AM", subject: "Computer Science", student: "Amit Kumar" }
      ]
    },
    {
      day: "Thursday",
      date: "19 Dec",
      classes: [
        { time: "11:00 AM", subject: "Mathematics", student: "Rahul Sharma" },
        { time: "04:00 PM", subject: "Physics", student: "Priya Singh" }
      ]
    },
    {
      day: "Friday",
      date: "20 Dec",
      classes: [
        { time: "10:30 AM", subject: "Chemistry", student: "Neha Patel" }
      ]
    },
    {
      day: "Saturday",
      date: "21 Dec",
      classes: [
        { time: "09:00 AM", subject: "Mathematics", student: "Rajesh Kumar" },
        { time: "02:30 PM", subject: "Computer Science", student: "Amit Kumar" }
      ]
    },
    {
      day: "Sunday",
      date: "22 Dec",
      classes: []
    }
  ];

  const handleBack = () => {
    console.log("Navigate back");
  };

  const handleCancel = () => {
    console.log("Cancel request");
    // Navigate back or reset form
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Submit logic and redirect
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        duration: 0.5
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const buttonVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <motion.div
      className="req-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="req-header">
        <div className="req-header-content">
          <motion.button
            className="req-back-btn"
            onClick={handleBack}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft className="req-back-icon" />
          </motion.button>
          <h1 className="req-title">Timing Adjustment</h1>
          <div className="req-header-placeholder"></div>
        </div>
      </div>

      {/* Form Section */}
      <div className="req-content">
        <motion.form 
          className="req-form"
          variants={containerVariants}
          onSubmit={handleSubmit}
        >
          {/* Teacher Name Input */}
          <motion.div className="req-input-group" variants={itemVariants}>
            <label className="req-label">
              <User className="req-label-icon" />
              Teacher Name
            </label>
            <input
              type="text"
              name="teacherName"
              value={formData.teacherName}
              onChange={handleInputChange}
              className="req-input"
              placeholder="Enter teacher name"
              required
            />
          </motion.div>

          {/* Start Date Select */}
          <motion.div className="req-input-group" variants={itemVariants}>
            <label className="req-label">
              <Calendar className="req-label-icon" />
              Select Start Date
            </label>
            <input
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleInputChange}
              className="req-input"
              required
            />
          </motion.div>

          {/* Description Textarea */}
          <motion.div className="req-input-group" variants={itemVariants}>
            <label className="req-label">
              <BookOpen className="req-label-icon" />
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              className="req-textarea"
              placeholder="Please provide details about the timing adjustment request..."
              rows="4"
              required
            />
          </motion.div>

          {/* Current Schedule Section */}
          <motion.div className="req-schedule-section" variants={itemVariants}>
            <h3 className="req-schedule-title">Current Schedule</h3>
            <p className="req-schedule-subtitle">Week of December 16 - 22, 2024</p>
            
            <div className="req-schedule-grid">
              {currentSchedule.map((day, index) => (
                <motion.div
                  key={day.day}
                  className="req-schedule-day"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="req-day-header">
                    <h4 className="req-day-name">{day.day}</h4>
                    <span className="req-day-date">{day.date}</span>
                  </div>
                  
                  <div className="req-day-classes">
                    {day.classes.length > 0 ? (
                      day.classes.map((classItem, classIndex) => (
                        <motion.div
                          key={classIndex}
                          className="req-class-item"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: (index * 0.1) + (classIndex * 0.05) }}
                        >
                          <div className="req-class-time">{classItem.time}</div>
                          <div className="req-class-details">
                            <span className="req-class-subject">{classItem.subject}</span>
                            <span className="req-class-student">{classItem.student}</span>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="req-no-classes">No classes scheduled</div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div className="req-action-buttons" variants={itemVariants}>
            <motion.button
              type="button"
              className="req-cancel-btn"
              onClick={handleCancel}
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <X className="req-btn-icon" />
              Cancel
            </motion.button>
            <motion.button
              type="submit"
              className="req-submit-btn"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              <Check className="req-btn-icon" />
              Submit Request
            </motion.button>
          </motion.div>
        </motion.form>
      </div>
    </motion.div>
  );
};

export default TimingAdjustment;