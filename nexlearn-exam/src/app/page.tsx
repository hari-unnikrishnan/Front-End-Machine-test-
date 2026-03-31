'use client';

import Image from "next/image";
import { useRouter } from "next/navigation";
import "@/styles/login.css";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");

  const handleSubmit = () => {
    if (!mobile) {
      alert("Enter mobile number");
      return;
    }

    // 👉 You can call API here later
    router.push("/otp");
  };

  return (
    <div className="login-container">

      <div className="login-bg"></div>

      <div className="login-card">

        {/* LEFT */}
        <div className="login-left">
          <div className="login-logo">
            <h1>NexLearn</h1>
            <p>futuristic learning</p>
          </div>

          <Image
            src="/assets/image/Group 1000007401.png"
            alt="learning"
            width={320}
            height={320}
          />
        </div>

        {/* RIGHT */}
        <div className="login-right">

          <h2 className="login-title">
            Enter your phone number
          </h2>

          <p className="login-subtext">
            We use your mobile number to identify your account
          </p>

          {/* INPUT */}
          <div className="login-input-group">
            <label className="login-label">Phone number</label>

            <div className="login-input-box">
              <span>🇮🇳</span>
              <input
                type="text"
                placeholder="+91 1234567891"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>
          </div>

          {/* TERMS */}
          <p className="login-terms">
            By tapping Get started, you agree to the{" "}
            <span>Terms & Conditions</span>
          </p>

          {/* BUTTON */}
          <button className="login-button" onClick={handleSubmit}>
            Get Started
          </button>

        </div>
      </div>
    </div>
  );
}