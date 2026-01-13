import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";
import Splitting from "splitting";
import "splitting/dist/splitting.css";
import "./OTP.css";

const OTP = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputsRef = useRef([]);

  useEffect(() => {
    AOS.init({ duration: 1000 });
    Splitting();
  }, []);

  const handleChange = (e, index) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    if (!val) return;
    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);
    if (index < 3) inputsRef.current[index + 1].focus();
  };

  return (
    <section className="ot-section">
      {/* Logo */}
      <motion.div
        className="ot-logo"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        data-aos="fade-down"
      >
        <img src="./assets/images/logo.jpg" alt="Logo" />
      </motion.div>

      {/* Heading */}
      <h2
        className="ot-heading"
        data-splitting="chars"
        data-aos="fade-up"
      >
        Verify OTP
      </h2>

      {/* Subheading */}
      <p className="ot-subheading" data-aos="fade-up" data-aos-delay="200">
        We have sent a message to +910000000000
      </p>

      {/* OTP Input */}
      <motion.form
        className="ot-form"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="ot-input-group">
          {otp.map((value, index) => (
            <input
              key={index}
              type="text"
              maxLength="1"
              value={value}
              ref={(el) => (inputsRef.current[index] = el)}
              onChange={(e) => handleChange(e, index)}
              data-aos="zoom-in"
              data-aos-delay={index * 100}
            />
          ))}
        </div>

        {/* Did not receive message */}
        <p className="ot-resend-text" data-aos="fade-up" data-aos-delay="400">
          Didn’t receive the message? <a href="/select">Click here</a>
        </p>

        {/* Buttons */}
        <div className="ot-btns" data-aos="fade-up" data-aos-delay="500">
          <button type="button" className="ot-btn-hover">Resend OTP</button>
          <button type="button" className="ot-btn-hover">Via Call</button>
        </div>

        {/* Bottom Image */}
        <div className="ot-bottom-img" data-aos="fade-up" data-aos-delay="600">
          <img src="./assets/images/logo-2.png" alt="Bottom Logo" />
        </div>

        {/* Bottom Website Link */}
        <p className="ot-website-link" data-aos="fade-up" data-aos-delay="700">
          <a href="https://www.example.com">www.vedifai.com</a>
        </p>
      </motion.form>
    </section>
  );
};

export default OTP;
