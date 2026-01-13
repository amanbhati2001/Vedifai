import React, { useState } from "react";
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
  X,
  Edit3,
  User,
  Phone,
  Mail,
  Image,
  Play,
  ClipboardList,
  FileCheck,
  Award,
  Brain,
  TrendingUp,
  Download
} from "lucide-react";
import { useNavigate } from "react-router-dom"; 
import "./Profile.css";

const StudentOnline = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "Dr. Anjali Sharma",
    phone: "+91 98765 43210",
    email: "anjali.sharma@example.com",
    profilePhoto: "/assets/images/teacher.jpg"
  });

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

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
    exit: { opacity: 0, scale: 0.8, transition: { duration: 0.2 } }
  };

  const handleNavigation = (path) => {
    navigate(path);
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
    console.log("Updated profile:", formData);
    setIsModalOpen(false);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({
          ...prev,
          profilePhoto: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div
      className="tp-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="tp-profile-section" variants={itemVariants}>
        <motion.img
          src={formData.profilePhoto}
          alt="Teacher"
          className="tp-profile-img"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        />
        <h2 className="tp-name">{formData.name}</h2>
        <div className="tp-info">
          <span className="tp-id">ID: T10234</span>
          <span className="tp-dept">Aspirant Coder|Grade 7</span>
          <span className="tp-dept">12 Courses Enrolled|25 Sessions </span>
        </div>

        <motion.button
          className="tp-edit-btn"
          variants={hoverVariants}
          whileHover="hover"
          whileTap="tap"
          onClick={() => setIsModalOpen(true)}
        >
          <Edit3 size={18} />
          Edit Profile
        </motion.button>
      </motion.div>

      <motion.div className="tp-shortcuts" variants={itemVariants}>
        <h3 className="tp-heading">All Shortcuts</h3>

        <div className="tp-shortcut-row">
          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/enrolled-classes")}
          >
            <BookOpen className="tp-icon" />
            <span>Enrolled Classes</span>
          </motion.div>

          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/live-lectures")}
          >
            <Play className="tp-icon" />
            <span>Live Lectures</span>
          </motion.div>
        </div>

        <div className="tp-shortcut-row">
          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/submit-assignment")}
          >
            <ClipboardList className="tp-icon" />
            <span>Assignments</span>
          </motion.div>

          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/tests-quizzes")}
          >
            <FileCheck className="tp-icon" />
            <span>Tests & Quizzes</span>
          </motion.div>
        </div>

        <div className="tp-shortcut-row">
          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/my-grades")}
          >
            <Award className="tp-icon" />
            <span>My Grades</span>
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
            onClick={() => handleNavigation("/ai-tutor")}
          >
            <Brain className="tp-icon" />
            <span>AI Tutor</span>
          </motion.div>

          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/progress-tracker")}
          >
            <TrendingUp className="tp-icon" />
            <span>Progress Tracker</span>
          </motion.div>
        </div>

        <div className="tp-shortcut-row">
          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/downloads")}
          >
            <Download className="tp-icon" />
            <span>Downloads</span>
          </motion.div>

          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/recharge")}
          >
            <CreditCard className="tp-icon" />
            <span>Payment</span>
          </motion.div>
        </div>

        <div className="tp-shortcut-row">
          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/parent-request")}
          >
            <MessageSquare className="tp-icon" />
            <span>Permission</span>
          </motion.div>

          <motion.div
            className="tp-shortcut-item"
            variants={hoverVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => handleNavigation("/student-performance")}
          >
            <Briefcase className="tp-icon" />
            <span>Student Performance</span>
          </motion.div>
        </div>
      </motion.div>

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

      {isModalOpen && (
        <motion.div
          className="tp-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsModalOpen(false)}
        >
          <motion.div
            className="tp-modal-content"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tp-modal-header">
              <h2 className="tp-modal-title">Edit Profile</h2>
              <motion.button
                className="tp-modal-close"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsModalOpen(false)}
              >
                <X size={24} />
              </motion.button>
            </div>

            <form className="tp-modal-form" onSubmit={handleSubmit}>
              <div className="tp-form-group">
                <label className="tp-form-label">Profile Photo</label>
                <div className="tp-photo-upload">
                  <motion.img
                    src={formData.profilePhoto}
                    alt="Profile"
                    className="tp-upload-preview"
                    whileHover={{ scale: 1.05 }}
                  />
                  <label className="tp-upload-btn">
                    <Image size={20} />
                    Change Photo
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="tp-file-input"
                    />
                  </label>
                </div>
              </div>

              <div className="tp-form-group">
                <label className="tp-form-label">Name</label>
                <div className="tp-input-wrapper">
                  <User className="tp-input-icon" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="tp-form-input"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div className="tp-form-group">
                <label className="tp-form-label">Phone Number</label>
                <div className="tp-input-wrapper">
                  <Phone className="tp-input-icon" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="tp-form-input"
                    placeholder="Enter your phone number"
                  />
                </div>
              </div>

              <div className="tp-form-group">
                <label className="tp-form-label">Email</label>
                <div className="tp-input-wrapper">
                  <Mail className="tp-input-icon" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="tp-form-input"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                className="tp-submit-btn"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Save Changes
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default StudentOnline;