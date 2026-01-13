import React from "react";
import "./Fail.css";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

const Fail = () => {
  return (
    <motion.div
      className="fail-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="fail-header">
        <ArrowLeft className="fail-back" size={26} />
        <h2 className="fail-title">Test Result</h2>
      </div>

      {/* Result Section */}
      <motion.div
        className="fail-result-section"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h4 className="fail-sub">Result</h4>
        <h1 className="fail-status">Failed</h1>
        <p className="fail-msg">
          We’re sorry to inform you that you didn’t pass this time. Keep
          learning and come back stronger!
        </p>
      </motion.div>

      {/* Message Section */}
      <div className="fail-connect-section">
        <div className="fail-left">
          <p className="fail-mentor-msg">
            For further assistance, please connect with our mentor.
          </p>
        </div>
        <div className="fail-right">
          <button className="fail-connect-btn">
            <MessageSquare size={18} className="fail-chat-icon" />
            Connect
          </button>
        </div>
      </div>

      {/* Detail Section */}
      <motion.div
        className="fail-detail-section"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="fail-detail-left">
          <h3 className="fail-detail-title">Test Result</h3>
          <p className="fail-test-name">Ethic Test</p>
          <p className="fail-date">Date: October 4, 2025</p>
        </div>
        <div className="fail-detail-right">
          <img
            src="./assets/images/2.png"
            alt="Test Result"
            className="fail-img"
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Fail;
