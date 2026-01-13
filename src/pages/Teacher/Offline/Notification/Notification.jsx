import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Bell,
  Home,
  FileText,
  PlayCircle,
  Briefcase,
} from "lucide-react";
import "./Notification.css";

const Notification = () => {
  const [activeTab, setActiveTab] = useState("all");

  // Sample notification data
  const notifications = {
    all: [
      {
        id: 1,
        type: "student",
        title: "New doubt in Mathematics",
        message: "Rahul Sharma has asked a doubt about Calculus concepts",
        sender: "Rahul Sharma",
        time: "5m ago",
        hasReply: true,
        isUnread: true
      },
      {
        id: 2,
        type: "admin",
        title: "Meeting Scheduled",
        message: "Department meeting tomorrow at 10:00 AM in Conference Room",
        sender: "Admin",
        time: "1h ago",
        hasReply: false,
        isUnread: true
      },
      {
        id: 3,
        type: "student",
        title: "Assignment Submission",
        message: "Priya Singh submitted the Physics assignment",
        sender: "Priya Singh",
        time: "2h ago",
        hasReply: false,
        isUnread: false
      }
    ],
    students: [
      {
        id: 1,
        type: "student",
        title: "New doubt in Mathematics",
        message: "Rahul Sharma has asked a doubt about Calculus concepts",
        sender: "Rahul Sharma",
        time: "5m ago",
        hasReply: true,
        isUnread: true
      },
      {
        id: 3,
        type: "student",
        title: "Assignment Submission",
        message: "Priya Singh submitted the Physics assignment",
        sender: "Priya Singh",
        time: "2h ago",
        hasReply: false,
        isUnread: false
      }
    ],
    admin: [
      {
        id: 2,
        type: "admin",
        title: "Meeting Scheduled",
        message: "Department meeting tomorrow at 10:00 AM in Conference Room",
        sender: "Admin",
        time: "1h ago",
        hasReply: false,
        isUnread: true
      }
    ],
    unread: [
      {
        id: 1,
        type: "student",
        title: "New doubt in Mathematics",
        message: "Rahul Sharma has asked a doubt about Calculus concepts",
        sender: "Rahul Sharma",
        time: "5m ago",
        hasReply: true,
        isUnread: true
      },
      {
        id: 2,
        type: "admin",
        title: "Meeting Scheduled",
        message: "Department meeting tomorrow at 10:00 AM in Conference Room",
        sender: "Admin",
        time: "1h ago",
        hasReply: false,
        isUnread: true
      }
    ]
  };

  const handleReply = (notificationId) => {
    console.log(`Reply to notification: ${notificationId}`);
    // Navigate to reply page
  };

  const handleBack = () => {
    console.log("Go back");
    // Navigate back
  };

  return (
    <motion.div
      className="noti-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="noti-header">
        <div className="noti-header-content">
          <button className="noti-back-btn" onClick={handleBack}>
            <ArrowLeft className="noti-back-icon" />
          </button>
          <h1 className="noti-title">Notifications</h1>
          <div className="noti-header-placeholder"></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="noti-tabs">
        <button
          className={`noti-tab ${activeTab === "all" ? "active" : ""}`}
          onClick={() => setActiveTab("all")}
        >
          All
        </button>
        <button
          className={`noti-tab ${activeTab === "students" ? "active" : ""}`}
          onClick={() => setActiveTab("students")}
        >
          Students
        </button>
        <button
          className={`noti-tab ${activeTab === "admin" ? "active" : ""}`}
          onClick={() => setActiveTab("admin")}
        >
          Admin
        </button>
        <button
          className={`noti-tab ${activeTab === "unread" ? "active" : ""}`}
          onClick={() => setActiveTab("unread")}
        >
          Unread
        </button>
      </div>

      {/* Notifications List */}
      <div className="noti-content">
        <div className="noti-section">
          <h3 className="noti-section-title">Today</h3>
          <div className="noti-list">
            {notifications[activeTab].map((notification) => (
              <motion.div
                key={notification.id}
                className={`noti-item ${notification.isUnread ? "unread" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="noti-item-left">
                  <div className="noti-icon-wrapper">
                    <Bell className="noti-icon" />
                  </div>
                </div>
                
                <div className="noti-item-content">
                  <div className="noti-item-header">
                    <h4 className="noti-item-title">{notification.title}</h4>
                    <span className="noti-time">{notification.time}</span>
                  </div>
                  
                  <p className="noti-message">{notification.message}</p>
                  
                  <div className="noti-item-footer">
                    <span className="noti-sender">{notification.sender}</span>
                    {notification.hasReply && (
                      <button 
                        className="noti-reply-btn"
                        onClick={() => handleReply(notification.id)}
                      >
                        Reply
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="noti-bottom-nav">
        <div className="noti-nav-icon">
          <Home />
        </div>
        <div className="noti-nav-icon active">
          <Bell />
        </div>
        <div className="noti-nav-icon">
          <PlayCircle />
        </div>
        <div className="noti-nav-icon">
          <FileText />
        </div>
      </div>
    </motion.div>
  );
};

export default Notification;