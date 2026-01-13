import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Phone,
  Calendar,
  Mail,
  MapPin,
  User,
  BookOpen,
  ChevronRight,
  Home,
  Bell,
  MessageCircle,
  CreditCard,
  FileText,
} from "lucide-react";
import "./StudentDetails.css";

const StudentDetails = () => {
  // Sample student data
  const students = [
    {
      id: 1,
      name: "Rahul Sharma",
      class: "12th Grade - Science",
      contact: "+91 98765 43210",
      email: "rahul.sharma@email.com",
      dob: "15 March 2006",
      address: "Sector 15, Chandigarh",
      subjects: ["Mathematics", "Physics", "Chemistry"],
      image: "/assets/images/student1.jpg",
      performance: "Excellent"
    },
    {
      id: 2,
      name: "Priya Singh",
      class: "11th Grade - Science",
      contact: "+91 98765 43211",
      email: "priya.singh@email.com",
      dob: "22 August 2007",
      address: "Sector 22, Chandigarh",
      subjects: ["Physics", "Mathematics"],
      image: "/assets/images/student2.jpg",
      performance: "Good"
    },
    {
      id: 3,
      name: "Amit Kumar",
      class: "12th Grade - Science",
      contact: "+91 98765 43212",
      email: "amit.kumar@email.com",
      dob: "08 November 2006",
      address: "Sector 8, Chandigarh",
      subjects: ["Computer Science", "Mathematics"],
      image: "/assets/images/student3.jpg",
      performance: "Very Good"
    },
    {
      id: 4,
      name: "Neha Patel",
      class: "11th Grade - Science",
      contact: "+91 98765 43213",
      email: "neha.patel@email.com",
      dob: "30 May 2007",
      address: "Sector 35, Chandigarh",
      subjects: ["Chemistry", "Biology"],
      image: "/assets/images/student4.jpg",
      performance: "Good"
    },
    {
      id: 5,
      name: "Rajesh Kumar",
      class: "12th Grade - Commerce",
      contact: "+91 98765 43214",
      email: "rajesh.kumar@email.com",
      dob: "12 January 2006",
      address: "Sector 20, Chandigarh",
      subjects: ["Mathematics", "Economics"],
      image: "/assets/images/student5.jpg",
      performance: "Excellent"
    }
  ];

  const handleBack = () => {
    console.log("Navigate back");
  };

  const handleViewProfile = (studentId) => {
    console.log(`View profile for student: ${studentId}`);
    // Navigate to student profile
  };

  const handleContact = (contact, type) => {
    console.log(`Contact ${type}: ${contact}`);
    // Handle contact action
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
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const StudentCard = ({ student, index }) => (
    <motion.div
      className="view-student-card"
      variants={itemVariants}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="view-student-header">
        <div className="view-student-class">
          <BookOpen className="view-class-icon" />
          <span>{student.class}</span>
        </div>
        <div className={`view-performance-badge ${student.performance.toLowerCase()}`}>
          {student.performance}
        </div>
      </div>

      <div className="view-student-main">
        <div className="view-student-info">
          <h3 className="view-student-name">{student.name}</h3>
          
          <div className="view-contact-info">
            <div className="view-contact-item">
              <Phone className="view-contact-icon" />
              <span>{student.contact}</span>
            </div>
            <div className="view-contact-item">
              <Mail className="view-contact-icon" />
              <span>{student.email}</span>
            </div>
            <div className="view-contact-item">
              <Calendar className="view-contact-icon" />
              <span>{student.dob}</span>
            </div>
            <div className="view-contact-item">
              <MapPin className="view-contact-icon" />
              <span>{student.address}</span>
            </div>
          </div>

          <div className="view-subjects">
            {student.subjects.map((subject, idx) => (
              <span key={idx} className="view-subject-tag">
                {subject}
              </span>
            ))}
          </div>
        </div>

        <div className="view-student-image">
          <img src={student.image} alt={student.name} />
        </div>
      </div>

      <div className="view-student-footer">
        <button 
          className="view-profile-btn"
          onClick={() => handleViewProfile(student.id)}
        >
          View Profile
          <ChevronRight className="view-btn-icon" />
        </button>
      </div>
    </motion.div>
  );

  return (
    <motion.div
      className="view-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <div className="view-header">
        <div className="view-header-content">
          <button className="view-back-btn" onClick={handleBack}>
            <ArrowLeft className="view-back-icon" />
          </button>
          <h1 className="view-title">Students</h1>
          <div className="view-header-placeholder"></div>
        </div>
      </div>

      {/* Student Cards */}
      <div className="view-content">
        <div className="view-student-list">
          {students.map((student, index) => (
            <StudentCard key={student.id} student={student} index={index} />
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="view-bottom-nav">
        <div className="view-nav-icon">
          <Home />
        </div>
        <div className="view-nav-icon">
          <Bell />
        </div>
        <div className="view-nav-icon">
          <MessageCircle />
        </div>
        <div className="view-nav-icon">
          <CreditCard />
        </div>
        <div className="view-nav-icon active">
          <User />
        </div>
      </div>
    </motion.div>
  );
};

export default StudentDetails;