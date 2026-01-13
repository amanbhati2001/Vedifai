import React from "react";
import "./pass.css";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle, User } from "lucide-react";
import { motion } from "framer-motion";

const Pass = () => {
    const navigate = useNavigate();
  return (
    <motion.div
      className="pass-container"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="pass-header">
        <ArrowLeft className="pass-back" size={26} />
        <h2 className="pass-title">Test Result</h2>
      </div>

      {/* Main Result Section */}
      <motion.div
        className="pass-result-section"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
      >
        <img src="./assets/images/1.png" alt="Pass" className="pass-img-main" />

        <div className="pass-flex">
          <div className="pass-left">
            <h4 className="pass-result-label">Result</h4>
            <h1 className="pass-status">Passed</h1>
            <p className="pass-msg">
              Congratulations! You have successfully cleared the test with flying colors.
            </p>
          </div>

          <div className="pass-right">
            <button className="pass-btn">
              <CheckCircle size={18} className="pass-icon" />
              Passed
            </button>
          </div>
        </div>
      </motion.div>

      {/* Detail Section */}
      <motion.div
        className="pass-detail-section"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="pass-detail-left">
          <h3 className="pass-detail-title">Test Result</h3>
          <p className="pass-detail-sub">Ethic Test</p>
          <p className="pass-date">Date: October 4, 2025</p>
        </div>
        <div className="pass-detail-right">
          <img src="./assets/images/1.png" alt="Congrats" className="pass-detail-img" />
        </div>
      </motion.div>

      {/* Appreciation */}
      <motion.div
        className="pass-appreciation"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <p>We appreciate your hard work and dedication. Keep up the great effort!</p>
      </motion.div>

      {/* Bottom Button */}
      <div className="pass-footer">
           <button
  onClick={() => navigate("/profile")}
  className="pass-complete-btn"
>
  <User size={18} className="pass-user-icon" />
  Complete Profile
</button>

      </div>
    </motion.div>
  );
};

export default Pass;
