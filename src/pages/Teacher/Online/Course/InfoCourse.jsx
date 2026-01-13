import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Clock, 
  Star, 
  BookOpen,
  Video,
  FileText,
  Download,
  PlayCircle,
  Calendar,
  Award,
  CheckCircle
} from 'lucide-react';

const InfoCourses = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Course data
  const course = {
    id: 1,
    title: 'Advanced Mathematics',
    subtitle: 'Master Calculus, Algebra & Mathematical Concepts',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=400&fit=crop',
    
    // Basic Info
    instructor: 'Dr. Rajesh Kumar',
    category: 'Mathematics',
    level: 'Advanced',
    language: 'English',
    rating: 4.8,
    totalRatings: 342,
    
    // Pricing & Enrollment
    price: '₹12,999',
    originalPrice: '₹15,999',
    discount: '19% off',
    enrolledStudents: 124,
    maxStudents: 200,
    
    // Duration & Schedule
    duration: '12 Weeks',
    totalHours: 96,
    lectures: 48,
    startDate: '2025-02-01',
    schedule: 'Mon, Wed, Fri • 6:00 PM - 8:00 PM',
    
    // Course Content
    sections: [
      {
        id: 1,
        title: 'Introduction to Advanced Mathematics',
        lectures: 4,
        duration: '8 hours',
        items: [
          { id: 1, title: 'Course Overview', duration: '30 min', type: 'video', free: true },
          { id: 2, title: 'Mathematical Foundations', duration: '2 hours', type: 'video' },
          { id: 3, title: 'Problem Solving Techniques', duration: '1.5 hours', type: 'video' },
          { id: 4, title: 'Practice Exercise Set 1', duration: '4 hours', type: 'assignment' }
        ]
      },
      {
        id: 2,
        title: 'Differential Calculus',
        lectures: 12,
        duration: '24 hours',
        items: [
          { id: 5, title: 'Limits and Continuity', duration: '2 hours', type: 'video' },
          { id: 6, title: 'Derivatives Introduction', duration: '2 hours', type: 'video' },
          { id: 7, title: 'Advanced Differentiation', duration: '3 hours', type: 'video' },
          { id: 8, title: 'Applications of Derivatives', duration: '3 hours', type: 'video' }
        ]
      },
      {
        id: 3,
        title: 'Integral Calculus',
        lectures: 10,
        duration: '20 hours',
        items: [
          { id: 9, title: 'Integration Basics', duration: '2 hours', type: 'video' },
          { id: 10, title: 'Integration Techniques', duration: '3 hours', type: 'video' },
          { id: 11, title: 'Definite Integrals', duration: '2 hours', type: 'video' }
        ]
      }
    ],
    
    // What's included
    includes: [
      '48 on-demand video lectures',
      '12 downloadable resources',
      '8 coding exercises',
      'Full lifetime access',
      'Certificate of completion',
      'Mobile and TV access'
    ],
    
    // Requirements
    requirements: [
      'Basic knowledge of algebra',
      'Understanding of trigonometry',
      'Dedication to learn'
    ]
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const calculateEnrollmentProgress = () => {
    return Math.round((course.enrolledStudents / course.maxStudents) * 100);
  };

  return (
    <div className="course-info-container">
      {/* Course Header */}
      <div className="course-header">
        <div className="course-image">
          <img src={course.image} alt={course.title} />
          <div className="image-overlay">
            <button className="preview-btn">
              <PlayCircle size={24} />
              Preview
            </button>
          </div>
        </div>
        
        <div className="course-basic-info">
          <div className="course-badges">
            <span className="badge category">{course.category}</span>
            <span className="badge level">{course.level}</span>
            <span className="badge rating">
              <Star size={14} fill="currentColor" />
              {course.rating} ({course.totalRatings})
            </span>
          </div>
          
          <h1 className="course-title">{course.title}</h1>
          <p className="course-subtitle">{course.subtitle}</p>
          <p className="instructor">By {course.instructor}</p>
          
          <div className="course-meta">
            <div className="meta-item">
              <Users size={18} />
              <span>{course.enrolledStudents} enrolled</span>
            </div>
            <div className="meta-item">
              <Clock size={18} />
              <span>{course.duration} • {course.totalHours} hours</span>
            </div>
            <div className="meta-item">
              <Video size={18} />
              <span>{course.lectures} lectures</span>
            </div>
            <div className="meta-item">
              <Calendar size={18} />
              <span>Starts {formatDate(course.startDate)}</span>
            </div>
          </div>
        </div>
        
        <div className="pricing-card">
          <div className="price-section">
            <div className="price-group">
              <span className="current-price">{course.price}</span>
              <span className="original-price">{course.originalPrice}</span>
              <span className="discount">{course.discount}</span>
            </div>
            <div className="enrollment-progress">
              <div className="progress-text">
                <span>{course.enrolledStudents} of {course.maxStudents} seats filled</span>
                <span>{calculateEnrollmentProgress()}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${calculateEnrollmentProgress()}%` }}
                />
              </div>
            </div>
          </div>
          
          <button className="enroll-btn">Enroll Now</button>
          <button className="wishlist-btn">Add to Wishlist</button>
          
          <div className="guarantee">
            <CheckCircle size={16} />
            <span>30-day money-back guarantee</span>
          </div>
          
          <div className="course-includes">
            <h4>This course includes:</h4>
            <ul>
              {course.includes.slice(0, 4).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="tabs-navigation">
        <button 
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab-btn ${activeTab === 'curriculum' ? 'active' : ''}`}
          onClick={() => setActiveTab('curriculum')}
        >
          Curriculum
        </button>
        <button 
          className={`tab-btn ${activeTab === 'instructor' ? 'active' : ''}`}
          onClick={() => setActiveTab('instructor')}
        >
          Instructor
        </button>
        <button 
          className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews
        </button>
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="overview-content"
          >
            <div className="overview-grid">
              <div className="description-section">
                <h3>About This Course</h3>
                <p>
                  This comprehensive {course.duration} course is designed to help you master advanced mathematics 
                  concepts through practical examples and real-world applications. You'll learn everything from 
                  fundamental principles to complex problem-solving techniques.
                </p>
                
                <div className="stats-grid">
                  <div className="stat-card">
                    <Video size={24} />
                    <div>
                      <div className="stat-number">{course.lectures}</div>
                      <div className="stat-label">Video Lectures</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <Clock size={24} />
                    <div>
                      <div className="stat-number">{course.totalHours}</div>
                      <div className="stat-label">Total Hours</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <FileText size={24} />
                    <div>
                      <div className="stat-number">12</div>
                      <div className="stat-label">Resources</div>
                    </div>
                  </div>
                  <div className="stat-card">
                    <Award size={24} />
                    <div>
                      <div className="stat-number">1</div>
                      <div className="stat-label">Certificate</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="requirements-section">
                <h3>Requirements</h3>
                <ul>
                  {course.requirements.map((req, index) => (
                    <li key={index}>{req}</li>
                  ))}
                </ul>
                
                <h3>What You'll Get</h3>
                <ul>
                  {course.includes.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'curriculum' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="curriculum-content"
          >
            <div className="curriculum-header">
              <div className="curriculum-stats">
                <span>{course.sections.length} sections</span>
                <span>•</span>
                <span>{course.lectures} lectures</span>
                <span>•</span>
                <span>{course.totalHours} total hours</span>
              </div>
            </div>
            
            <div className="sections-list">
              {course.sections.map((section, index) => (
                <div key={section.id} className="section-card">
                  <div className="section-header">
                    <div className="section-info">
                      <h4>{section.title}</h4>
                      <div className="section-meta">
                        <span>{section.lectures} lectures</span>
                        <span>•</span>
                        <span>{section.duration}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="lectures-list">
                    {section.items.map((lecture) => (
                      <div key={lecture.id} className="lecture-item">
                        <div className="lecture-info">
                          <div className="lecture-type">
                            {lecture.type === 'video' ? <PlayCircle size={16} /> : <FileText size={16} />}
                          </div>
                          <div className="lecture-details">
                            <span className="lecture-title">{lecture.title}</span>
                            {lecture.free && <span className="free-badge">Free</span>}
                          </div>
                        </div>
                        <div className="lecture-duration">
                          {lecture.duration}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {activeTab === 'instructor' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="instructor-content"
          >
            <div className="instructor-profile">
              <div className="instructor-image">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" 
                  alt={course.instructor}
                />
              </div>
              <div className="instructor-info">
                <h3>{course.instructor}</h3>
                <p className="instructor-title">Mathematics Professor & Educator</p>
                <div className="instructor-stats">
                  <div className="instructor-stat">
                    <Star size={16} fill="currentColor" />
                    <span>4.9 Instructor Rating</span>
                  </div>
                  <div className="instructor-stat">
                    <Users size={16} />
                    <span>12,500 Students</span>
                  </div>
                  <div className="instructor-stat">
                    <PlayCircle size={16} />
                    <span>15 Courses</span>
                  </div>
                </div>
                <p className="instructor-bio">
                  Dr. Rajesh Kumar is a renowned mathematics educator with over 15 years of experience 
                  teaching advanced mathematics. His unique teaching methodology focuses on building 
                  strong conceptual foundations.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <style jsx>{`
        .course-info-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
          font-family: 'Inter', sans-serif;
        }

        .course-header {
          display: grid;
          grid-template-columns: 300px 1fr 350px;
          gap: 30px;
          margin-bottom: 40px;
        }

        .course-image {
          position: relative;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 8px 32px rgba(0,0,0,0.1);
        }

        .course-image img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .course-image:hover .image-overlay {
          opacity: 1;
        }

        .preview-btn {
          background: rgba(255,255,255,0.9);
          border: none;
          padding: 10px 16px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: transform 0.2s;
        }

        .preview-btn:hover {
          transform: scale(1.05);
        }

        .course-basic-info {
          padding: 10px 0;
        }

        .course-badges {
          display: flex;
          gap: 10px;
          margin-bottom: 16px;
          flex-wrap: wrap;
        }

        .badge {
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .badge.category {
          background: #e0f2fe;
          color: #0369a1;
        }

        .badge.level {
          background: #fef3c7;
          color: #92400e;
        }

        .badge.rating {
          background: #f0f9ff;
          color: #0ea5e9;
        }

        .course-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
          margin: 0 0 8px 0;
          line-height: 1.2;
        }

        .course-subtitle {
          font-size: 1.1rem;
          color: #6b7280;
          margin: 0 0 12px 0;
        }

        .instructor {
          color: #3b82f6;
          font-weight: 500;
          margin: 0 0 20px 0;
        }

        .course-meta {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .meta-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #6b7280;
          font-size: 0.9rem;
        }

        .pricing-card {
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 24px;
          box-shadow: 0 4px 20px rgba(0,0,0,0.1);
          height: fit-content;
        }

        .price-section {
          margin-bottom: 20px;
        }

        .price-group {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }

        .current-price {
          font-size: 2rem;
          font-weight: 700;
          color: #1f2937;
        }

        .original-price {
          font-size: 1.25rem;
          color: #6b7280;
          text-decoration: line-through;
        }

        .discount {
          background: #10b981;
          color: white;
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 0.875rem;
          font-weight: 600;
        }

        .enrollment-progress {
          margin-bottom: 20px;
        }

        .progress-text {
          display: flex;
          justify-content: space-between;
          margin-bottom: 8px;
          font-size: 0.875rem;
          color: #6b7280;
        }

        .progress-bar {
          height: 6px;
          background: #e5e7eb;
          border-radius: 3px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: #3b82f6;
          border-radius: 3px;
          transition: width 0.3s ease;
        }

        .enroll-btn {
          width: 100%;
          background: #3b82f6;
          color: white;
          border: none;
          padding: 14px;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          margin-bottom: 12px;
          transition: background 0.2s;
        }

        .enroll-btn:hover {
          background: #2563eb;
        }

        .wishlist-btn {
          width: 100%;
          background: white;
          color: #374151;
          border: 1px solid #d1d5db;
          padding: 12px;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          margin-bottom: 16px;
          transition: all 0.2s;
        }

        .wishlist-btn:hover {
          background: #f9fafb;
        }

        .guarantee {
          display: flex;
          align-items: center;
          gap: 8px;
          justify-content: center;
          color: #10b981;
          font-size: 0.875rem;
          margin-bottom: 20px;
          padding-bottom: 20px;
          border-bottom: 1px solid #e5e7eb;
        }

        .course-includes h4 {
          margin: 0 0 12px 0;
          color: #1f2937;
          font-size: 0.9rem;
        }

        .course-includes ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .course-includes li {
          padding: 4px 0;
          color: #6b7280;
          font-size: 0.875rem;
          position: relative;
          padding-left: 16px;
        }

        .course-includes li:before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #10b981;
          font-weight: bold;
        }

        .tabs-navigation {
          display: flex;
          border-bottom: 1px solid #e5e7eb;
          margin-bottom: 30px;
        }

        .tab-btn {
          padding: 12px 24px;
          border: none;
          background: none;
          cursor: pointer;
          font-weight: 500;
          color: #6b7280;
          border-bottom: 2px solid transparent;
          transition: all 0.3s ease;
        }

        .tab-btn.active {
          color: #3b82f6;
          border-bottom-color: #3b82f6;
        }

        .tab-btn:hover {
          color: #3b82f6;
        }

        .tab-content {
          min-height: 400px;
        }

        .overview-content {
          padding: 0 20px;
        }

        .overview-grid {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 40px;
        }

        .description-section h3,
        .requirements-section h3 {
          color: #1f2937;
          margin-bottom: 16px;
        }

        .description-section p {
          color: #6b7280;
          line-height: 1.7;
          margin-bottom: 30px;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px;
          background: #f8fafc;
          border-radius: 8px;
        }

        .stat-card svg {
          color: #3b82f6;
        }

        .stat-number {
          font-size: 1.25rem;
          font-weight: 700;
          color: #1f2937;
        }

        .stat-label {
          font-size: 0.875rem;
          color: #6b7280;
        }

        .requirements-section ul {
          list-style: none;
          padding: 0;
          margin: 0 0 30px 0;
        }

        .requirements-section li {
          padding: 8px 0;
          color: #6b7280;
          position: relative;
          padding-left: 20px;
        }

        .requirements-section li:before {
          content: '•';
          position: absolute;
          left: 8px;
          color: #3b82f6;
        }

        .curriculum-content {
          padding: 0 20px;
        }

        .curriculum-header {
          margin-bottom: 30px;
        }

        .curriculum-stats {
          color: #6b7280;
          font-size: 0.9rem;
        }

        .curriculum-stats span {
          margin: 0 8px;
        }

        .sections-list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .section-card {
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          overflow: hidden;
        }

        .section-header {
          padding: 20px;
          background: #f9fafb;
          border-bottom: 1px solid #e5e7eb;
        }

        .section-info h4 {
          margin: 0 0 8px 0;
          color: #1f2937;
        }

        .section-meta {
          color: #6b7280;
          font-size: 0.875rem;
        }

        .section-meta span {
          margin: 0 4px;
        }

        .lectures-list {
          padding: 0;
        }

        .lecture-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 20px;
          border-bottom: 1px solid #f3f4f6;
        }

        .lecture-item:last-child {
          border-bottom: none;
        }

        .lecture-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .lecture-type {
          color: #6b7280;
        }

        .lecture-details {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .lecture-title {
          color: #374151;
          font-weight: 500;
        }

        .free-badge {
          background: #10b981;
          color: white;
          padding: 2px 6px;
          border-radius: 4px;
          font-size: 0.7rem;
          font-weight: 500;
        }

        .lecture-duration {
          color: #6b7280;
          font-size: 0.875rem;
        }

        .instructor-content {
          padding: 0 20px;
        }

        .instructor-profile {
          display: flex;
          gap: 30px;
          align-items: flex-start;
        }

        .instructor-image {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          overflow: hidden;
        }

        .instructor-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .instructor-info {
          flex: 1;
        }

        .instructor-info h3 {
          margin: 0 0 8px 0;
          color: #1f2937;
        }

        .instructor-title {
          color: #3b82f6;
          font-weight: 500;
          margin: 0 0 16px 0;
        }

        .instructor-stats {
          display: flex;
          gap: 20px;
          margin-bottom: 20px;
        }

        .instructor-stat {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #6b7280;
          font-size: 0.875rem;
        }

        .instructor-bio {
          color: #6b7280;
          line-height: 1.6;
          margin: 0;
        }

        @media (max-width: 1024px) {
          .course-header {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .course-image {
            max-width: 400px;
          }
        }

        @media (max-width: 768px) {
          .overview-grid {
            grid-template-columns: 1fr;
          }
          
          .instructor-profile {
            flex-direction: column;
            text-align: center;
          }
          
          .instructor-stats {
            justify-content: center;
          }
          
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default InfoCourses;