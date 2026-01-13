import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Circle } from "lucide-react";
import { motion } from "framer-motion";
import "./Ethic.css";
import Header from "../../../../component/Header/Header";

const EthicStart = () => {
  const navigate = useNavigate();

  return (
<>
{/* header */}
<Header/>

    <section className="ethic-section">
      {/* Header Row */}
      <div className="ethic-top">
        <ArrowLeft
          className="ethic-arrow"
          size={24}
          onClick={() => navigate("/second")}
        />
        <div className="ethic-header">Ethic Test</div>
      </div>

      {/* Progress Bar */}
      <div className="ethic-progress">
        <p className="ethic-step">Step 3/3</p>
        <div className="ethic-progress-bar">
          <div className="ethic-progress-fill"></div>
        </div>
      </div>

      {/* Main Heading */}
      <motion.h2
        className="ethic-heading"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Ethics Test
      </motion.h2>

      {/* Paragraph */}
      <motion.p
        className="ethic-para"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        This test evaluates your moral judgment and integrity in decision-making
        scenarios. Please ensure a calm environment before starting.
      </motion.p>

      {/* Rules Heading */}
      <motion.h3
        className="ethic-rules-heading"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        Rules
      </motion.h3>

      {/* Rules List */}
      <motion.ul
        className="ethic-rules"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <li>
          <Circle size={10} className="ethic-dot" /> 20 Multiple Choice Questions
        </li>
        <li>
          <Circle size={10} className="ethic-dot" /> Time Limit: 15 Minutes
        </li>
        <li>
          <Circle size={10} className="ethic-dot" /> One Attempt Allowed
        </li>
      </motion.ul>

      {/* Begin Test Button */}
      <motion.button
        className="ethic-btn"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
        onClick={() => navigate("/mcq")}
      >
        Begin Test
      </motion.button>
    </section>
</>
  );
};

export default EthicStart;
