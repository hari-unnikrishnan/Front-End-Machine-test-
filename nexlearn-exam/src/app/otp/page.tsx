'use client';
import "@/styles/otp.css";
import AuthLayout from "@/components/AuthLayout";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function OtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState("");

  const handleSubmit = () => {
    if (otp.length < 4) {
      alert("Enter valid OTP");
      return;
    }

    router.push("/profile");
  };

  return (
    <AuthLayout>

      <h2 className="otp-title">
        Enter the code we texted you
      </h2>

      <p className="otp-subtext">
        We’ve sent an SMS to +91 1234567891
      </p>

      <div className="otp-input-group">
        <label className="otp-label">SMS code</label>

        <input
          type="text"
          placeholder="123456"
          className="otp-input"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />
      </div>

      <p className="otp-info">
        Your 6 digit code is on its way.
      </p>

      <p className="otp-resend">Resend code</p>

      <button className="otp-button" onClick={handleSubmit}>
        Get Started
      </button>

    </AuthLayout>
  );
}