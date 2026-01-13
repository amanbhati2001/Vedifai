import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Enrolled.css";

const EnrolledClasses = () => {
  const navigate = useNavigate();

  // Sample enrolled classes data
  const enrolledClasses = [
    {
      id: 1,
      courseName: "Mathematics Advanced",
      professor: "Dr. Rajesh Kumar",
      icon: "📊",
      color: "#4a6a27"
    },
    {
      id: 2,
      courseName: "Physics Fundamentals",
      professor: "Prof. Meera Singh",
      icon: "⚡",
      color: "#8bc34a"
    },
    {
      id: 3,
      courseName: "Computer Science",
      professor: "Dr. Priya Patel",
      icon: "💻",
      color: "#4a6a27"
    },
    {
      id: 4,
      courseName: "English Literature",
      professor: "Ms. Ananya Sharma",
      icon: "📚",
      color: "#8bc34a"
    },
    {
      id: 5,
      courseName: "Chemistry Basics",
      professor: "Dr. Sanjay Verma",
      icon: "🧪",
      color: "#4a6a27"
    },
    {
      id: 6,
      courseName: "Biology Concepts",
      professor: "Dr. Neha Gupta",
      icon: "🔬",
      color: "#8bc34a"
    }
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

  return (
    <motion.div
      className="ec-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header Section */}
      <motion.div 
        className="ec-header"
        variants={itemVariants}
      >
        <motion.button
          className="ec-back-btn"
          onClick={() => navigate(-1)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="ec-title">Enrolled Classes</h1>
        <div className="ec-header-placeholder"></div> {/* For alignment */}
      </motion.div>

      {/* Classes List */}
      <motion.div 
        className="ec-classes-list"
        variants={containerVariants}
      >
        {enrolledClasses.map((classItem) => (
          <motion.div
            key={classItem.id}
            className="ec-class-card"
            variants={itemVariants}
            whileHover="hover"
            whileTap="tap"
            custom={classItem.id}
          >
            <motion.div
              className="ec-class-content"
              variants={hoverVariants}
            >
              {/* Left Side - Icon */}
              <motion.div 
                className="ec-class-icon"
                style={{ backgroundColor: classItem.color }}
                whileHover={{ rotate: 5, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="ec-icon">{classItem.icon}</span>
              </motion.div>

              {/* Right Side - Content */}
              <div className="ec-class-info">
                <h3 className="ec-course-name">{classItem.courseName}</h3>
                <div className="ec-professor">
                  <User size={14} className="ec-professor-icon" />
                  <span className="ec-professor-name">{classItem.professor}</span>
                </div>
              </div>

              {/* Chevron Icon */}
              <motion.div 
                className="ec-chevron"
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 + classItem.id * 0.1 }}
              >
                <BookOpen size={18} className="ec-chevron-icon" />
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom Padding for Mobile */}
      <div className="ec-bottom-padding"></div>
    </motion.div>
  );
};

export default EnrolledClasses;