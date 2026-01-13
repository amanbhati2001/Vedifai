import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, Calendar, FileText, Video, Link, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import './Upload.css'

const UploadLecture = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    classSection: '',
    topic: '',
    uploadType: '',
    duration: '',
    uploadDate: '',
    makeImmediateLive: false,
    allowDownloads: false,
    scheduleRelease: '',
    studentAccess: ''
  });
  
  const [uploadedFiles, setUploadedFiles] = useState({
    video: null,
    pdf: null,
    externalLink: ''
  });
  
  const [uploadHistory, setUploadHistory] = useState([
    {
      id: 1,
      title: 'Algebra Basics',
      uploadDate: '2024-07-26',
      subject: 'Math'
    },
    {
      id: 2,
      title: 'Cell Biology',
      uploadDate: '2024-07-25',
      subject: 'Science'
    }
  ]);
  
  const [isDragging, setIsDragging] = useState(false);
  const videoInputRef = useRef(null);
  const pdfInputRef = useRef(null);
  
  const subjects = ['Math', 'Science', 'English', 'History', 'Physics', 'Chemistry'];
  const classSections = ['Class 10 - A', 'Class 10 - B', 'Class 11 - A', 'Class 12 - A'];
  const uploadTypes = ['Video', 'PDF', 'External Link'];
  const accessLevels = ['All Students', 'Selected Classes', 'Premium Members'];
  
  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleToggle = (field) => {
    setFormData(prev => ({ ...prev, [field]: !prev[field] }));
  };
  
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };
  
  const handleDragLeave = () => {
    setIsDragging(false);
  };
  
  const handleDrop = (e, type) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    
    if (type === 'video' && files[0]?.type.includes('video')) {
      setUploadedFiles(prev => ({ ...prev, video: files[0] }));
    } else if (type === 'pdf' && files[0]?.type.includes('pdf')) {
      setUploadedFiles(prev => ({ ...prev, pdf: files[0] }));
    }
  };
  
  const handleFileSelect = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFiles(prev => ({ ...prev, [type]: file }));
    }
  };
  
  const removeFile = (type) => {
    setUploadedFiles(prev => ({ ...prev, [type]: null }));
  };
  
  const handleSubmit = () => {
    const newEntry = {
      id: uploadHistory.length + 1,
      title: formData.title,
      uploadDate: new Date().toISOString().split('T')[0],
      subject: formData.subject
    };
    setUploadHistory(prev => [newEntry, ...prev]);
    
    // Reset form
    setFormData({
      title: '',
      subject: '',
      classSection: '',
      topic: '',
      uploadType: '',
      duration: '',
      uploadDate: '',
      makeImmediateLive: false,
      allowDownloads: false,
      scheduleRelease: '',
      studentAccess: ''
    });
    setUploadedFiles({ video: null, pdf: null, externalLink: '' });
    setCurrentStep(0);
  };
  
  const deleteHistory = (id) => {
    setUploadHistory(prev => prev.filter(item => item.id !== id));
  };
  
  const steps = [
    {
      title: 'Basic Information',
      fields: ['title', 'subject', 'classSection', 'topic']
    },
    {
      title: 'Upload Content',
      fields: ['uploadType', 'files']
    },
    {
      title: 'Settings',
      fields: ['duration', 'uploadDate', 'visibility', 'studentAccess']
    }
  ];
  
  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };
  
  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  return (
    <div className="up-container">
      <motion.div 
        className="up-form-wrapper"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="up-main-title">Upload Lecture</h1>
        
        <div className="up-progress-bar">
          {steps.map((step, index) => (
            <div key={index} className={`up-progress-step ${index <= currentStep ? 'up-active' : ''}`}>
              <div className="up-progress-circle">{index + 1}</div>
              <span className="up-progress-label">{step.title}</span>
            </div>
          ))}
        </div>
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="up-step-content"
          >
            {currentStep === 0 && (
              <div className="up-section">
                <h2 className="up-section-title">Basic Information</h2>
                
                <div className="up-form-group">
                  <label className="up-label">Title</label>
                  <input
                    type="text"
                    className="up-input"
                    placeholder="Enter lecture title"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                  />
                </div>
                
                <div className="up-form-group">
                  <label className="up-label">Subject</label>
                  <div className="up-select-wrapper">
                    <select
                      className="up-select"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                    >
                      <option value="">Select subject</option>
                      {subjects.map(subject => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                    <ChevronDown className="up-select-icon" />
                  </div>
                </div>
                
                <div className="up-form-group">
                  <label className="up-label">Class & Section</label>
                  <div className="up-select-wrapper">
                    <select
                      className="up-select"
                      value={formData.classSection}
                      onChange={(e) => handleInputChange('classSection', e.target.value)}
                    >
                      <option value="">Select class & section</option>
                      {classSections.map(cls => (
                        <option key={cls} value={cls}>{cls}</option>
                      ))}
                    </select>
                    <ChevronDown className="up-select-icon" />
                  </div>
                </div>
                
                <div className="up-form-group">
                  <label className="up-label">Topic/Chapter</label>
                  <input
                    type="text"
                    className="up-input"
                    placeholder="Enter topic/chapter"
                    value={formData.topic}
                    onChange={(e) => handleInputChange('topic', e.target.value)}
                  />
                </div>
              </div>
            )}
            
            {currentStep === 1 && (
              <div className="up-section">
                <h2 className="up-section-title">Upload Content</h2>
                
                <div className="up-form-group">
                  <label className="up-label">Type of Upload</label>
                  <div className="up-select-wrapper">
                    <select
                      className="up-select"
                      value={formData.uploadType}
                      onChange={(e) => handleInputChange('uploadType', e.target.value)}
                    >
                      <option value="">Select type</option>
                      {uploadTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                    <ChevronDown className="up-select-icon" />
                  </div>
                </div>
                
                <div className="up-upload-section">
                  <h3 className="up-subsection-title">Video Lecture (MP4)</h3>
                  <div
                    className={`up-dropzone ${isDragging ? 'up-dragging' : ''} ${uploadedFiles.video ? 'up-has-file' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, 'video')}
                    onClick={() => videoInputRef.current?.click()}
                  >
                    {uploadedFiles.video ? (
                      <div className="up-file-preview">
                        <Video className="up-file-icon" />
                        <span className="up-file-name">{uploadedFiles.video.name}</span>
                        <button
                          className="up-remove-file"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile('video');
                          }}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="up-upload-icon" />
                        <p className="up-dropzone-text">Upload MP4/Lecagestelink</p>
                        <p className="up-dropzone-subtext">Drag & drop or click to browse</p>
                      </>
                    )}
                    <input
                      ref={videoInputRef}
                      type="file"
                      accept="video/*"
                      className="up-file-input"
                      onChange={(e) => handleFileSelect(e, 'video')}
                    />
                  </div>
                </div>
                
                <div className="up-upload-section">
                  <h3 className="up-subsection-title">PDF/Notes/Docs</h3>
                  <div
                    className={`up-dropzone ${isDragging ? 'up-dragging' : ''} ${uploadedFiles.pdf ? 'up-has-file' : ''}`}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, 'pdf')}
                    onClick={() => pdfInputRef.current?.click()}
                  >
                    {uploadedFiles.pdf ? (
                      <div className="up-file-preview">
                        <FileText className="up-file-icon" />
                        <span className="up-file-name">{uploadedFiles.pdf.name}</span>
                        <button
                          className="up-remove-file"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeFile('pdf');
                          }}
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <>
                        <FileText className="up-upload-icon" />
                        <p className="up-dropzone-text">Drag & drop or browse files</p>
                        <p className="up-dropzone-subtext">PDF, DOC, DOCX supported</p>
                      </>
                    )}
                    <input
                      ref={pdfInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="up-file-input"
                      onChange={(e) => handleFileSelect(e, 'pdf')}
                    />
                  </div>
                </div>
                
                <div className="up-upload-section">
                  <h3 className="up-subsection-title">External Content</h3>
                  <div className="up-input-with-icon">
                    <Link className="up-input-icon" />
                    <input
                      type="url"
                      className="up-input up-input-padded"
                      placeholder="Paste external link"
                      value={uploadedFiles.externalLink}
                      onChange={(e) => setUploadedFiles(prev => ({ ...prev, externalLink: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
            )}
            
            {currentStep === 2 && (
              <div className="up-section">
                <h2 className="up-section-title">Lecture Duration & Date</h2>
                
                <div className="up-form-group">
                  <label className="up-label">Lecture Duration</label>
                  <input
                    type="text"
                    className="up-input"
                    placeholder="HH:MM:SS"
                    value={formData.duration}
                    onChange={(e) => handleInputChange('duration', e.target.value)}
                  />
                </div>
                
                <div className="up-form-group">
                  <label className="up-label">Date of Upload</label>
                  <div className="up-input-with-icon">
                    <input
                      type="date"
                      className="up-input up-input-padded"
                      value={formData.uploadDate}
                      onChange={(e) => handleInputChange('uploadDate', e.target.value)}
                    />
                   
                  </div>
                </div>
                
                <h2 className="up-section-title up-mt">Visibility Settings</h2>
                
                <div className="up-toggle-group">
                  <span className="up-toggle-label">Make Live Immediately</span>
                  <button
                    className={`up-toggle ${formData.makeImmediateLive ? 'up-toggle-active' : ''}`}
                    onClick={() => handleToggle('makeImmediateLive')}
                  >
                    <div className="up-toggle-slider"></div>
                  </button>
                </div>
                
                <div className="up-toggle-group">
                  <span className="up-toggle-label">Allow Downloads</span>
                  <button
                    className={`up-toggle ${formData.allowDownloads ? 'up-toggle-active' : ''}`}
                    onClick={() => handleToggle('allowDownloads')}
                  >
                    <div className="up-toggle-slider"></div>
                  </button>
                </div>
                
                <div className="up-form-group">
                  <label className="up-label">Schedule Release</label>
                  <div className="up-input-with-icon">
                    <input
                      type="datetime-local"
                      className="up-input up-input-padded"
                      value={formData.scheduleRelease}
                      onChange={(e) => handleInputChange('scheduleRelease', e.target.value)}
                    />
                   
                  </div>
                </div>
                
                <div className="up-form-group">
                  <label className="up-label">Student Access</label>
                  <div className="up-select-wrapper">
                    <select
                      className="up-select"
                      value={formData.studentAccess}
                      onChange={(e) => handleInputChange('studentAccess', e.target.value)}
                    >
                      <option value="">Select access level</option>
                      {accessLevels.map(level => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                    <ChevronDown className="up-select-icon" />
                  </div>
                </div>
                
                <h2 className="up-section-title up-mt">Final Controls</h2>
                
                <div className="up-button-group">
                  <button className="up-btn up-btn-secondary">Preview</button>
                  <button className="up-btn up-btn-primary" onClick={handleSubmit}>
                    Upload & Publish
                  </button>
                </div>
                
                <button className="up-btn up-btn-text">Save as Draft</button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
        
        <div className="up-navigation">
          <button
            className="up-nav-btn"
            onClick={prevStep}
            disabled={currentStep === 0}
          >
            <ChevronLeft size={20} />
            Previous
          </button>
          <button
            className="up-nav-btn up-nav-btn-next"
            onClick={nextStep}
            disabled={currentStep === steps.length - 1}
          >
            Next
            <ChevronRight size={20} />
          </button>
        </div>
      </motion.div>
      
      <motion.div
        className="up-history-wrapper"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="up-history-title">Upload History/Summary</h2>
        
        <div className="up-history-list">
          <AnimatePresence>
            {uploadHistory.map((item, index) => (
              <motion.div
                key={item.id}
                className="up-history-item"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="up-history-content">
                  <h3 className="up-history-item-title">{item.title}</h3>
                  <p className="up-history-meta">Uploaded: {item.uploadDate}</p>
                  <p className="up-history-meta">Subject: {item.subject}</p>
                </div>
                <div className="up-history-actions">
                  <button className="up-history-btn">View/Edit/Delete</button>
                  <button
                    className="up-history-delete"
                    onClick={() => deleteHistory(item.id)}
                  >
                    <X size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default UploadLecture;