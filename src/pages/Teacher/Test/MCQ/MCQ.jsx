import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./mcq.css";

const questions = [
  {
    id: 1,
    question: "Which of the following best defines ethics?",
    options: [
      "Rules made by government",
      "Moral principles guiding behavior",
      "A type of law",
      "Cultural habits only",
    ],
  },
  {
    id: 2,
    question: "Ethical behavior in the workplace promotes?",
    options: [
      "Discipline and trust",
      "Profit only",
      "Strict hierarchy",
      "Competition only",
    ],
  },
  {
    id: 3,
    question: "Which of these is NOT an ethical principle?",
    options: ["Honesty", "Integrity", "Cheating", "Fairness"],
  },
  // Continue till 30 if needed
];

const EthicMCQ = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes
  const navigate = useNavigate();

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (t) => {
    const m = Math.floor(t / 60)
      .toString()
      .padStart(2, "0");
    const s = (t % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleOptionSelect = (option) => {
    setAnswers({ ...answers, [currentQ]: option });
  };

  const handleNext = () => {
    if (currentQ < questions.length - 1) setCurrentQ(currentQ + 1);
  };

  const handlePrev = () => {
    if (currentQ > 0) setCurrentQ(currentQ - 1);
  };

  const handleSubmit = () => {
    navigate("/submitted"); // redirect to thank you page
  };

  return (
    <section className="que-section">
      {/* Header */}
      <div className="que-top">
        <h2 className="que-heading">Ethic Test</h2>
        <div className="que-top-right">
          <div className="que-timer">
            <span>⏱ Time Left:</span> <strong>{formatTime(timeLeft)}</strong>
          </div>
          <button className="que-submit" onClick={handleSubmit}>
            Submit
          </button>
        </div>
      </div>

      {/* Navigation Numbers */}
      <div className="que-nav">
        {Array.from({ length: questions.length }, (_, i) => (
          <button
            key={i}
            className={`que-num ${
              currentQ === i ? "active" : answers[i] ? "answered" : ""
            }`}
            onClick={() => setCurrentQ(i)}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Question */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          className="que-box"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -25 }}
          transition={{ duration: 0.4 }}
        >
          <h3 className="que-question">
            {currentQ + 1}. {questions[currentQ]?.question}
          </h3>

          <div className="que-options">
            {questions[currentQ]?.options.map((opt, index) => (
              <label
                key={index}
                className={`que-option ${
                  answers[currentQ] === opt ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name={`q${currentQ}`}
                  checked={answers[currentQ] === opt}
                  onChange={() => handleOptionSelect(opt)}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Prev/Next Buttons */}
      <div className="que-buttons">
        <button onClick={handlePrev} disabled={currentQ === 0}>
          Previous
        </button>
        <button
          onClick={handleNext}
          disabled={currentQ === questions.length - 1}
        >
          Next
        </button>
      </div>
    </section>
  );
};

export default EthicMCQ;
