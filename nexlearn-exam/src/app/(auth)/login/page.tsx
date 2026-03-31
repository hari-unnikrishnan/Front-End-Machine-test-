'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store/useAuthStore";
import { authAPI } from "@/lib/api";
import "@/styles/login.css";

export default function LoginPage() {
  const router = useRouter();
  const { setMobile } = useAuthStore();
  const [digits, setDigits] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGetStarted = async () => {
    if (digits.length !== 10 || !/^\d{10}$/.test(digits)) {
      alert("Please enter a valid 10-digit phone number");
      return;
    }

    setLoading(true);
    const mobile = `+91${digits}`;
    try {
      setMobile(mobile);
      await authAPI.sendOtp({ mobile });
      router.push("/otp");
    } catch (error) {
      console.error("Failed to send OTP:", error);
      alert("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0,10);
    setDigits(value);
  };

  return (
    <div className="login-container">
      <div className="login-bg"></div>
      <div className="login-card">
        <div className="login-left">
          <div className="login-logo">
            <h1>NexLearn</h1>
            <p>futuristic learning</p>
          </div>
          <Image
            src="/assets/image/group.png"
            alt="learning"
            width={320}
            height={320}
            priority
          />
        </div>
        <div className="login-right">
          <h2 className="login-title">
            Enter your phone number
          </h2>
          <p className="login-subtext">
            We use your mobile number to identify your account
          </p>
          <div className="login-input-group">
            <Label className="login-label">Phone number</Label>
            <div className="login-input-box">
              <span>🇮🇳</span>
              <Input
                type="tel"
                placeholder="1234 567891"
                value={digits}
                onChange={handleInputChange}
                className="flex-1 h-10"
              />
            </div>
          </div>
          <p className="login-terms">
            By tapping Get started, you agree to the{" "}
            <span>Terms & Conditions</span>
          </p>
          <Button 
            className="login-button w-full" 
            onClick={handleGetStarted}
            disabled={loading}
          >
            {loading ? "Sending..." : "Get Started"}
          </Button>
        </div>
      </div>
    </div>
  );
}
