import Image from "next/image";
import "@/styles/auth.css";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-container">

      <div className="auth-bg"></div>

      <div className="auth-card">

        {/* LEFT SIDE */}
        <div className="auth-left">
          <div className="auth-logo">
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

        {/* RIGHT SIDE */}
        <div className="auth-right">
          {children}
        </div>

      </div>
    </div>
  );
}