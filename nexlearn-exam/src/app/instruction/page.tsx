'use client';

import "@/styles/Instruction.css";
import { useRouter } from "next/navigation";

export default function ExamPage() {
  const router = useRouter();

  const handleStart = () => {
    router.push("/mcq");
  };

  return (
    <div className="exam-container">

      {/* HEADER */}
      <div className="exam-header">
       <div className="logo">
            <img src="/assets/image/Group2222.png" alt="logo" className="logo-img" />

            <div className="logo-text">
                <h1>NexLearn</h1>
                <p>futuristic learning</p>
            </div>
        </div>

        <button className="logout-btn">Logout</button>
      </div>

      {/* TITLE */}
      <h2 className="exam-title">
        Ancient Indian History MCQ
      </h2>

      {/* STATS CARD */}
      <div className="exam-card">
        <div className="exam-stat">
          <p>Total MCQ’s</p>
          <h3>100</h3>
        </div>

        <div className="divider"></div>

        <div className="exam-stat">
          <p>Total marks</p>
          <h3>100</h3>
        </div>

        <div className="divider"></div>

        <div className="exam-stat">
          <p>Total time</p>
          <h3>90:00</h3>
        </div>
      </div>

      {/* INSTRUCTIONS */}
      <div className="instructions">
        <h4>Instructions:</h4>

        <ol>
          <li>You have 100 minutes to complete the test.</li>
          <li>Test consists of 100 multiple-choice q’s.</li>
          <li>You are allowed 2 retest attempts if you do not pass on the first try.</li>
          <li>Each incorrect answer will incur a negative mark of -1/4.</li>
          <li>Ensure you are in a quiet environment and have a stable internet connection.</li>
          <li>Keep an eye on the timer, and try to answer all questions within the given time.</li>
          <li>Do not use any external resources such as dictionaries, websites, or assistance.</li>
          <li>Complete the test honestly to accurately assess your proficiency level.</li>
          <li>Check answers before submitting.</li>
          <li>Your test results will be displayed immediately after submission.</li>
        </ol>
      </div>

      {/* BUTTON */}
      <button className="start-btn" onClick={handleStart}>
        Start Test
      </button>

    </div>
  );
}