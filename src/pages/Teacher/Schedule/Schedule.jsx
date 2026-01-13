import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  User,
  Home,
  Bell,
  MessageCircle,
  FileText,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ Add this
import "./Schedule.css";

const Schedule = () => {
  const [activeTab, setActiveTab] = useState("today");
  const navigate = useNavigate(); // ✅ Initialize navigate

  // Sample schedule data
  const scheduleData = {
    today: [
      {
        id: 1,
        student: "Rahul Sharma",
        subject: "Mathematics - Calculus",
        time: "11:00 AM",
        date: "Today | 12 Jun",
        duration: "1 hour",
        address: "Sector 15, Chandigarh",
        contact: "+91 98765 43210",
        grade: "12th Grade",
        status: "upcoming",
      },
      {
        id: 2,
        student: "Priya Singh",
        subject: "Physics - Thermodynamics",
        time: "02:00 PM",
        date: "Today | 12 Jun",
        duration: "1.5 hours",
        address: "Sector 22, Chandigarh",
        contact: "+91 98765 43211",
        grade: "11th Grade",
        status: "upcoming",
      },
      {
        id: 3,
        student: "Amit Kumar",
        subject: "Computer Science - DBMS",
        time: "04:30 PM",
        date: "Today | 12 Jun",
        duration: "1 hour",
        address: "Sector 8, Chandigarh",
        contact: "+91 98765 43212",
        grade: "12th Grade",
        status: "upcoming",
      },
    ],
    tomorrow: [
      {
        id: 1,
        student: "Neha Patel",
        subject: "Chemistry - Organic",
        time: "10:00 AM",
        date: "Tomorrow | 13 Jun",
        duration: "1 hour",
        address: "Sector 35, Chandigarh",
        contact: "+91 98765 43213",
        grade: "11th Grade",
        status: "scheduled",
      },
      {
        id: 2,
        student: "Rajesh Kumar",
        subject: "Mathematics - Algebra",
        time: "01:30 PM",
        date: "Tomorrow | 13 Jun",
        duration: "1.5 hours",
        address: "Sector 20, Chandigarh",
        contact: "+91 98765 43214",
        grade: "12th Grade",
        status: "scheduled",
      },
    ],
    weekly: [
      {
        day: "Monday",
        date: "12 Jun",
        classes: [
          { id: 1, student: "Rahul Sharma", subject: "Mathematics", time: "11:00 AM", address: "Sector 15" },
          { id: 2, student: "Priya Singh", subject: "Physics", time: "02:00 PM", address: "Sector 22" },
        ],
      },
      {
        day: "Tuesday",
        date: "13 Jun",
        classes: [
          { id: 1, student: "Neha Patel", subject: "Chemistry", time: "10:00 AM", address: "Sector 35" },
          { id: 2, student: "Rajesh Kumar", subject: "Mathematics", time: "01:30 PM", address: "Sector 20" },
        ],
      },
      {
        day: "Wednesday",
        date: "14 Jun",
        classes: [{ id: 1, student: "Amit Kumar", subject: "Computer Science", time: "09:00 AM", address: "Sector 8" }],
      },
      {
        day: "Thursday",
        date: "15 Jun",
        classes: [{ id: 1, student: "Rahul Sharma", subject: "Mathematics", time: "11:00 AM", address: "Sector 15" }],
      },
      {
        day: "Friday",
        date: "16 Jun",
        classes: [{ id: 1, student: "Priya Singh", subject: "Physics", time: "10:00 AM", address: "Sector 22" }],
      },
    ],
  };

  // ✅ Navigation functions
  const handleBack = () => {
    navigate("/teacher-profile");
  };

  const handleViewProfile = (student) => {
    // Optional: You can also pass student name in params or state
    navigate("/view-student", { state: { student } });
  };

  const TodayTab = () => (
    <div className="sch-tab-content">
      <h2 className="sch-section-title">Today's Sessions</h2>
      <div className="sch-classes-list">
        {scheduleData.today.map((session, index) => (
          <motion.div
            key={session.id}
            className="sch-session-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="sch-session-header">
              <div className="sch-date-badge">
                <Calendar className="sch-date-icon" />
                <span>{session.date}</span>
              </div>
              <div className="sch-time-badge">
                <Clock className="sch-clock-icon" />
                <span>{session.time}</span>
              </div>
            </div>

            <div className="sch-session-main">
              <div className="sch-student-section">
                <User className="sch-user-icon" />
                <div className="sch-student-info">
                  <h3 className="sch-student-name">{session.student}</h3>
                  <p className="sch-grade">{session.grade}</p>
                </div>
              </div>

              <div className="sch-subject-section">
                <h4 className="sch-subject">{session.subject}</h4>
                <p className="sch-duration">{session.duration}</p>
              </div>

              <div className="sch-address-section">
                <MapPin className="sch-location-icon" />
                <span className="sch-address">{session.address}</span>
              </div>
            </div>

            <div className="sch-session-actions">
              <button
                className="sch-action-btn text-center sch-profile-btn"
                onClick={() => handleViewProfile(session.student)}
              >
                View Profile
                <ChevronRight className="sch-arrow-icon" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const TomorrowTab = () => (
    <div className="sch-tab-content">
      <h2 className="sch-section-title">Tomorrow's Sessions</h2>
      <div className="sch-classes-list">
        {scheduleData.tomorrow.map((session, index) => (
          <motion.div
            key={session.id}
            className="sch-session-card tomorrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="sch-session-header">
              <div className="sch-date-badge">
                <Calendar className="sch-date-icon" />
                <span>{session.date}</span>
              </div>
              <div className="sch-time-badge">
                <Clock className="sch-clock-icon" />
                <span>{session.time}</span>
              </div>
            </div>

            <div className="sch-session-main">
              <div className="sch-student-section">
                <User className="sch-user-icon" />
                <div className="sch-student-info">
                  <h3 className="sch-student-name">{session.student}</h3>
                  <p className="sch-grade">{session.grade}</p>
                </div>
              </div>

              <div className="sch-subject-section">
                <h4 className="sch-subject">{session.subject}</h4>
                <p className="sch-duration">{session.duration}</p>
              </div>

              <div className="sch-address-section">
                <MapPin className="sch-location-icon" />
                <span className="sch-address">{session.address}</span>
              </div>
            </div>

            <div className="sch-session-actions">
              <button
                className="sch-action-btn sch-profile-btn"
                onClick={() => handleViewProfile(session.student)}
              >
                View Details
                <ChevronRight className="sch-arrow-icon" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const WeeklyTab = () => (
    <div className="sch-tab-content">
      <h2 className="sch-section-title">Weekly Schedule</h2>
      <div className="sch-weekly-container">
        {scheduleData.weekly.map((daySchedule, index) => (
          <motion.div
            key={daySchedule.day}
            className="sch-day-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="sch-day-header">
              <h3 className="sch-day-name">{daySchedule.day}</h3>
              <span className="sch-day-date">{daySchedule.date}</span>
            </div>

            <div className="sch-day-sessions">
              {daySchedule.classes.map((session) => (
                <div key={session.id} className="sch-weekly-session">
                  <div className="sch-weekly-time">{session.time}</div>
                  <div className="sch-weekly-details">
                    <h4 className="sch-weekly-student">{session.student}</h4>
                    <p className="sch-weekly-subject">{session.subject}</p>
                    <p className="sch-weekly-address">{session.address}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="sch-container">
      {/* Header */}
      <div className="sch-header">
        <div className="sch-header-content">
          <button className="sch-back-btn" onClick={handleBack}>
            <ArrowLeft className="sch-back-icon" />
          </button>
          <h1 className="sch-title">My Schedule</h1>
          <div className="sch-header-placeholder"></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sch-tabs">
        <button
          className={`sch-tab ${activeTab === "today" ? "active" : ""}`}
          onClick={() => setActiveTab("today")}
        >
          Today
        </button>
        <button
          className={`sch-tab ${activeTab === "tomorrow" ? "active" : ""}`}
          onClick={() => setActiveTab("tomorrow")}
        >
          Tomorrow
        </button>
        <button
          className={`sch-tab ${activeTab === "weekly" ? "active" : ""}`}
          onClick={() => setActiveTab("weekly")}
        >
          Weekly
        </button>
      </div>

      {/* Tab Content */}
      <div className="sch-content">
        {activeTab === "today" && <TodayTab />}
        {activeTab === "tomorrow" && <TomorrowTab />}
        {activeTab === "weekly" && <WeeklyTab />}
      </div>

      {/* Bottom Navigation */}
      <div className="sch-bottom-nav">
        <div className="sch-nav-icon" onClick={() => navigate("/home")}>
          <Home />
        </div>
        <div className="sch-nav-icon" onClick={() => navigate("/notifications")}>
          <Bell />
        </div>
        <div className="sch-nav-icon active" onClick={() => navigate("/schedule")}>
          <Calendar />
        </div>
        <div className="sch-nav-icon" onClick={() => navigate("/messages")}>
          <MessageCircle />
        </div>
        <div className="sch-nav-icon" onClick={() => navigate("/documents")}>
          <FileText />
        </div>
      </div>
    </div>
  );
};

export default Schedule;
