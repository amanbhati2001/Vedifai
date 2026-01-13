import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Eye, 
  X, 
  CheckCircle, 
  XCircle, 
  Clock,
  Calendar,
  User,
  BookOpen,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  Video,
  Wifi,
  Laptop,
  Home
} from 'lucide-react';

const Permissions = () => {
  const [activeTab, setActiveTab] = useState('today');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [showRequestModal, setShowRequestModal] = useState(false);

  const permissionRequests = {
    today: [
      {
        id: 1,
        studentName: 'Aarav Sharma',
        class: 'Class 10A',
        rollNo: '101',
        avatar: '👨‍🎓',
        type: 'Class Leave',
        reason: 'Internet Connectivity Issues',
        date: '2024-01-15',
        time: 'Full Day',
        status: 'pending',
        description: 'My internet service provider is conducting maintenance in our area today. I wont be able to attend any online classes. I will catch up with recorded lectures.',
        parentContact: '+91 98765 43210',
        emergencyContact: '+91 98765 43211',
        address: '123 Main Street, Mumbai',
        device: 'Laptop',
        internetSpeed: 'Unavailable',
        previousAttendance: '95%'
      },
      {
        id: 2,
        studentName: 'Priya Patel',
        class: 'Class 11B',
        rollNo: '205',
        avatar: '👩‍🎓',
        type: 'Late Joining',
        reason: 'Device Technical Issues',
        date: '2024-01-15',
        time: '30 minutes',
        status: 'pending',
        description: 'My laptop is updating its operating system. It should be completed in about 30 minutes. I will join the class as soon as its done.',
        parentContact: '+91 98765 43212',
        emergencyContact: '+91 98765 43213',
        address: '456 Oak Avenue, Delhi',
        device: 'Laptop - Windows',
        internetSpeed: '50 Mbps',
        previousAttendance: '98%'
      },
      {
        id: 3,
        studentName: 'Rohan Kumar',
        class: 'Class 9A',
        rollNo: '309',
        avatar: '👨‍🎓',
        type: 'Early Leave',
        reason: 'Power Outage',
        date: '2024-01-15',
        time: 'Last 2 periods',
        status: 'pending',
        description: 'There is a scheduled power cut in our area from 2 PM to 5 PM. I need to leave the class after the lunch break.',
        parentContact: '+91 98765 43214',
        emergencyContact: '+91 98765 43215',
        address: '789 Tech Park, Bangalore',
        device: 'Desktop PC',
        internetSpeed: 'Unavailable during outage',
        previousAttendance: '92%'
      }
    ],
    history: [
      {
        id: 4,
        studentName: 'Sneha Gupta',
        class: 'Class 12A',
        rollNo: '401',
        avatar: '👩‍🎓',
        type: 'Class Leave',
        reason: 'Medical Emergency',
        date: '2024-01-14',
        time: 'Full Day',
        status: 'approved',
        description: 'Had to visit doctor for sudden fever and cold symptoms.',
        parentContact: '+91 98765 43216',
        emergencyContact: '+91 98765 43217',
        address: '321 Green Valley, Chennai',
        device: 'Tablet',
        internetSpeed: '25 Mbps',
        previousAttendance: '96%'
      },
      {
        id: 5,
        studentName: 'Vikram Singh',
        class: 'Class 10B',
        rollNo: '210',
        avatar: '👨‍🎓',
        type: 'Late Joining',
        reason: 'Software Installation',
        date: '2024-01-14',
        time: '15 minutes',
        status: 'approved',
        description: 'Installing required software for science practical class.',
        parentContact: '+91 98765 43218',
        emergencyContact: '+91 98765 43219',
        address: '654 Lake View, Kolkata',
        device: 'Laptop - Mac',
        internetSpeed: '100 Mbps',
        previousAttendance: '94%'
      },
      {
        id: 6,
        studentName: 'Ananya Reddy',
        class: 'Class 11A',
        rollNo: '115',
        avatar: '👩‍🎓',
        type: 'Class Leave',
        reason: 'Family Emergency',
        date: '2024-01-13',
        time: 'Full Day',
        status: 'rejected',
        description: 'Unexpected family situation requiring immediate attention.',
        parentContact: '+91 98765 43220',
        emergencyContact: '+91 98765 43221',
        address: '987 Hillside, Hyderabad',
        device: 'Smartphone + Laptop',
        internetSpeed: '40 Mbps',
        previousAttendance: '89%'
      }
    ]
  };

  const handleViewRequest = (request) => {
    setSelectedRequest(request);
    setShowRequestModal(true);
  };

  const handleCloseModal = () => {
    setShowRequestModal(false);
    setSelectedRequest(null);
  };

  const handleApprove = (requestId) => {
    alert(`Request ${requestId} approved successfully!`);
    handleCloseModal();
  };

  const handleReject = (requestId) => {
    alert(`Request ${requestId} rejected.`);
    handleCloseModal();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return '#10b981';
      case 'rejected': return '#ef4444';
      case 'pending': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircle size={16} />;
      case 'rejected': return <XCircle size={16} />;
      case 'pending': return <Clock size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const getTypeIcon = (type) => {
    if (type.includes('Leave')) return <Home size={16} />;
    if (type.includes('Late')) return <Clock size={16} />;
    return <Video size={16} />;
  };

  return (
    <div className="pem-container">
      <style jsx>{`
        .pem-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          padding: 20px;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .pem-main-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .pem-header {
          background: white;
          border-radius: 24px;
          padding: 30px;
          margin-bottom: 24px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
          text-align: center;
        }

        .pem-title {
          color: #2e7d32;
          font-size: 2.2rem;
          font-weight: 700;
          margin-bottom: 8px;
        }

        .pem-subtitle {
          color: #9ccc65;
          font-size: 1.1rem;
          font-weight: 600;
        }

        .pem-tabs {
          display: flex;
          background: white;
          border-radius: 20px;
          padding: 8px;
          margin-bottom: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }

        .pem-tab {
          flex: 1;
          padding: 16px 24px;
          border: none;
          background: transparent;
          border-radius: 16px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .pem-tab.active {
          background: #7cb342;
          color: white;
          box-shadow: 0 4px 12px rgba(124, 179, 66, 0.3);
        }

        .pem-tab:not(.active) {
          color: #666;
        }

        .pem-requests-grid {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .pem-request-card {
          background: white;
          border-radius: 20px;
          padding: 24px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          border: 2px solid #e8f5e8;
          transition: all 0.3s ease;
        }

        .pem-request-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
          border-color: #7cb342;
        }

        .pem-request-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .pem-student-info {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .pem-student-avatar {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #fce4be 0%, #f5d0a8 100%);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .pem-student-details {
          display: flex;
          flex-direction: column;
        }

        .pem-student-name {
          color: #2e7d32;
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .pem-student-class {
          color: #9ccc65;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .pem-request-type {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          background: #f0f7f0;
          border-radius: 12px;
          color: #2e7d32;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .pem-request-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 16px;
        }

        .pem-detail-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #666;
          font-size: 0.9rem;
        }

        .pem-detail-icon {
          color: #7cb342;
          width: 16px;
        }

        .pem-request-description {
          background: #f8faf8;
          padding: 16px;
          border-radius: 12px;
          margin-bottom: 16px;
          color: #555;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .pem-request-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .pem-status {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .pem-actions {
          display: flex;
          gap: 8px;
        }

        .pem-view-btn {
          background: #7cb342;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .pem-view-btn:hover {
          background: #689f38;
          transform: scale(1.05);
        }

        .pem-approve-btn {
          background: #10b981;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .pem-approve-btn:hover {
          background: #059669;
          transform: scale(1.05);
        }

        .pem-reject-btn {
          background: #ef4444;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.9rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .pem-reject-btn:hover {
          background: #dc2626;
          transform: scale(1.05);
        }

        .pem-modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }

        .pem-modal {
          background: white;
          border-radius: 24px;
          width: 90%;
          max-width: 500px;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        }

        .pem-modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px;
          border-bottom: 2px solid #e8f5e8;
        }

        .pem-modal-title {
          color: #2e7d32;
          font-size: 1.5rem;
          font-weight: 700;
          margin: 0;
        }

        .pem-close-btn {
          background: none;
          border: none;
          color: #666;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: background 0.3s ease;
        }

        .pem-close-btn:hover {
          background: #f0f0f0;
        }

        .pem-modal-content {
          padding: 24px;
        }

        .pem-modal-student {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
        }

        .pem-modal-avatar {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, #fce4be 0%, #f5d0a8 100%);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .pem-modal-student-info {
          flex: 1;
        }

        .pem-modal-name {
          color: #2e7d32;
          font-size: 1.3rem;
          font-weight: 700;
          margin-bottom: 4px;
        }

        .pem-modal-class {
          color: #9ccc65;
          font-size: 1rem;
          font-weight: 600;
        }

        .pem-details-grid {
          display: grid;
          gap: 16px;
          margin-bottom: 24px;
        }

        .pem-detail-card {
          background: #f8faf8;
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #e8f5e8;
        }

        .pem-detail-card-title {
          color: #2e7d32;
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .pem-contact-info {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .pem-contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #666;
          font-size: 0.9rem;
        }

        .pem-tech-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .pem-tech-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .pem-tech-label {
          color: #689f38;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .pem-tech-value {
          color: #2e7d32;
          font-size: 0.9rem;
          font-weight: 600;
        }

        .pem-description-box {
          background: #f8faf8;
          padding: 16px;
          border-radius: 12px;
          margin-bottom: 24px;
        }

        .pem-description-title {
          color: #2e7d32;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .pem-description-text {
          color: #555;
          line-height: 1.5;
          font-size: 0.9rem;
        }

        .pem-modal-actions {
          display: flex;
          gap: 12px;
        }

        .pem-modal-actions .pem-approve-btn,
        .pem-modal-actions .pem-reject-btn {
          flex: 1;
          padding: 12px;
          font-size: 1rem;
        }

        @media (max-width: 768px) {
          .pem-container {
            padding: 10px;
          }

          .pem-header {
            padding: 20px;
          }

          .pem-title {
            font-size: 1.8rem;
          }

          .pem-tabs {
            flex-direction: column;
            gap: 8px;
          }

          .pem-request-header {
            flex-direction: column;
            gap: 16px;
            align-items: flex-start;
          }

          .pem-request-details {
            grid-template-columns: 1fr;
          }

          .pem-request-footer {
            flex-direction: column;
            gap: 12px;
            align-items: flex-start;
          }

          .pem-actions {
            width: 100%;
            justify-content: space-between;
          }

          .pem-modal {
            width: 95%;
            margin: 10px;
          }

          .pem-tech-info {
            grid-template-columns: 1fr;
          }

          .pem-modal-actions {
            flex-direction: column;
          }
        }

        @media (max-width: 480px) {
          .pem-student-info {
            flex-direction: column;
            text-align: center;
            gap: 12px;
          }

          .pem-request-type {
            align-self: center;
          }
        }
      `}</style>

      <div className="pem-main-content">
        {/* Header Section */}
        <div className="pem-header">
          <h1 className="pem-title">Online Class Permissions</h1>
          <p className="pem-subtitle">Manage student requests for leaves and late joining</p>
        </div>

        {/* Tabs Section */}
        <div className="pem-tabs">
          <button
            className={`pem-tab ${activeTab === 'today' ? 'active' : ''}`}
            onClick={() => setActiveTab('today')}
          >
            <Calendar size={18} />
            Today's Requests
          </button>
          <button
            className={`pem-tab ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <Clock size={18} />
            Request History
          </button>
        </div>

        {/* Requests Grid */}
        <div className="pem-requests-grid">
          <AnimatePresence mode="wait">
            {permissionRequests[activeTab].map((request, index) => (
              <motion.div
                key={request.id}
                className="pem-request-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="pem-request-header">
                  <div className="pem-student-info">
                    <div className="pem-student-avatar">
                      {request.avatar}
                    </div>
                    <div className="pem-student-details">
                      <div className="pem-student-name">{request.studentName}</div>
                      <div className="pem-student-class">{request.class} • Roll No: {request.rollNo}</div>
                    </div>
                  </div>
                  <div className="pem-request-type">
                    {getTypeIcon(request.type)}
                    {request.type}
                  </div>
                </div>

                <div className="pem-request-details">
                  <div className="pem-detail-item">
                    <Calendar className="pem-detail-icon" />
                    Date: {new Date(request.date).toLocaleDateString()}
                  </div>
                  <div className="pem-detail-item">
                    <Clock className="pem-detail-icon" />
                    Time: {request.time}
                  </div>
                  <div className="pem-detail-item">
                    <BookOpen className="pem-detail-icon" />
                    Reason: {request.reason}
                  </div>
                  <div className="pem-detail-item">
                    <Laptop className="pem-detail-icon" />
                    Device: {request.device}
                  </div>
                </div>

                <div className="pem-request-description">
                  {request.description}
                </div>

                <div className="pem-request-footer">
                  <div 
                    className="pem-status"
                    style={{ 
                      background: `${getStatusColor(request.status)}20`,
                      color: getStatusColor(request.status)
                    }}
                  >
                    {getStatusIcon(request.status)}
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </div>
                  
                  <div className="pem-actions">
                    <button
                      className="pem-view-btn"
                      onClick={() => handleViewRequest(request)}
                    >
                      <Eye size={16} />
                      View Details
                    </button>
                    
                    {activeTab === 'today' && request.status === 'pending' && (
                      <>
                        <button
                          className="pem-approve-btn"
                          onClick={() => handleApprove(request.id)}
                        >
                          <CheckCircle size={16} />
                          Approve
                        </button>
                        <button
                          className="pem-reject-btn"
                          onClick={() => handleReject(request.id)}
                        >
                          <XCircle size={16} />
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Request Details Modal */}
      <AnimatePresence>
        {showRequestModal && selectedRequest && (
          <motion.div
            className="pem-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
          >
            <motion.div
              className="pem-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pem-modal-header">
                <h2 className="pem-modal-title">Request Details</h2>
                <button className="pem-close-btn" onClick={handleCloseModal}>
                  <X size={24} />
                </button>
              </div>

              <div className="pem-modal-content">
                <div className="pem-modal-student">
                  <div className="pem-modal-avatar">
                    {selectedRequest.avatar}
                  </div>
                  <div className="pem-modal-student-info">
                    <div className="pem-modal-name">{selectedRequest.studentName}</div>
                    <div className="pem-modal-class">
                      {selectedRequest.class} • Roll No: {selectedRequest.rollNo}
                    </div>
                  </div>
                </div>

                <div className="pem-details-grid">
                  <div className="pem-detail-card">
                    <div className="pem-detail-card-title">
                      <User size={20} />
                      Request Information
                    </div>
                    <div className="pem-contact-info">
                      <div className="pem-contact-item">
                        <Calendar size={16} />
                        <strong>Type:</strong> {selectedRequest.type}
                      </div>
                      <div className="pem-contact-item">
                        <BookOpen size={16} />
                        <strong>Reason:</strong> {selectedRequest.reason}
                      </div>
                      <div className="pem-contact-item">
                        <Clock size={16} />
                        <strong>Date:</strong> {new Date(selectedRequest.date).toLocaleDateString()}
                      </div>
                      <div className="pem-contact-item">
                        <Clock size={16} />
                        <strong>Time:</strong> {selectedRequest.time}
                      </div>
                    </div>
                  </div>

                  <div className="pem-detail-card">
                    <div className="pem-detail-card-title">
                      <Wifi size={20} />
                      Technical Information
                    </div>
                    <div className="pem-tech-info">
                      <div className="pem-tech-item">
                        <span className="pem-tech-label">Device</span>
                        <span className="pem-tech-value">{selectedRequest.device}</span>
                      </div>
                      <div className="pem-tech-item">
                        <span className="pem-tech-label">Internet Speed</span>
                        <span className="pem-tech-value">{selectedRequest.internetSpeed}</span>
                      </div>
                      <div className="pem-tech-item">
                        <span className="pem-tech-label">Previous Attendance</span>
                        <span className="pem-tech-value">{selectedRequest.previousAttendance}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pem-description-box">
                  <div className="pem-description-title">Student's Explanation</div>
                  <div className="pem-description-text">{selectedRequest.description}</div>
                </div>

                {activeTab === 'today' && selectedRequest.status === 'pending' && (
                  <div className="pem-modal-actions">
                    <button
                      className="pem-approve-btn"
                      onClick={() => handleApprove(selectedRequest.id)}
                    >
                      <CheckCircle size={18} />
                      Approve Request
                    </button>
                    <button
                      className="pem-reject-btn"
                      onClick={() => handleReject(selectedRequest.id)}
                    >
                      <XCircle size={18} />
                      Reject Request
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Permissions;