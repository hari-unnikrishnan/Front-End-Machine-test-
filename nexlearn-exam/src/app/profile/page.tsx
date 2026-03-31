"use client";

import "@/styles/profile.css";
import { useState } from "react";
import AuthLayout from "@/components/AuthLayout";
import { useRouter } from "next/navigation"; // ✅ ADD THIS

export default function ProfilePage() {
  const [image, setImage] = useState<string | null>(null);
  const router = useRouter(); // ✅ INIT ROUTER

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = () => {
    // 👉 you can add validation here
    router.push("/fillprofile"); // ✅ NAVIGATE
  };

  return (
    <AuthLayout>

      <div className="profile-container">

        <h2 className="profile-title">
          Add Your Details
        </h2>

        {/* IMAGE */}
        <div className="profile-image-wrapper">
          <label className="profile-image-box">

            {image ? (
              <img src={image} alt="profile" />
            ) : (
              <span className="profile-image-placeholder">
                Add Profile picture
              </span>
            )}

            <input type="file" hidden onChange={handleImage} accept="image/*" />
          </label>
        </div>

        {/* NAME */}
        <div className="profile-group">
          <label className="profile-label">Name*</label>
          <input
            type="text"
            placeholder="Enter your Full Name"
            className="profile-input"
          />
        </div>

        {/* EMAIL */}
        <div className="profile-group">
          <label className="profile-label">Email</label>
          <input
            type="email"
            placeholder="Enter your Email Address"
            className="profile-input"
          />
        </div>

        {/* QUALIFICATION */}
        <div className="profile-group" style={{ marginBottom: "24px" }}>
          <label className="profile-label">
            Your qualification*
          </label>
          <input
            type="text"
            placeholder="e.g. B.Tech CSE"
            className="profile-input"
          />
        </div>

        {/* BUTTON */}
        <button className="profile-button" onClick={handleSubmit}>
          Get Started
        </button>

      </div>

    </AuthLayout>
  );
}