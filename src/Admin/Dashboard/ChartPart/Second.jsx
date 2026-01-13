import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Upload, Pin, BookOpen, Megaphone } from 'lucide-react';
import './Second.css'

// Add Course Modal Component
const AddCourseModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    code: '',
    category: '',
    subject: '',
    duration: '',
    language: '',
    image: null
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, image: file }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Course Data:', formData);
    onClose();
  };

  const handleReset = () => {
    setFormData({
      title: '',
      code: '',
      category: '',
      subject: '',
      duration: '',
      language: '',
      image: null
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="ann-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="ann-modal-content"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ann-modal-header">
              <div className="ann-modal-title-wrapper">
                <BookOpen size={24} className="ann-modal-title-icon" />
                <h2 className="ann-modal-title">Add New Course</h2>
              </div>
              <button className="ann-close-btn" onClick={onClose}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="ann-form">
              <div className="ann-form-grid">
                <div className="ann-form-group">
                  <label className="ann-label">Course Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="ann-input"
                    placeholder="Enter course title"
                    required
                  />
                </div>

                <div className="ann-form-group">
                  <label className="ann-label">Course Code *</label>
                  <input
                    type="text"
                    name="code"
                    value={formData.code}
                    onChange={handleChange}
                    className="ann-input"
                    placeholder="e.g., CS101"
                    required
                  />
                </div>

                <div className="ann-form-group">
                  <label className="ann-label">Category *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="ann-select"
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="programming">Programming</option>
                    <option value="design">Design</option>
                    <option value="business">Business</option>
                    <option value="science">Science</option>
                  </select>
                </div>

                <div className="ann-form-group">
                  <label className="ann-label">Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="ann-input"
                    placeholder="Enter subject"
                    required
                  />
                </div>

                <div className="ann-form-group">
                  <label className="ann-label">Duration *</label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    className="ann-input"
                    placeholder="e.g., 8 weeks"
                    required
                  />
                </div>

                <div className="ann-form-group">
                  <label className="ann-label">Language *</label>
                  <select
                    name="language"
                    value={formData.language}
                    onChange={handleChange}
                    className="ann-select"
                    required
                  >
                    <option value="">Select Language</option>
                    <option value="english">English</option>
                    <option value="spanish">Spanish</option>
                    <option value="french">French</option>
                  </select>
                </div>
              </div>

              <div className="ann-upload-section">
                <label className="ann-label">Course Image</label>
                <div className="ann-upload-area">
                  <Upload size={48} className="ann-upload-icon" />
                  <div className="ann-upload-text">
                    <p>Drag & drop your image here</p>
                    <p className="ann-upload-subtext">or</p>
                    <label className="ann-browse-btn">
                      Browse Files
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="ann-file-input"
                      />
                    </label>
                  </div>
                </div>
                {formData.image && (
                  <p className="ann-file-name">{formData.image.name}</p>
                )}
              </div>

              <div className="ann-modal-actions">
                <button type="button" className="ann-btn ann-btn-secondary" onClick={handleReset}>
                  Reset
                </button>
                <button type="submit" className="ann-btn ann-btn-primary">
                  Create Course
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Create Announcement Modal Component
const CreateAnnouncementModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    title: '',
    details: '',
    scheduleType: 'publishNow',
    date: '',
    time: '',
    audience: 'students',
    pinToDashboard: false,
    attachment: null
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, attachment: file }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Announcement Data:', formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="ann-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="ann-modal-content ann-announcement-modal"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="ann-modal-header">
              <div className="ann-modal-title-wrapper">
                <Megaphone size={24} className="ann-modal-title-icon" />
                <h2 className="ann-modal-title">Create New Announcement</h2>
              </div>
              <button className="ann-close-btn" onClick={onClose}>
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="ann-form">
              <div className="ann-announcement-grid">
                <div className="ann-left-column">
                  <div className="ann-form-group">
                    <label className="ann-label">Announcement Title *</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      className="ann-input"
                      placeholder="Enter announcement title"
                      required
                    />
                  </div>

                  <div className="ann-form-group">
                    <label className="ann-label">Announcement Details *</label>
                    <textarea
                      name="details"
                      value={formData.details}
                      onChange={handleChange}
                      className="ann-textarea"
                      placeholder="Enter announcement details..."
                      rows="6"
                      required
                    />
                  </div>

                  <div className="ann-form-group">
                    <label className="ann-label">Scheduling</label>
                    <div className="ann-radio-group">
                      <label className="ann-radio-label">
                        <input
                          type="radio"
                          name="scheduleType"
                          value="publishNow"
                          checked={formData.scheduleType === 'publishNow'}
                          onChange={handleChange}
                          className="ann-radio"
                        />
                        <span className="ann-radio-custom"></span>
                        Publish Now
                      </label>
                      <label className="ann-radio-label">
                        <input
                          type="radio"
                          name="scheduleType"
                          value="scheduleLater"
                          checked={formData.scheduleType === 'scheduleLater'}
                          onChange={handleChange}
                          className="ann-radio"
                        />
                        <span className="ann-radio-custom"></span>
                        Schedule Later
                      </label>
                    </div>
                  </div>

                  {formData.scheduleType === 'scheduleLater' && (
                    <div className="ann-schedule-fields">
                      <div className="ann-form-grid-2">
                        <div className="ann-form-group">
                          <label className="ann-label">Date</label>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="ann-input"
                          />
                        </div>
                        <div className="ann-form-group">
                          <label className="ann-label">Time</label>
                          <input
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            className="ann-input"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="ann-form-group">
                    <label className="ann-label">Attachment</label>
                    <div className="ann-upload-area">
                      <Upload size={32} className="ann-upload-icon" />
                      <div className="ann-upload-text">
                        <p>Drag & drop files here</p>
                        <p className="ann-upload-subtext">or</p>
                        <label className="ann-browse-btn">
                          Browse Files
                          <input
                            type="file"
                            onChange={handleFileUpload}
                            className="ann-file-input"
                          />
                        </label>
                      </div>
                    </div>
                    {formData.attachment && (
                      <p className="ann-file-name">{formData.attachment.name}</p>
                    )}
                  </div>
                </div>

                <div className="ann-right-column">
                  <div className="ann-form-group">
                    <label className="ann-label">Audience *</label>
                    <div className="ann-radio-group ann-vertical">
                      <label className="ann-radio-label">
                        <input
                          type="radio"
                          name="audience"
                          value="teachers"
                          checked={formData.audience === 'teachers'}
                          onChange={handleChange}
                          className="ann-radio"
                        />
                        <span className="ann-radio-custom"></span>
                        Teachers Only
                      </label>
                      <label className="ann-radio-label">
                        <input
                          type="radio"
                          name="audience"
                          value="students"
                          checked={formData.audience === 'students'}
                          onChange={handleChange}
                          className="ann-radio"
                        />
                        <span className="ann-radio-custom"></span>
                        Students Only
                      </label>
                      <label className="ann-radio-label">
                        <input
                          type="radio"
                          name="audience"
                          value="both"
                          checked={formData.audience === 'both'}
                          onChange={handleChange}
                          className="ann-radio"
                        />
                        <span className="ann-radio-custom"></span>
                        Both Teachers & Students
                      </label>
                    </div>
                  </div>

                  <div className="ann-form-group">
                    <label className="ann-label">Settings</label>
                    <div className="ann-toggle-group">
                      <label className="ann-toggle-label">
                        <div className="ann-toggle-content">
                          <Pin size={16} />
                          <span>Pin to Dashboard</span>
                        </div>
                        <div className="ann-toggle-switch">
                          <input
                            type="checkbox"
                            name="pinToDashboard"
                            checked={formData.pinToDashboard}
                            onChange={handleChange}
                            className="ann-toggle-input"
                          />
                          <span className="ann-toggle-slider"></span>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ann-modal-actions ann-multiple-actions">
                <button type="button" className="ann-btn ann-btn-outline" onClick={onClose}>
                  Cancel
                </button>
                <div className="ann-action-group">
                  <button type="button" className="ann-btn ann-btn-secondary">
                    Save as Draft
                  </button>
                  <button type="button" className="ann-btn ann-btn-outline">
                    Previous Announcements
                  </button>
                  <button type="submit" className="ann-btn ann-btn-primary">
                    Publish Announcement
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Main Component with Both Modals
const ModalSystem = () => {
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);

  return (
    <div className="ann-modal-system">
      {/* Action Buttons */}
      <div className="ann-action-buttons">
        <motion.button
          className="ann-action-btn ann-course-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowCourseModal(true)}
        >
          <BookOpen size={20} />
          Add Course
        </motion.button>
        
        <motion.button
          className="ann-action-btn ann-announcement-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAnnouncementModal(true)}
        >
          <Megaphone size={20} />
          Create New Announcement
        </motion.button>
      </div>

      {/* Modals */}
      <AddCourseModal 
        isOpen={showCourseModal}
        onClose={() => setShowCourseModal(false)}
      />
      
      <CreateAnnouncementModal 
        isOpen={showAnnouncementModal}
        onClose={() => setShowAnnouncementModal(false)}
      />
    </div>
  );
};

export default ModalSystem;