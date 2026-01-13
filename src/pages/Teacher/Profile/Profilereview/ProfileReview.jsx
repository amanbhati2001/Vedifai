import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "./profileReview.css";

const ProfileReview = () => {
  // Countdown timer in seconds (24 hours)
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Convert seconds to HH, MM, SS
  const getTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return { h, m, s };
  };

  const { h, m, s } = getTime(timeLeft);

  return (
    <motion.div
      className="profRev-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <h2 className="profRev-heading">Profile Review</h2>
      <p className="profRev-msg">
        Your profile will be reviewed under 24 hours. Please wait patiently.
      </p>

      {/* Timer */}
      <div className="profRev-timer">
        <div className="profRev-timeBox">
          <span className="profRev-timeNum">{h}</span>
          <span className="profRev-timeLabel">Hours</span>
        </div>
        <div className="profRev-timeBox">
          <span className="profRev-timeNum">{m}</span>
          <span className="profRev-timeLabel">Minutes</span>
        </div>
        <div className="profRev-timeBox">
          <span className="profRev-timeNum">{s}</span>
          <span className="profRev-timeLabel">Seconds</span>
        </div>
      </div>

      {/* Assistance */}
      <p className="profRev-assistance">
        For assistance, contact our support team.
      </p>

      {/* Next Button */}
      <div className="profRev-btn-container">
        <button className="profRev-nextBtn"><a href="/reels">Next</a></button>
      </div>
    </motion.div>
  );
};

export default ProfileReview;
