import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import "./One.css";
import Header from "../../../../component/Header/Header";

const One = () => {
  const navigate = useNavigate();

  return (
   <>
   {/* Header */}
   <Header/>

   {/* Main  */}
    <section className="one-section">
      {/* Top row */}
      <div className="one-top-row">
        <ArrowLeft
          size={24}
          className="one-arrow"
          onClick={() => navigate("/dashboard")}
        />
        <div className="one-header">
          Teacher Onboarding
        </div>
      </div>

      {/* Step indicator */}
      <div className="one-step">
        <p className="one-step-text">Step 1/3</p>
        <div className="one-progress-bar">
          <div className="one-progress-fill"></div>
        </div>
      </div>

      {/* Form */}
      <form className="one-form">
        {/* Specialization */}
        <label className="one-label">Specialization</label>
        <div className="one-select-wrapper">
          <select className="one-select">
            <option>Select Specialization</option>
            <option>Math</option>
            <option>Science</option>
          </select>
        </div>

        {/* Class */}
        <label className="one-label">Class</label>
        <div className="one-select-wrapper">
          <select className="one-select">
            <option>Select Class</option>
            <option>Class 1</option>
            <option>Class 2</option>
          </select>
        </div>

        {/* Board Preference */}
        <label className="one-label">Board Preference</label>
        <div className="one-select-wrapper">
          <select className="one-select">
            <option>Select Board</option>
            <option>CBSE</option>
            <option>ICSE</option>
            <option>State Board</option>
          </select>
        </div>

        {/* Language Proficiency */}
        <label className="one-label">Language Proficiency</label>
        <div className="one-select-wrapper">
          <select className="one-select">
            <option>Select Language</option>
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>

        {/* Buttons */}
        <div className="one-btns">
          <button type="button" className="one-btn">Save Progress</button>
          <button type="button"   onClick={() => navigate("/test-second")} className="one-btn">Next</button>
        </div>

        {/* Pagination dots */}
        <div className="one-pagination">
          <span className="one-dot active"></span>
          <span className="one-dot"></span>
          <span className="one-dot"></span>
        </div>
      </form>
    </section>
   </>
  );
};

export default One;
