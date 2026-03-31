"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import "@/styles/submitModal.css";
export default function QuestionsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const router = useRouter();

  const options = ["Pataliputra", "Harappa", "Mohenjo-Daro", "Lothal"];

  const handleNext = () => {
    // Logic for next question or navigation
    console.log("Next Question");
  };

  return (
    <div className="page-wrapper">
      {/* MAIN CONTENT - Blurs when modal is open */}
     {/* Main background container that blurs */}
    <div className={`q-container ${(showModal || showSubmitModal) ? "blur-bg" : ""}`}>
      <header className="navbar">
        <div className="logo-section">
          <div className="logo-icon">🎓</div>
          <div className="logo-text">
            <h1>NexLearn</h1>
            <p>futuristic learning</p>
          </div>
        </div>
        <button className="logout-btn">Logout</button>
      </header>

      <div className="q-layout">
        {/* ... Rest of your Question and Grid Code ... */}
        <button className="submit-trigger" onClick={() => setShowSubmitModal(true)}>
          Submit Test
        </button>
      </div>
    </div>

    {/* Submit Modal (Rendered outside the blurring container) */}
    {showSubmitModal && (
      <div className="submit-overlay">
        <div className="submit-box">
          <div className="submit-header">
            <h3>Are you sure you want to submit the test?</h3>
            <span className="close-x" onClick={() => setShowSubmitModal(false)}>✕</span>
          </div>
          <hr className="modal-divider" />

          <div className="submit-body">
            <div className="submit-row">
              <div className="icon-square dark-blue">⏱</div>
              <span className="row-label">Remaining Time:</span>
              <span className="row-value">87:13</span>
            </div>

            <div className="submit-row">
              <div className="icon-square orange">📄</div>
              <span className="row-label">Total Questions:</span>
              <span className="row-value">100</span>
            </div>

            <div className="submit-row">
              <div className="icon-square green">✔</div>
              <span className="row-label">Questions Answered:</span>
              <span className="row-value">003</span>
            </div>

            <div className="submit-row">
              <div className="icon-square purple">❗</div>
              <span className="row-label">Marked for review:</span>
              <span className="row-value">001</span>
            </div>
          </div>

          <button className="final-submit-btn">Submit Test</button>
        </div>
      </div>
      )}
    </div>
  );
}