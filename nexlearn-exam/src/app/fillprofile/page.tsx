'use client';

import { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ IMPORT
import AuthLayout from "@/components/AuthLayout";
import "@/styles/fillprofile.css";

export default function ProfilePage() {
  const router = useRouter(); // ✅ INIT ROUTER
  const [image, setImage] = useState<string | null>(null);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleSubmit = () => {
    // 👉 validation optional
    router.push("/instruction"); // ✅ CORRECT ROUTE
  };

  return (
    <AuthLayout>

      <h2 className="profile-title">Add Your Details</h2>

      {/* IMAGE */}
      <div className="profile-image-wrapper">
        <label className="profile-image-box">

          {image ? (
            <>
              <img src={image} className="profile-image" alt="profile" />

              <button
                className="remove-img"
                onClick={(e) => {
                  e.preventDefault();
                  setImage(null);
                }}
              >
                ×
              </button>
            </>
          ) : (
            <img
              src="/assets/image/Group 1000007241.png"
              className="profile-image"
              alt="default"
            />
          )}

          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleImage}
          />
        </label>
      </div>

      {/* NAME */}
      <div className="profile-group">
        <label>Name*</label>
        <input type="text" placeholder="Nevin Mathew" />
      </div>

      {/* EMAIL */}
      <div className="profile-group">
        <label>Email</label>
        <input type="email" placeholder="nevinmathew@gmail.com" />
      </div>

      {/* QUALIFICATION */}
      <div className="profile-group">
        <label>Your qualification*</label>
        <input type="text" placeholder="Enter your qualification" />
      </div>

      {/* BUTTON */}
      <button className="profile-btn" onClick={handleSubmit}>
        Get Started
      </button>

    </AuthLayout>
  );
}