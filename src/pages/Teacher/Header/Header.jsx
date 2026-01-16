import React, { useState } from "react";
import { Bell, Search, User, MessageCircle, X } from "lucide-react";
import "./Header.css";

const Header = () => {
  const [showNotifications, setShowNotifications] = useState(false);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  return (
    <header className="head-header">
      <div className="head-container">
        {/* Logo */}
        <div className="head-logo">
          <img src="./assets/images/logo.jpg" alt="Logo" className="head-logo-img" />
        </div>

        {/* Search Bar */}
        <div className="head-search">
          <input
            type="text" 
            placeholder="Search here..."
            className="head-search-input"
          />
          <Search className="head-search-icon" />
        </div>

        {/* Icons */}
        <div className="head-icons">
          <div className="head-icon" onClick={toggleNotifications}>
            <Bell className="head-icon-inner" />
            <span className="head-notify-dot"></span>
          </div>
          <div className="head-icon">
            <a href="chat-profile">
    <MessageCircle className="head-icon-inner" />
    </a>
</div>

          <div className="head-icon">
            <a href="teacher-profile">            <User className="head-icon-inner" /></a>
          </div>
        </div>
      </div>

      {/* Notification Dropdown */}
      {showNotifications && (
        <div className="head-dropdown">
          <div className="head-drop-header">
            <h4>Notifications</h4>
            <X className="head-close" onClick={toggleNotifications} />
          </div>
          <ul className="head-drop-list">
            <li className="head-drop-item">
              🎉 Welcome! Your profile setup is 80% complete.
            </li>
            <li className="head-drop-item">
              🔔 You have 3 new messages waiting.
            </li>
            <li className="head-drop-item">
              ✅ Your document verification is in progress.
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
