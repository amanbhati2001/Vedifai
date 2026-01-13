import React from "react";
import { useNavigate } from "react-router-dom";
import { Search, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import "./header.css";

const Header = () => {
  const navigate = useNavigate();

  return (
    <header className="header-main">
      <div className="header-container">
        {/* Logo */}
        <motion.div
          className="header-logo"
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="./assets/images/logo.jpg"
            alt="Logo"
            onClick={() => navigate("/")}
          />
        </motion.div>

        {/* Search Bar */}
        <motion.div
          className="header-search"
          whileFocus={{ scale: 1.02 }}
        >
          <div className="header-search-wrapper">
            <Search className="header-search-icon" size={20} />
            <input
              type="text"
              placeholder="Search..."
              className="header-search-input"
            />
          </div>
        </motion.div>

        {/* Chat Icon */}
        <motion.div
          className="header-chat"
          whileHover={{ scale: 1.1 }}
          onClick={() => navigate("/chat")}
        >
          <MessageCircle size={24} className="header-chat-icon" />
        </motion.div>
      </div>
    </header>
  );
};

export default Header;
