import React from "react";
import "./profile.css";
import { ArrowLeft, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const Profile = () => {
    const navigate = useNavigate();
  return (
    <motion.div
      className="prof-container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header */}
      <div className="prof-header">
        <ArrowLeft className="prof-back" size={26} />
        <h2 className="prof-title">Complete Profile</h2>
      </div>

      <div className="prof-content">
        {/* Personal Information */}
        <section className="prof-section">
          <h3 className="prof-section-title">Personal Information</h3>
          <div className="prof-row">
            <input
              type="text"
              placeholder="Full Name"
              className="prof-input"
            />
            <input
              type="date"
              className="prof-input"
              placeholder="Date of Birth"
            />
          </div>
          <div className="prof-row">
            <select className="prof-select">
              <option>Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <select className="prof-select">
              <option>Nationality</option>
              <option>Indian</option>
              <option>Other</option>
            </select>
          </div>
          <div className="prof-row">
            <select className="prof-select">
              <option>Religion</option>
              <option>Hindu</option>
              <option>Muslim</option>
              <option>Christian</option>
              <option>Other</option>
            </select>
          </div>
        </section>

        {/* Address */}
        <section className="prof-section">
          <h3 className="prof-section-title">Address</h3>
          <div className="prof-row">
            <input type="text" placeholder="Address" className="prof-input" />
          </div>
          <div className="prof-row">
            <input type="text" placeholder="City" className="prof-input" />
            <select className="prof-select">
              <option>State</option>
              <option>Maharashtra</option>
              <option>Delhi</option>
              <option>Other</option>
            </select>
            <input type="text" placeholder="Pin Code" className="prof-input" />
          </div>
        </section>

        {/* Academic Background */}
        <section className="prof-section">
          <h3 className="prof-section-title">Professional / Academic Background</h3>
          <div className="prof-row">
            <select className="prof-select">
              <option>Highest Qualification</option>
              <option>Graduation</option>
              <option>Post Graduation</option>
            </select>
            <input type="text" placeholder="University" className="prof-input" />
            <input type="text" placeholder="Year of Graduation" className="prof-input" />
          </div>
          <div className="prof-row">
            <input
              type="text"
              placeholder="Major / Specialization"
              className="prof-input"
            />
          </div>
        </section>

        {/* KYC */}
        <section className="prof-section">
          <h3 className="prof-section-title">KYC</h3>
          <div className="prof-row">
            <input type="text" placeholder="Aadhar Number" className="prof-input" />
            <input type="text" placeholder="PAN Number" className="prof-input" />
          </div>
        </section>

        {/* Document Upload */}
        <section className="prof-section">
          <h3 className="prof-section-title">Document Upload</h3>
          <div className="prof-row">
            <span>Aadhar</span>
            <label className="prof-upload">
              <Upload size={18} /> Upload
              <input type="file" hidden />
            </label>
          </div>
          <div className="prof-row">
            <span>PAN</span>
            <label className="prof-upload">
              <Upload size={18} /> Upload
              <input type="file" hidden />
            </label>
          </div>
        </section>

        {/* Preferable */}
        <section className="prof-section">
          <h3 className="prof-section-title">Preferable</h3>
          <div className="prof-row">
            <input
              type="text"
              placeholder="Working Days"
              className="prof-input"
            />
            <select className="prof-select">
              <option>Preference</option>
              <option>Option 1</option>
              <option>Option 2</option>
            </select>
          </div>
        </section>

        {/* Declaration */}
        <section className="prof-section">
          <h3 className="prof-section-title">Declaration</h3>
          <div className="prof-declare">
            <input type="checkbox" id="declare" />
            <label htmlFor="declare">
              I hereby declare that the above information is true and correct
            </label>
          </div>
          <p>Submission Date: October 4, 2025</p>
        </section>

        {/* Submit Button */}
        <div className="prof-submit-section">
          <button className="prof-submit-btn" onClick={() => navigate("/profile-review")} >Submit</button>
        </div>
      </div>
    </motion.div>
  );
};

export default Profile;
