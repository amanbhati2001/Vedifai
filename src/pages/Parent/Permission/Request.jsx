import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send, User, IdCard, MessageSquare, BookOpen, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Request.css";

const PRequest = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    studentName: "",
    studentId: "",
    requestType: "",
    courseName: "",
    batch: "",
    description: ""
  });

  // Sample data for dropdowns
  const requestTypes = [
    { value: "online", label: "Online Class" },
    { value: "offline", label: "Offline Class" },
    { value: "course_change", label: "Course Change" },
    { value: "batch_change", label: "Batch Change" },
    { value: "other", label: "Other Request" }
  ];

  const courses = [
    { value: "math_advanced", label: "Mathematics Advanced" },
    { value: "physics_fundamentals", label: "Physics Fundamentals" },
    { value: "computer_science", label: "Computer Science" },
    { value: "english_literature", label: "English Literature" },
    { value: "chemistry_basics", label: "Chemistry Basics" }
  ];

  const batches = [
    { value: "morning", label: "Morning Batch (8:00 AM - 10:00 AM)" },
    { value: "afternoon", label: "Afternoon Batch (2:00 PM - 4:00 PM)" },
    { value: "evening", label: "Evening Batch (6:00 PM - 8:00 PM)" },
    { value: "weekend", label: "Weekend Batch (10:00 AM - 1:00 PM)" }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, duration: 0.5 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const hoverVariants = {
    hover: { 
      scale: 1.02, 
      transition: { duration: 0.2, ease: "easeInOut" } 
    },
    tap: { scale: 0.98 }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // You can add API call or navigation here
  };

  return (
    <motion.div
      className="rq-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div 
        className="rq-header"
        variants={itemVariants}
      >
        <motion.button
          className="rq-back-btn"
          onClick={() => navigate(-1)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="rq-title">Submit Request</h1>
        <div className="rq-header-placeholder"></div>
      </motion.div>

      {/* Request Form */}
      <motion.form 
        className="rq-form"
        onSubmit={handleSubmit}
        variants={containerVariants}
      >
        {/* Student Name */}
        <motion.div 
          className="rq-form-group"
          variants={itemVariants}
        >
          <label className="rq-label">
            <User size={18} className="rq-label-icon" />
            Student Name
          </label>
          <motion.input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleInputChange}
            className="rq-input"
            placeholder="Enter student name"
            required
            whileFocus={{ scale: 1.01 }}
          />
        </motion.div>

        {/* Student ID */}
        <motion.div 
          className="rq-form-group"
          variants={itemVariants}
        >
          <label className="rq-label">
            <IdCard size={18} className="rq-label-icon" />
            Student ID
          </label>
          <motion.input
            type="text"
            name="studentId"
            value={formData.studentId}
            onChange={handleInputChange}
            className="rq-input"
            placeholder="Enter student ID"
            required
            whileFocus={{ scale: 1.01 }}
          />
        </motion.div>

        {/* Request Type */}
        <motion.div 
          className="rq-form-group"
          variants={itemVariants}
        >
          <label className="rq-label">
            <MessageSquare size={18} className="rq-label-icon" />
            Request Type
          </label>
          <motion.select
            name="requestType"
            value={formData.requestType}
            onChange={handleInputChange}
            className="rq-select"
            required
            whileFocus={{ scale: 1.01 }}
          >
            <option value="">Select request type</option>
            {requestTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </motion.select>
        </motion.div>

        {/* Course Name */}
        <motion.div 
          className="rq-form-group"
          variants={itemVariants}
        >
          <label className="rq-label">
            <BookOpen size={18} className="rq-label-icon" />
            Course Name
          </label>
          <motion.select
            name="courseName"
            value={formData.courseName}
            onChange={handleInputChange}
            className="rq-select"
            required
            whileFocus={{ scale: 1.01 }}
          >
            <option value="">Select course</option>
            {courses.map((course) => (
              <option key={course.value} value={course.value}>
                {course.label}
              </option>
            ))}
          </motion.select>
        </motion.div>

        {/* Batch */}
        <motion.div 
          className="rq-form-group"
          variants={itemVariants}
        >
          <label className="rq-label">
            <Users size={18} className="rq-label-icon" />
            Batch
          </label>
          <motion.select
            name="batch"
            value={formData.batch}
            onChange={handleInputChange}
            className="rq-select"
            required
            whileFocus={{ scale: 1.01 }}
          >
            <option value="">Select batch</option>
            {batches.map((batch) => (
              <option key={batch.value} value={batch.value}>
                {batch.label}
              </option>
            ))}
          </motion.select>
        </motion.div>

        {/* Description */}
        <motion.div 
          className="rq-form-group"
          variants={itemVariants}
        >
          <label className="rq-label">
            <MessageSquare size={18} className="rq-label-icon" />
            Description
          </label>
          <motion.textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            className="rq-textarea"
            placeholder="Please describe your request in detail..."
            rows="5"
            required
            whileFocus={{ scale: 1.01 }}
          />
        </motion.div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          className="rq-submit-btn"
          variants={hoverVariants}
          whileHover="hover"
          whileTap="tap"
          disabled={!formData.studentName || !formData.studentId || !formData.requestType || !formData.courseName || !formData.batch || !formData.description}
        >
          <Send size={20} />
          Submit Request
        </motion.button>
      </motion.form>
    </motion.div>
  );
};

export default PRequest;