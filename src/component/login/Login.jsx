import React from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();

  const handleSendOtp = (e) => {
    e.preventDefault();
    navigate("/otp"); 
  };

  return (
    <section className="log-section">
      {/* Logo */}
      <div className="log-logo">
        <img src="./assets/images/logo.jpg" alt="Logo" />
      </div>

      {/* Form */}
      <form className="log-form" onSubmit={handleSendOtp}>
        <div className="log-input-group">
          <label htmlFor="phone">Enter Mobile Number</label>
          <input
            type="tel"
            id="phone"
            placeholder="Enter your phone number"
            required
            pattern="[0-9]{10}"
          />
        </div>

        <button type="submit" className="log-btn">
          Send OTP
        </button>
      </form>

      {/* OR Separator */}
      <div className="log-or">
        <span>OR</span>
      </div>

      {/* Google login */}
      {/* <div className="log-google">
        <a className="log-google-btn" href="/otp">
          <img src="./assets/images/google.png" alt="Google Logo" />
        </a>
      </div> */}

      {/* Footer */}
      <p className="log-footer">
        By continuing, you agree to our{" "}
        <a href="#">Terms of Service</a>, and {" "}
        <a href="#">Privacy Policy</a>.
      </p>
    </section>
  );
};

export default Login;
