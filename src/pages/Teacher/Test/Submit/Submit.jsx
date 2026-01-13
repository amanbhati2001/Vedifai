import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./Submit.css";

const SubmitPage = () => {
  const navigate = useNavigate();

  const handleViewResult = () => {
    navigate("/result"); 
  };

  return (
    <section className="sub-section">
      <motion.div
        className="sub-box"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="sub-heading">🎉 Thank You!</h2>
        <p className="sub-para">
          You have successfully submitted your <strong>Ethic Test</strong>.  
          Your responses have been recorded and will be evaluated shortly.
        </p>
        <motion.button
          className="sub-btn"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          onClick={handleViewResult}
        >
          View Result
        </motion.button>
      </motion.div>
    </section>
  );
};

export default SubmitPage;
