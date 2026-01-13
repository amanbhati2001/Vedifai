import React from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  CreditCard,
  BookOpen,
  MessageSquare,
  HelpCircle,
  Home,
  FileText,
  PlayCircle,
  Briefcase,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ Import this
import "./TeacherProfile.css";

const TeacherProfile = () => {
  const navigate = useNavigate(); // ✅ Initialize navigation

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, duration: 0.5 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const hoverVariants = {
    hover: { scale: 1.02, transition: { duration: 0.2, ease: "easeInOut" } },
    tap: { scale: 0.98 },
  };

  // ✅ Real navigation
  const handleNavigation = (path) => {
    navigate(path); // changes route
  };

  return (
    <motion.div
      className="tp-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Profile Section */}
      <motion.div className="tp-profile-section" variants={itemVariants}>
        <motion.img
          src="/assets/images/teacher.jpg"
          alt="Teacher"
          className="tp-profile-img"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
        <h2 className="tp-name">Dr. Anjali Sharma</h2>
        <div className="tp-info">
          <span className="tp-id">ID: T10234</span>
          <span className="tp-dept">Department: Computer Science</span>
        </div>
      </motion.div>

      {/* Shortcuts Section */}
      <motion.div className="tp-shortcuts" variants={itemVariants}>
        <h3 className="tp-heading">All Shortcuts</h3>

        <motion.div
          className="tp-shortcut-item full"
          variants={hoverVariants}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNavigation("/schedule")}
        >
          <BookOpen className="tp-icon" />
          <span>Scheduled Classes</span>
          <ChevronRight className="tp-arrow" />
        </motion.div>

        <div className="tp-shortcut-row">
          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/payment")}
          >
            <CreditCard className="tp-icon" />
            <span>Payments</span>
          </motion.div>

          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/calendar")}
          >
            <Calendar className="tp-icon" />
            <span>Calendar</span>
          </motion.div>
        </div>

        <div className="tp-shortcut-row">
          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/details")}
          >
            <Briefcase className="tp-icon" />
            <span>Student Classes</span>
          </motion.div>

          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/request")}
          >
            <MessageSquare className="tp-icon" />
            <span>Requests</span>
          </motion.div>
        </div>
      </motion.div>

      {/* Help Section */}
      <motion.div className="tp-help-section" variants={itemVariants}>
        <h3 className="tp-heading">Help & Support</h3>
        <motion.div
          className="tp-help-item"
          variants={hoverVariants}
          whileHover="hover"
          whileTap="tap"
          onClick={() => handleNavigation("/help-center")}
        >
          <HelpCircle className="tp-icon" />
          <span>Help Center</span>
          <ExternalLink className="tp-external" />
        </motion.div>
      </motion.div>

      {/* Bottom Navigation */}
      <motion.div
        className="tp-bottom-nav"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <motion.div
          className="tp-nav-icon active"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleNavigation("/home")}
        >
          <Home />
        </motion.div>
        <motion.div
          className="tp-nav-icon"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleNavigation("/classes")}
        >
          <Briefcase />
        </motion.div>
        <motion.div
          className="tp-nav-icon"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleNavigation("/videos")}
        >
          <PlayCircle />
        </motion.div>
        <motion.div
          className="tp-nav-icon"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => handleNavigation("/documents")}
        >
          <FileText />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default TeacherProfile;
