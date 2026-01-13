import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "../../../../component/Header/Header";
import "./second.css";

const Second = () => {
  const navigate = useNavigate();

  return (
   <>   
   {/* Header */}
   <Header/>

   {/* Main */}
    <section className="second-section">
      {/* Top row */}
      <div className="second-top-row">
        <ArrowLeft
          size={24}
          className="second-arrow"
          onClick={() => navigate("/onboarding/step1")}
        />
        <div className="second-header">
          Teacher Onboarding
        </div>
      </div>

      {/* Step indicator */}
      <div className="second-step">
        <p className="second-step-text">Step 2/3</p>
        <div className="second-progress-bar">
          <div className="second-progress-fill"></div>
        </div>
      </div>

      {/* Heading */}
      <h2 className="second-main-heading">Select Test</h2>

      {/* Aptitude Test Card */}
      <div className="second-card">
        <div className="second-card-left">
          <h3>Aptitude Test</h3>
          <p>This test evaluates your reasoning and problem-solving abilities.</p>
          <button className="second-btn" onClick={() => navigate("/Start-test")}  >Start Test</button>
        </div>
        <div className="second-card-right">
          <img
            src="./assets/images/1.png"
            alt="Aptitude Test"
          />
        </div>
      </div>

 {/* Ethic Test Card */}
      <div className="second-card">
        <div className="second-card-left">
          <h3>Ethic Test</h3>
          <p>This test evaluates your reasoning and problem-solving abilities.</p>
          <button className="second-btn" onClick={() => navigate("/Start-test")}>Start Test</button>
        </div>
        <div className="second-card-right">
          <img
            src="./assets/images/2.png"
            alt="Aptitude Test"
          />
        </div>
      </div>

      {/* Pagination dots */}
      <div className="second-pagination">
        <span className="second-dot"></span>
        <span className="second-dot active"></span>
        <span className="second-dot"></span>
      </div>
    </section>
   </>
  );
};

export default Second;
