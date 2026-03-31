"use client";

import "@/styles/ParagraphModal.css";
import "@/styles/mcq.css";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function QuestionsPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);        // Paragraph
  const router = useRouter();

  const options = [
    "Pataliputra",
    "Harappa",
    "Mohenjo-Daro",
    "Lothal"
  ];

  const handleMark = () => {
  router.push("/ParagraphModal");   // 👉 go to paragraph page
};

const handleNext = () => {
  router.push("/Submit-Test");      // 👉 go to submit page
};

const handlePrevious = () => {
  router.back(); // or custom logic
};

  return (
    <>
      {/* BLUR ONLY WHEN MODAL OPEN */}
      <div className={`q-container ${showModal ? "blur-bg" : ""}`}>

        {/* LOGO */}
        <div className="logo">
          <img src="/assets/image/Group2222.png" className="logo-img" alt="NexLearn Logo" />
          <div className="logo-text">
            <h1>NexLearn</h1>
            <p>futuristic learning</p>
          </div>
        </div>

        {/* HEADER */}
        <div className="q-header">
          <h2 className="title">Ancient Indian History MCQ</h2>
          <div className="timer">⏱ 87:13</div>
        </div>

        <div className="q-main">

          {/* LEFT SIDE */}
          <div className="q-left">

            <button
              className="paragraph-btn"
              onClick={() => setShowModal(true)}
            >
              Read Comprehensive Paragraph →
            </button>

            <div className="question-card">
              <p className="question-text">
                1. Identify the site shown in the image below, which is one of the major urban centers of the Indus Valley Civilization.
              </p>

              <img
                src="/assets/image/image 36.png"
                className="question-img"
                alt="Indus Valley Civilization site"
              />
            </div>

            {/* OPTIONS */}
            <div className="options">
              {options.map((opt, i) => (
                <label
                  key={i}
                  className={`option ${selected === i ? "active" : ""}`}
                >
                  <span>
                    {String.fromCharCode(65 + i)}. {opt}
                  </span>

                  <input
                    type="radio"
                    name="answer"
                    checked={selected === i}
                    onChange={() => setSelected(i)}
                  />
                </label>
              ))}
            </div>

            {/* BUTTONS */}
           <div className="q-actions">

              <button className="mark" onClick={handleMark}>
                Mark for review
              </button>

              <button className="prev" onClick={handlePrevious}>
                Previous
              </button>

              <button className="next" onClick={handleNext}>
                Next
              </button>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="q-right">

            <div className="q-top">
              <span>01/100</span>
              <span>Question No. Sheet:</span>
            </div>

            <div className="grid">
              {Array.from({ length: 100 }).map((_, i) => (
                <div
                  key={i}
                  className={`box 
                    ${i === 1 ? "red" : ""}
${i < 5 && i !== 1 ? "green" : ""}
                  `}
                >
                  {i + 1}
                </div>
              ))}
            </div>

            <div className="legend">
              <span className="green-box">Attended</span>
              <span className="red-box">Not Attended</span>
              <span className="purple-box">Marked For Review</span>
            </div>

          </div>

        </div>
      </div>

      {/* MODAL (OUTSIDE BLUR AREA) */}
{showModal && (
        <div className="modal-overlay">
          <div className="modal-box">

            <div className="modal-header">
              <h3 className="modal-title">Comprehensive Paragraph</h3>
            </div>

            <hr />

            <div className="modal-content">
              <p>
                Ancient Indian history spans several millennia and offers a profound glimpse into the origins of one of the world's oldest and most diverse civilizations.
              </p>

              <p>
                Cities like Harappa and Mohenjo-Daro were highly developed with advanced drainage systems and urban planning.
              </p>

              <p>
                The Vedic Period (c. 1500–600 BCE) marked the arrival of Aryans.
              </p>

              <p>
                The 6th century BCE saw the rise of Buddhism and Jainism.
              </p>

              <p>
                The Maurya Empire under Ashoka unified India and spread Buddhism globally.
              </p>
            </div>

            <div className="modal-footer">
              <button
                className="modal-btn"
                onClick={() => setShowModal(false)}
              >
                Minimize
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
