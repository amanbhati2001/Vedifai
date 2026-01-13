import React from "react";
import { motion } from "framer-motion";
import "./Time.css";

const EthicTimeout = () => {
  return (
    <section className="out-section">
      {/* Top Header */}
      <div className="out-top">
        <h2 className="out-heading">Ethic Test</h2>
        
      </div>
      <div className="out-timer">
          <span className="out-label">Time Remaining:</span>
          <span className="out-time">00:00</span>
        </div>

      {/* Progress Bar */}
      <div className="out-progress-bar">
        <div className="out-progress-fill"></div>
      </div>

      {/* Timeout Message */}
      <motion.h3
        className="out-title"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Your Time is Out!
      </motion.h3>

      <motion.p
        className="out-para"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        The allotted time for your test has ended. Please click below to view
        your result summary and feedback.
      </motion.p>

      {/* Button */}
      <motion.button
        className="out-btn"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      >
        View Result
      </motion.button>
    </section>
  );
};

export default EthicTimeout;
