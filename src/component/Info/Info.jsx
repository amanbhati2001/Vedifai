import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  User,
  BookOpen,
  GraduationCap,
  Users,
  Calendar,
  Shield,
} from "lucide-react";
import "./Info.css";

const StudentProfile = () => {
  // Sample student data
  const studentData = {
    id: "STU2024001",
    name: "Rahul Sharma",
    photo: "/assets/images/student1.jpg",
    mobile: "+91 98765 43210",
    email: "rahul.sharma@email.com",
    class: "12th Grade - Science",
    subjects: ["Mathematics", "Physics", "Chemistry"],
    fatherName: "Mr. Rajesh Sharma",
    fatherMobile: "+91 98765 43211",
    motherName: "Mrs. Priya Sharma",
    address: "House No. 123, Sector 15, Chandigarh, 160015",
    dateOfBirth: "15 March 2006",
    age: "18 years",
    enrollmentDate: "1 April 2023",
    performance: "Excellent",
    attendance: "95%",
    lastAssessment: "85%"
  };

  const handleBack = () => {
    console.log("Navigate back");
  };

  const handleCall = (number) => {
    console.log(`Calling: ${number}`);
  };

  const handleEmail = (email) => {
    console.log(`Emailing: ${email}`);
  };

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
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <motion.div
      className="info-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="info-header">
        <div className="info-header-content">
          <motion.button
            className="info-back-btn"
            onClick={handleBack}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft className="info-back-icon" />
          </motion.button>
          <h1 className="info-title">Student Profile</h1>
          <div className="info-header-placeholder"></div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="info-content">
        {/* Profile Header */}
        <motion.div className="info-profile-card" variants={itemVariants}>
          <div className="info-photo-section">
            <motion.img
              src={studentData.photo}
              alt={studentData.name}
              className="info-photo"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            />
          </div>
          
          <div className="info-basic-details">
            <div className="info-name-section">
              <h2 className="info-student-name">{studentData.name}</h2>
              <div className="info-id">
                <Shield className="info-id-icon" />
                <span>ID: {studentData.id}</span>
              </div>
            </div>

            <div className="info-class-performance">
              <div className="info-class">
                <GraduationCap className="info-class-icon" />
                <span>{studentData.class}</span>
              </div>
              <div className={`info-performance ${studentData.performance.toLowerCase()}`}>
                {studentData.performance}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Information */}
        <motion.div className="info-card" variants={itemVariants}>
          <h3 className="info-card-title">
            <User className="info-card-icon" />
            Contact Information
          </h3>
          
          <div className="info-details-grid">
            <div className="info-detail-item">
              <div className="info-detail-header">
                <Phone className="info-detail-icon" />
                <span>Mobile Number</span>
              </div>
              <div className="info-detail-value">{studentData.mobile}</div>
              <button 
                className="info-call-btn"
                onClick={() => handleCall(studentData.mobile)}
              >
                <Phone className="info-btn-icon" />
                Call
              </button>
            </div>

            <div className="info-detail-item">
              <div className="info-detail-header">
                <Mail className="info-detail-icon" />
                <span>Email Address</span>
              </div>
              <div className="info-detail-value">{studentData.email}</div>
              <button 
                className="info-email-btn"
                onClick={() => handleEmail(studentData.email)}
              >
                <Mail className="info-btn-icon" />
                Email
              </button>
            </div>

            <div className="info-detail-item full-width">
              <div className="info-detail-header">
                <MapPin className="info-detail-icon" />
                <span>Address</span>
              </div>
              <div className="info-detail-value">{studentData.address}</div>
            </div>
          </div>
        </motion.div>

        {/* Academic Information */}
        <motion.div className="info-card" variants={itemVariants}>
          <h3 className="info-card-title">
            <BookOpen className="info-card-icon" />
            Academic Information
          </h3>
          
          <div className="info-academic-content">
            <div className="info-subjects-section">
              <h4 className="info-subtitle">Subjects</h4>
              <div className="info-subjects-list">
                {studentData.subjects.map((subject, index) => (
                  <span key={index} className="info-subject">
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            <div className="info-stats-section">
              <div className="info-stat">
                <span className="info-stat-label">Attendance</span>
                <span className="info-stat-value">{studentData.attendance}</span>
              </div>
              <div className="info-stat">
                <span className="info-stat-label">Last Assessment</span>
                <span className="info-stat-value">{studentData.lastAssessment}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Parent Information */}
        <motion.div className="info-card" variants={itemVariants}>
          <h3 className="info-card-title">
            <Users className="info-card-icon" />
            Parent Information
          </h3>
          
          <div className="info-parents-grid">
            <div className="info-parent-card">
              <div className="info-parent-header">
                <User className="info-parent-icon" />
                <span className="info-parent-role">Father</span>
              </div>
              <div className="info-parent-name">{studentData.fatherName}</div>
              <div className="info-parent-contact">
                <Phone className="info-contact-icon" />
                <span>{studentData.fatherMobile}</span>
              </div>
              <button 
                className="info-call-btn"
                onClick={() => handleCall(studentData.fatherMobile)}
              >
                <Phone className="info-btn-icon" />
                Call Father
              </button>
            </div>

            <div className="info-parent-card">
              <div className="info-parent-header">
                <User className="info-parent-icon" />
                <span className="info-parent-role">Mother</span>
              </div>
              <div className="info-parent-name">{studentData.motherName}</div>
              <div className="info-parent-contact">
                <Phone className="info-contact-icon" />
                <span>Contact available</span>
              </div>
              <button className="info-contact-btn">
                Contact Mother
              </button>
            </div>
          </div>
        </motion.div>

        {/* Personal Details */}
        <motion.div className="info-card" variants={itemVariants}>
          <h3 className="info-card-title">
            <Calendar className="info-card-icon" />
            Personal Details
          </h3>
          
          <div className="info-personal-grid">
            <div className="info-personal-item">
              <span className="info-personal-label">Date of Birth</span>
              <span className="info-personal-value">{studentData.dateOfBirth}</span>
            </div>
            <div className="info-personal-item">
              <span className="info-personal-label">Age</span>
              <span className="info-personal-value">{studentData.age}</span>
            </div>
            <div className="info-personal-item">
              <span className="info-personal-label">Enrollment Date</span>
              <span className="info-personal-value">{studentData.enrollmentDate}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StudentProfile;