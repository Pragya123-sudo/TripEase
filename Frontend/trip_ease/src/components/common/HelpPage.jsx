import { useState } from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";

export default function HelpPage() {
  const [role, setRole] = useState("user");

  const containerStyle = {
    padding: "40px 20px",
    backgroundColor: "#f8f9fa",
    minHeight: "80vh",
  };

  const tabStyle = (active) => ({
    padding: "10px 20px",
    borderRadius: "20px",
    border: "none",
    cursor: "pointer",
    margin: "5px",
    backgroundColor: active ? "#0d6efd" : "#e0e0e0",
    color: active ? "#fff" : "#000",
    fontWeight: "bold",
  });

  const cardStyle = {
    background: "#fff",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    marginBottom: "15px",
  };

  const stepStyle = {
    background: "#e9f2ff",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "8px",
    fontWeight: "500",
  };

  const videoSectionStyle = {
    marginBottom: "40px",
    padding: "30px",
    borderRadius: "20px",
    background: "linear-gradient(135deg, #4e73df, #1cc88a)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
    color: "#fff",
  };

  const videoStyle = {
    width: "100%",
    maxWidth: "900px",
    borderRadius: "16px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
    border: "4px solid rgba(255,255,255,0.3)",
  };

  return (
    <>
      <Header />

      <div style={containerStyle}>
        <h2 style={{ textAlign: "center" }}>Help & Support</h2>

        {/* Tabs */}
        <div style={{ textAlign: "center", margin: "30px 0" }}>
          <button
            style={tabStyle(role === "user")}
            onClick={() => setRole("user")}
          >
            👤 User Help
          </button>

          <button
            style={tabStyle(role === "planner")}
            onClick={() => setRole("planner")}
          >
            🏢 Travel Planner Help
          </button>
        </div>

        {/* USER SECTION */}
        {role === "user" && (
          <div className="container">

            {/* 🎥 VIDEO */}
            <div style={videoSectionStyle}>
              <h3>🎥 Watch How TripEase Works (User)</h3>

              <video
                key={role}
                autoPlay
                muted
                loop
                playsInline
                controls
                style={videoStyle}
              >
                <source src="/UserHelp.mp4" type="video/mp4" />
              </video>
            </div>

            {/* 🪜 GUIDE */}
            <div style={cardStyle}>
              <h5>🪜 Quick Start Guide</h5>

              <div style={stepStyle}>1️⃣ Register / Login</div>
              <div style={stepStyle}>2️⃣ Update Profile</div>
              <div style={stepStyle}>3️⃣ Use AI Trip Planner</div>
              <div style={stepStyle}>4️⃣ Browse Packages</div>
              <div style={stepStyle}>5️⃣ Send Booking Request</div>
              <div style={stepStyle}>6️⃣ Track Trip History</div>
              <div style={stepStyle}>7️⃣ Use Chatbot</div>
              <div style={stepStyle}>8️⃣ Give Feedback</div>
            </div>

          </div>
        )}

        {/* PLANNER SECTION */}
        {role === "planner" && (
          <div className="container">

            {/* 🎥 VIDEO */}
            <div style={videoSectionStyle}>
              <h3>🎥 Watch How Planner Panel Works</h3>

              <video
                key={role}
                autoPlay
                muted
                loop
                playsInline
                controls
                style={videoStyle}
              >
                <source src="/CompanyHelp.mp4" type="video/mp4" />
              </video>
            </div>

            {/* 🪜 GUIDE */}
            <div style={cardStyle}>
              <h5>🏢 Planner Guide</h5>

              <div style={stepStyle}>1️⃣ Register Company</div>
              <div style={stepStyle}>2️⃣ Manage Profile</div>
              <div style={stepStyle}>3️⃣ Create Packages</div>
              <div style={stepStyle}>4️⃣ Handle Bookings</div>
              <div style={stepStyle}>5️⃣ Communicate with Users</div>
            </div>

          </div>
        )}
      </div>

      <Footer />
    </>
  );
}