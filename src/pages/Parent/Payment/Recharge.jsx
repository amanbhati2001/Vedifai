import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Calendar, CreditCard, Clock, CheckCircle, AlertCircle, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./Recharge.css";

const Recharge = () => {
  const navigate = useNavigate();
  const [showRechargeModal, setShowRechargeModal] = useState(false);

  // Sample data
  const upcomingRecharges = [
    {
      id: 1,
      date: "15 Dec 2024",
      amount: "₹2,499",
      status: "scheduled",
      type: "Monthly Plan"
    },
    {
      id: 2,
      date: "15 Jan 2025",
      amount: "₹2,499",
      status: "scheduled", 
      type: "Monthly Plan"
    }
  ];

  const rechargeHistory = [
    {
      id: 1,
      date: "15 Nov 2024",
      amount: "₹2,499",
      status: "completed",
      mode: "Credit Card",
      transactionId: "TXN784923"
    },
    {
      id: 2,
      date: "15 Oct 2024",
      amount: "₹2,499", 
      status: "completed",
      mode: "UPI",
      transactionId: "TXN674812"
    },
    {
      id: 3,
      date: "15 Sep 2024",
      amount: "₹2,499",
      status: "completed",
      mode: "Debit Card",
      transactionId: "TXN563901"
    },
    {
      id: 4,
      date: "15 Aug 2024",
      amount: "₹2,199",
      status: "completed",
      mode: "Net Banking",
      transactionId: "TXN452890"
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, duration: 0.5 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  const hoverVariants = {
    hover: { 
      scale: 1.02, 
      transition: { duration: 0.2, ease: "easeInOut" } 
    },
    tap: { scale: 0.98 }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      transition: { duration: 0.3, ease: "easeOut" } 
    },
    exit: { 
      opacity: 0, 
      scale: 0.8, 
      transition: { duration: 0.2 } 
    }
  };

  const handleRechargeNow = () => {
    setShowRechargeModal(true);
    // Simulate recharge process
    setTimeout(() => {
      setShowRechargeModal(false);
    }, 2000);
  };

  return (
    <motion.div
      className="rc-container"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div 
        className="rc-header"
        variants={itemVariants}
      >
        <motion.button
          className="rc-back-btn"
          onClick={() => navigate(-1)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <ArrowLeft size={24} />
        </motion.button>
        <h1 className="rc-title">Wallet Recharge</h1>
        <div className="rc-header-placeholder"></div>
      </motion.div>

      {/* Current Balance */}
      <motion.div 
        className="rc-balance-card"
        variants={itemVariants}
        whileHover="hover"
      >
        <div className="rc-balance-content">
          <div className="rc-balance-info">
            <span className="rc-balance-label">Current Balance</span>
            <h2 className="rc-balance-amount">₹1,250</h2>
            <span className="rc-balance-validity">Valid until: 15 Dec 2024</span>
          </div>
          <motion.div 
            className="rc-balance-icon"
            animate={{ rotate: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
          >
            <Zap size={32} />
          </motion.div>
        </div>
      </motion.div>

      {/* Upcoming Recharges */}
      <motion.div 
        className="rc-section"
        variants={itemVariants}
      >
        <div className="rc-section-header">
          <h2 className="rc-section-title">Upcoming Recharges</h2>
          <AlertCircle size={18} className="rc-info-icon" />
        </div>
        <p className="rc-section-subtitle">Scheduled automatic payments</p>

        <div className="rc-upcoming-list">
          {upcomingRecharges.map((recharge, index) => (
            <motion.div
              key={recharge.id}
              className="rc-upcoming-item"
              variants={itemVariants}
              whileHover="hover"
              custom={index}
            >
              <div className="rc-upcoming-content">
                <div className="rc-upcoming-icon">
                  <Calendar size={20} />
                </div>
                <div className="rc-upcoming-info">
                  <h4 className="rc-upcoming-type">{recharge.type}</h4>
                  <p className="rc-upcoming-date">{recharge.date}</p>
                </div>
                <div className="rc-upcoming-amount">
                  {recharge.amount}
                </div>
              </div>
              <div className="rc-upcoming-status">
                <Clock size={14} />
                <span>Scheduled</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Monthly Recharge Plan */}
      <motion.div 
        className="rc-plan-card"
        variants={itemVariants}
        whileHover="hover"
      >
        <div className="rc-plan-header">
          <h3 className="rc-plan-title">Monthly Recharge Plan</h3>
          <motion.div
            className="rc-plan-badge"
            animate={{ 
              backgroundColor: ["#4a6a27", "#8bc34a", "#4a6a27"] 
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Active
          </motion.div>
        </div>
        
        <div className="rc-plan-details">
          <div className="rc-plan-item">
            <span className="rc-plan-label">Amount</span>
            <span className="rc-plan-value">₹2,499/month</span>
          </div>
          <div className="rc-plan-item">
            <span className="rc-plan-label">Next Recharge</span>
            <span className="rc-plan-value">15 Dec 2024</span>
          </div>
          <div className="rc-plan-item">
            <span className="rc-plan-label">Payment Method</span>
            <span className="rc-plan-value">Credit Card •••• 4567</span>
          </div>
        </div>

        <motion.button
          className="rc-recharge-btn"
          onClick={handleRechargeNow}
          whileHover="hover"
          whileTap="tap"
          variants={hoverVariants}
        >
          <Zap size={20} />
          Recharge Now
        </motion.button>
      </motion.div>

      {/* Recharge History */}
      <motion.div 
        className="rc-section"
        variants={itemVariants}
      >
        <div className="rc-section-header">
          <h2 className="rc-section-title">Recharge History</h2>
          <span className="rc-history-count">{rechargeHistory.length} transactions</span>
        </div>

        <div className="rc-history-list">
          {rechargeHistory.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              className="rc-history-item"
              variants={itemVariants}
              whileHover="hover"
              custom={index}
            >
              <div className="rc-history-content">
                <div className="rc-history-icon">
                  <CheckCircle size={20} />
                </div>
                <div className="rc-history-info">
                  <h4 className="rc-history-amount">{transaction.amount}</h4>
                  <p className="rc-history-date">{transaction.date}</p>
                  <p className="rc-history-mode">{transaction.mode}</p>
                </div>
                <div className="rc-history-status">
                  <div className="rc-status-completed">
                    <CheckCircle size={14} />
                    Completed
                  </div>
                  <span className="rc-transaction-id">{transaction.transactionId}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recharge Modal */}
      <AnimatePresence>
        {showRechargeModal && (
          <motion.div
            className="rc-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowRechargeModal(false)}
          >
            <motion.div
              className="rc-modal-content"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                className="rc-modal-icon"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 180, 360] 
                }}
                transition={{ duration: 1.5 }}
              >
                <Zap size={48} />
              </motion.div>
              
              <h3 className="rc-modal-title">Recharge Initiated!</h3>
              <p className="rc-modal-message">
                Your wallet will be recharged with ₹2,499. 
                The amount will be deducted from your credit card.
              </p>
              
              <motion.div
                className="rc-loading-bar"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Recharge;