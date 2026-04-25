import React, { useEffect, useState } from "react";
import axios from "axios";
import UserHeader from "../user/UserHeader";

function MyBookingTripStatus() {

  const userEmail = localStorage.getItem("userEmail");
  const APIURL = `http://localhost:9090/user/viewBooking/${userEmail}`;

  const [bookings, setBookings] = useState(null);

  useEffect(() => {
    axios.get(APIURL)
      .then(res => setBookings(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!bookings) {
    return (
      <>
        <UserHeader />
        <h3 style={{ textAlign: "center", marginTop: "50px" }}>
          Loading bookings...
        </h3>
      </>
    );
  }

  return (
    <>
      <UserHeader />

      <div style={{ background: "#f4f7fb", minHeight: "100vh", padding: "50px 0" }}>
        <div className="container">

          {/* Heading */}
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h1 style={{ fontWeight: "800", color: "#222" }}>
              My Booking Status ✨
            </h1>
            <div
              style={{
                width: "80px",
                height: "4px",
                background: "linear-gradient(90deg, #0d6efd, #00c6ff)",
                margin: "10px auto",
                borderRadius: "10px"
              }}
            ></div>
            <p style={{ color: "#666", fontSize: "16px" }}>
              Track your trip requests and responses 🚀
            </p>
          </div>

          {/* Cards */}
          <div className="row">

            {bookings.length === 0 ? (
              <p style={{ textAlign: "center", fontSize: "18px", color: "#777" }}>
                No bookings found
              </p>
            ) : (
              bookings.map((b, index) => (

                <div className="col-md-4 mb-4" key={b.bookingId || index}>
                  <div
                    style={{
                      background: "rgba(255,255,255,0.9)",
                      borderRadius: "20px",
                      padding: "25px",
                      backdropFilter: "blur(10px)",
                      border: "1px solid rgba(255,255,255,0.3)",
                      boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
                      transition: "all 0.35s ease",
                      height: "100%",
                      position: "relative",
                      overflow: "hidden"
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.transform = "translateY(-10px) scale(1.02)";
                      e.currentTarget.style.boxShadow = "0 20px 40px rgba(0,0,0,0.15)";
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.transform = "translateY(0px) scale(1)";
                      e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.08)";
                    }}
                  >

                    {/* Top Gradient */}
                    <div
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "5px",
                        background: "linear-gradient(90deg, #0d6efd, #00c6ff)"
                      }}
                    ></div>

                    {/* User Info */}
                    <div style={{ marginBottom: "15px" }}>
                      <div style={{ fontWeight: "700", fontSize: "18px", color: "#222" }}>
                        {b.userEmail}
                      </div>
                      <div style={{ fontSize: "13px", color: "#888" }}>
                        ✔ Booking ID: {b.bookingId}
                      </div>
                    </div>

                    {/* Details */}
                    <div style={{ fontSize: "14px", marginBottom: "10px" }}>
                      <strong>🧑‍💼 Planner:</strong> {b.plannerEmail}
                    </div>

                    <div style={{ fontSize: "14px", marginBottom: "10px" }}>
                      <strong>👥 Persons:</strong> {b.totalPerson}
                    </div>

                    <div style={{ fontSize: "14px", marginBottom: "15px" }}>
                      <strong>📅 Date:</strong>{" "}
                      {new Date(b.bookingRequestDate).toLocaleDateString()}
                    </div>

                    {/* Status */}
                    <div style={{ marginBottom: "15px" }}>
                      <div style={{ fontSize: "13px", fontWeight: "600", color: "#0d6efd" }}>
                        📌 Booking Status
                      </div>

                      <span
                        style={{
                          padding: "6px 14px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "600",
                          display: "inline-block",
                          background:
                            b.bookingStatus === "ACCEPTED"
                              ? "#28a745"
                              : b.bookingStatus === "REJECTED"
                              ? "#dc3545"
                              : "#ffc107",
                          color:
                            b.bookingStatus === "PENDING" ? "#000" : "#fff"
                        }}
                      >
                        {b.bookingStatus}
                      </span>
                    </div>

                    {/* Response */}
                    <div>
                      <div style={{ fontSize: "13px", fontWeight: "600", color: "#0d6efd", marginBottom: "5px" }}>
                        💬 Planner Response
                      </div>

                      <div
                        style={{
                          background: "#f8f9fa",
                          padding: "15px",
                          borderRadius: "12px",
                          color: "#444",
                          fontSize: "14px"
                        }}
                      >
                        {b.plannerResponse || "No response yet"}
                      </div>
                    </div>

                  </div>
                </div>

              ))
            )}

          </div>
        </div>
      </div>
    </>
  );
}

export default MyBookingTripStatus;