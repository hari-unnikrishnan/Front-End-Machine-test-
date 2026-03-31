"use client";

import "@/styles/result.css";
import { useRouter } from "next/navigation";

export default function ResultPage() {
  const router = useRouter();

  return (
    <div className="result-container">

      {/* HEADER */}
      <div className="result-header">
        <div className="logo">
          <img src="/assets/image/Group2222.png" />
          <div>
            <h1>NexLearn</h1>
            <p>futuristic learning</p>
          </div>
        </div>

        <button className="logout-btn">Logout</button>
      </div>

      {/* RESULT CARD */}
      <div className="result-card">

        {/* SCORE */}
        <div className="score-box">
          <p>Marks Obtained:</p>
          <h2>100 / 100</h2>
        </div>

        {/* DETAILS */}
        <div className="result-details">

          <div className="row">
            <div className="icon total">📄</div>
            <span>Total Questions:</span>
            <strong>100</strong>
          </div>

          <div className="row">
            <div className="icon correct">✔</div>
            <span>Correct Answers:</span>
            <strong>003</strong>
          </div>

          <div className="row">
            <div className="icon wrong">✖</div>
            <span>Incorrect Answers:</span>
            <strong>001</strong>
          </div>

          <div className="row">
            <div className="icon skip">⏸</div>
            <span>Not Attended Questions:</span>
            <strong>096</strong>
          </div>

        </div>

        {/* BUTTON */}
        <button
          className="done-btn"
          onClick={() => router.push("/")}
        >
          Done
        </button>

      </div>

    </div>
  );
}