import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Download,
  Filter,
  Calendar,
  BookOpen,
  CreditCard,
  Clock,
  CheckCircle,
  AlertCircle,
  Home,
  Bell,
  MessageCircle,
  FileText,
  IndianRupee,
  Wallet,
  TrendingUp,
  AlertTriangle,
  History,
  Building,
  User,
  Hash,
  MapPin,
} from "lucide-react";
import "./Payment.css";

const Payment = () => {
  const [dateRange, setDateRange] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");

  // Earning summary data
  const earningSummary = {
    totalEarning: 45250,
    allTimeEarning: 285600,
    pendingPayments: 12500,
    lastPayment: {
      amount: 8000,
      date: "10 Dec 2024",
      status: "received"
    }
  };

  // Payment history data
  const paymentHistory = [
    {
      id: 1,
      student: "Rahul Sharma",
      subject: "Mathematics",
      date: "10 Dec 2024",
      amount: 8000,
      status: "completed",
      duration: "20 sessions",
      method: "Bank Transfer"
    },
    {
      id: 2,
      student: "Priya Singh",
      subject: "Physics",
      date: "05 Dec 2024",
      amount: 7500,
      status: "completed",
      duration: "18 sessions",
      method: "UPI"
    },
    {
      id: 3,
      student: "Amit Kumar",
      subject: "Computer Science",
      date: "28 Nov 2024",
      amount: 6000,
      status: "completed",
      duration: "15 sessions",
      method: "Cash"
    },
    {
      id: 4,
      student: "Neha Patel",
      subject: "Chemistry",
      date: "15 Dec 2024",
      amount: 12500,
      status: "pending",
      duration: "25 sessions",
      method: "Bank Transfer"
    }
  ];

  // Bank details
  const bankDetails = {
    accountHolder: "Dr. Anjali Sharma",
    accountNumber: "1234 5678 9012 3456",
    bankName: "State Bank of India",
    ifscCode: "SBIN0000123",
    branch: "Sector 17, Chandigarh",
    accountType: "Savings Account"
  };

  const handleBack = () => {
    console.log("Navigate back");
  };

  const handleDownloadPDF = () => {
    console.log("Downloading PDF...");
    // PDF download functionality
  };

  const handleFilter = () => {
    console.log("Applying filters...");
    // Filter logic
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="payment-status-icon completed" />;
      case "pending":
        return <Clock className="payment-status-icon pending" />;
      default:
        return <AlertCircle className="payment-status-icon failed" />;
    }
  };

  const SummaryCard = ({ title, amount, subtitle, icon, color }) => (
    <motion.div
      className="payment-summary-card"
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="summary-card-content">
        <div className="summary-text">
          <p className="summary-title">{title}</p>
          <div className="summary-amount">
            <IndianRupee className="rupee-icon" />
            <span className="amount">{amount.toLocaleString()}</span>
          </div>
          <p className="summary-subtitle">{subtitle}</p>
        </div>
        <div className="summary-icon-container" style={{ color }}>
          {icon}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="payment-container">
      {/* Header */}
      <div className="payment-header">
        <div className="payment-header-content">
          <button className="payment-back-btn" onClick={handleBack}>
            <ArrowLeft className="payment-back-icon" />
          </button>
          <h1 className="payment-title">Payments</h1>
          <div className="payment-header-placeholder"></div>
        </div>
      </div>

      {/* Earning Summary */}
      <div className="payment-content">
        <section className="payment-section">
          <h2 className="payment-section-title">Earning Summary</h2>
          <div className="payment-summary-grid">
            <SummaryCard
              title="This Month"
              subtitle="Total earning"
              amount={earningSummary.totalEarning}
              icon={<Wallet className="summary-icon" />}
              color="#8bc34a"
            />
            <SummaryCard
              title="All Time"
              subtitle="Lifetime earnings"
              amount={earningSummary.allTimeEarning}
              icon={<TrendingUp className="summary-icon" />}
              color="#4a6a27"
            />
            <SummaryCard
              title="Pending"
              subtitle="Awaiting payments"
              amount={earningSummary.pendingPayments}
              icon={<AlertTriangle className="summary-icon" />}
              color="#f59e0b"
            />
            <SummaryCard
              title="Last Payment"
              subtitle={earningSummary.lastPayment.date}
              amount={earningSummary.lastPayment.amount}
              icon={<History className="summary-icon" />}
              color="#10b981"
            />
          </div>
        </section>

        {/* Payment History */}
        <section className="payment-section">
          <div className="payment-history-header">
            <h2 className="payment-section-title">Payment History</h2>
            <button className="payment-download-btn" onClick={handleDownloadPDF}>
              <Download className="download-icon" />
              Download PDF
            </button>
          </div>

          {/* Filters */}
          <div className="payment-filters">
            <div className="filter-group">
              <Calendar className="filter-icon" />
              <select 
                className="filter-select"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
              >
                <option value="">Date Range</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="quarter">This Quarter</option>
                <option value="year">This Year</option>
              </select>
            </div>

            <div className="filter-group">
              <Filter className="filter-icon" />
              <select 
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <div className="filter-group">
              <BookOpen className="filter-icon" />
              <select 
                className="filter-select"
                value={subjectFilter}
                onChange={(e) => setSubjectFilter(e.target.value)}
              >
                <option value="all">All Subjects</option>
                <option value="mathematics">Mathematics</option>
                <option value="physics">Physics</option>
                <option value="chemistry">Chemistry</option>
                <option value="computer">Computer Science</option>
              </select>
            </div>

            <button className="filter-apply-btn" onClick={handleFilter}>
              Apply
            </button>
          </div>

          {/* Payment History List */}
          <div className="payment-history-list">
            {paymentHistory.map((payment, index) => (
              <motion.div
                key={payment.id}
                className="payment-history-item"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="payment-item-main">
                  <div className="payment-student-info">
                    <h4 className="student-name">{payment.student}</h4>
                    <p className="payment-subject">{payment.subject} • {payment.duration}</p>
                  </div>
                  <div className="payment-amount-section">
                    <div className="payment-amount-display">
                      <IndianRupee className="rupee-icon small" />
                      <span className="amount">{payment.amount.toLocaleString()}</span>
                    </div>
                    <p className="payment-date">{payment.date}</p>
                  </div>
                </div>
                <div className="payment-item-footer">
                  <div className="payment-status">
                    {getStatusIcon(payment.status)}
                    <span className={`status-text ${payment.status}`}>
                      {payment.status}
                    </span>
                  </div>
                  <span className="payment-method">{payment.method}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Bank Details */}
        <section className="payment-section">
          <h2 className="payment-section-title">Bank Details</h2>
          <motion.div 
            className="bank-details-card"
            whileHover={{ scale: 1.01 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="bank-card-header">
              <CreditCard className="bank-card-icon" />
              <h3 className="bank-card-title">Bank Account Information</h3>
            </div>
            
            <div className="bank-details-grid">
              <div className="bank-detail-item">
                <User className="bank-detail-icon" />
                <div className="bank-detail-content">
                  <span className="bank-detail-label">Account Holder</span>
                  <span className="bank-detail-value">{bankDetails.accountHolder}</span>
                </div>
              </div>
              
              <div className="bank-detail-item">
                <Hash className="bank-detail-icon" />
                <div className="bank-detail-content">
                  <span className="bank-detail-label">Account Number</span>
                  <span className="bank-detail-value">{bankDetails.accountNumber}</span>
                </div>
              </div>
              
              <div className="bank-detail-item">
                <Building className="bank-detail-icon" />
                <div className="bank-detail-content">
                  <span className="bank-detail-label">Bank Name</span>
                  <span className="bank-detail-value">{bankDetails.bankName}</span>
                </div>
              </div>
              
              <div className="bank-detail-item">
                <CreditCard className="bank-detail-icon" />
                <div className="bank-detail-content">
                  <span className="bank-detail-label">IFSC Code</span>
                  <span className="bank-detail-value">{bankDetails.ifscCode}</span>
                </div>
              </div>
              
              <div className="bank-detail-item">
                <MapPin className="bank-detail-icon" />
                <div className="bank-detail-content">
                  <span className="bank-detail-label">Branch</span>
                  <span className="bank-detail-value">{bankDetails.branch}</span>
                </div>
              </div>
              
              <div className="bank-detail-item">
                <FileText className="bank-detail-icon" />
                <div className="bank-detail-content">
                  <span className="bank-detail-label">Account Type</span>
                  <span className="bank-detail-value">{bankDetails.accountType}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      {/* Bottom Navigation */}
      <div className="payment-bottom-nav">
        <div className="payment-nav-icon">
          <Home />
        </div>
        <div className="payment-nav-icon">
          <Bell />
        </div>
        <div className="payment-nav-icon">
          <MessageCircle />
        </div>
        <div className="payment-nav-icon active">
          <CreditCard />
        </div>
        <div className="payment-nav-icon">
          <FileText />
        </div>
      </div>
    </div>
  );
};

export default Payment;